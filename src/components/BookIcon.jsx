// src/components/BookIcon.jsx
// A small drawn book in the colour of a word type (verb, noun, adjective,
// adverb), so the icons match the word colours exactly on every device.
import React from "react";
import { wordColour } from "../styles/wordTypeColours";

// Used when the colour scheme is switched off (close to the old emoji books).
const OLD = { verb: "#3b82f6", noun: "#22c55e", adjective: "#a855f7", adverb: "#f97316" };

export default function BookIcon({ type, size = "1.1em", onDark = false, title, style }) {
  const cover = wordColour(type, OLD[type] || "#64748b", { onDark });
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      style={{ display: "inline-block", verticalAlign: "-0.18em", flexShrink: 0, ...style }}
    >
      {title && <title>{title}</title>}
      {/* pages */}
      <path d="M5.5 19.5a2 2 0 0 1 2-2H20v4H7.5a2 2 0 0 1-2-2z" fill="#f8fafc" />
      <path d="M8 19.1h11M8 20.3h11" stroke="#cbd5e1" strokeWidth="0.6" />
      {/* cover */}
      <path d="M7.5 2H19a1 1 0 0 1 1 1v14.5H7.5a2 2 0 0 0-2 2V4a2 2 0 0 1 2-2z" fill={cover} />
      {/* spine shadow */}
      <path d="M5.5 4a2 2 0 0 1 2-2h1v15.5h-1a2 2 0 0 0-2 2z" fill="#000" opacity="0.22" />
      {/* label on the cover */}
      <rect x="11" y="6" width="6.5" height="1.6" rx="0.8" fill="#fff" opacity="0.8" />
      <rect x="11" y="9" width="4.5" height="1.3" rx="0.65" fill="#fff" opacity="0.55" />
    </svg>
  );
}
