// src/pages/VerbSummary.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";

import verbs from "../data/verbs";
import nouns from "../data/nouns";
import conjugate from "../utils/conjugate";
import ExampleSentenceBox from "../components/ExampleSentenceBox";

// لَا + jussive (you, m.). The engine's jussive keeps long vowels on weak verbs,
// so shorten them: defective تَشْتَرِي → تَشْتَرِ, hollow تَقُولْ → تَقُلْ.
function negativeImperative(jussive, verbType) {
  if (!jussive) return "";
  let j = jussive
    .replace(/[َُِ]?ّ[َُِ]?$/, "ّ")
    .replace(/[َُِْ]$/, "");
  if (verbType === "defective") {
    j = j.replace(/[يوى]$/, "");
    return "لَا " + j;
  }
  if (verbType === "hollow") {
    j = j.replace(/[اوي]([^ً-ْ])$/, "$1");
  }
  // doubled: لَا تَحْمَرَّ (shadda takes a fatha, not a sukun)
  if (j.endsWith("ّ")) return "لَا " + j + "َ";
  return "لَا " + j + "ْ";
}

export default function VerbSummary() {
  const { id } = useParams();
  const verb = verbs.find((v) => v.id === id);

  if (!verb) {
    return <div style={styles.error}>Verb not found.</div>;
  }

  // Convert "Form I" → "I"
  const formKey = verb.form.replace("Form", "").trim();

  // Run unified engine
  const table = conjugate(verb.root, formKey, verb.overrides || {});

  // Map engine → human label
  const weakTypeMap = {
    hollow: "Hollow",
    defective: "Defective",
    assimilated: "Assimilated",
    doubled: "Doubled",
    hamzated: "Hamzated",
    sound: "Regular",
  };

  const weakType = weakTypeMap[table.weakType] || "Regular";

  // Audio helper
  const play = (path) => {
    const audio = new Audio(path);
    audio.play();
  };

  // English fixes
  const englishSimple = verb.english?.simple || "";
  const englishDetailed = verb.english?.detailed || "";

  // Difficulty fallback
  const difficultyEn =
    verb.difficulty?.english ||
    verb.difficulty?.en ||
    "—";

  // Semantic fallback
  const semantic =
    verb.semanticFamily ||
    verb.relatedVerbs?.semantic?.join(", ") ||
    "—";

  // Flatten examples
  let flatExamples = [];
  if (verb.examples && typeof verb.examples === "object") {
    const groups = Object.values(verb.examples);
    flatExamples = groups.flatMap((group) =>
      Array.isArray(group) ? group : [group]
    );
  }

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <h1 style={styles.title} className="word-verb">
          {verb.arabic?.past}
        </h1>

        {/* Transliteration */}
        <p style={styles.translit}>{verb.transliteration?.past}</p>

        {/* AUDIO BUTTON FOR MAIN VERB */}
        <button
          onClick={() => play(`/audio/verbs/${verb.id}.mp3`)}
          style={styles.audioButton}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.2)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          🔊
        </button>
      </div>

      {/* Meaning line */}
      <p style={styles.meaning}>
        {englishSimple}
        {englishDetailed && (
          <span style={styles.meaningDetailed}> — {englishDetailed}</span>
        )}
      </p>

      {/* Root + Form */}
      <div style={styles.infoBox}>
        <p>
          <strong>Root:</strong> {verb.root}
        </p>
        <p>
          <strong>Form:</strong> {verb.form}
        </p>
        <p>
          <strong>Weak Type:</strong> {weakType}
        </p>
        <p>
          <strong>Difficulty (EN):</strong> {difficultyEn}
        </p>
        <p>
          <strong>Semantic Family:</strong> {semantic}
        </p>
      </div>

      {/* Navigation */}
      <h2 style={styles.sectionTitle}>Conjugations</h2>

      <div style={styles.navGrid}>
        <Link to={`/verb/${verb.id}`} style={styles.navItem}>
          Full Conjugation Table
        </Link>

        <Link to="/flashcards/present" state={{ verb: verb.past, root: verb.root, form: formKey, id: verb.id, overrides: verb.overrides }} style={styles.navItem}>
          Present Flashcards
        </Link>

        <Link to="/flashcards/passive-past" state={{ verb: verb.past, root: verb.root, form: formKey, id: verb.id, overrides: verb.overrides }} style={styles.navItem}>
          Passive Past Flashcards
        </Link>

        <Link to="/flashcards/passive-present" state={{ verb: verb.past, root: verb.root, form: formKey, id: verb.id, overrides: verb.overrides }} style={styles.navItem}>
          Passive Present Flashcards
        </Link>

        <Link to="/flashcards/imperative" state={{ verb: verb.past, root: verb.root, form: formKey, id: verb.id, overrides: verb.overrides }} style={styles.navItem}>
          Imperative Flashcards
        </Link>

        <Link to="/flashcards/moods" state={{ verb: verb.past, root: verb.root, form: formKey, id: verb.id, overrides: verb.overrides }} style={styles.navItem}>
          Present Moods
        </Link>

        {[
          ["past", "Past Tense"],
          ["imperative", "Imperative"],
          ["imperative-negative", "Negative Imperative"],
          ["active-participle", "Active Participle"],
          ["masdar", "Masdar"],
          ["adverb-time-place", "Noun of Time & Place"],
          ["root-pattern", "Pattern (Wazan)"],
        ].map(([path, label]) => (
          <Link
            key={path}
            to={`/verb-forms/${path}`}
            state={{
              verb: verb.past,
              root: verb.root,
              form: formKey,
              id: verb.id,
              wazan: verb.wazan,
              masdar: verb.masdar,
              overrides: verb.overrides,
              imperative: verb.imperative,
              negImperative: negativeImperative(
                verb.present ? verb.present.replace(/^ي/, "ت") : table.jussive?.["أنتَ"],
                verb.verbType
              ),
            }}
            style={styles.navItem}
          >
            {label}
          </Link>
        ))}
      </div>

      {/* Quick Summary */}
      <h2 style={styles.sectionTitle}>Quick Summary</h2>

      <table style={styles.table}>
        <tbody>
          <tr>
            <td style={styles.label}>Past (هو)</td>
            <td style={styles.value}>
              {table.past["هو"]}
              <button
                onClick={() =>
                  play(`/audio/verbs/forms/${verb.id}-past.mp3`)
                }
                style={styles.smallAudio}
              >
                🔊
              </button>
            </td>
          </tr>

          <tr>
            <td style={styles.label}>Present (هو)</td>
            <td style={styles.value}>
              {table.present["هو"]}
              <button
                onClick={() =>
                  play(`/audio/verbs/forms/${verb.id}-present.mp3`)
                }
                style={styles.smallAudio}
              >
                🔊
              </button>
            </td>
          </tr>

          <tr>
            <td style={styles.label}>Imperative (أنتَ)</td>
            <td style={styles.value}>
              {table.imperative?.["أنتَ"] || verb.imperative || "—"}
              <button
                onClick={() =>
                  play(`/audio/verbs/forms/${verb.id}-imperative.mp3`)
                }
                style={styles.smallAudio}
              >
                🔊
              </button>
            </td>
          </tr>

          <tr>
            <td style={styles.label}>Active Participle</td>
            <td style={styles.value}>
              {table.activeParticiple}
              <button
                onClick={() =>
                  play(
                    `/audio/verbs/forms/${verb.id}-active-participle.mp3`
                  )
                }
                style={styles.smallAudio}
              >
                🔊
              </button>
            </td>
          </tr>

          <tr>
            <td style={styles.label}>Passive Participle</td>
            <td style={styles.value}>
              {table.passiveParticiple}
              <button
                onClick={() =>
                  play(
                    `/audio/verbs/forms/${verb.id}-passive-participle.mp3`
                  )
                }
                style={styles.smallAudio}
              >
                🔊
              </button>
            </td>
          </tr>

          <tr>
            <td style={styles.label}>Masdar</td>
            <td style={styles.value}>
              {Array.isArray(verb.masdar) && verb.masdar.length
                ? verb.masdar.join("، ")
                : Array.isArray(table.masdar)
                ? table.masdar.join("، ")
                : table.masdar}
              <button
                onClick={() =>
                  play(`/audio/verbs/forms/${verb.id}-masdar.mp3`)
                }
                style={styles.smallAudio}
              >
                🔊
              </button>
            </td>
          </tr>

          {Array.isArray(verb.masdarNotes) && verb.masdarNotes.length > 0 && (
            <tr>
              <td style={styles.label}>Masdars &amp; meanings</td>
              <td style={styles.value}>
                {verb.masdarNotes.map((m, i) => (
                  <div key={i} style={{ marginBottom: "6px" }}>
                    {(() => {
                      const n = nouns.find((x) => x.masdarOf?.id === verb.id && x.arabic === m.ar);
                      return n ? (
                        <Link to={`/noun/${n.id}`} style={{ fontSize: "1.15em", color: "inherit" }}>{m.ar}</Link>
                      ) : (
                        <span style={{ fontSize: "1.15em" }}>{m.ar}</span>
                      );
                    })()}
                    {m.tr && <em style={{ marginLeft: "8px" }}>{m.tr}</em>}
                    {m.en && <span> — {m.en}</span>}
                  </div>
                ))}
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Example Sentences */}
      {flatExamples.length > 0 && (
        <ExampleSentenceBox examples={flatExamples} verbId={verb.id} />
      )}
    </div>
  );
}

// ------------------------------------------------------
// Styles
// ------------------------------------------------------
const styles = {
  container: {
    padding: "20px",
    maxWidth: "900px",
    margin: "0 auto",
  },
  title: {
    fontSize: "36px",
    marginBottom: "10px",
  },

  translit: {
    fontSize: "22px",
    marginTop: "-6px",
    marginBottom: "10px",
    color: "#444",
  },

  meaning: {
    fontSize: "20px",
    marginBottom: "20px",
  },
  meaningDetailed: {
    fontSize: "18px",
    opacity: 0.85,
  },
  infoBox: {
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    background: "#fafafa",
    marginBottom: "25px",
    fontSize: "18px",
  },
  sectionTitle: {
    fontSize: "26px",
    marginTop: "25px",
    marginBottom: "10px",
  },
  navGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "12px",
    marginBottom: "25px",
  },
  navItem: {
    padding: "12px",
    background: "#eee",
    borderRadius: "6px",
    textAlign: "center",
    textDecoration: "none",
    color: "#222",
    fontSize: "18px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginBottom: "25px",
  },
  label: {
    width: "40%",
    padding: "10px",
    borderBottom: "1px solid #ccc",
    fontWeight: "bold",
  },
  value: {
    padding: "10px",
    borderBottom: "1px solid #ccc",
    fontSize: "20px",
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  smallAudio: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "20px",
    transition: "0.2s",
  },
  audioButton: {
    border: "none",
    background: "#1E3A8A",
    color: "white",
    padding: "8px 14px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "22px",
    transition: "0.2s",
  },
  error: {
    padding: "20px",
    textAlign: "center",
    fontSize: "20px",
  },
};
