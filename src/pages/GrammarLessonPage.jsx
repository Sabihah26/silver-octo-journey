// src/pages/GrammarLessonPage.jsx
import React from "react";
import { Link, useParams } from "react-router-dom";
import lessons from "../data/grammarLessons";

const ar = { fontFamily: "'Amiri', 'Scheherazade New', serif", fontSize: 22 };

export default function GrammarLessonPage() {
  const { slug } = useParams();
  const idx = lessons.findIndex((l) => l.slug === slug);
  const lesson = lessons[idx];

  if (!lesson) {
    return (
      <div style={wrap}>
        <h1>Lesson not found</h1>
        <Link to="/grammar">← All grammar lessons</Link>
      </div>
    );
  }
  const prev = lessons[idx - 1];
  const next = lessons[idx + 1];

  return (
    <div style={wrap}>
      <Link to="/grammar" style={link}>← All grammar lessons</Link>
      <h1 style={{ marginBottom: 4 }}>{lesson.title}</h1>
      <div dir="rtl" style={{ ...ar, fontSize: 28, color: "#1061e4" }}>{lesson.arabic}</div>
      <p style={{ fontSize: 17, opacity: 0.85 }}>
        <strong>{lesson.level}</strong> · {lesson.summary}
      </p>

      {lesson.sections.map((s, i) => (
        <section key={i} style={sectionBox}>
          <h2 style={{ fontSize: 22, marginTop: 0 }}>{s.heading}</h2>
          {s.text && <p style={para}>{s.text}</p>}
          {s.points && (
            <ul style={para}>
              {s.points.map((p, j) => <li key={j} style={{ marginBottom: 6 }}>{p}</li>)}
            </ul>
          )}
          {s.table && (
            <div style={{ overflowX: "auto" }}>
              <table style={table}>
                <thead>
                  <tr>{s.table.head.map((h) => <th key={h} style={th}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {s.table.rows.map((r, j) => (
                    <tr key={j} style={{ background: j % 2 ? "#f7faff" : "#fff" }}>
                      {r.map((c, k) => (
                        <td key={k} style={/[\u0600-\u06FF]/.test(c) && !/[a-z]/i.test(c) ? { ...td, ...ar, fontSize: 20 } : td}>
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {s.examples && (
            <div>
              {s.examples.map(([a, e], j) => (
                <div key={j} style={exBox}>
                  <div dir="rtl" style={ar}>{a}</div>
                  <div style={{ opacity: 0.85 }}>{e}</div>
                </div>
              ))}
            </div>
          )}
        </section>
      ))}

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
        {prev ? <Link to={`/grammar/${prev.slug}`} style={link}>← {prev.title}</Link> : <span />}
        {next ? <Link to={`/grammar/${next.slug}`} style={link}>{next.title} →</Link> : <span />}
      </div>
    </div>
  );
}

const wrap = { padding: 20, maxWidth: 860, margin: "0 auto", lineHeight: 1.6 };
const link = { textDecoration: "none", color: "#007bff", fontSize: 16 };
const para = { fontSize: 17 };
const sectionBox = { margin: "20px 0", padding: 16, borderRadius: 10, border: "1px solid #e1e8f5", background: "#fff", color: "#1a1a1a" };
const table = { borderCollapse: "collapse", width: "100%", fontSize: 16 };
const th = { background: "#1061e4", color: "#fff", padding: "8px 10px", textAlign: "left", whiteSpace: "nowrap" };
const td = { borderBottom: "1px solid #e6e6e6", padding: "6px 10px", verticalAlign: "middle" };
const exBox = { color: "#1a1a1a", padding: "10px 12px", margin: "8px 0", borderLeft: "4px solid #2e7d32", background: "#f6fbf6", borderRadius: 6 };
