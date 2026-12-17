// scripts/seo/build-sitemap.cjs
//
// Writes public/sitemap.xml: the main pages plus every verb, noun, adjective
// and adverb page, so Google can find them all. Runs automatically before
// every build (npm "prebuild"), so new words are included without any
// extra step. Usage: node scripts/seo/build-sitemap.cjs
const fs = require("fs");
const path = require("path");

const SITE = "https://www.arabicdictionary.online";
const repo = path.resolve(__dirname, "../..");

const STATIC_PAGES = [
  "/", "/verbs", "/verbs/categories", "/forms", "/weak-verbs",
  "/nouns", "/nouns/categories", "/adjectives", "/adjectives/category",
  "/adverbs", "/topics", "/word-of-the-day",
];

const WORDS = [
  { dir: "verbs", type: "verb", base: "/verb/" },
  { dir: "nouns", type: "noun", base: "/noun/" },
  { dir: "adjectives", type: "adjective", base: "/adjectives/" },
  { dir: "adverbs", type: "adverb", base: "/adverbs/" },
];

function walk(d) {
  return fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith(".js") ? [path.join(d, e.name)] : []);
}

// Word files are plain `export default { ... }` objects.
const load = (src) => eval("(" + src.replace(/^[\s\S]*?export default/, "").replace(/;\s*$/, "") + ")");

const escapeXml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const urls = STATIC_PAGES.map((p) => ({ loc: SITE + p, priority: p === "/" ? "1.0" : "0.8" }));
const counts = {};
for (const { dir, type, base } of WORDS) {
  const ids = [];
  for (const file of walk(path.join(repo, "src/data", dir))) {
    let w;
    try { w = load(fs.readFileSync(file, "utf8")); } catch (e) {
      console.warn(`sitemap: skipped ${path.relative(repo, file)} (${e.message})`);
      continue;
    }
    if (w && w.type === type && w.id) ids.push(String(w.id));
  }
  ids.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  counts[dir] = ids.length;
  for (const id of ids) urls.push({ loc: SITE + base + encodeURIComponent(id), priority: "0.6" });
}

const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => `  <url><loc>${escapeXml(u.loc)}</loc><priority>${u.priority}</priority></url>`).join("\n") +
  "\n</urlset>\n";

fs.writeFileSync(path.join(repo, "public/sitemap.xml"), xml);
console.log(`sitemap.xml: ${urls.length} pages (` +
  Object.entries(counts).map(([k, v]) => `${v} ${k}`).join(", ") + ")");
