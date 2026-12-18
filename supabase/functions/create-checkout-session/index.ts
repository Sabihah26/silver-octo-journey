import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import Stripe from "npm:stripe@17.7.0";
import { createClient } from "npm:@supabase/supabase-js@2.49.1";
import { premiumStatuses } from "../_shared/billing.ts";

function allowedOrigin(origin: string | null) {
  const allowedOrigins = (Deno.env.get("ALLOWED_ORIGINS") || "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  return origin && allowedOrigins.includes(origin) ? origin : null;
}

serve(async (req) => {
  const origin = allowedOrigin(req.headers.get("origin"));
  const corsHeaders = {
    "Access-Control-Allow-Origin": origin || "null",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };

  if (req.method === "OPTIONS") {
    return new Response("ok", { status: origin ? 200 : 403, headers: corsHeaders });
  }

  try {
    if (!origin) throw new Error("This app origin is not allowed.");
    if (req.method !== "POST") throw new Error("Method not allowed.");

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) throw new Error("Authentication required.");

    // autoRenew: false = pay for one year only. The webhook sets the new subscription
    // to cancel at the end of its first year, so the card is never charged again.
    const body = await req.json().catch(() => ({}));
    const autoRenew = body?.autoRenew !== false;

    // Premium starts at once, so UK law lets the 14-day cancellation right be waived
    // only with the buyer's express consent, given before paying (the tick-box on /billing).
    if (body?.waiverAccepted !== true) {
      throw new Error("Please tick the box to confirm Premium starts straight away before paying.");
    }
    const termsVersion = String(body?.termsVersion || "unknown").slice(0, 40);
    // Saved on the checkout session and the subscription as a record of that consent.
    const consentMetadata = {
      cancellation_waiver: "accepted",
      waiver_accepted_at: new Date().toISOString(),
      terms_version: termsVersion,
    };

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const stripeSecret = Deno.env.get("STRIPE_SECRET_KEY");
    const priceId = Deno.env.get("STRIPE_PRICE_ID");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!stripeSecret || !priceId || !serviceRoleKey) {
      throw new Error("Stripe or Supabase billing secrets are not configured.");
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) throw new Error("Invalid or expired session.");

    const admin = createClient(supabaseUrl, serviceRoleKey);
    let { data: profile, error: profileError } = await admin
      .from("profiles")
      .select("stripe_customer_id, is_premium, is_admin, is_complimentary")
      .eq("id", user.id)
      .maybeSingle();
    if (profileError) throw profileError;

    // Accounts created before the profiles trigger existed have no row yet.
    if (!profile) {
      const { data: created, error: createError } = await admin
        .from("profiles")
        .upsert({ id: user.id, email: user.email }, { onConflict: "id" })
        .select("stripe_customer_id, is_premium, is_admin, is_complimentary")
        .single();
      if (createError) throw createError;
      profile = created;
    }
    if (profile.is_premium) throw new Error("Your Premium subscription is already active.");
    if (profile.is_admin || profile.is_complimentary) {
      throw new Error("Your account already has full access.");
    }

    const stripe = new Stripe(stripeSecret);
    let customerId: string | null = profile.stripe_customer_id;

    // A saved customer can be missing or deleted in this Stripe account (for example
    // one created under an earlier Stripe account). Then make a new one.
    if (customerId) {
      try {
        const existing = await stripe.customers.retrieve(customerId);
        if (existing.deleted) customerId = null;
      } catch (error) {
        if ((error as { code?: string })?.code !== "resource_missing") throw error;
        customerId = null;
      }
    }

    if (!customerId) {
      // The idempotency key stops a double click from creating two customers.
      const customer = await stripe.customers.create(
        { email: user.email, metadata: { supabase_user_id: user.id } },
        { idempotencyKey: `create-customer-${user.id}-${user.email ?? ""}` },
      );
      customerId = customer.id;

      const { error: updateError } = await admin
        .from("profiles")
        .update({
          stripe_customer_id: customerId,
          email: user.email,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id);
      if (updateError) throw updateError;
    }

    // Never sell a second subscription. The webhook may not have updated the
    // profile yet, so ask Stripe directly.
    const subscriptions = await stripe.subscriptions.list({
      customer: customerId,
      status: "all",
      limit: 20,
    });
    if (subscriptions.data.some((s) => premiumStatuses.has(s.status))) {
      throw new Error(
        "You already have an active subscription. Reload this page, or use Manage Subscription.",
      );
    }

    // Close any checkout page this customer still has open (another tab, an
    // earlier click), so only the newest one can take a payment.
    const openSessions = await stripe.checkout.sessions.list({
      customer: customerId,
      status: "open",
      limit: 20,
    });
    for (const session of openSessions.data) {
      await stripe.checkout.sessions.expire(session.id).catch((error) => {
        console.warn(`Could not expire checkout session ${session.id}:`, error);
      });
    }

    const checkout = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer: customerId,
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: new URL("/billing?status=success", origin).toString(),
      cancel_url: new URL("/billing?status=cancelled", origin).toString(),
      client_reference_id: user.id,
      metadata: { supabase_user_id: user.id, auto_renew: String(autoRenew), ...consentMetadata },
      subscription_data: {
        metadata: { supabase_user_id: user.id, auto_renew: String(autoRenew), ...consentMetadata },
      },
      allow_promotion_codes: true,
      custom_text: {
        submit: {
          message: "Premium starts as soon as you pay. As you agreed, the 14-day cancellation " +
            "right does not apply and the fee is non-refundable. " +
            (autoRenew
              ? "It renews every year until you cancel under Manage Subscription."
              : "It does not renew."),
        },
      },
    });

    return new Response(JSON.stringify({ url: checkout.url }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    const message = error instanceof Error
      ? error.message
      : (error as { message?: string })?.message || "Could not create checkout session.";
    console.error("create-checkout-session failed:", message, error);
    return new Response(JSON.stringify({ error: message }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
