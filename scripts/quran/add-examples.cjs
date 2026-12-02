// Usage: npm run quran:examples  (or: node scripts/quran/add-examples.cjs [--apply])
// Without --apply it only writes a report (data/quran-report.json).
// Matches each verb without quranExamples to a Quranic Arabic Corpus occurrence
// (same root + same verb form), takes the verse text verbatim from Tanzil.
const fs = require("fs");
const path = require("path");

const DATA = path.join(__dirname, "data");
const repo = path.resolve(__dirname, "../..");
for (const f of ["quran-uthmani.txt"].concat(__filename.endsWith("add-examples.cjs") ? ["quranic-corpus-morphology-0.4.txt"] : [])) {
  if (!fs.existsSync(path.join(DATA, f))) {
    console.error(`Missing scripts/quran/data/${f}. See scripts/quran/README.md for where to download it.`);
    process.exit(1);
  }
}
const APPLY = process.argv.includes("--apply");

const corpusLines = fs
  .readFileSync(path.join(DATA, "quranic-corpus-morphology-0.4.txt"), "utf8")
  .split(/\r?\n/)
  .filter((l) => l.startsWith("("));
const tanzil = {};
for (const l of fs.readFileSync(path.join(DATA, "quran-uthmani.txt"), "utf8").split(/\r?\n/)) {
  const m = l.match(/^(\d+)\|(\d+)\|(.*)$/);
  if (m) tanzil[`${m[1]}:${m[2]}`] = m[2] === "1" && m[1] !== "1" && m[1] !== "9" ? m[3].replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ /, "") : m[3];
}

// Corpus words: one entry per word, holding its segments.
const words = new Map();
for (const l of corpusLines) {
  const [loc, , tag, feat] = l.split("\t");
  const [s, v, w] = loc.slice(1, -1).split(":").map(Number);
  const key = `${s}:${v}:${w}`;
  if (!words.has(key)) words.set(key, { s, v, w, segs: [] });
  words.get(key).segs.push({ tag, feat, form: l.split("	")[1] });
}

const hasLetter = (t) => /[ء-يٱ]/.test(t);
const verseTokens = (s, v) => (tanzil[`${s}:${v}`] || "").split(" ");
// Index of the w-th real word (pause marks are separate tokens in Tanzil).
function tokenIndex(tokens, w) {
  let n = 0;
  for (let i = 0; i < tokens.length; i++) {
    if (hasLetter(tokens[i]) && tokens[i] !== "۞") {
      n++;
      if (n === w) return i;
    }
  }
  return -1;
}

// Sanity check: corpus word counts match Tanzil word counts.
const maxW = {};
for (const { s, v, w } of words.values()) maxW[`${s}:${v}`] = Math.max(maxW[`${s}:${v}`] || 0, w);
let mismatch = 0; const badVerse = new Set();
for (const k of Object.keys(maxW)) {
  const real = verseTokens(...k.split(":")).filter((t) => hasLetter(t)).length;
  if (real !== maxW[k]) { mismatch++; badVerse.add(k); }
}
console.error(`verse word-count mismatches: ${mismatch} / ${Object.keys(maxW).length}`);

const BW = {
  "ا": "A", "أ": "A", "إ": "A", "آ": "A", "ء": "A", "ؤ": "A", "ئ": "A",
  "ب": "b", "ت": "t", "ث": "v", "ج": "j", "ح": "H", "خ": "x", "د": "d", "ذ": "*",
  "ر": "r", "ز": "z", "س": "s", "ش": "$", "ص": "S", "ض": "D", "ط": "T", "ظ": "Z",
  "ع": "E", "غ": "g", "ف": "f", "ق": "q", "ك": "k", "ل": "l", "م": "m", "ن": "n",
  "ه": "h", "و": "w", "ي": "y", "ى": "y",
};
const ROMAN = { "Form I": "I", "Form II": "II", "Form III": "III", "Form IV": "IV", "Form V": "V",
  "Form VI": "VI", "Form VII": "VII", "Form VIII": "VIII", "Form IX": "IX", "Form X": "X" };

function rootToBW(root) {
  if (typeof root !== "string") return null;
  const letters = [...root.replace(/[ً-ْٰ]/g, "")].filter((c) => BW[c]);
  if (letters.length < 3) return null;
  return letters.map((c) => BW[c]).join("");
}

const segInfo = (seg) => {
  const f = seg.feat.split("|");
  const root = (f.find((x) => x.startsWith("ROOT:")) || "").slice(5);
  const formM = seg.feat.match(/\|\((I{1,3}|IV|VI{0,3}|IX|X|XI|XII)\)\|/);
  return { root, form: formM ? formM[1] : "I", pos: seg.tag, f };
};

const PERSON = { 1: "first-person", 2: "second-person", 3: "third-person" };
const GENDER = { M: "masculine", F: "feminine" };
const NUM = { S: "singular", D: "dual", P: "plural" };
function describeVerb(form, f) {
  const aspect = f.includes("PERF") ? "perfect" : f.includes("IMPF") ? "imperfect" : f.includes("IMPV") ? "imperative" : "";
  const voice = f.includes("PASS") ? " passive" : "";
  const mood = f.includes("MOOD:SUBJ") ? " subjunctive" : f.includes("MOOD:JUS") ? " jussive" : "";
  const png = f.find((x) => /^[123](M|F)?(S|D|P)$/.test(x));
  let pngText = "";
  if (png) {
    const m = png.match(/^([123])(M|F)?(S|D|P)$/);
    pngText = [PERSON[m[1]], GENDER[m[2]], NUM[m[3]]].filter(Boolean).join(" ").replace(/^(\S+) /, "$1 ");
    pngText = ", " + pngText.replace(/^(first|second|third)-person/, "$&");
  }
  return `Form ${form}${voice} ${aspect}${mood}${pngText}`.replace(/\s+/g, " ").trim();
}
const POS_NAME = { N: "noun", ADJ: "adjective", PN: "proper noun" };
function describeRelated(info, rootAr) {
  const f = info.f;
  if (info.pos === "V") return `${describeVerb(info.form, f)}, a related verb from the same root ${rootAr}`;
  let kind = POS_NAME[info.pos] || "word";
  if (f.includes("ACT") && f.includes("PCPL")) kind = "active participle";
  else if (f.includes("PASS") && f.includes("PCPL")) kind = "passive participle";
  else if (f.includes("VN")) kind = "verbal noun";
  return `${kind[0].toUpperCase() + kind.slice(1)} from the same root ${rootAr}`;
}

function excerpt(tokens, idx) {
  const real = tokens.filter(hasLetter).length;
  if (real <= 20) return tokens.join(" ");
  let a = Math.max(0, idx - 7), b = Math.min(tokens.length, idx + 8);
  return (a > 0 ? "… " : "") + tokens.slice(a, b).join(" ") + (b < tokens.length ? " …" : "");
}

// Load verbs.
function walk(d) {
  return fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith(".js") ? [path.join(d, e.name)] : []);
}
const files = walk(path.join(repo, "src/data/verbs"));
// Verbs whose only Quran match has a different meaning (see word-skip.json).
const skipFile = path.join(__dirname, "word-skip.json");
const SKIP = new Set(fs.existsSync(skipFile) ? Object.keys(JSON.parse(fs.readFileSync(skipFile, "utf8"))) : []);
const report = [];
const usedVerses = new Set();
for (const file of files) {
  const src = fs.readFileSync(file, "utf8");
  if (/quranExamples\s*:/.test(src)) continue;
  let v;
  try { v = eval("(" + src.replace(/^[\s\S]*?export default/, "").replace(/;\s*$/, "") + ")"); }
  catch (e) { report.push({ file, status: "parse-error", error: e.message }); continue; }
  if (!v || v.type !== "verb") continue;
  if (SKIP.has(v.id) || SKIP.has(v.id.split("_")[0])) continue;
  const rootBW = rootToBW(v.root);
  const formKey = (v.form || "").startsWith("Form Iq") ? "I" : ROMAN[v.form];
  if (!rootBW || !formKey) { report.push({ file, id: v.id, status: "no-root-or-form", root: v.root, form: v.form }); continue; }

  const roots = [rootBW];
  if (/[wy]$/.test(rootBW)) roots.push(rootBW.slice(0, -1) + (rootBW.endsWith("w") ? "y" : "w"));
  const verbHits = [], relatedHits = [], otherHits = [];
  for (const wd of words.values()) {
    if (badVerse.has(`${wd.s}:${wd.v}`)) continue;
    for (const seg of wd.segs) {
      if (!seg.feat.startsWith("STEM")) continue;
      const info = segInfo(seg);
      if (!roots.includes(info.root)) continue;
      // Corpus tags some Form IV-looking words as Form I (e.g. أَبْقَىٰ); skip those.
      if (info.pos === "V" && info.form === "I" && /^[><]/.test(seg.form) && !rootBW.startsWith("A")) continue;
      if (info.pos === "V" && info.form === formKey) verbHits.push({ wd, info });
      else if (info.pos !== "V" && info.form === formKey) relatedHits.push({ wd, info });
      else otherHits.push({ wd, info });
    }
  }
  if (!relatedHits.length) relatedHits.push(...otherHits);
  const score = ({ wd, info }) => {
    const toks = verseTokens(wd.s, wd.v).filter(hasLetter).length;
    let sc = toks;
    if (info.f.includes("PERF")) sc -= 30;
    if (info.f.includes("3MS")) sc -= 20;
    if (info.f.includes("PASS")) sc += 40;
    if (usedVerses.has(`${wd.s}:${wd.v}`)) sc += 100;
    return sc;
  };
  let pick = null, use = "verb";
  if (verbHits.length) pick = verbHits.sort((a, b) => score(a) - score(b))[0];
  else if (relatedHits.length) { pick = relatedHits.sort((a, b) => score(a) - score(b))[0]; use = "related word"; }
  if (!pick) { report.push({ file, id: v.id, status: "none", rootBW, form: formKey }); continue; }

  const { wd, info } = pick;
  usedVerses.add(`${wd.s}:${wd.v}`);
  const tokens = verseTokens(wd.s, wd.v);
  const idx = tokenIndex(tokens, wd.w);
  const rootAr = typeof v.root === "string" ? v.root : "";
  const ex = {
    reference: `Qur'an ${wd.s}:${wd.v}`,
    arabic: excerpt(tokens, idx),
    focusWord: tokens[idx],
    lemma: v.arabic?.past || "",
    use,
    morphology: use === "verb" ? describeVerb(formKey, info.f) : describeRelated(info, rootAr),
    translation: "",
    source: "Quranic Arabic Corpus",
    sourceUrl: `https://corpus.quran.com/wordbyword.jsp?chapter=${wd.s}&verse=${wd.v}`,
  };
  report.push({ file, id: v.id, status: use, hits: verbHits.length, ex });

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
    const before = src.slice(0, m.index + 1);
    const comma = m[1] === "," || m[1] === "{" ? "" : ",";
    const out = before + comma + nl + nl + block + nl + "};" + nl;
    // Must still parse.
    eval("(" + out.replace(/^[\s\S]*?export default/, "").replace(/;\s*$/, "") + ")");
    fs.writeFileSync(file, out);
  }
}
fs.writeFileSync(path.join(DATA, "quran-report.json"), JSON.stringify(report, null, 2));
const counts = {};
report.forEach((r) => (counts[r.status] = (counts[r.status] || 0) + 1));
console.log(counts);
