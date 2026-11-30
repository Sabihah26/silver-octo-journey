import React from "react";
import { useLocation, Link } from "react-router-dom";
import conjugate from "../utils/conjugate";

function MasdarPage() {
  const location = useLocation();
  const { verb, root, form } = location.state || {};

  if (!verb || !root || !form) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>No verb data provided</h2>
        <Link to="/">Back to Dictionary</Link>
      </div>
    );
  }

  const result = conjugate(root, form, (location.state || {}).overrides || {});
  const tables = result?.tables || {};
  const own = location.state?.masdar;
  const masdar = (Array.isArray(own) && own.length ? own.join("، ") : null) ?? (Array.isArray(result?.masdar) ? result.masdar.join("، ") : result?.masdar) ?? tables.masdar ?? "—";

  return (
    <div style={{ padding: "20px", fontSize: "22px" }}>
      <h1 style={{ fontSize: "40px" }}>{verb}</h1>

      <p><strong>Root:</strong> {root}</p>
      <p><strong>Form:</strong> {form}</p>

      <h2 style={{ marginTop: "30px" }}>Masdar (Verbal Noun)</h2>

      <p style={{ fontSize: "30px", marginTop: "20px" }}>
        <strong>{String(masdar)}</strong>
      </p>

      <div style={{ marginTop: "40px" }}>
        <Link to={`/verb-summary/${location.state?.id || ""}`}>
          ← Back to Verb Summary
        </Link>
      </div>
    </div>
  );
}

export default MasdarPage;
