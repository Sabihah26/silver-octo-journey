// src/pages/ContactPage.jsx
import React, { useState } from "react";
import { MESSAGE_LIMITS, OWNER_EMAIL, sendMessage } from "../utils/sendMessage";

export default function ContactPage() {
  // "website" is a honeypot: hidden from people, filled in by spam bots.
  const [form, setForm] = useState({ name: "", email: "", message: "", website: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setError("");
    setSending(true);
    try {
      await sendMessage({ kind: "contact", ...form });
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      style={{
        background: "#0A1A3A",
        minHeight: "100vh",
        padding: "40px 20px",
        color: "white",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div style={{ maxWidth: 700, width: "100%" }}>
        <h1
          style={{
            textAlign: "center",
            fontSize: 48,
            marginBottom: 10,
            color: "#f59e0b",
          }}
        >
          Contact Us
        </h1>

        <p
          style={{
            textAlign: "center",
            opacity: 0.8,
            fontSize: 22,
            marginBottom: 40,
          }}
        >
          We'd love to hear from you.
        </p>

        {submitted ? (
          <p style={{ fontSize: 22, color: "#f59e0b", textAlign: "center" }}>
            Thank you! Your message has been submitted.
          </p>
        ) : (
          <form onSubmit={handleSubmit} style={{ marginTop: 20 }}>
            <input
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              style={inputStyle}
              maxLength={MESSAGE_LIMITS.name}
              autoComplete="name"
              required
            />
            <input
              name="email"
              type="email"
              placeholder="Your email"
              value={form.email}
              onChange={handleChange}
              style={inputStyle}
              maxLength={MESSAGE_LIMITS.email}
              autoComplete="email"
              required
            />
            <textarea
              name="message"
              placeholder="Your message"
              value={form.message}
              onChange={handleChange}
              style={{ ...inputStyle, height: 120 }}
              maxLength={MESSAGE_LIMITS.message}
              required
            />
            <input
              name="website"
              value={form.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={honeypotStyle}
            />

            {error && (
              <p role="alert" style={errorStyle}>
                {error}
              </p>
            )}

            <button
              type="submit"
              style={{ ...buttonStyle, opacity: sending ? 0.6 : 1 }}
              disabled={sending}
            >
              {sending ? "Sending…" : "Send Message"}
            </button>
          </form>
        )}

        <p
          style={{
            textAlign: "center",
            opacity: 0.6,
            marginTop: 40,
            fontSize: 18,
          }}
        >
          Or email us directly at:
        </p>

        <p
          style={{
            textAlign: "center",
            fontSize: 26,
            fontWeight: 600,
          }}
        >
          <a href={`mailto:${OWNER_EMAIL}`} style={{ color: "#f59e0b" }}>
            {OWNER_EMAIL}
          </a>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  marginBottom: 15,
  borderRadius: 10,
  border: "none",
  fontSize: 18,
};

const errorStyle = {
  background: "rgba(239, 68, 68, 0.15)",
  border: "1px solid #ef4444",
  color: "#fecaca",
  padding: "10px 14px",
  borderRadius: 10,
  fontSize: 18,
  marginBottom: 10,
};

// Off-screen rather than display:none, which some bots skip.
const honeypotStyle = {
  position: "absolute",
  left: "-10000px",
  width: 1,
  height: 1,
  opacity: 0,
};

const buttonStyle = {
  background: "#f59e0b",
  color: "#0A1A3A",
  padding: "12px 20px",
  borderRadius: 20,
  border: "none",
  fontWeight: 600,
  fontSize: 20,
  cursor: "pointer",
  marginTop: 10,
};
