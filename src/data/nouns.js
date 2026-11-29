// src/data/nouns.js

function importAll(r) {
  return r.keys().map(r);
}

// Automatically import ALL noun files in all subfolders
// (src/data/nouns/<category>/N<n>_<translit>.js)
const modules = importAll(
  require.context("./nouns", true, /\.js$/)
);

const nouns = modules
  .map((m) => m.default)
  .filter((n) => n && n.type === "noun")
  .sort((a, b) =>
    String(a.id).localeCompare(String(b.id), undefined, { numeric: true })
  );

export default nouns;
