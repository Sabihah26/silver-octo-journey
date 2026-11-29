// Usage: npm run quran:translations  (or: node scripts/quran/add-translations.cjs [--apply])
// Only fills examples whose translation is still empty. Without --apply it
// only writes a report (data/translation-report.json).
// For every quranExamples entry, builds the English from the Quranic Arabic
// Corpus word-by-word translation, covering exactly the words in the excerpt.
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
const CACHE = path.join(DATA, "wbw");
fs.mkdirSync(CACHE, { recursive: true });

const tanzil = {};
for (const l of fs.readFileSync(path.join(DATA, "quran-uthmani.txt"), "utf8").split(/\r?\n/)) {
  const m = l.match(/^(\d+)\|(\d+)\|(.*)$/);
  if (!m) continue;
  let text = m[3].trim();
  if (m[2] === "1" && m[1] !== "1" && m[1] !== "9") text = text.replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ /, "");
  tanzil[`${m[1]}:${m[2]}`] = text;
}
const hasLetter = (t) => /[ء-يٱ]/.test(t) && t !== "۞";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const decode = (s) => s
  .replace(/&ndash;/g, "–").replace(/&mdash;/g, "—").replace(/&amp;/g, "&")
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).trim();

async function wordGlosses(s, v) {
  const file = path.join(CACHE, `${s}_${v}.html`);
  if (!fs.existsSync(file)) {
    const res = await fetch(`https://corpus.quran.com/wordbyword.jsp?chapter=${s}&verse=${v}`, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; dictionary-builder)" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${s}:${v}`);
    fs.writeFileSync(file, await res.text());
    await sleep(1200); // be gentle with the Corpus server
  }
  const html = fs.readFileSync(file, "utf8");
  const glosses = {};
  const re = /<span class="location">\((\d+):(\d+):(\d+)\)<\/span><br\/>[\s\S]*?<br\/>([^<]*)<\/td>/g;
  let m;
  while ((m = re.exec(html))) {
    if (+m[1] === s && +m[2] === v) glosses[+m[3]] = decode(m[4]);
  }
  return glosses;
}

function walk(d) {
  return fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith(".js") ? [path.join(d, e.name)] : []);
}

(async () => {
  const report = [];
  for (const file of ["verbs", "nouns", "adjectives", "adverbs"].flatMap((d) => walk(path.join(repo, "src/data", d)))) {
    let src = fs.readFileSync(file, "utf8");
    if (!src.includes("quranExamples")) continue;
    const re = /(reference: "Qur'an (\d+):(\d+)",\s*arabic: "([^"]*)"[^}]*?translation: )""/g;
    const edits = [];
    let m;
    while ((m = re.exec(src))) {
      const [all, head, s, v, arabic] = m;
      if (!tanzil[`${s}:${v}`]) { report.push({ file: path.basename(file), ref: `${s}:${v}`, status: "unknown verse" }); continue; }
      const tokens = tanzil[`${s}:${v}`].split(" ");
      const startsCut = arabic.startsWith("… ");
      const endsCut = arabic.endsWith(" …");
      const plain = arabic.replace(/^… /, "").replace(/ …$/, "");
      const plainToks = plain.split(" ");
      // Locate the excerpt in the verse tokens.
      let at = -1;
      for (let i = 0; i + plainToks.length <= tokens.length; i++) {
        if (plainToks.every((t, j) => tokens[i + j] === t)) { at = i; break; }
      }
      if (at < 0) { report.push({ file: path.basename(file), ref: `${s}:${v}`, status: "excerpt not in Tanzil" }); continue; }
      const firstWord = tokens.slice(0, at).filter(hasLetter).length + 1;
      const count = plainToks.filter(hasLetter).length;
      const g = await wordGlosses(+s, +v);
      const parts = [];
      for (let w = firstWord; w < firstWord + count; w++) parts.push(g[w]);
      if (parts.some((p) => p === undefined)) {
        report.push({ file: path.basename(file), ref: `${s}:${v}`, status: "missing glosses", firstWord, count, have: Object.keys(g).length });
        continue;
      }
      const english = (startsCut ? "… " : "") + parts.join(" ") + (endsCut ? " …" : "");
      edits.push({ all, replacement: `${head}${JSON.stringify(english)}` });
      report.push({ file: path.basename(file), ref: `${s}:${v}`, status: "ok", english });
    }
    if (APPLY && edits.length) {
      for (const e of edits) src = src.replace(e.all, e.replacement);
      eval("(" + src.replace(/^[\s\S]*?export default/, "").replace(/;\s*$/, "") + ")");
      fs.writeFileSync(file, src);
    }
  }
  fs.writeFileSync(path.join(DATA, "translation-report.json"), JSON.stringify(report, null, 2));
  const counts = {};
  report.forEach((r) => (counts[r.status] = (counts[r.status] || 0) + 1));
  console.log(counts);
})().catch((e) => { console.error(e); process.exit(1); });
