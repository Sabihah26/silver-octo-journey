// src/pages/VerbList.jsx
import React, { useState } from "react";
import { RegisterBadge, REGISTERS, getRegister } from "../utils/register";
import { wordColour } from "../styles/wordTypeColours";
import { Link, useParams } from "react-router-dom";
import useWordAccess from "../hooks/useWordAccess";
import WordLink from "../components/WordLink";
import FreeTierBanner from "../components/FreeTierBanner";
import { verbInCategory } from "../utils/verbCategory";

// ⭐ WEAK VERB HELPERS ⭐
const WEAK_LETTERS = ["و", "ي", "ا"];

function detectWeakType(root) {
  if (!root) return null;

  let letters = Array.isArray(root)
    ? root
    : typeof root === "string"
    ? root.replace(/\s+/g, "").split("")
    : null;

  if (!letters || letters.length !== 3) return null;

  if (WEAK_LETTERS.includes(letters[0])) return "fa";
  if (WEAK_LETTERS.includes(letters[1])) return "ain";
  if (WEAK_LETTERS.includes(letters[2])) return "lam";

  return null;
}

function getWeakColor(type) {
  if (type === "fa") return "#ef4444";
  if (type === "ain") return "#f59e0b";
  if (type === "lam") return "#3b82f6";
  return "#6b7280";
}

function getWeakLabel(type) {
  if (type === "fa") return "Fa";
  if (type === "ain") return "Ain";
  if (type === "lam") return "Lam";
  return null;
}

export default function VerbList() {
  const { allVerbs: verbs } = useWordAccess();
  const [query, setQuery] = useState("");
  const [register, setRegister] = useState("all");

  // ⭐ NEW — read category from URL
  const { category } = useParams();

  // ⭐ FIXED — correct category filtering logic
  const categoryFiltered = category
    ? verbs.filter((v) => verbInCategory(v, category))
    : verbs;

  // ⭐ EXISTING — search filter (applied after category filter)
  const filtered = categoryFiltered.filter((v) => {
    if (register !== "all" && getRegister(v) !== register) return false;
    const q = query.toLowerCase();

    return (
      (v.arabic?.past && v.arabic.past.toLowerCase().includes(q)) ||
      (v.english?.simple && v.english.simple.toLowerCase().includes(q)) ||
      (v.english?.detailed && v.english.detailed.toLowerCase().includes(q)) ||
      (v.transliteration?.past && v.transliteration.past.toLowerCase().includes(q)) ||
      (v.root && v.root.toLowerCase().includes(q)) ||
      (v.form && v.form.toLowerCase().includes(q))
    );
  });
  // ⭐ SORT VERBS BY ID NUMBER (V1, V2, V3, V4...)
  const sorted = [...filtered].sort((a, b) => {
    const aNum = parseInt(String(a.id).match(/\d+/)?.[0] || 0);
    const bNum = parseInt(String(b.id).match(/\d+/)?.[0] || 0);

    return aNum - bNum;
  });
  return (
    <div style={styles.page}>
      {/* ⭐ NEW — dynamic title */}
      <h1 style={styles.title}>
        {category ? `Verbs · ${category === "state" ? "feelings & states" : category}` : "Verbs"}
      </h1>

      <FreeTierBanner type="verb" />

      {/* ⭐ NEW — back buttons */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        {category && (
          <Link
            to="/verbs/categories"
            style={{
              color: "white",
              textDecoration: "underline",
              fontSize: "16px",
              marginRight: "20px",
            }}
          >
            ← Back to Verb Categories
          </Link>
        )}

        <Link
          to="/verbs"
          style={{
            color: "white",
            textDecoration: "underline",
            fontSize: "16px",
          }}
        >
          ← Back to All Verbs
        </Link>
      </div>

      <input
        type="text"
        placeholder="Search verbs..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={styles.search}
      />

      <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginBottom: 20 }}>
        {[["all", "All"], ...Object.entries(REGISTERS).map(([k, r]) => [k, r.label])].map(([k, label]) => (
          <button
            key={k}
            onClick={() => setRegister(k)}
            style={{
              padding: "6px 14px",
              borderRadius: 999,
              border: "1px solid #ccc",
              background: register === k ? "#0A1A3A" : "white",
              color: register === k ? "white" : "#0A1A3A",
              fontSize: 15,
              cursor: "pointer",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div style={{ marginBottom: "25px", textAlign: "center" }}>
        <Link
          to="/forms"
          style={{
            display: "inline-block",
            background: "#0A1A3A",
            color: "white",
            padding: "12px 20px",
            borderRadius: "10px",
            textDecoration: "none",
            fontSize: "18px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            transition: "0.2s",
          }}
        >
          📙 Browse Verbs by Form (I–X)
        </Link>
      </div>

      <div style={styles.grid}>
        {sorted.map((v) => {
          const weakType = detectWeakType(v.root);
          const weakLabel = getWeakLabel(weakType);
          const weakColor = getWeakColor(weakType);

          return (
            <WordLink type="verb" id={v.id} key={v.id} to={`/verb/${v.id}`} style={styles.card}>
              {/* ID */}
              <div style={styles.id}>{v.id}</div>

              {/* Arabic verb */}
              <div style={{ ...styles.arabic, color: wordColour("verb", styles.arabic.color) }}>{v.arabic?.past}</div>

              {/* English meaning */}
              <div style={styles.english}>
                {v.english?.simple || v.english?.detailed || ""}
              </div>

              {/* Root */}
              <div style={{ fontSize: "28px", fontWeight: "700", marginBottom: "8px" }}>
                {v.root}
              </div>

              <div style={{ marginBottom: "8px" }}>
                <RegisterBadge verb={v} size={14} />
              </div>

              {/* Form */}
              <div style={{ fontSize: "18px", marginBottom: "6px" }}>
                <strong>Form:</strong> {v.form}
              </div>

              {/* Translit */}
              <div style={{ fontSize: "18px", marginBottom: "6px" }}>
                <strong>Translit:</strong> {v.transliteration?.past}
              </div>

              {/* Weak verb badge */}
              {weakLabel && (
                <div
                  style={{
                    marginTop: 6,
                    fontSize: 16,
                    fontWeight: 700,
                    color: weakColor,
                  }}
                >
                  Weak Verb · {weakLabel}
                </div>
              )}
            </WordLink>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "20px",
    background: "#07112B",
    minHeight: "100vh",
    color: "white",
  },
  title: {
    fontSize: "40px",
    textAlign: "center",
    marginBottom: "20px",
    fontWeight: "600",
  },
  search: {
    width: "100%",
    maxWidth: "500px",
    padding: "12px 16px",
    fontSize: "18px",
    borderRadius: "10px",
    border: "none",
    margin: "0 auto 20px auto",
    display: "block",
    outline: "none",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    justifyContent: "center",
    maxWidth: "1800px",
    margin: "0 auto",
    gap: "54px",
  },
  card: {
    background: "white",
    color: "#06225a",
    padding: "14px",
    borderRadius: "14px",
    width: "260px",
    textAlign: "center",
    textDecoration: "none",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    minHeight: "260px",
  },
  id: {
    fontSize: "16px",
    opacity: 0.7,
    marginBottom: "6px",
  },
  arabic: {
    fontSize: "40px",
    fontWeight: "bold",
    marginBottom: "6px",
  },
  english: {
    fontSize: "20px",
    opacity: 0.9,
    marginBottom: "10px",
  },
};
