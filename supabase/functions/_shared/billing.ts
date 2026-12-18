// Shared by stripe-webhook and sync-subscription: how a Stripe customer's
// subscriptions turn into the Premium fields on public.profiles.
import Stripe from "npm:stripe@17.7.0";
import type { SupabaseClient } from "npm:@supabase/supabase-js@2.49.1";

// past_due keeps access while Stripe retries a failed renewal.
export const premiumStatuses = new Set(["active", "trialing", "past_due"]);

// Newer Stripe API versions moved current_period_end onto subscription items.
export function periodEnd(subscription: Stripe.Subscription): string | null {
  // deno-lint-ignore no-explicit-any
  const sub = subscription as any;
  const seconds = sub.current_period_end ?? sub.items?.data?.[0]?.current_period_end;
  return seconds ? new Date(seconds * 1000).toISOString() : null;
}

export function idOf(value: string | { id: string } | null | undefined): string | null {
  if (!value) return null;
  return typeof value === "string" ? value : value.id;
}

// The subscription that decides access: one that gives Premium (latest end date
// first), otherwise the most recently created.
export function currentSubscription(
  subscriptions: Stripe.Subscription[],
): Stripe.Subscription | null {
  if (!subscriptions.length) return null;
  const endOf = (s: Stripe.Subscription) => Date.parse(periodEnd(s) ?? "") || 0;
  return [...subscriptions].sort((a, b) => {
    const premiumA = premiumStatuses.has(a.status) ? 1 : 0;
    const premiumB = premiumStatuses.has(b.status) ? 1 : 0;
    if (premiumA !== premiumB) return premiumB - premiumA;
    if (premiumA) return endOf(b) - endOf(a);
    return b.created - a.created;
  })[0];
}

// "Pay for 1 year only" (metadata auto_renew = "false", set at checkout): stop the
// subscription renewing, once. The one_year_applied marker means a customer who later
// turns renewal back on in the portal is not overridden.
async function applyOneYearOnly(stripe: Stripe, subscription: Stripe.Subscription) {
  if (
    subscription.metadata?.auto_renew !== "false" ||
    subscription.metadata?.one_year_applied === "true" ||
    !premiumStatuses.has(subscription.status)
  ) {
    return subscription;
  }
  return await stripe.subscriptions.update(subscription.id, {
    cancel_at_period_end: true,
    metadata: { one_year_applied: "true" },
  });
}

export type SyncResult = { userId: string; premium: boolean; status: string | null };

// Read every subscription of a Stripe customer and write the result to that user's
// profile. Throws when it can't (no user, no profile row), so callers never fail silently.
export async function syncCustomer(
  stripe: Stripe,
  admin: SupabaseClient,
  customerId: string,
  userIdHint: string | null,
): Promise<SyncResult> {
  const listed = await stripe.subscriptions.list({
    customer: customerId,
    status: "all",
    limit: 100,
  });
  const subscriptions = await Promise.all(
    listed.data.map((s) => applyOneYearOnly(stripe, s)),
  );

  let userId = userIdHint ||
    subscriptions.map((s) => s.metadata?.supabase_user_id).find(Boolean) ||
    null;
  if (!userId) {
    const { data, error } = await admin
      .from("profiles")
      .select("id")
      .eq("stripe_customer_id", customerId)
      .maybeSingle();
    if (error) throw error;
    userId = data?.id ?? null;
  }
  if (!userId) throw new Error(`No Supabase user found for Stripe customer ${customerId}`);

  const subscription = currentSubscription(subscriptions);
  const premium = Boolean(subscription && premiumStatuses.has(subscription.status));

  const { data: updated, error } = await admin
    .from("profiles")
    .update({
      stripe_customer_id: customerId,
      stripe_subscription_id: subscription?.id ?? null,
      is_premium: premium,
      subscription_status: subscription?.status ?? null,
      subscription_period_end: subscription ? periodEnd(subscription) : null,
      auto_renew: subscription
        ? !subscription.cancel_at_period_end && !subscription.cancel_at
        : null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId)
    .select("id");
  if (error) throw error;
  if (!updated?.length) throw new Error(`No profile row for user ${userId}`);

  console.log(
    `Synced customer ${customerId} to user ${userId}: ${subscription?.status ?? "no subscription"}, premium=${premium}`,
  );
  return { userId, premium, status: subscription?.status ?? null };
}
