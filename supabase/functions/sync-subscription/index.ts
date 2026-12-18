// Called by the app (signed-in user only) to refresh Premium straight from Stripe,
// so access never depends on the webhook alone: after checkout, on /billing, and
// when a customer still shows as not Premium.
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import Stripe from "npm:stripe@17.7.0";
import { createClient } from "npm:@supabase/supabase-js@2.49.1";
import { syncCustomer } from "../_shared/billing.ts";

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
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  if (req.method === "OPTIONS") {
    return new Response("ok", { status: origin ? 200 : 403, headers: corsHeaders });
  }

  try {
    if (!origin) throw new Error("This app origin is not allowed.");
    if (req.method !== "POST") throw new Error("Method not allowed.");

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) throw new Error("Authentication required.");

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const stripeSecret = Deno.env.get("STRIPE_SECRET_KEY");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!stripeSecret || !serviceRoleKey) throw new Error("Billing secrets are not configured.");

    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) throw new Error("Invalid or expired session.");

    const admin = createClient(supabaseUrl, serviceRoleKey);
    const { data: profile, error: profileError } = await admin
      .from("profiles")
      .select("stripe_customer_id, is_premium")
      .eq("id", user.id)
      .maybeSingle();
    if (profileError) throw profileError;

    // Only the user's own customer, which only the server ever saves.
    const customerId = profile?.stripe_customer_id;
    if (!customerId) return json({ premium: false, synced: false });

    const stripe = new Stripe(stripeSecret);
    try {
      const customer = await stripe.customers.retrieve(customerId);
      // Deleted, or from an earlier Stripe account: leave the profile as it is.
      if (customer.deleted) return json({ premium: profile.is_premium === true, synced: false });
    } catch (error) {
      if ((error as { code?: string })?.code === "resource_missing") {
        return json({ premium: profile.is_premium === true, synced: false });
      }
      throw error;
    }

    const result = await syncCustomer(stripe, admin, customerId, user.id);
    return json({ premium: result.premium, status: result.status, synced: true });
  } catch (error) {
    const message = error instanceof Error
      ? error.message
      : (error as { message?: string })?.message || "Could not refresh Premium status.";
    console.error("sync-subscription failed:", message, error);
    return json({ error: message }, 400);
  }
});
