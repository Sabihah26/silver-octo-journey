// src/pages/BillingPage.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { usePremium } from "../context/PremiumContext";

export default function BillingPage() {
  const { isPremium, isAdmin, isComplimentary, user, loading, hasStripeCustomer, periodEnd, autoRenew, startCheckout, openCustomerPortal, refreshPremium, syncPremium } = usePremium();
  const periodEndText = periodEnd
    ? new Date(periodEnd).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
    : null;
  // Admin/complimentary access is granted in Supabase, not paid for.
  const grantedAccess = !isPremium && (isAdmin || isComplimentary);
  // Not hasFullAccess: that is always true under npm start, even with no subscription.
  const hasAccountAccess = isPremium || grantedAccess;
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [message, setMessage] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  // Required before paying: Premium starts at once, so the 14-day cancellation right is waived.
  const [waiverAccepted, setWaiverAccepted] = useState(false);
  const payDisabled = loading || actionLoading || !waiverAccepted;

  useEffect(() => {
    if (searchParams.get("status") === "success") {
      setMessage("Payment received. Confirming your premium access...");
      let attempts = 0;
      const poll = window.setInterval(async () => {
        attempts += 1;
        // Ask Stripe directly on the first and fifth try, in case the webhook is slow.
        const premium = attempts === 1 || attempts === 5
          ? await syncPremium()
          : await refreshPremium();
        if (premium) {
          setMessage("Your Premium subscription is active.");
          window.clearInterval(poll);
        } else if (attempts >= 10) {
          setMessage("Payment was received. Premium access may take a minute to update; refresh this page shortly.");
          window.clearInterval(poll);
        }
      }, 2000);
      return () => window.clearInterval(poll);
    } else if (searchParams.get("status") === "cancelled") {
      setMessage("Checkout was cancelled. You have not been charged.");
    }
  }, [searchParams, refreshPremium, syncPremium]);

  const refreshAccess = () => runAction(async () => {
    const premium = await syncPremium();
    setMessage(premium
      ? "Your Premium subscription is active."
      : "No active subscription was found for this account. If you have just paid, wait a minute and try again.");
  });

  const runAction = async (action) => {
    setActionLoading(true);
    setMessage("");
    try {
      await action();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div style={pageContainer}>
      <h1 style={title}>{hasAccountAccess ? "Premium Active" : "Go Premium"}</h1>
      <p style={subtitle}>
        Unlock all verbs, nouns, adverbs, examples, grammar lessons, quizzes,
        flashcards, and saved words.
      </p>

      {message && <p style={statusMessage}>{message}</p>}

      <div style={card}>
        <h2 style={planTitle}>Yearly Access</h2>
        <p style={price}>£75 / year</p>

        <ul style={featureList}>
          <li>All verb, noun, and adverb entries</li>
          <li>Full examples and grammar lessons</li>
          <li>Unlimited flashcards and quizzes</li>
          <li>Saved words synced on this device</li>
          <li>Premium-only study modes</li>
        </ul>

        {grantedAccess ? (
          <p style={statusMessage}>
            Your account has full access ({isAdmin ? "admin" : "complimentary"}). No payment needed.
          </p>
        ) : isPremium ? (
          <>
          {isPremium && periodEndText && (
            <p style={renewalNote}>
              {autoRenew === false
                ? <>Paid until <strong>{periodEndText}</strong>. It will not renew automatically.</>
                : <>Renews automatically on <strong>{periodEndText}</strong>.</>}
              {" "}You can change this under Manage Subscription.
            </p>
          )}
          <button
            style={primaryBtn}
            disabled={loading || actionLoading}
            onClick={() => runAction(openCustomerPortal)}
          >
            Manage Subscription
          </button>
          </>
        ) : !user ? (
          <>
            <p style={optionNote}>
              You need an account first, so we know whose words to unlock. After that you'll come back here to pay.
            </p>
            <button style={primaryBtn} disabled={loading} onClick={() => navigate("/auth?mode=signup&redirect=/billing")}>
              Create account to upgrade
            </button>
            <button style={secondaryBtn} disabled={loading} onClick={() => navigate("/auth?redirect=/billing")}>
              I already have an account
            </button>
          </>
        ) : (
          <>
            <label style={waiverBox}>
              <input
                type="checkbox"
                checked={waiverAccepted}
                onChange={(e) => setWaiverAccepted(e.target.checked)}
                style={{ width: 20, height: 20, marginTop: 2, flexShrink: 0 }}
              />
              <span>
                I want Premium to start straight away. I understand that I lose my 14-day right to
                cancel once it starts, so the fee is non-refundable. I agree to the{" "}
                <Link to="/terms" style={inlineLink}>Terms</Link> and{" "}
                <Link to="/refunds" style={inlineLink}>Refund policy</Link>.
              </span>
            </label>

            <button
              style={payDisabled ? { ...primaryBtn, ...disabledBtn } : primaryBtn}
              disabled={payDisabled}
              onClick={() => runAction(() => startCheckout({ autoRenew: true, waiverAccepted }))}
            >
              Subscribe – renews every year
            </button>
            <p style={optionNote}>£75 now, then £75 each year until you cancel.</p>

            <button
              style={payDisabled ? { ...secondaryBtn, ...disabledBtn } : secondaryBtn}
              disabled={payDisabled}
              onClick={() => runAction(() => startCheckout({ autoRenew: false, waiverAccepted }))}
            >
              Pay for 1 year only
            </button>
            <p style={optionNote}>£75 once. Access ends after a year unless you pay again.</p>

            {hasStripeCustomer && (
              <>
                <button style={linkBtn} disabled={loading || actionLoading} onClick={refreshAccess}>
                  Already paid? Refresh my access
                </button>
                <button style={linkBtn} disabled={loading || actionLoading} onClick={() => runAction(openCustomerPortal)}>
                  View past payments and invoices
                </button>
              </>
            )}
          </>
        )}

        <p style={smallNote}>
          Secure payment via Stripe.
        </p>
      </div>

      <div style={{ marginTop: 30 }}>
        <Link to="/" style={backLink}>
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

const pageContainer = {
  padding: 20,
  maxWidth: 600,
  margin: "0 auto",
  color: "white",
};

const title = {
  fontSize: 32,
  marginBottom: 10,
  color: "white",
};

const subtitle = {
  fontSize: 18,
  opacity: 0.9,
  color: "white",
};

const card = {
  marginTop: 20,
  padding: 20,
  borderRadius: 12,
  background: "white",
  color: "#222",
  border: "1px solid #ddd",
  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
};

const planTitle = {
  fontSize: 24,
  marginBottom: 6,
};

const price = {
  fontSize: 22,
  color: "#28a745",
  marginBottom: 10,
};

const featureList = {
  fontSize: 16,
  paddingLeft: 20,
  lineHeight: 1.6,
};

const primaryBtn = {
  marginTop: 10,
  padding: "12px 20px",
  fontSize: 18,
  borderRadius: 8,
  border: "none",
  background: "#28a745",
  color: "white",
  cursor: "pointer",
  width: "100%",
};

const secondaryBtn = {
  ...primaryBtn,
  marginTop: 16,
  background: "white",
  color: "#28a745",
  border: "2px solid #28a745",
};

const waiverBox = {
  display: "flex",
  gap: 10,
  alignItems: "flex-start",
  margin: "6px 0 4px",
  padding: "12px 14px",
  borderRadius: 8,
  background: "#f4f8f4",
  border: "1px solid #cfe3cf",
  fontSize: 14,
  lineHeight: 1.5,
  color: "#333",
  cursor: "pointer",
};

const inlineLink = { color: "#1a6fd1" };

const disabledBtn = { opacity: 0.5, cursor: "not-allowed" };

const linkBtn = {
  display: "block",
  margin: "14px auto 0",
  background: "none",
  border: "none",
  color: "#1a6fd1",
  textDecoration: "underline",
  fontSize: 14,
  cursor: "pointer",
};

const optionNote = {
  margin: "6px 0 0",
  fontSize: 14,
  color: "#555",
  textAlign: "center",
};

const renewalNote = {
  fontSize: 15,
  color: "#333",
  margin: "6px 0 4px",
};

const smallNote = {
  marginTop: 10,
  fontSize: 13,
  opacity: 0.7,
};

const statusMessage = {
  marginTop: 16,
  padding: "10px 12px",
  borderRadius: 8,
  background: "rgba(255,255,255,0.12)",
  color: "white",
};

const backLink = {
  fontSize: 18,
  textDecoration: "none",
  color: "#4da3ff",
};
