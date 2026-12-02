// List Qur'anic verbs (root+form+lemma) by frequency, mark which are already in the dictionary.
const fs = require("fs"), p = require("path");
const REPO = process.argv[2];
const BW = {"'":"ء","|":"آ",">":"أ","&":"ؤ","<":"إ","}":"ئ","A":"ا","b":"ب","p":"ة","t":"ت","v":"ث","j":"ج","H":"ح","x":"خ","d":"د","*":"ذ","r":"ر","z":"ز","s":"س","$":"ش","S":"ص","D":"ض","T":"ط","Z":"ظ","E":"ع","g":"غ","_":"","f":"ف","q":"ق","k":"ك","l":"ل","m":"م","n":"ن","h":"ه","w":"و","Y":"ى","y":"ي","F":"ً","N":"ٌ","K":"ٍ","a":"َ","u":"ُ","i":"ِ","~":"ّ","o":"ْ","`":"ٰ","{":"ا","^":"","#":"","@":"","[":"","]":"",";":"",",":"",".":"",":":"","\"":"","-":"","+":"","%":"","!":"","=":""};
const ar = s => [...s].map(c => BW[c] ?? c).join("");
const lines = fs.readFileSync(p.join(REPO, "scripts/quran/data/quranic-corpus-morphology-0.4.txt"), "utf8").split(/\r?\n/);
const m = new Map();
for (const l of lines) {
  if (!l.includes("POS:V")) continue;
  const f = l.split("\t")[3];
  const lem = (f.match(/LEM:([^|]+)/) || [])[1], root = (f.match(/ROOT:([^|]+)/) || [])[1];
  if (!lem || !root) continue;
  const form = (f.match(/\|\((I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII)\)/) || [, "I"])[1];
  const key = root + "|" + form + "|" + lem;
  const o = m.get(key) || { root: [...root].map(c => c === "A" ? "ء" : ar(c)).join("-"), form, lem: ar(lem), n: 0, pass: 0 };
  o.n++; if (/PASS/.test(f)) o.pass++;
  m.set(key, o);
}
// dictionary roots+forms
const norm = r => r.replace(/[أإآؤئا]/g, "ء").replace(/[ىو]$/, "ي");
const have = new Set();
(function w(d) { for (const x of fs.readdirSync(d)) { const q = p.join(d, x); if (fs.statSync(q).isDirectory()) w(q); else { const t = fs.readFileSync(q, "utf8"); const r = (t.match(/^\s*root:\s*"([^"]+)"/m) || [])[1], fo = (t.match(/^\s*form:\s*"Form ([IVX]+)"/m) || [])[1]; if (r && fo) have.add(norm(r) + "|" + fo); } } })(p.join(REPO, "src/data/verbs"));
const all = [...m.values()].sort((a, b) => b.n - a.n);
const missing = all.filter(o => !have.has(norm(o.root) + "|" + o.form));
fs.writeFileSync(p.join(__dirname, "qverbs-missing.json"), JSON.stringify(missing, null, 1));
console.log("quran verb lemmas", all.length, "in dictionary", all.length - missing.length, "missing", missing.length);
console.log("missing with >=10 occurrences", missing.filter(o => o.n >= 10).length, ">=3", missing.filter(o => o.n >= 3).length);
console.log(missing.slice(0, 40).map(o => `${o.lem} (${o.form}, ${o.root}) ×${o.n}`).join("\n"));
