// src/components/TopNav.jsx
import React from "react";
import BookIcon from "./BookIcon";
import { Link } from "react-router-dom";

export default function TopNav() {
  const navItem = {
    color: "white",
    textDecoration: "none",
    fontSize: "18px",
    padding: "8px 14px",
    borderRadius: "8px",
    background: "#0A1A3A",
    transition: "0.2s",
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        marginBottom: "25px",
        flexWrap: "wrap",
      }}
    >
      <Link to="/" style={navItem}>🏠 Home</Link>
      <Link to="/verbs/categories" style={{ ...navItem, fontWeight: "bold" }}><BookIcon type="verb" onDark /> Verbs</Link>
      <Link to="/nouns" style={navItem}><BookIcon type="noun" onDark /> Nouns</Link>
      <Link to="/adverbs" style={navItem}><BookIcon type="adverb" onDark /> Adverbs</Link>
    </div>
  );
}
