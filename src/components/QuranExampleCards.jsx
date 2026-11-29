// src/components/QuranExampleCards.jsx
// Renders a word's quranExamples (verbs, nouns, adjectives, adverbs) with the
// source credit the Quranic Arabic Corpus terms require.
import React from "react";
import "../pages/QuranExamplesPage.css";

export default function QuranExampleCards({ examples, compact = false }) {
  if (!examples || examples.length === 0) return null;

  return (
    <div className={`quran-examples-list${compact ? " quran-examples-compact" : ""}`}>
      {examples.map((example, index) => (
        <article
          className="quran-example-card"
          key={`${example.reference || "quran-example"}-${index}`}
        >
          <div className="quran-example-details">
            <h2>Quran</h2>
            {example.reference && <p className="quran-reference">{example.reference}</p>}
            {example.lemma && (
              <p><strong>Lemma:</strong> {example.lemma}</p>
            )}
            {example.focusWord && (
              <p><strong>Focus word:</strong> {example.focusWord}</p>
            )}
            {example.morphology && <p>{example.morphology}</p>}
          </div>

          <div className="quran-example-text">
            {example.arabic && (
              <p className="quran-arabic" lang="ar" dir="rtl">
                {example.arabic}
              </p>
            )}
            {example.translation && (
              <p className="quran-translation" lang="en">
                {example.translation}
              </p>
            )}
            {example.source && example.sourceUrl && (
              <p className="quran-source">
                {example.translation ? "Arabic, word-by-word translation and morphology from" : "Arabic and morphology from"}{" "}
                <a href={example.sourceUrl} target="_blank" rel="noreferrer">
                  {example.source}
                </a>
                .{" "}
                <a
                  href="https://corpus.quran.com/download/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Usage terms
                </a>
              </p>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
