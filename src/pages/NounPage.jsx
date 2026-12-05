// src/pages/NounPage.jsx
import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import nouns from "../data/nouns";
import verbs from "../data/verbs";
import adjectives from "../data/adjectives";
import adverbs from "../data/Adverbs";
import QuranExampleCards from "../components/QuranExampleCards";
import WordLink from "../components/WordLink";
import HighlightedText, { bareArabic, wordBases } from "../components/HighlightedText";
import { wordColour } from "../styles/wordTypeColours";

// ⭐ FONT SYSTEM — all font sizes controlled here
const FONT = {
  arabicMain: "48px",
  arabicNumber: "38px",
  arabicExample: "30px",
  rootArabic: "28px",
  englishMain: "26px",
  englishInfo: "18px",
  englishExample: "18px",
  notes: "19px",
  sectionTitle: "26px",
  numberLabel: "15px",
  backLink: "18px",
  levelBtn: "16px",
};

// ---------- helpers ----------
const MARKS = /[ً-ْٰـ]/g;
const bare = bareArabic;

// Roots are written like "ك-ت-ب"; compare letters only, all hamza shapes as ء.
const rootKey = (r) =>
  typeof r === "string" ? r.replace(MARKS, "").replace(/[أإآؤئ]/g, "ء").replace(/[^ء-ي]/g, "") : "";

const nounBases = (noun) => wordBases([noun.arabic, noun.singular, noun.dual, noun.plural]);

const PLURAL_TYPE = {
  broken: (n) =>
    n.pluralPattern && n.pluralPattern !== "irregular"
      ? <>Broken plural · pattern <span style={styles.patternAr}>{n.pluralPattern}</span></>
      : "Broken plural (irregular)",
  "sound feminine": () => <>Sound feminine plural <span style={styles.patternAr}>ـَات</span></>,
  "sound masculine": () => <>Sound masculine plural <span style={styles.patternAr}>ـُونَ / ـِينَ</span></>,
  collective: (n) => <>Collective noun: <span style={styles.patternAr}>{n.singular}</span> is one item</>,
};

const LINK_FOR = {
  verb: (w) => `/verb/${w.id}`,
  noun: (w) => `/noun/${w.id}`,
  adjective: (w) => `/adjectives/${w.id}`,
  adverb: (w) => `/adverbs/${w.id}`,
};

function relatedWords(noun) {
  const key = rootKey(noun.root);
  if (key.length < 3) return [];
  const seen = new Set([bare(noun.arabic)]);
  const out = [];
  const add = (type, w, ar, en) => {
    const k = bare(ar);
    if (!ar || seen.has(k)) return; // skip duplicates (some verbs have more than one entry)
    seen.add(k);
    out.push({ type, id: w.id, ar, en, to: LINK_FOR[type](w) });
  };
  for (const v of verbs) if (rootKey(v.root) === key) add("verb", v, v.arabic?.past || v.past, v.english?.simple);
  for (const n of nouns) if (n.id !== noun.id && rootKey(n.root) === key) add("noun", n, n.arabic, n.english);
  for (const a of adjectives) if (rootKey(a.root) === key) add("adjective", a, a.ar, a.en);
  for (const d of adverbs) if (rootKey(d.root) === key) add("adverb", d, d.arabic, d.english);
  return out;
}

const idNum = (n) => Number(String(n.id).replace(/\D/g, "")) || 0;

const speak = (text) => {
  if (!text) return;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ar-SA";
  speechSynthesis.speak(utter);
};

function AudioButton({ text, size = 30, label = "Play pronunciation" }) {
  return (
    <button
      onClick={() => speak(text)}
      style={{ ...styles.audioBtn, fontSize: size }}
      title={label}
      aria-label={label}
    >
      🔊
    </button>
  );
}

export default function NounPage() {
  const { id } = useParams();
  const noun = nouns.find((n) => n.id === id);
  const [level, setLevel] = useState("beginner");

  if (!noun) {
    return (
      <div style={styles.page}>
        <h1>Noun not found</h1>
        <Link to="/nouns" style={styles.backLink}>Back to Noun List</Link>
      </div>
    );
  }

  const levels = ["beginner", "medium", "advanced"].filter((l) => noun.examples?.[l]?.length);
  const activeLevel = levels.includes(level) ? level : levels[0];
  const examples = noun.examples?.[activeLevel] || [];
  const bases = nounBases(noun);
  const related = relatedWords(noun);

  const sameCategory = nouns
    .filter((n) => n.category === noun.category)
    .sort((a, b) => idNum(a) - idNum(b));
  const pos = sameCategory.findIndex((n) => n.id === noun.id);
  const prev = pos > 0 ? sameCategory[pos - 1] : null;
  const next = pos >= 0 && pos < sameCategory.length - 1 ? sameCategory[pos + 1] : null;

  const sunLetter = noun.definiteTr && !noun.definiteTr.startsWith("al-");
  const hasDual = typeof noun.dual === "string" && noun.dual.trim() !== "";
  const typeText = PLURAL_TYPE[noun.pluralType];

  return (
    <div style={styles.page}>
      {noun.category && (
        <div style={{ textAlign: "center", marginBottom: 10 }}>
          <Link to={`/nouns/category/${noun.category}`} style={styles.backLink}>
            ← Back to {noun.category}
          </Link>
        </div>
      )}

      {/* HEADER */}
      <div style={styles.headerCard}>
        <div style={styles.headerGrid}>
          {/* Word */}
          <div style={styles.headerCol}>
            <div style={styles.wordRow}>
              <h1 style={{ ...styles.arabic, color: wordColour("noun", styles.arabic.color) }} lang="ar" dir="rtl">{noun.arabic}</h1>
              <AudioButton text={noun.arabic} size={34} />
            </div>
            {noun.transliteration && <p style={styles.translit}>{noun.transliteration}</p>}
            <p style={styles.english}>{noun.english}</p>
          </div>

          {/* Facts */}
          <div style={styles.headerCol}>
            {noun.root && (
              <p style={styles.info}>
                <span style={styles.infoLabel}>Root</span>{" "}
                <span style={styles.rootArabic} lang="ar">{noun.root}</span>
              </p>
            )}
            {noun.masdarOf?.verb && (
              <p style={styles.info}>
                <span style={styles.infoLabel}>Masdar of</span>{" "}
                {noun.masdarOf.id ? (
                  <Link to={`/verb/${noun.masdarOf.id}`} lang="ar" style={{ color: "inherit" }}>
                    {noun.masdarOf.verb}
                  </Link>
                ) : (
                  <span lang="ar">{noun.masdarOf.verb}</span>
                )}{" "}
                <em>{noun.masdarOf.tr}</em>
                {noun.masdarOf.en && <span> ({noun.masdarOf.en})</span>}
              </p>
            )}
            {noun.gender && (
              <p style={styles.info}>
                <span style={styles.infoLabel}>Gender</span>{" "}
                <span style={noun.gender === "m" ? styles.genderM : styles.genderF}>
                  {noun.gender === "m" ? "Masculine" : "Feminine"}
                </span>
              </p>
            )}
            {noun.definite && (
              <div style={styles.definiteBox}>
                <div>
                  <span style={styles.infoLabel}>With “the”</span>{" "}
                  <span style={styles.definiteAr} lang="ar">{noun.definite}</span>{" "}
                  <span style={styles.definiteTr}>{noun.definiteTr}</span>
                  <AudioButton text={noun.definite} size={22} label="Play with the article" />
                </div>
                {sunLetter && (
                  <div style={styles.smallNote}>
                    Sun letter: the ل of ال isn't pronounced, and the first letter is doubled.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Category and topic chips */}
        {(noun.category || noun.topics?.length > 0) && (
          <div style={styles.chipRow}>
            {noun.category && (
              <Link to={`/nouns/category/${noun.category}`} style={styles.chipCategory}>
                {noun.category}
              </Link>
            )}
            {(noun.topics || []).filter((t) => t !== noun.category).map((t) => (
              <Link
                key={t}
                to={`/nouns/category/${noun.category}/topic/${encodeURIComponent(t)}`}
                style={styles.chip}
              >
                {t}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* NUMBER FORMS */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Number Forms</h2>
        <div style={styles.numberRow}>
          <div style={styles.numberCard}>
            <div style={styles.numberArabic} lang="ar">{noun.singular || noun.arabic}</div>
            {noun.singularTr && <div style={styles.numberTr}>{noun.singularTr}</div>}
            <AudioButton text={noun.singular || noun.arabic} size={26} />
            <div style={styles.numberLabel}>Singular</div>
          </div>

          {hasDual && (
            <div style={styles.numberCard}>
              <div style={styles.numberArabic} lang="ar">{noun.dual}</div>
              {noun.dualTr && <div style={styles.numberTr}>{noun.dualTr}</div>}
              <AudioButton text={noun.dual} size={26} />
              <div style={styles.numberLabel}>Dual</div>
            </div>
          )}

          {noun.plural && (
            <div style={styles.numberCard}>
              <div style={styles.numberArabic} lang="ar">{noun.plural}</div>
              {noun.pluralTr && <div style={styles.numberTr}>{noun.pluralTr}</div>}
              <AudioButton text={noun.plural} size={26} />
              <div style={styles.numberLabel}>Plural</div>
              {typeText && <div style={styles.pluralType}>{typeText(noun)}</div>}
            </div>
          )}
        </div>
        {(!hasDual || !noun.plural) && (
          <p style={styles.formsNote}>
            {noun.properNoun
              ? "A proper name (اِسْمُ عَلَمٍ): it is already definite, and has no dual or plural."
              : !hasDual && !noun.plural
              ? "No dual or plural in normal use: this is a mass or abstract noun."
              : !hasDual
              ? "No dual in normal use."
              : "No plural in normal use."}
          </p>
        )}
      </div>

      {/* NOTES */}
      {noun.notes && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Notes</h2>
          <div style={styles.notesCard}>{noun.notes}</div>
        </div>
      )}

      {/* EXAMPLES */}
      {levels.length > 0 && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Examples</h2>
          <div style={styles.levelRow}>
            {levels.map((l) => (
              <button
                key={l}
                onClick={() => setLevel(l)}
                style={l === activeLevel ? styles.levelActive : styles.levelBtn}
              >
                {l[0].toUpperCase() + l.slice(1)}
              </button>
            ))}
          </div>

          {examples.map((ex, i) => (
            <div key={i} style={styles.exampleGrid}>
              <div style={styles.exampleRight}>
                <p style={styles.exampleArabic} lang="ar">
                  <HighlightedText text={ex.ar} bases={bases} type="noun" />
                </p>
                <AudioButton text={ex.ar} size={24} label="Play example" />
              </div>
              <div style={styles.exampleLeft}>
                {ex.tr && <p style={styles.exampleTranslit}>{ex.tr}</p>}
                <p style={styles.exampleEnglish}>{ex.en}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* QURAN */}
      {noun.quranExamples?.length > 0 && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>In the Quran</h2>
          <QuranExampleCards examples={noun.quranExamples} compact />
        </div>
      )}

      {/* RELATED WORDS */}
      {related.length > 0 && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>
            From the same root <span style={styles.rootArabic} lang="ar">{noun.root}</span>
          </h2>
          <div style={styles.relatedGrid}>
            {related.map((w) => (
              <WordLink key={`${w.type}-${w.id}`} type={w.type} id={w.id} to={w.to} style={styles.relatedCard}>
                <span style={{ ...styles.relatedType, color: wordColour(w.type, styles.relatedType.color) }}>{w.type}</span>
                <span style={{ ...styles.relatedAr, color: wordColour(w.type, styles.relatedAr.color) }} lang="ar">{w.ar}</span>
                <span style={styles.relatedEn}>{w.en}</span>
              </WordLink>
            ))}
          </div>
        </div>
      )}

      {/* PREVIOUS / NEXT */}
      {(prev || next) && (
        <div style={styles.prevNext}>
          {prev ? (
            <Link to={`/noun/${prev.id}`} style={styles.prevNextLink}>
              ← <span lang="ar">{prev.arabic}</span> <span style={styles.prevNextEn}>{prev.english}</span>
            </Link>
          ) : <span />}
          {next ? (
            <Link to={`/noun/${next.id}`} style={{ ...styles.prevNextLink, textAlign: "right" }}>
              <span style={styles.prevNextEn}>{next.english}</span> <span lang="ar">{next.arabic}</span> →
            </Link>
          ) : <span />}
        </div>
      )}

      <div style={styles.links}>
        <Link to="/nouns/categories" style={styles.backLink}>← Back to Noun List</Link>
        <Link to="/" style={styles.backLink}>Home</Link>
      </div>

      {/* ID + REPORT (small, at the bottom) */}
      <div style={styles.footer}>
        <span>{noun.id}</span>
        <Link to={`/report-error?type=noun&number=${noun.id}`} style={styles.reportLink}>
          ⚠️ Report an error
        </Link>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "10px",
    maxWidth: "1100px",
    margin: "0 auto",
    color: "white",
  },

  headerCard: {
    background: "white",
    color: "#12306B",
    padding: "20px",
    borderRadius: "14px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    marginBottom: "20px",
  },

  headerGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "20px",
    alignItems: "center",
  },

  headerCol: {
    textAlign: "center",
  },

  wordRow: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },

  arabic: {
    fontSize: FONT.arabicMain,
    margin: "0 0 4px",
  },

  translit: {
    fontSize: "20px",
    fontStyle: "italic",
    opacity: 0.75,
    margin: "0 0 6px",
  },

  english: {
    fontSize: FONT.englishMain,
    fontWeight: 600,
    margin: 0,
  },

  info: {
    fontSize: FONT.englishInfo,
    margin: "0 0 10px",
  },

  infoLabel: {
    fontSize: "14px",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    color: "#6b7280",
    marginRight: 6,
  },

  rootArabic: {
    fontSize: FONT.rootArabic,
  },

  genderM: {
    background: "#dbeafe",
    color: "#1e3a8a",
    padding: "3px 10px",
    borderRadius: 8,
    fontWeight: 600,
  },

  genderF: {
    background: "#fce7f3",
    color: "#9d174d",
    padding: "3px 10px",
    borderRadius: 8,
    fontWeight: 600,
  },

  definiteBox: {
    fontSize: FONT.englishInfo,
  },

  definiteAr: {
    fontSize: "26px",
    color: wordColour("noun"),
  },

  definiteTr: {
    fontStyle: "italic",
    opacity: 0.75,
  },

  smallNote: {
    fontSize: "14px",
    color: "#6b7280",
    marginTop: 4,
  },

  chipRow: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    marginTop: 16,
  },

  chipCategory: {
    background: "#12306B",
    color: "white",
    padding: "5px 12px",
    borderRadius: 999,
    fontSize: 14,
    fontWeight: 600,
    textDecoration: "none",
    textTransform: "capitalize",
  },

  chip: {
    background: "#eef2ff",
    color: "#12306B",
    padding: "5px 12px",
    borderRadius: 999,
    fontSize: 14,
    textDecoration: "none",
    textTransform: "capitalize",
  },

  audioBtn: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    padding: 4,
    verticalAlign: "middle",
  },

  section: {
    marginTop: "30px",
  },

  sectionTitle: {
    fontSize: FONT.sectionTitle,
    marginBottom: "12px",
    textAlign: "center",
  },

  numberRow: {
    display: "flex",
    flexDirection: "row-reverse", // singular on the right, as in Arabic
    gap: 16,
    justifyContent: "center",
    flexWrap: "wrap",
  },

  numberCard: {
    background: "white",
    color: "#0A1A3A",
    padding: "16px 20px",
    borderRadius: 12,
    flex: "1 1 200px",
    maxWidth: 300,
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  },

  numberArabic: {
    fontSize: FONT.arabicNumber,
    direction: "rtl",
    color: wordColour("noun"),
  },

  numberTr: {
    fontSize: "17px",
    fontStyle: "italic",
    color: "#4b5563",
  },

  numberLabel: {
    fontSize: FONT.numberLabel,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    color: "#6b7280",
  },

  pluralType: {
    marginTop: 8,
    fontSize: "14px",
    color: "#1e3a8a",
    background: "#eef2ff",
    borderRadius: 8,
    padding: "4px 8px",
  },

  patternAr: {
    fontSize: "18px",
    fontWeight: 600,
  },

  formsNote: {
    textAlign: "center",
    fontSize: "15px",
    opacity: 0.8,
    marginTop: 10,
  },

  notesCard: {
    background: "white",
    color: "#0A1A3A",
    padding: "16px 20px",
    borderRadius: 12,
    fontSize: FONT.notes,
    lineHeight: 1.7,
  },

  levelRow: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 16,
  },

  levelBtn: {
    padding: "10px 20px",
    background: "#0A1A3A",
    color: "white",
    borderRadius: "18px",
    border: "none",
    cursor: "pointer",
    fontSize: FONT.levelBtn,
  },

  levelActive: {
    padding: "10px 20px",
    background: "#f59e0b",
    color: "#0A1A3A",
    borderRadius: "18px",
    border: "none",
    cursor: "pointer",
    fontSize: FONT.levelBtn,
    fontWeight: "bold",
  },

  // Two columns on wide screens, stacked (Arabic first) on phones
  exampleGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "8px 20px",
    background: "white",
    color: "#0A1A3A",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "15px",
    alignItems: "center",
  },

  exampleRight: {
    textAlign: "right",
    direction: "rtl",
  },

  exampleLeft: {
    textAlign: "left",
  },

  exampleArabic: {
    fontSize: FONT.arabicExample,
    lineHeight: 1.7,
    margin: 0,
    display: "inline",
  },

  exampleTranslit: {
    fontSize: FONT.englishInfo,
    fontStyle: "italic",
    opacity: 0.7,
    margin: 0,
  },

  exampleEnglish: {
    fontSize: FONT.englishExample,
    margin: "6px 0 0",
  },

  relatedGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))",
    gap: 12,
  },

  relatedCard: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 2,
    background: "white",
    color: "#0A1A3A",
    padding: "12px",
    borderRadius: 12,
    textDecoration: "none",
    textAlign: "center",
  },

  relatedType: {
    fontSize: 12,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    color: "#6b7280",
  },

  relatedAr: {
    fontSize: 28,
  },

  relatedEn: {
    fontSize: 15,
  },

  prevNext: {
    display: "flex",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 36,
    flexWrap: "wrap",
  },

  prevNextLink: {
    background: "#0A1A3A",
    color: "white",
    padding: "10px 16px",
    borderRadius: 10,
    textDecoration: "none",
    fontSize: 20,
  },

  prevNextEn: {
    fontSize: 15,
    opacity: 0.8,
  },

  links: {
    marginTop: "30px",
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "20px",
  },

  backLink: {
    color: "white",
    fontSize: FONT.backLink,
    textDecoration: "underline",
  },

  footer: {
    marginTop: 30,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    fontSize: 14,
    opacity: 0.75,
  },

  reportLink: {
    color: "#fbbf24",
    fontSize: 14,
  },
};
