import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { isSupabaseConfigured, supabase } from "../supabase";
import { usePremium } from "../context/PremiumContext";

// Plain-English versions of the Supabase errors learners are most likely to meet.
function errorText(error) {
  // The same code also covers "you can only request this after 45 seconds", which is already clear.
  if (error?.code === "over_email_send_rate_limit" && !/seconds/i.test(error.message)) {
    return "We can't send any more emails right now, so no link was sent. Please wait an hour and try again, or sign in with your password.";
  }
  if (error?.code === "email_address_not_authorized") {
    return "We can't send emails to this address at the moment, so no link was sent. Please contact us.";
  }
  return error.message;
}

export default function AuthPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, loading } = usePremium();
  // "update" = user arrived from a password-reset email and must choose a new password
  const requestedMode = searchParams.get("mode");
  const [mode, setMode] = useState(["update", "signup", "magic"].includes(requestedMode) ? requestedMode : "password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");
  const [submitting, setSubmitting] = useState(false);
  // Set when an account exists but its email was never confirmed (e.g. the original link was broken).
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const showMessage = (text, type = "info") => {
    setMessage(text);
    setMessageType(type);
  };
  const requestedRedirect = searchParams.get("redirect") || "/";
  let redirect = "/";
  try {
    const redirectUrl = new URL(requestedRedirect, window.location.origin);
    if (redirectUrl.origin === window.location.origin) {
      redirect = `${redirectUrl.pathname}${redirectUrl.search}${redirectUrl.hash}`;
    }
  } catch {
    redirect = "/";
  }

  // Email links that are expired or already used come back with the error in the URL
  // (e.g. #error_code=otp_expired). Show it instead of a blank sign-in form.
  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const query = new URLSearchParams(window.location.search);
    const code = params.get("error_code") || query.get("error_code");
    const description = params.get("error_description") || query.get("error_description");
    if (!code && !description) return;
    // Came from a sign-in link rather than a confirmation email: the form is already on "email link".
    if (query.get("mode") === "magic") {
      showMessage("That sign-in link has expired or was already used. Each link works only once, and only the newest one works. Enter your email to get a new link.", "error");
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
      return;
    }
    setNeedsConfirmation(true);
    showMessage(
      code === "otp_expired"
        ? "That email link has expired or was already used. Enter your email and press \"Resend confirmation email\"."
        : `${description || "That email link didn't work."} Enter your email and press "Resend confirmation email".`,
      "error"
    );
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
  }, []);

  // Once signed in (e.g. straight after clicking the confirmation link), go on to the page
  // that sent them here, such as /billing, instead of stopping on the account card.
  const hasRedirect = searchParams.has("redirect");
  useEffect(() => {
    if (user && hasRedirect && mode !== "update") navigate(redirect, { replace: true });
  }, [user, hasRedirect, mode, redirect, navigate]);

  const confirmRedirect =`${window.location.origin}/auth?redirect=${encodeURIComponent(redirect)}`;

  const resendConfirmation = async () => {
    if (!email) {
      showMessage("Enter your email address first.", "error");
      return;
    }
    setSubmitting(true);
    showMessage("");
    try {
      const { error } = await supabase.auth.resend({
        type: "signup",
        email,
        options: { emailRedirectTo: confirmRedirect },
      });
      if (error) throw error;
      showMessage("A new confirmation link is on its way. Check your inbox (and spam folder).", "success");
    } catch (error) {
      showMessage(errorText(error), "error");
    } finally {
      setSubmitting(false);
    }
  };

  const changeMode = (next) => {
    setMode(next);
    showMessage("");
    setNeedsConfirmation(false);
  };

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    showMessage("");
    setNeedsConfirmation(false);

    try {
      if (mode === "reset") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/auth?mode=update&redirect=${encodeURIComponent(redirect)}`,
        });
        if (error) throw error;
        showMessage("If an account exists for that email, a password reset link is on its way.", "success");
      } else if (mode === "update") {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        setPassword("");
        setMode("password");
        showMessage("Your password has been updated.", "success");
        navigate(redirect);
      } else if (mode === "magic") {
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: {
            // Come back to this page, not straight to the app, so an expired link can be explained.
            emailRedirectTo: `${window.location.origin}/auth?mode=magic&redirect=${encodeURIComponent(redirect)}`,
          },
        });
        if (error) throw error;
        showMessage("Check your email (including spam) for the sign-in link. Use the newest one: each link works only once.", "success");
      } else {
        const { data, error } = mode === "signup"
          ? await supabase.auth.signUp({
            email,
            password,
            options: {
              emailRedirectTo: confirmRedirect,
            },
          })
          : await supabase.auth.signInWithPassword({ email, password });
        if (error?.code === "email_not_confirmed") {
          setNeedsConfirmation(true);
          showMessage("This email is registered but hasn't been confirmed yet. Send yourself a new confirmation link below.", "error");
          return;
        }
        if (error?.code === "invalid_credentials") {
          // Accounts made with an email link have no password yet.
          showMessage("Wrong email or password. If you've only ever signed in with an email link, you have no password yet: use the email link, or \"Forgot your password?\" to set one.", "error");
          return;
        }
        if (error) throw error;
        if (mode === "signup") {
          // Supabase returns a user with no identities when the email is already registered.
          if (data?.user && data.user.identities?.length === 0) {
            showMessage("An account with this email already exists. Sign in or reset your password instead.", "error");
          } else if (data?.session) {
            navigate(redirect);
          } else {
            // Also covers emails that signed up before but never confirmed: Supabase sends a fresh link.
            setNeedsConfirmation(true);
            showMessage("Account created. Check your email (including spam) to confirm it, then sign in with this email and password.", "success");
          }
        } else {
          navigate(redirect);
        }
      }
    } catch (error) {
      showMessage(errorText(error), "error");
    } finally {
      setSubmitting(false);
    }
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      showMessage(error.message, "error");
      return;
    }
    showMessage("Signed out.", "success");
  };

  return (
    <div style={page}>
      <div style={card}>
        <h1 style={title}>
          {mode === "update"
            ? "Set a new password"
            : user
              ? "Account"
              : mode === "reset"
                ? "Reset password"
                : mode === "signup"
                  ? "Create account"
                  : mode === "magic"
                    ? "Sign in with email link"
                    : "Sign in"}
        </h1>

        {!isSupabaseConfigured ? (
          <p role="alert" style={messageStyle}>
            Sign-in is unavailable because Supabase is not configured for this deployment.
          </p>
        ) : mode === "update" ? (
          user ? (
            <form onSubmit={submit}>
              <label style={label}>New password</label>
              <input style={input} type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} minLength={6} required autoComplete="new-password" />
              <label style={showPasswordLabel}>
                <input type="checkbox" checked={showPassword} onChange={(event) => setShowPassword(event.target.checked)} /> Show password
              </label>
              <button style={primary} type="submit" disabled={submitting}>Update password</button>
            </form>
          ) : (
            <p>{loading ? "Checking your reset link..." : "This reset link is invalid or has expired. Request a new one."}</p>
          )
        ) : mode === "reset" && !user ? (
          <form onSubmit={submit}>
            <label style={label}>Email</label>
            <input style={input} type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" />
            <button style={primary} type="submit" disabled={submitting}>{submitting ? "Sending..." : "Send reset link"}</button>
            <button type="button" style={secondary} onClick={() => changeMode("password")}>Back to sign in</button>
          </form>
        ) : user ? (
          <>
            <p>{user.email}</p>
            <button style={primary} onClick={signOut}>Sign out</button>
            <button style={secondary} onClick={() => navigate(redirect)}>Continue</button>
          </>
        ) : (
          <form onSubmit={submit}>
            <div style={tabs}>
              <button type="button" aria-pressed={mode === "signup"} style={tab(mode === "signup")} onClick={() => changeMode("signup")}>
                <span style={tabHint}>New here?</span>
                Create account
              </button>
              <button type="button" aria-pressed={mode !== "signup"} style={tab(mode !== "signup")} onClick={() => changeMode("password")}>
                <span style={tabHint}>Already have an account?</span>
                Sign in
              </button>
            </div>

            <p style={intro}>
              {mode === "signup"
                ? "Enter your email and choose a password of at least 6 characters. We'll email you a link to confirm your account."
                : mode === "magic"
                  ? "No password needed: we'll email you a link that signs you in."
                  : "Enter the email and password you used to create your account."}
            </p>

            <label style={label}>Email</label>
            <input style={input} type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />

            {mode !== "magic" && (
              <>
                <label style={label}>Password</label>
                <input style={input} type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} minLength={6} required autoComplete={mode === "signup" ? "new-password" : "current-password"} />
                <label style={showPasswordLabel}>
                  <input type="checkbox" checked={showPassword} onChange={(event) => setShowPassword(event.target.checked)} /> Show password
                </label>
              </>
            )}

            <button style={primary} type="submit" disabled={!isSupabaseConfigured || submitting}>
              {submitting
                ? mode === "signup"
                  ? "Creating account..."
                  : mode === "magic"
                    ? "Sending link..."
                    : "Signing in..."
                : mode === "magic"
                  ? "Send sign-in link"
                  : mode === "signup"
                    ? "Create account"
                    : "Sign in"}
            </button>

            {mode === "password" && (
              <button type="button" style={linkBtn} onClick={() => changeMode("reset")}>
                Forgot your password?
              </button>
            )}

            {mode !== "signup" && (
              <button type="button" style={linkBtn} onClick={() => changeMode(mode === "magic" ? "password" : "magic")}>
                {mode === "magic" ? "Sign in with a password instead" : "Email me a sign-in link instead"}
              </button>
            )}

            {(mode === "signup" || needsConfirmation) && (
              <button type="button" style={needsConfirmation ? secondary : linkBtn} onClick={resendConfirmation} disabled={submitting}>
                {needsConfirmation ? "Resend confirmation email" : "Already signed up but never confirmed? Resend the link"}
              </button>
            )}
          </form>
        )}

        {message && (
          <p
            role={messageType === "error" ? "alert" : "status"}
            aria-live="polite"
            style={{
              ...messageStyle,
              color: messageType === "error" ? "#b42318" : "#205c30",
              background: messageType === "error" ? "#fef3f2" : "#ecfdf3",
              border: `1px solid ${messageType === "error" ? "#fecdca" : "#abefc6"}`,
              borderRadius: 6,
              padding: 10,
            }}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

const page = { minHeight: "70vh", display: "grid", placeItems: "center", padding: 20 };
const card = { width: "100%", maxWidth: 420, background: "white", color: "#222", borderRadius: 12, padding: 24, boxShadow: "0 4px 16px rgba(0,0,0,.2)" };
const title = { marginTop: 0 };
const tabs = { display: "flex", gap: 6, marginBottom: 16 };
const tab = (active) => ({ flex: 1, padding: "10px 8px", border: `2px solid ${active ? "#1e7e34" : "#ccc"}`, borderRadius: 8, cursor: "pointer", fontSize: 16, fontWeight: 700, background: active ? "#1e7e34" : "white", color: active ? "white" : "#333" });
const tabHint = { display: "block", fontSize: 12, fontWeight: 400, marginBottom: 2 };
const intro = { margin: "0 0 4px", fontSize: 14, lineHeight: 1.5, color: "#444" };
const label = { display: "block", marginTop: 12, marginBottom: 6, fontWeight: 600 };
const input = { width: "100%", boxSizing: "border-box", padding: 10, borderRadius: 6, border: "1px solid #bbb", fontSize: 16 };
const primary = { width: "100%", marginTop: 16, padding: 12, border: "none", borderRadius: 8, background: "#28a745", color: "white", fontSize: 16, cursor: "pointer" };
const secondary = { width: "100%", marginTop: 8, padding: 12, border: "1px solid #bbb", borderRadius: 8, background: "white", color: "#333", fontSize: 16, cursor: "pointer" };
const linkBtn = { display: "block", margin: "12px auto 0", background: "none", border: "none", color: "#1a6fd1", cursor: "pointer", fontSize: 14, textDecoration: "underline" };
const showPasswordLabel = { display: "flex", alignItems: "center", gap: 6, marginTop: 8, fontSize: 14, color: "#444", cursor: "pointer" };
const messageStyle ={ marginTop: 14, color: "#205c30" };
