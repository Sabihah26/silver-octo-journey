import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { isSupabaseConfigured, supabase } from "../supabase";
import { TERMS_VERSION } from "../data/legal";

const PremiumContext = createContext();

// True only under `npm start`. Create React App sets NODE_ENV to
// "production" for every `npm run build`, so this is never true on the live site.
const OWNER_LOCAL_PREVIEW = process.env.NODE_ENV === "development";

// supabase-js v2 hides the function's JSON body behind a generic
// "non-2xx status code" error; pull out the real { error } message.
async function functionErrorMessage(error, fallback) {
  try {
    const body = await error?.context?.json?.();
    if (body?.error) return body.error;
  } catch {
    // body was not JSON
  }
  return error?.message || fallback;
}

async function invokeBillingFunction(name, fallback, body = {}) {
  const { data: { session } } = await supabase.auth.getSession();
  const { data, error } = await supabase.functions.invoke(name, {
    headers: session?.access_token
      ? { Authorization: `Bearer ${session.access_token}` }
      : {},
    body,
  });

  if (error) {
    const message = await functionErrorMessage(error, fallback);
    console.error(`${name} failed:`, message);
    throw new Error(message);
  }
  if (!data?.url) throw new Error(fallback);
  return data.url;
}

// Ask the server to re-read this user's subscription straight from Stripe, so
// Premium never depends on the webhook alone. Returns true when Premium.
async function syncFromStripe() {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.access_token) return false;
  const { data, error } = await supabase.functions.invoke("sync-subscription", {
    headers: { Authorization: `Bearer ${session.access_token}` },
    body: {},
  });
  if (error) {
    console.error("sync-subscription failed:", await functionErrorMessage(error, error.message));
    return false;
  }
  return data?.premium === true;
}

export function PremiumProvider({ children }) {
  const [isPremium, setIsPremium] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasStripeCustomer, setHasStripeCustomer] = useState(false);
  // Granted by hand in Supabase (profiles.is_admin / is_complimentary);
  // Stripe never changes these.
  const [isAdmin, setIsAdmin] = useState(false);
  const [isComplimentary, setIsComplimentary] = useState(false);
  // From Stripe via the webhook: when the paid year ends and whether it renews.
  const [periodEnd, setPeriodEnd] = useState(null);
  const [autoRenew, setAutoRenew] = useState(null);
  const userRef = useRef(null);
  userRef.current = user;

  const refreshPremium = useCallback(async (sessionUser = userRef.current) => {
    const reset = () => {
      setIsPremium(false);
      setHasStripeCustomer(false);
      setIsAdmin(false);
      setIsComplimentary(false);
      setPeriodEnd(null);
      setAutoRenew(null);
    };

    if (!isSupabaseConfigured || !sessionUser) {
      reset();
      return false;
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("is_premium, is_admin, is_complimentary, stripe_customer_id, subscription_period_end, auto_renew")
      .eq("id", sessionUser.id)
      .maybeSingle();

    if (error) {
      console.error("Could not load premium status:", error);
      reset();
      return false;
    }

    const premium = data?.is_premium === true;

    // A Stripe customer who shows as not Premium (webhook late or missed), or whose
    // paid period has ended (cancellation missed): check Stripe directly, once per
    // browser session.
    const periodOver = premium && data?.subscription_period_end &&
      Date.parse(data.subscription_period_end) < Date.now();
    const syncKey = `premium-sync-${sessionUser.id}`;
    if (
      data?.stripe_customer_id &&
      (!premium || periodOver) &&
      !window.sessionStorage.getItem(syncKey)
    ) {
      window.sessionStorage.setItem(syncKey, "1");
      if (await syncFromStripe()) return refreshPremium(sessionUser);
      if (periodOver) return refreshPremium(sessionUser);
    }

    setIsPremium(premium);
    setHasStripeCustomer(Boolean(data?.stripe_customer_id));
    setIsAdmin(data?.is_admin === true);
    setIsComplimentary(data?.is_complimentary === true);
    setPeriodEnd(data?.subscription_period_end || null);
    setAutoRenew(typeof data?.auto_renew === "boolean" ? data.auto_renew : null);
    return premium;
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return undefined;
    }

    let active = true;
    let refreshTimer;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      const sessionUser = session?.user || null;
      setUser(sessionUser);
      setIsPremium(false);
      setHasStripeCustomer(false);
      setIsAdmin(false);
      setIsComplimentary(false);
      setLoading(Boolean(sessionUser));

      window.clearTimeout(refreshTimer);
      if (sessionUser) {
        refreshTimer = window.setTimeout(() => {
          refreshPremium(sessionUser).finally(() => {
            if (active) setLoading(false);
          });
        }, 0);
      } else {
        setLoading(false);
      }
    });

    return () => {
      active = false;
      window.clearTimeout(refreshTimer);
      subscription.unsubscribe();
    };
  }, [refreshPremium]);

  // autoRenew false = pay for one year only, with no automatic renewal.
  // waiverAccepted: the buyer ticked "access starts now, I lose my 14-day right to cancel".
  const startCheckout = async ({ autoRenew = true, waiverAccepted = false } = {}) => {
    if (!isSupabaseConfigured) {
      throw new Error("Premium checkout is unavailable because Supabase is not configured.");
    }

    if (!userRef.current) {
      window.location.assign("/auth?redirect=/billing");
      return;
    }

    setLoading(true);
    try {
      const url = await invokeBillingFunction(
        "create-checkout-session",
        "Could not start Stripe checkout.",
        { autoRenew, waiverAccepted, termsVersion: TERMS_VERSION }
      );
      window.location.assign(url);
    } finally {
      setLoading(false);
    }
  };

  // Re-read Premium from Stripe now (after checkout, or "Refresh my access").
  const syncPremium = useCallback(async () => {
    if (!isSupabaseConfigured || !userRef.current) return false;
    await syncFromStripe();
    return refreshPremium();
  }, [refreshPremium]);

  const openCustomerPortal = async () => {
    if (!isSupabaseConfigured) {
      throw new Error("The customer portal is unavailable because Supabase is not configured.");
    }

    if (!userRef.current) {
      window.location.assign("/auth?redirect=/billing");
      return;
    }

    setLoading(true);
    try {
      const url = await invokeBillingFunction(
        "create-customer-portal",
        "Could not open the Stripe customer portal."
      );
      window.location.assign(url);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PremiumContext.Provider
      value={{
        isPremium,
        isAdmin,
        isComplimentary,
        // Paying, admin or complimentary: unlocks every word.
        // On the owner's own computer (npm start, development mode) every word
        // is unlocked too. npm run build is always production mode, so the
        // live site still locks words for visitors.
        hasFullAccess: OWNER_LOCAL_PREVIEW || isPremium || isAdmin || isComplimentary,
        user,
        loading,
        hasStripeCustomer,
        periodEnd,
        autoRenew,
        startCheckout,
        openCustomerPortal,
        refreshPremium,
        syncPremium,
      }}
    >
      {children}
    </PremiumContext.Provider>
  );
}

export function usePremium() {
  return useContext(PremiumContext);
}
