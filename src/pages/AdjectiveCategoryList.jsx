import React from "react";
import { useParams, Link } from "react-router-dom";
import useWordAccess from "../hooks/useWordAccess";
import WordLink from "../components/WordLink";
import { wordColour } from "../styles/wordTypeColours";
import FreeTierBanner from "../components/FreeTierBanner";

export default function AdjectiveCategoryList() {
  const { allAdjectives: adjectives } = useWordAccess();
  const { category } = useParams();

  const filtered = adjectives
    .filter((a) => a.category === category)
    .sort((a, b) => {
      const aNum = parseInt(a.id.replace(/\D/g, "")) || 0;
      const bNum = parseInt(b.id.replace(/\D/g, "")) || 0;

      return aNum - bNum;
    });

  return (
    <div style={{ padding: 20, textAlign: "center" }}>
      <h1 style={{ fontSize: 27, marginBottom: 20, color: "#e7ebf3" }}>
        {category
          .split("-")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(" & ")}{" "}
        Adjectives
      </h1>

      <FreeTierBanner type="adjective" />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, auto)",
          gap: 20,
          justifyContent: "center",
          justifyItems: "center",
        }}
      >
        {filtered.map((adj) => (
          <WordLink type="adjective" id={adj.id}
            key={adj.id}
            to={`/adjectives/${adj.id}`}
            style={{
              background: "white",
              padding: 10,
              width: 180,
              borderRadius: 12,
              textDecoration: "none",
              color: "#0A1A3A",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: "700",
                color: "#64748b",
                marginBottom: 4,
              }}
            >
              {adj.id}
            </div>

            <h2
              style={{
                fontSize: 35,
                marginBottom: 2,
                marginTop: 0,
                color: wordColour("adjective"),
              }}
            >
              {adj.ar}
            </h2>

            <p
              style={{
                fontSize: 16,
                color: "#64748b",
                marginTop: 0,
                marginBottom: 4,
              }}
            >
              {adj.tr}
            </p>

            <p
              style={{
                fontSize: 18,
                color: "#334155",
                marginTop: 0,
                marginBottom: 0,
              }}
            >
              {adj.en}
            </p>
          </WordLink>
        ))}
      </div>

      <div style={{ marginTop: 20 }}>
        <Link
          to="/adjectives/category"
          style={{
            fontSize: 20,
            color: "#8cb9e5",
            textDecoration: "none",
          }}
        >
          ← Back to Categories
        </Link>
      </div>
    </div>
  );
}