// src/pages/NounList.jsx
import React, { useState, useMemo } from "react";
import { wordColour } from "../styles/wordTypeColours";
import { Link, useParams } from "react-router-dom";
import useWordAccess from "../hooks/useWordAccess";
import WordLink from "../components/WordLink";
import FreeTierBanner from "../components/FreeTierBanner";

export default function NounList() {
  const { allNouns: nouns } = useWordAccess();
  const [query, setQuery] = useState("");

  const { category, topic } = useParams();

  const filteredByCategoryTopic = useMemo(() => {
    return nouns.filter((n) => {
      const matchCategory = category ? n.category === category : true;
      const matchTopic = topic ? n.topics?.includes(topic) : true;
      return matchCategory && matchTopic;
    });
  }, [category, topic]);

  const filtered = filteredByCategoryTopic.filter((n) => {
    const q = query.toLowerCase();
    return (
      n.arabic.toLowerCase().includes(q) ||
      n.english.toLowerCase().includes(q) ||
      (n.transliteration && n.transliteration.toLowerCase().includes(q))
    );
  });

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>
        {topic
          ? `${category} → ${topic}`
          : category
          ? `${category.charAt(0).toUpperCase() + category.slice(1)}`
          : "Nouns"}
      </h1>

      {category && (
        <div style={{ textAlign: "center", marginBottom: 16 }}>
          <Link
            to={topic ? `/nouns/category/${category}` : `/nouns/category/${category}/topics`}
            style={{ color: "#93c5fd", textDecoration: "underline", fontSize: "16px" }}
          >
            {topic ? `← All ${category}` : "Browse by topic →"}
          </Link>
        </div>
      )}

      <FreeTierBanner type="noun" />

      <input
        type="text"
        placeholder="Search nouns..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={styles.search}
      />

      <div style={styles.grid}>
        {filtered.map((n) => (
          <WordLink type="noun" id={n.id}
            key={`${n.id}-${n.arabic}`}
            to={`/noun/${n.id}`}
            style={styles.card}
          >
            <div style={styles.id}>{n.id}</div>
            <div style={{ ...styles.arabic, color: wordColour("noun", styles.arabic.color) }}>{n.arabic}</div>
            <div style={styles.english}>{n.english}</div>
          </WordLink>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "20px",
    background: "#12306B",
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
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px",
    justifyContent: "center",
  },

  card: {
    background: "white",
    color: "#0a2356",
    padding: "15px",
    borderRadius: "14px",
    textAlign: "center",
    textDecoration: "none",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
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
    opacity: 0.8,
  },
};
