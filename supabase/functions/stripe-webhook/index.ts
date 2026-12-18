import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import Stripe from "npm:stripe@17.7.0";
import { createClient } from "npm:@supabase/supabase-js@2.49.1";

// past_due keeps access while Stripe retries a failed renewal.
const premiumStatuses = new Set(["active", "trialing", "past_due"]);

const subscriptionEvents = new Set([
  "customer.subscription.created",
  "customer.subscription.updated",
  "customer.subscription.deleted",
  "customer.subscription.paused",
  "customer.subscription.resumed",
]);

// Newer Stripe API versions moved current_period_end onto subscription items.
function periodEnd(subscription: Stripe.Subscription): string | null {
  // deno-lint-ignore no-explicit-any
  const sub = subscription as any;
  const seconds = sub.current_period_end ?? sub.items?.data?.[0]?.current_period_end;
  return seconds ? new Date(seconds * 1000).toISOString() : null;
}

// The subscription that decides access: one that gives Premium (latest end date
// first), otherwise the most recently created.
function currentSubscription(subscriptions: Stripe.Subscription[]): Stripe.Subscription {
  const endOf = (s: Stripe.Subscription) => Date.parse(periodEnd(s) ?? "") || 0;
  return [...subscriptions].sort((a, b) => {
    const premiumA = premiumStatuses.has(a.status) ? 1 : 0;
    const premiumB = premiumStatuses.has(b.status) ? 1 : 0;
    if (premiumA !== premiumB) return premiumB - premiumA;
    if (premiumA) return endOf(b) - endOf(a);
    return b.created - a.created;
  })[0];
}

function idOf(value: string | { id: string } | null | undefined): string | null {
  if (!value) return null;
  return typeof value === "string" ? value : value.id;
}

serve(async (req) => {
  const signature = req.headers.get("stripe-signature");
  const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET");
  const stripeSecret = Deno.env.get("STRIPE_SECRET_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!signature || !webhookSecret || !stripeSecret || !serviceRoleKey) {
    return new Response("Webhook configuration missing.", { status: 400 });
  }

  const stripe = new Stripe(stripeSecret);
  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(
      await req.text(),
      signature,
      webhookSecret,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid signature.";
    return new Response(`Webhook signature verification failed: ${message}`, { status: 400 });
  }

  // "Thin" event destinations send only a reference to the object, which this code
  // can't use. Fail loudly so the problem shows in Stripe instead of a silent 200.
  // deno-lint-ignore no-explicit-any
  const raw = event as any;
  if (raw.object === "v2.core.event" || String(event.type).startsWith("v1.")) {
    console.error(`Thin Stripe event ${event.type} received; the destination must use snapshot payloads.`);
    return new Response(
      "Thin events are not supported. In Stripe, create the event destination with payload style 'Snapshot'.",
      { status: 400 },
    );
  }

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, serviceRoleKey);

  const findUserByCustomer = async (customerId: string | null) => {
    if (!customerId) return null;
    const { data, error } = await admin
      .from("profiles")
      .select("id")
      .eq("stripe_customer_id", customerId)
      .maybeSingle();
    if (error) throw error;
    return data?.id ?? null;
  };

  // Always re-fetch from Stripe so out-of-order events can't overwrite newer state.
  const syncSubscription = async (subscriptionId: string, fallbackUserId: string | null) => {
    const eventSubscription = await stripe.subscriptions.retrieve(subscriptionId);
    const customerId = idOf(eventSubscription.customer);
    const userId = eventSubscription.metadata?.supabase_user_id ||
      fallbackUserId ||
      await findUserByCustomer(customerId);

    // Throwing makes the webhook answer 500, so Stripe retries and the failure is visible.
    if (!userId) {
      throw new Error(`No Supabase user found for subscription ${eventSubscription.id}`);
    }

    // A customer can have more than one subscription (an old ended one, or a
    // duplicate). Premium follows the best of them, not just the one in this event.
    const all = customerId
      ? (await stripe.subscriptions.list({ customer: customerId, status: "all", limit: 100 })).data
      : [];
    const subscription = currentSubscription(all.length ? all : [eventSubscription]);

    const { data: updated, error } = await admin
      .from("profiles")
      .update({
        stripe_customer_id: customerId,
        stripe_subscription_id: subscription.id,
        is_premium: premiumStatuses.has(subscription.status),
        subscription_status: subscription.status,
        subscription_period_end: periodEnd(subscription),
        auto_renew: !subscription.cancel_at_period_end && !subscription.cancel_at,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId)
      .select("id");
    if (error) throw error;
    if (!updated?.length) throw new Error(`No profile row for user ${userId}`);
    console.log(
      `Synced ${subscription.id} (${subscription.status}) to user ${userId}; premium=${premiumStatuses.has(subscription.status)}`,
    );
  };

  try {
    if (
      event.type === "checkout.session.completed" ||
      event.type === "checkout.session.async_payment_succeeded"
    ) {
      const session = event.data.object as Stripe.Checkout.Session;
      const subscriptionId = idOf(session.subscription);
      const userId = session.metadata?.supabase_user_id || session.client_reference_id || null;
      // "Pay for one year": stop the subscription renewing. Done only here, at purchase,
      // so a customer who later turns renewal back on in the portal is not overridden.
      if (subscriptionId && session.metadata?.auto_renew === "false") {
        await stripe.subscriptions.update(subscriptionId, { cancel_at_period_end: true });
      }
      if (subscriptionId) await syncSubscription(subscriptionId, userId);
    } else if (subscriptionEvents.has(event.type)) {
      const subscription = event.data.object as Stripe.Subscription;
      await syncSubscription(subscription.id, null);
    } else if (event.type === "invoice.paid" || event.type === "invoice.payment_failed") {
      // deno-lint-ignore no-explicit-any
      const invoice = event.data.object as any;
      const subscriptionId = idOf(invoice.subscription) ||
        idOf(invoice.parent?.subscription_details?.subscription);
      if (subscriptionId) await syncSubscription(subscriptionId, null);
    } else {
      console.log(`Ignored Stripe event ${event.type}`);
      return new Response(JSON.stringify({ received: true, ignored: event.type }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ received: true, synced: event.type }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not process Stripe event.";
    console.error(`Stripe webhook ${event.type} failed:`, message);
    return new Response(message, { status: 500 });
  }
});
