import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import Stripe from "npm:stripe@17.7.0";
import { createClient } from "npm:@supabase/supabase-js@2.49.1";
import { idOf, syncCustomer } from "../_shared/billing.ts";

// Events that can change Premium. Thin events arrive as "v1.<type>"; the prefix is
// removed before checking this list.
const handledEvents = new Set([
  "checkout.session.completed",
  "checkout.session.async_payment_succeeded",
  "customer.subscription.created",
  "customer.subscription.updated",
  "customer.subscription.deleted",
  "customer.subscription.paused",
  "customer.subscription.resumed",
  "invoice.paid",
  "invoice.payment_failed",
]);

// deno-lint-ignore no-explicit-any
type AnyObject = any;

// Snapshot events carry the object. Thin events carry only related_object
// ({ id, type }), so fetch it from Stripe.
async function eventObject(stripe: Stripe, event: AnyObject): Promise<AnyObject | null> {
  if (event.data?.object) return event.data.object;
  const related = event.related_object;
  if (!related?.id) return null;
  switch (related.type) {
    case "checkout.session":
      return await stripe.checkout.sessions.retrieve(related.id);
    case "subscription":
      return await stripe.subscriptions.retrieve(related.id);
    case "invoice":
      return await stripe.invoices.retrieve(related.id);
    default:
      return null;
  }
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
  let event: AnyObject;
  try {
    // Snapshot and thin events are signed the same way.
    event = await stripe.webhooks.constructEventAsync(
      await req.text(),
      signature,
      webhookSecret,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid signature.";
    return new Response(`Webhook signature verification failed: ${message}`, { status: 400 });
  }

  const type = String(event.type).replace(/^v1\./, "");
  if (!handledEvents.has(type)) {
    console.log(`Ignored Stripe event ${event.type}`);
    return new Response(JSON.stringify({ received: true, ignored: event.type }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, serviceRoleKey);

  try {
    const object = await eventObject(stripe, event);
    if (!object) throw new Error(`Could not read the object of event ${event.id} (${event.type})`);

    // Checkout sessions, subscriptions and invoices all name their customer.
    const customerId = idOf(object.customer);
    if (!customerId) throw new Error(`Event ${event.id} (${event.type}) has no customer`);

    const userIdHint = type.startsWith("checkout.session.")
      ? object.metadata?.supabase_user_id || object.client_reference_id || null
      : null;

    // Always re-read every subscription of the customer from Stripe, so out-of-order
    // or duplicate events can't leave the profile wrong.
    const result = await syncCustomer(stripe, admin, customerId, userIdHint);

    return new Response(
      JSON.stringify({ received: true, synced: event.type, premium: result.premium }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    // A 500 makes Stripe retry, and the message shows on the delivery in Stripe.
    const message = error instanceof Error ? error.message : "Could not process Stripe event.";
    console.error(`Stripe webhook ${event.type} failed:`, message);
    return new Response(message, { status: 500 });
  }
});
