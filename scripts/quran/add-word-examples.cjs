// Usage: npm run quran:word-examples  (or: node scripts/quran/add-word-examples.cjs [--apply])
// Without --apply it only writes a report (data/word-report.json).
// Adds a quranExamples entry to nouns, adjectives and adverbs that have none yet,
// when the word itself (same lemma, same vowels) occurs in the Quranic Arabic
// Corpus. Words that only share a root are reported, not added.
// The verse text is copied verbatim from Tanzil.
const fs = require("fs");
const path = require("path");

const DATA = path.join(__dirname, "data");
const repo = path.resolve(__dirname, "../..");
for (const f of ["quran-uthmani.txt", "quranic-corpus-morphology-0.4.txt"]) {
  if (!fs.existsSync(path.join(DATA, f))) {
    console.error(`Missing scripts/quran/data/${f}. See scripts/quran/README.md for where to download it.`);
    process.exit(1);
  }
}
const APPLY = process.argv.includes("--apply");
// Optional: node add-word-examples.cjs --skip N25,A4  (leave these without an example)
const skipArg = process.argv.find((a) => a.startsWith("--skip="));
const SKIP = new Set(skipArg ? skipArg.slice(7).split(",") : []);
// Words whose only Quran match has a different meaning (see word-skip.json).
const skipFile = path.join(__dirname, "word-skip.json");
if (fs.existsSync(skipFile)) for (const id of Object.keys(JSON.parse(fs.readFileSync(skipFile, "utf8")))) SKIP.add(id);
// Optional: --pick=N3:2:22,A1:2:219  (use this verse instead of the automatic choice)
// Optional: --alias=N52:nahar,D10:waHod  (match this Corpus lemma, in Buckwalter, instead)
const aliasArg = process.argv.find((a) => a.startsWith("--alias="));
const ALIAS = Object.fromEntries((aliasArg ? aliasArg.slice(8).split(",") : []).map((p) => p.split(":")));
const pickArg = process.argv.find((a) => a.startsWith("--pick="));
const PICK = Object.fromEntries((pickArg ? pickArg.slice(7).split(",") : []).map((p) => {
  const [id, s, v] = p.split(":");
  return [id, `${s}:${v}`];
}));

const tanzil = {};
for (const l of fs.readFileSync(path.join(DATA, "quran-uthmani.txt"), "utf8").split(/\r?\n/)) {
  const m = l.match(/^(\d+)\|(\d+)\|(.*)$/);
  if (m) tanzil[`${m[1]}:${m[2]}`] = m[2] === "1" && m[1] !== "1" && m[1] !== "9" ? m[3].replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ /, "") : m[3];
}
const hasLetter = (t) => /[ء-يٱ]/.test(t) && t !== "۞";
const verseTokens = (s, v) => (tanzil[`${s}:${v}`] || "").split(" ");
function tokenIndex(tokens, w) {
  let n = 0;
  for (let i = 0; i < tokens.length; i++) {
    if (hasLetter(tokens[i])) { n++; if (n === w) return i; }
  }
  return -1;
}
function excerpt(tokens, idx) {
  const real = tokens.filter(hasLetter).length;
  if (real <= 20) return tokens.join(" ");
  const a = Math.max(0, idx - 7), b = Math.min(tokens.length, idx + 8);
  return (a > 0 ? "… " : "") + tokens.slice(a, b).join(" ") + (b < tokens.length ? " …" : "");
}

// --- Corpus: one entry per word, with the stem segment's lemma and features
const words = [];
const byKey = new Map();
for (const l of fs.readFileSync(path.join(DATA, "quranic-corpus-morphology-0.4.txt"), "utf8").split(/\r?\n/)) {
  if (!l.startsWith("(")) continue;
  const [loc, form, tag, feat] = l.split("\t");
  const [s, v, w] = loc.slice(1, -1).split(":").map(Number);
  const key = `${s}:${v}:${w}`;
  if (!byKey.has(key)) { const wd = { s, v, w, segs: [] }; byKey.set(key, wd); words.push(wd); }
  byKey.get(key).segs.push({ form, tag, feat });
}
// Skip verses whose word count doesn't match Tanzil (word positions would be wrong).
const maxW = {};
for (const { s, v, w } of words) maxW[`${s}:${v}`] = Math.max(maxW[`${s}:${v}`] || 0, w);
const badVerse = new Set(Object.keys(maxW).filter((k) => verseTokens(...k.split(":")).filter(hasLetter).length !== maxW[k]));

// --- Spelling keys. Buckwalter lemma -> key, Arabic headword -> key.
// Both keep consonants and short vowels; all alif/hamza shapes become A,
// dagger alif becomes A, shadda / sukun / maddah are dropped.
const BW_KEY = (bw) => bw
  .replace(/[<>|'&}{`]/g, "A")
  .replace(/[~o^#FNK]/g, "")
  .replace(/Y/g, "y")
  .replace(/AA+/g, "A");
const AR = {
  "ا": "A", "أ": "A", "إ": "A", "آ": "A", "ء": "A", "ؤ": "A", "ئ": "A", "ٱ": "A",
  "ب": "b", "ت": "t", "ث": "v", "ج": "j", "ح": "H", "خ": "x", "د": "d", "ذ": "*",
  "ر": "r", "ز": "z", "س": "s", "ش": "$", "ص": "S", "ض": "D", "ط": "T", "ظ": "Z",
  "ع": "E", "غ": "g", "ف": "f", "ق": "q", "ك": "k", "ل": "l", "م": "m", "ن": "n",
  "ه": "h", "و": "w", "ي": "y", "ى": "Y", "ة": "p",
  "َ": "a", "ُ": "u", "ِ": "i", "ٰ": "A",
};
const AR_KEY = (ar) => [...ar.normalize("NFC")].map((c) => AR[c] ?? "").join("").replace(/Y/g, "y").replace(/AA+/g, "A");
// Consonant skeleton, for reporting near misses.
const SKEL = (k) => k.replace(/[aui]/g, "");

const lemmaOf = (seg) => (seg.feat.match(/LEM:([^|]+)/) || [])[1];
const stemOf = (wd) => wd.segs.find((sg) => sg.feat.startsWith("STEM"));

const index = new Map(); // key -> [{wd, seg}]
const skelIndex = new Map();
for (const wd of words) {
  if (badVerse.has(`${wd.s}:${wd.v}`)) continue;
  const seg = stemOf(wd);
  if (!seg || seg.tag === "V") continue;
  const lem = lemmaOf(seg);
  if (!lem) continue;
  const k = BW_KEY(lem);
  if (!index.has(k)) index.set(k, []);
  index.get(k).push({ wd, seg });
  const sk = SKEL(k);
  if (!skelIndex.has(sk)) skelIndex.set(sk, new Set());
  skelIndex.get(sk).add(lem);
}

// --- Morphology text
const KIND = { N: "Noun", ADJ: "Adjective", T: "Time adverb", LOC: "Location adverb", PN: "Proper noun" };
const CASE = { NOM: "nominative", ACC: "accusative", GEN: "genitive" };
function describe(wd, seg) {
  const f = seg.feat.split("|");
  const kind = KIND[seg.tag] || "Word";
  const gn = f.find((x) => /^(M|F)?(S|D|P)$/.test(x) && x.length <= 2) || "";
  const g = gn.includes("F") ? "feminine" : gn.includes("M") ? "masculine" : "";
  const n = gn.endsWith("D") ? "dual" : gn.endsWith("P") ? "plural" : gn.endsWith("S") ? "singular" : "";
  const c = CASE[f.find((x) => CASE[x])] || "";
  const def = wd.segs.some((sg) => sg.feat.includes("DET")) ? "definite" : f.includes("INDEF") ? "indefinite" : "";
  return [kind, [g, n, c, def].filter(Boolean).join(" ")].filter(Boolean).join(", ");
}

// --- Load entries
function walk(d) {
  return fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith(".js") ? [path.join(d, e.name)] : []);
}
const load = (file, src) => eval("(" + src.replace(/^[\s\S]*?export default/, "").replace(/;\s*$/, "") + ")");

const report = [];
const usedVerses = new Set();
for (const dir of ["nouns", "adjectives", "adverbs"]) {
  for (const file of walk(path.join(repo, "src/data", dir))) {
    const src = fs.readFileSync(file, "utf8");
    if (/quranExamples\s*:/.test(src)) continue;
    const o = load(file, src);
    if (SKIP.has(o.id)) { report.push({ id: o.id, status: "skipped" }); continue; }
    const head = o.arabic || o.ar;
    // Multi-word entries (حَقِيبَة ظَهْر) and phrases are left out.
    // (An --alias says which Corpus lemma to use, so a phrase with an alias is looked up.)
    if (!head || (/\s/.test(head.trim()) && !ALIAS[o.id])) { report.push({ id: o.id, head, status: "phrase" }); continue; }
    // Adverbs are written in the accusative (دَائِمًا): look up the bare word.
    const lookup = o.type === "adverb" && /[ًٌٍ]/.test(head) ? head.replace(/ا$/, "").replace(/[ًٌٍ]/g, "") : head;
    const key = ALIAS[o.id] ? BW_KEY(ALIAS[o.id]) : AR_KEY(lookup);
    let hits = index.get(key) || [];
    if (PICK[o.id]) hits = hits.filter(({ wd }) => `${wd.s}:${wd.v}` === PICK[o.id]);
    if (!hits.length) {
      const near = [...(skelIndex.get(SKEL(key)) || [])];
      report.push({ id: o.id, head, key, status: near.length ? "near-miss" : "none", near });
      continue;
    }
    const score = ({ wd, seg }) => {
      let sc = verseTokens(wd.s, wd.v).filter(hasLetter).length;
      if (usedVerses.has(`${wd.s}:${wd.v}`)) sc += 100;
      if (o.type === "adverb" && !(seg.feat.includes("ACC") && seg.feat.includes("INDEF"))) sc += 50;
      if (wd.segs.length > 2) sc += 5; // prefer words without many attached pieces
      if (/\|(M|F)?(D|P)\|/.test(seg.feat + "|")) sc += 30; // prefer the singular
      return sc;
    };
    const { wd, seg } = hits.slice().sort((a, b) => score(a) - score(b))[0];
    usedVerses.add(`${wd.s}:${wd.v}`);
    const tokens = verseTokens(wd.s, wd.v);
    const idx = tokenIndex(tokens, wd.w);
    const ex = {
      reference: `Qur'an ${wd.s}:${wd.v}`,
      arabic: excerpt(tokens, idx),
      focusWord: tokens[idx],
      lemma: head,
      use: "headword",
      morphology: describe(wd, seg),
      translation: "",
      source: "Quranic Arabic Corpus",
      sourceUrl: `https://corpus.quran.com/wordbyword.jsp?chapter=${wd.s}&verse=${wd.v}`,
    };
    report.push({ id: o.id, head, status: "found", occurrences: hits.length, ex });

    if (APPLY) {
      const nl = src.includes("\r\n") ? "\r\n" : "\n";
      const q = (s) => JSON.stringify(s);
      const block = [
        "  quranExamples: [",
        "    {",
        ...Object.entries(ex).map(([k, val], i, arr) => `      ${k}: ${q(val)}${i < arr.length - 1 ? "," : ""}`),
        "    }",
        "  ]",
      ].join(nl);
      const m = src.match(/(\S)(\s*)\};?\s*$/);
      if (!m) { report[report.length - 1].status = "insert-failed"; continue; }
      const out = src.slice(0, m.index + 1) + (m[1] === "," || m[1] === "{" ? "" : ",") + nl + nl + block + nl + "};" + nl;
      load(file, out); // must still parse
      fs.writeFileSync(file, out);
    }
  }
}
fs.writeFileSync(path.join(DATA, "word-report.json"), JSON.stringify(report, null, 2));
const counts = {};
report.forEach((r) => (counts[r.status] = (counts[r.status] || 0) + 1));
console.log(counts);
