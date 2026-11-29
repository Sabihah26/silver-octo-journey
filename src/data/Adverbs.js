// src/data/Adverbs.js

function importAll(r) {
  return r.keys().map(r);
}

// Automatically import ALL adverb files in all subfolders
// (src/data/adverbs/<category>/D<n>_<translit>.js)
const modules = importAll(
  require.context("./adverbs", true, /\.js$/)
);

const adverbs = modules
  .map((m) => m.default)
  .filter((a) => a && a.type === "adverb")
  .sort((a, b) =>
    String(a.id).localeCompare(String(b.id), undefined, { numeric: true })
  );

export default adverbs;
