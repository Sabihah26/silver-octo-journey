import React from "react";
import { Link, useParams } from "react-router-dom";
import verbs from "../data/verbs";
import "./QuranExamplesPage.css";
import QuranExampleCards from "../components/QuranExampleCards";

export default function QuranExamplesPage() {
  const { id } = useParams();
  const verb = verbs.find((item) => String(item.id) === String(id));

  if (!verb) {
    return (
      <main className="quran-examples-page">
        <h1>Verb not found</h1>
        <Link to="/verbs">Back to Verb List</Link>
      </main>
    );
  }

  const examples = verb.quranExamples || [];

  return (
    <main className="quran-examples-page">
      <header className="quran-examples-header">
        <Link to={`/verb/${verb.id}`} className="quran-examples-back">
          ← Back to verb
        </Link>
        <h1>Quran examples</h1>
        <p>
          <span lang="ar" dir="rtl">{verb.arabic?.past || verb.past || ""}</span>
          {verb.english?.simple ? ` — ${verb.english.simple}` : ""}
        </p>
      </header>

      {examples.length === 0 ? (
        <p className="quran-examples-empty">
          No Quran examples have been added for this verb yet.
        </p>
      ) : (
        <QuranExampleCards examples={examples} />
      )}
    </main>
  );
}
