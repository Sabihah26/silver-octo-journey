// src/styles/wordTypeColours.js
// Colour coding by word type (UK "Shape Coding" colours):
//   verbs blue, nouns red, adjectives green, adverbs brown.
//
// To switch the whole scheme off and go back to the old look, set this to false.
export const WORD_COLOURS_ON = true;

const COLOURS = {
  //            text on white      text on dark navy    soft background (highlights)
  verb:      { onLight: "#1d4ed8", onDark: "#60a5fa", tint: "#dbeafe" },
  noun:      { onLight: "#b91c1c", onDark: "#f87171", tint: "#fee2e2" },
  adjective: { onLight: "#15803d", onDark: "#4ade80", tint: "#dcfce7" },
  adverb:    { onLight: "#92400e", onDark: "#d4a373", tint: "#f5e6d3" },
};

// Text colour for a word of this type. Returns `fallback` when colours are off
// (or the type is unknown), so callers keep their old colour.
export function wordColour(type, fallback, { onDark = false } = {}) {
  const c = WORD_COLOURS_ON && COLOURS[type];
  if (!c) return fallback;
  return onDark ? c.onDark : c.onLight;
}

// Soft background used behind a highlighted word in example sentences.
export function wordTint(type, fallback) {
  const c = WORD_COLOURS_ON && COLOURS[type];
  return c ? c.tint : fallback;
}
