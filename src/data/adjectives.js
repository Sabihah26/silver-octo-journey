// src/data/adjectives.js

function importAll(r) {
  return r.keys().map(r);
}

// Automatically import ALL adjective files in all subfolders
// (src/data/adjectives/<category>/A<n>_<translit>.js)
const modules = importAll(
  require.context("./adjectives", true, /\.js$/)
);

const adjectives = modules
  .map((m) => m.default)
  .filter((a) => a && a.type === "adjective")
  .sort((a, b) =>
    String(a.id).localeCompare(String(b.id), undefined, { numeric: true })
  );

export default adjectives;
