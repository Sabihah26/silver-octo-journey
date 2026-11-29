// src/components/HighlightedText.jsx
// Highlights a dictionary word inside an Arabic example sentence, whatever
// clitics are attached (وَ، بِـ، الـ، لِلـ … and pronoun endings).
import React from "react";
import { wordColour, wordTint } from "../styles/wordTypeColours";

const MARKS = /[ً-ْٰـ]/g;
export const bareArabic = (s) =>
  (s || "")
    .replace(MARKS, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/[^ء-ي ]/g, "");

const PREFIXES = ["", "و", "ف", "ب", "ل", "ك", "ال", "وال", "فال", "بال", "كال", "لل", "ولل"];
const SUFFIXES = ["", "ه", "ها", "هم", "هما", "هن", "ك", "كم", "كما", "ي", "نا", "ا"];

// The spellings to look for, built from all the word's forms.
export function wordBases(forms) {
  const set = new Set();
  for (const form of forms) {
    const w = bareArabic((form || "").split(" ")[0]);
    if (w.length < 2) continue;
    set.add(w);
    if (w.endsWith("ة")) set.add(w.slice(0, -1) + "ت"); // مَدْرَسَتِي
    if (w.endsWith("ان")) { set.add(w.slice(0, -1)); set.add(w.slice(0, -2) + "ين"); } // كِتَابَاهُ, كِتَابَيْنِ
    if (w.endsWith("ون")) set.add(w.slice(0, -2) + "ين"); // مُعَلِّمُونَ → مُعَلِّمِينَ
    if (w.endsWith("ا")) set.add(w.slice(0, -1)); // adverbs: سَرِيعًا → سريع
  }
  return set;
}

export function isWordToken(token, bases) {
  const t = bareArabic(token);
  for (const p of PREFIXES) {
    if (!t.startsWith(p)) continue;
    const rest = t.slice(p.length);
    for (const s of SUFFIXES) {
      if (!rest.endsWith(s)) continue;
      if (bases.has(rest.slice(0, rest.length - s.length))) return true;
    }
  }
  return false;
}

const defaultMark = { background: "#fde68a", color: "inherit" };

export default function HighlightedText({ text, bases, type }) {
  const style = {
    borderRadius: 4,
    padding: "0 3px",
    background: wordTint(type, defaultMark.background),
    color: wordColour(type, defaultMark.color),
    fontWeight: type ? 700 : undefined,
  };
  return (
    <>
      {String(text || "").split(/(\s+)/).map((p, i) =>
        /\S/.test(p) && isWordToken(p, bases) ? (
          <mark key={i} style={style}>{p}</mark>
        ) : (
          <React.Fragment key={i}>{p}</React.Fragment>
        )
      )}
    </>
  );
}
