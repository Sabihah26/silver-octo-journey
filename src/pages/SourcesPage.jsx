// src/pages/SourcesPage.jsx
// Credits for outside sources, as their licences require.
import React from "react";
import { Link } from "react-router-dom";

const SOURCES = [
  {
    name: "Quranic Arabic Corpus",
    by: "Kais Dukes, University of Leeds",
    url: "https://corpus.quran.com/",
    licence: "GNU General Public License v3",
    licenceUrl: "https://corpus.quran.com/license.jsp",
    use:
      "The Qur’an examples on word pages: the verse, its reference, the word-by-word analysis and the English translation. Every example links back to its page on corpus.quran.com.",
  },
  {
    name: "Wiktionary",
    by: "Wiktionary contributors, Wikimedia Foundation",
    url: "https://en.wiktionary.org/",
    licence: "Creative Commons Attribution-ShareAlike 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    use:
      "Used as a reference to check our entries: verb forms and present-tense vowels, verbal nouns (masdars), noun plurals and meanings. Where Wiktionary and an entry disagreed, the entry was reviewed and corrected in our own words; no Wiktionary text is copied onto this site.",
  },
];

export default function SourcesPage() {
  return (
    <div style={page}>
      <div style={{ maxWidth: 900, width: "100%" }}>
        <h1 style={title}>Sources &amp; Credits</h1>
        <p style={intro}>
          The words, meanings, usage notes and example sentences in this dictionary are written for
          this site. The conjugation tables are produced by the site’s own engine from standard
          Arabic grammar rules. The sources below are credited here as their licences ask.
        </p>

        {SOURCES.map((s) => (
          <div key={s.name} style={sectionBox}>
            <h2 style={sectionTitle}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" style={{ color: "inherit" }}>
                {s.name}
              </a>
            </h2>
            <p style={meta}>
              {s.by} ·{" "}
              <a href={s.licenceUrl} target="_blank" rel="noopener noreferrer" style={link}>
                {s.licence}
              </a>
            </p>
            <p style={sectionText}>{s.use}</p>
          </div>
        ))}

        <div style={sectionBox}>
          <h2 style={sectionTitle}>A note on accuracy</h2>
          <p style={sectionText}>
            Difficulty levels (CEFR) and frequency labels are our own estimates to help you decide
            what to learn first; they are not taken from a frequency corpus. If you spot a mistake,
            please <Link to="/contact" style={link}>let us know</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}

const page = {
  background: "#0A1A3A",
  minHeight: "100vh",
  padding: "40px 16px",
  color: "white",
  display: "flex",
  justifyContent: "center",
};
const title = { textAlign: "center", fontSize: 44, marginBottom: 10, color: "#f59e0b" };
const intro = { textAlign: "center", opacity: 0.85, fontSize: 20, lineHeight: 1.6, marginBottom: 36 };
const sectionBox = { background: "rgba(255,255,255,0.05)", padding: 25, borderRadius: 16, marginBottom: 24 };
const sectionTitle = { color: "#f59e0b", marginBottom: 6, fontSize: 28 };
const meta = { opacity: 0.8, fontSize: 16, marginBottom: 12 };
const sectionText = { lineHeight: 1.7, fontSize: 19 };
const link = { color: "#8cb9e5" };
