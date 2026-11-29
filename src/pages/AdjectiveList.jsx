// src/pages/AdjectiveList.jsx
import React, { useState } from "react";
import { wordColour } from "../styles/wordTypeColours";
import { Link } from "react-router-dom";
import useWordAccess from "../hooks/useWordAccess";
import FreeTierBanner from "../components/FreeTierBanner";

const CATEGORY_ICONS = {
  size: "🔵",
  appearance: "🌸",
  quality: "⭐",
  emotion: "❤️",
  colour: "🎨",
  personality: "🙂",
  "age-condition": "🕰️",
  "speed-time": "🏃",
  distance: "📏",
  "state-status": "🔒",
  "temperature-weather": "❄️",
  "shape-texture": "🟪",
  "number-order": "🔢",
  origin: "🌍",
  "operation-power": "⚙️",
};

const LABELS = {
  "age-condition": "Age & Condition",
  "speed-time": "Speed & Time",
  "state-status": "State & Status",
  "temperature-weather": "Temperature & Weather",
  "shape-texture": "Shape & Texture",
  "number-order": "Number & Order",
  origin: "Origin & Language",
  "operation-power": "Operation & Power",
};
const label = (s) => LABELS[s] || s.charAt(0).toUpperCase() + s.slice(1);

export default function AdjectiveList() {
  const { allAdjectives: adjectives, isLocked: isWordLocked } = useWordAccess();

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  // Category buttons come from the data, so a new category folder shows up by itself.
  const categories = [...new Set(adjectives.map((a) => a.category).filter(Boolean))];

  const speak = (text) => {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ar-SA";
    speechSynthesis.speak(utter);
  };

  const q = query.trim().toLowerCase();
  const filtered = adjectives.filter((a) => {
    const matchesSearch =
      !q ||
      (a.ar || "").includes(query.trim()) ||
      (a.tr || "").toLowerCase().includes(q) ||
      (a.en || "").toLowerCase().includes(q) ||
      (a.key || "").toLowerCase().includes(q);

    const matchesFilter = filter === "all" || a.category === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Adjectives</h1>

      <FreeTierBanner type="adjective" />

      {/* Search */}
      <input
        type="text"
        placeholder="Search adjectives (Arabic, transliteration or English)..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={styles.search}
      />

      {/* Category filter */}
      <div style={styles.categoryRow}>
        {["all", ...categories].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              ...styles.categoryButton,
              background: filter === cat ? "#1E3A8A" : "white",
              color: filter === cat ? "white" : "#0A1A3A",
            }}
          >
            <span style={{ fontSize: 20 }}>{cat === "all" ? "✨" : CATEGORY_ICONS[cat] || "•"}</span>
            <span style={{ marginLeft: 8 }}>{cat === "all" ? "All" : label(cat)}</span>
          </button>
        ))}
      </div>

      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <Link to="/adjectives/category" style={styles.browseLink}>
          Browse by category →
        </Link>
      </div>

      {/* Grid */}
      <div style={styles.grid}>
        {filtered.map((a) => {
          const isLocked = isWordLocked("adjective", a.id);

          return (
            <div key={a.id} style={styles.card}>
              <button
                onClick={() => speak(a.ar)}
                style={styles.audioButton}
                title="Play pronunciation"
              >
                🔊
              </button>

              {isLocked && <div style={styles.lockOverlay}>🔒 Premium</div>}

              <Link
                to={isLocked ? "/billing" : `/adjectives/${a.id}`}
                style={{
                  ...styles.cardLink,
                  filter: isLocked ? "blur(2px)" : "none",
                  opacity: isLocked ? 0.6 : 1,
                }}
              >
                <div style={styles.id}>{a.id}</div>
                <div style={{ ...styles.arabic, color: wordColour("adjective", styles.arabic.color) }}>{a.ar}</div>
                {a.tr && <div style={styles.translit}>{a.tr}</div>}
                <div style={styles.english}>{a.en}</div>
                {a.category && <div style={styles.categoryBadge}>{a.category}</div>}
              </Link>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p style={{ textAlign: "center", opacity: 0.8 }}>No adjectives match your search.</p>
      )}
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
    boxSizing: "border-box",
  },
  categoryRow: {
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    flexWrap: "wrap",
    marginBottom: "15px",
  },
  categoryButton: {
    padding: "10px 16px",
    borderRadius: "10px",
    border: "2px solid #1E3A8A",
    fontSize: "17px",
    display: "flex",
    alignItems: "center",
    cursor: "pointer",
    transition: "0.2s",
  },
  browseLink: {
    color: "#8cb9e5",
    fontSize: "17px",
    textDecoration: "none",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
    gap: "20px",
  },
  card: {
    position: "relative",
    background: "white",
    color: "#0A1A3A",
    padding: "20px",
    borderRadius: "14px",
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  },
  cardLink: {
    textDecoration: "none",
    color: "#0A1A3A",
    display: "block",
  },
  audioButton: {
    position: "absolute",
    top: "10px",
    right: "10px",
    border: "none",
    background: "transparent",
    fontSize: "20px",
    cursor: "pointer",
  },
  lockOverlay: {
    position: "absolute",
    top: "10px",
    left: "10px",
    fontSize: "13px",
    fontWeight: "bold",
    color: "#1E3A8A",
  },
  id: {
    fontSize: "13px",
    fontWeight: "700",
    color: "#64748b",
    marginBottom: "4px",
  },
  arabic: {
    fontSize: "34px",
    fontWeight: "bold",
    marginBottom: "4px",
  },
  translit: {
    fontSize: "16px",
    color: "#64748b",
    marginBottom: "4px",
  },
  english: {
    fontSize: "17px",
    marginBottom: "10px",
  },
  categoryBadge: {
    display: "inline-block",
    padding: "4px 10px",
    borderRadius: "8px",
    background: "#0A1A3A",
    color: "white",
    fontSize: "13px",
    textTransform: "capitalize",
  },
};
