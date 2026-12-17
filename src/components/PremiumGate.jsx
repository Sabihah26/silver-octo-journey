// src/components/PremiumGate.jsx
// Route wrapper for word detail pages: free words render as usual, locked
// words show an upgrade card instead.
import React from "react";
import { Link, Outlet, useParams } from "react-router-dom";
import useWordAccess from "../hooks/useWordAccess";
import { FREE_LIMIT } from "../data/access";
import { findWord, wordBasics } from "../utils/seo";

const LABELS = {
  verb: { plural: "verbs", list: "/verbs" },
  noun: { plural: "nouns", list: "/nouns/categories" },
  adjective: { plural: "adjectives", list: "/adjectives/category" },
  adverb: { plural: "adverbs", list: "/adverbs" },
};

export default function PremiumGate({ type }) {
  const { id } = useParams();
  const { isLocked, loading } = useWordAccess();

  if (!isLocked(type, id)) return <Outlet />;
  if (loading) return <p style={styles.checking}>Checking your access…</p>;

  const label = LABELS[type];
  // The word itself, its meaning and root stay visible (for learners and
  // search engines); everything else on the page is Premium.
  const word = wordBasics(type, findWord(type, id));
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {word?.arabic && (
          <div style={styles.preview}>
            <h1 style={styles.arabic} lang="ar" dir="rtl">{word.arabic}</h1>
            <p style={styles.tr}>
              {word.tr}{word.present ? ` – ${word.present}` : ""}
            </p>
            <p style={styles.meaning}>{word.english}</p>
            <p style={styles.facts}>
              {[word.form, word.root && <>Root <span lang="ar">{word.root}</span></>, word.plural && <>Plural <span lang="ar">{word.plural}</span></>]
                .filter(Boolean)
                .map((f, i) => <span key={i}>{i > 0 && " · "}{f}</span>)}
            </p>
          </div>
        )}
        <div style={styles.icon}>🔒</div>
        <h2 style={styles.title}>
          {word?.arabic ? "The full entry is part of Premium" : "This word is part of Premium"}
        </h2>
        <p style={styles.text}>
          {word?.arabic && "Example sentences, all forms and Qur'an examples are in Premium. "}
          The free tier includes {FREE_LIMIT} {label.plural}. Upgrade to unlock
          every {type}, with all conjugations, flashcards and quizzes.
        </p>
        <Link to="/billing" style={styles.primary}>Unlock everything</Link>
        <Link to={label.list} style={styles.secondary}>Back to free {label.plural}</Link>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 16px" },
  checking: { textAlign: "center", marginTop: 60, color: "#9ca3af" },
  card: {
    maxWidth: 440, width: "100%", textAlign: "center", padding: "32px 24px",
    borderRadius: 20, background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.2)", color: "white",
  },
  preview: { paddingBottom: 18, marginBottom: 18, borderBottom: "1px solid rgba(255,255,255,0.2)" },
  arabic: { fontSize: 44, margin: "0 0 4px", fontFamily: "'Noto Naskh Arabic', serif", fontWeight: 600 },
  tr: { fontSize: 17, fontStyle: "italic", opacity: 0.8, margin: "0 0 8px" },
  meaning: { fontSize: 19, margin: "0 0 8px" },
  facts: { fontSize: 15, opacity: 0.75, margin: 0 },
  icon: { fontSize: 52, marginBottom: 8 },
  title: { fontSize: 24, margin: "0 0 10px" },
  text: { fontSize: 16, opacity: 0.85, lineHeight: 1.5, margin: "0 0 22px" },
  primary: {
    display: "block", padding: 12, borderRadius: 10, background: "#4CAF50",
    color: "white", textDecoration: "none", fontWeight: 600, marginBottom: 10,
  },
  secondary: {
    display: "block", padding: 10, borderRadius: 10, background: "rgba(255,255,255,0.15)",
    color: "white", textDecoration: "none",
  },
};
