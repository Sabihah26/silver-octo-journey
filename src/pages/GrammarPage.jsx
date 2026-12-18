// src/pages/GrammarPage.jsx
import React from "react";
import { Link } from "react-router-dom";

import lessons from "../data/grammarLessons";

export default function GrammarPage() {
  const comingSoon = [
    "Nominal Sentences (الجملة الاسمية)",
    "Verbal Sentences (الجملة الفعلية)",
    "Definiteness (المعرفة والنكرة)",
  ];

  return (
    <div style={pageContainer}>
      <h1 style={title}>Grammar Lessons</h1>
      <p style={subtitle}>
        Short lessons on how Arabic verbs change, with tables and examples.
      </p>

      <div style={{ marginTop: 20 }}>
        <Link to="/forms" style={{ textDecoration: "none", color: "inherit" }}>
          <div style={card}>
            <h2 style={topicTitle}>Verb Forms (الأوزان)</h2>
            <p style={topicDesc}>Forms I–X with patterns, meanings and usage.</p>
          </div>
        </Link>
        {lessons.map((l) => (
          <Link
            key={l.slug}
            to={`/grammar/${l.slug}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div style={card}>
              <h2 style={topicTitle}>
                {l.title}{" "}
                <span dir="rtl" style={{ fontSize: 18, opacity: 0.75 }}>
                  {l.arabic}
                </span>
              </h2>
              <p style={topicDesc}>
                <strong>{l.level}</strong> · {l.summary}
              </p>
            </div>
          </Link>
        ))}
        {comingSoon.map((t) => (
          <div key={t} style={{ ...card, opacity: 0.55 }}>
            <h2 style={topicTitle}>{t}</h2>
            <p style={topicDesc}>Coming soon.</p>
          </div>
        ))}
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
  maxWidth: 700,
  margin: "0 auto",
};

const title = {
  fontSize: 32,
  marginBottom: 10,
};

const subtitle = {
  fontSize: 18,
  opacity: 0.8,
};

const card = {
  padding: 16,
  marginBottom: 12,
  borderRadius: 8,
  background: "#f8fffa",
  border: "1px solid #d6f5dd",
  color: "#1a1a1a",
};

const topicTitle = {
  fontSize: 22,
  marginBottom: 6,
};

const topicDesc = {
  fontSize: 16,
  opacity: 0.85,
};

const backLink = {
  fontSize: 18,
  textDecoration: "none",
  color: "#007bff",
};
