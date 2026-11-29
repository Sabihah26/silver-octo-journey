// Usage: npm run quran:check  (or: node scripts/quran/check-quotes.cjs)
// Checks every quranExamples entry: the Arabic must be copied word for word
// from the Tanzil text (the Corpus terms require verbatim copies), the focus
// word must be in it, and the translation must be filled in.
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

const tanzil = {};
for (const l of fs.readFileSync(path.join(DATA, "quran-uthmani.txt"), "utf8").split(/\r?\n/)) {
  const m = l.match(/^(\d+)\|(\d+)\|(.*)$/);
  if (m) tanzil[`${m[1]}:${m[2]}`] = m[3].trim();
}

function walk(d) {
  return fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith(".js") ? [path.join(d, e.name)] : []);
}

let checked = 0;
const problems = [];
for (const file of ["verbs", "nouns", "adjectives", "adverbs"].flatMap((d) => walk(path.join(repo, "src/data", d)))) {
  const src = fs.readFileSync(file, "utf8");
  const re = /reference: "Qur'an (\d+:\d+)",\s*arabic: "([^"]*)",\s*focusWord: "([^"]*)"[^}]*?translation: "([^"]*)"/g;
  let m;
  while ((m = re.exec(src))) {
    checked++;
    const [, ref, arabic, focus, translation] = m;
    const name = `${path.basename(file)} (${ref})`;
    const plain = arabic.replace(/^… /, "").replace(/ …$/, "");
    if (!tanzil[ref]) problems.push(`${name}: no such verse`);
    else if (!tanzil[ref].includes(plain)) problems.push(`${name}: Arabic is not word for word from the Qur'an text`);
    if (!plain.split(" ").some((w) => w === focus || w.endsWith(focus))) problems.push(`${name}: focus word not in the quote`);
    if (!translation) problems.push(`${name}: translation is empty (run npm run quran:translations)`);
  }
}

console.log(`Checked ${checked} Quran examples.`);
if (problems.length) {
  console.log(problems.join("\n"));
  process.exitCode = 1;
} else {
  console.log("All quotes are verbatim and translated.");
}
