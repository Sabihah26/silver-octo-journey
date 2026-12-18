// src/pages/PhrasesPage.jsx
import React from "react";
import { Link, useParams } from "react-router-dom";
import categories from "../data/phrases";

const arFont = { fontFamily: "'Amiri', 'Scheherazade New', serif" };

export default function PhrasesPage() {
  const { slug } = useParams();
  if (slug) return <PhraseCategory slug={slug} />;

  return (
    <div style={wrap}>
      <h1 style={{ fontSize: 32, marginBottom: 10 }}>Everyday Phrases</h1>
      <p style={{ fontSize: 18, opacity: 0.8 }}>
        Useful Arabic expressions for real situations, with transliteration, replies and notes.
      </p>
      <div style={{ marginTop: 20 }}>
        {categories.map((c) => (
          <Link key={c.slug} to={`/phrases/${c.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
            <div style={card}>
              <h2 style={{ fontSize: 22, margin: "0 0 6px" }}>
                {c.title}{" "}
                <span dir="rtl" style={{ ...arFont, fontSize: 20, opacity: 0.75 }}>{c.arabic}</span>
              </h2>
              <p style={{ margin: 0, opacity: 0.85 }}>
                {c.summary} · {c.phrases.length} phrases
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function PhraseCategory({ slug }) {
  const idx = categories.findIndex((c) => c.slug === slug);
  const cat = categories[idx];
  if (!cat) {
    return (
      <div style={wrap}>
        <h1>Category not found</h1>
        <Link to="/phrases" style={link}>← All phrases</Link>
      </div>
    );
  }
  const prev = categories[idx - 1];
  const next = categories[idx + 1];

  return (
    <div style={wrap}>
      <Link to="/phrases" style={link}>← All phrases</Link>
      <h1 style={{ marginBottom: 4 }}>{cat.title}</h1>
      <div dir="rtl" style={{ ...arFont, fontSize: 28, color: "#1061e4" }}>{cat.arabic}</div>
      <p style={{ opacity: 0.85 }}>{cat.summary}</p>

      {cat.phrases.map((p, i) => (
        <div key={i} style={card}>
          <div dir="rtl" style={{ ...arFont, fontSize: 28, lineHeight: 1.6 }}>{p.ar}</div>
          <div style={{ fontStyle: "italic", color: "#555" }}>{p.tr}</div>
          <div style={{ fontSize: 17, marginTop: 4 }}>{p.en}</div>
          {p.reply && (
            <div style={replyBox}>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#1a7f37" }}>Reply: </span>
              <span dir="rtl" style={{ ...arFont, fontSize: 22 }}>{p.reply.ar}</span>
              <div style={{ fontStyle: "italic", color: "#555" }}>{p.reply.tr}</div>
              <div>{p.reply.en}</div>
            </div>
          )}
          {p.note && <div style={{ marginTop: 8, fontSize: 15, color: "#444" }}>💡 {p.note}</div>}
        </div>
      ))}

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
        {prev ? <Link to={`/phrases/${prev.slug}`} style={link}>← {prev.title}</Link> : <span />}
        {next ? <Link to={`/phrases/${next.slug}`} style={link}>{next.title} →</Link> : <span />}
      </div>
    </div>
  );
}

const wrap = { padding: 20, maxWidth: 760, margin: "0 auto" };
const card = {
  padding: 16,
  marginBottom: 12,
  borderRadius: 8,
  background: "#f8fbff",
  border: "1px solid #d6e4f5",
  color: "#1a1a1a",
};
const replyBox = {
  marginTop: 10,
  padding: "8px 12px",
  borderRadius: 6,
  background: "#eefaf1",
  border: "1px solid #cdeed6",
  color: "#1a1a1a",
};
const link = { fontSize: 17, textDecoration: "none", color: "#007bff" };
