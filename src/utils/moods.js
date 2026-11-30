// src/utils/moods.js
// ------------------------------------------------------------------
// Builds the full 14-person present (indicative), subjunctive,
// jussive and imperative from ONE fully vowelled 3ms present form,
// e.g. يَكْتُبُ، يُسَافِرُ، يَقُولُ، يَدْعُو، يَرْمِي، يَنْسَى، يَمُدُّ.
//
// Endings are vowelled properly and each weak-verb type is handled
// from the shape of the word itself, so it works for every form.
// ------------------------------------------------------------------

const FATHA = "َ";
const DAMMA = "ُ";
const KASRA = "ِ";
const SUKUN = "ْ";
const SHADDA = "ّ";
const HARAKAT = /[ً-ْ]/;

const PREFIX = {
  "3ms": "ي", "3md": "ي", "3mp": "ي", "3fs": "ت", "3fd": "ت", "3fp": "ي",
  "2ms": "ت", "2md": "ت", "2mp": "ت", "2fs": "ت", "2fd": "ت", "2fp": "ت",
  "1s": "أ", "1p": "ن",
};

const SINGLE = ["3ms", "3fs", "2ms", "1s", "1p"];
const DUAL = ["3md", "3fd", "2md", "2fd"];
const MASC_PL = ["3mp", "2mp"];
const FEM_PL = ["3fp", "2fp"];

/** True when the word carries short-vowel marks we can rely on. */
export function isVowelled(word) {
  return typeof word === "string" && HARAKAT.test(word);
}

/** Classify the 3ms present from its ending / shape. */
function classify(body, weakType) {
  if (/[وي]$/.test(body) || /ى$/.test(body) || /َى$/.test(body)) {
    if (/ى$/.test(body)) return "defective-a"; // يَنْسَى
    if (/ُو$/.test(body)) return "defective-u"; // يَدْعُو
    if (/ِي$/.test(body)) return "defective-i"; // يَرْمِي
  }
  if (body.endsWith(SHADDA)) return "doubled"; // يَمُدّ، يَحْمَرّ
  if (weakType === "hollow" && /[َُِ][اوي][^ً-ْ]$/.test(body)) {
    return "hollow"; // يَقُول، يَبِيع، يَخَاف، يُرِيد
  }
  return "sound";
}

/** Shorten a hollow stem: قُول → قُل، بِيع → بِع، خَاف → خَف */
function shortenHollow(body) {
  return body.replace(/([َُِ])[اوي]([^ً-ْ])$/, "$1$2");
}

/** Unpack a doubled stem before a consonant ending: مُدّ → مْدُد ، حِبّ → حْبِب ، حْمَرّ → حْمَرِر */
function unpackDoubled(body, form) {
  // body ends with: [prev letter][vowel?][C]ّ
  const m = body.match(/^(.*?)([^ً-ْ])([َُِْ]?)([^ً-ْ])ّ$/u);
  if (!m) return body.slice(0, -1) + SUKUN;
  const [, before, prev, prevVowel, c] = m;
  if (form === "IX" || prevVowel === FATHA && form !== "I") {
    // اِحْمَرَّ: يَحْمَرِرْنَ — keep the fatha, the doubled letter takes kasra
    return before + prev + prevVowel + c + KASRA + c;
  }
  // the vowel moves to the first of the doubled pair, the letter before takes sukun
  const v = prevVowel && prevVowel !== SUKUN ? prevVowel : KASRA;
  return before + prev + SUKUN + c + v + c;
}

/**
 * Put each hamza (after the first letter) on the seat its vowels need:
 *   يَجِيءُونَ → يَجِيئُونَ، يَجِءْنَ → يَجِئْنَ، يَبْدَأُونَ → يَبْدَؤُونَ، جِءْ → جِئْ
 * A final hamza after a long vowel stays on the line: يَجِيءُ، يَشَاءُ.
 */
function fixHamzaSeat(word) {
  if (!word) return word;
  const ch = [...word];
  const isH = (c) => /[ً-ْ]/.test(c);
  for (let i = 1; i < ch.length; i++) {
    if (!/[ءأؤئ]/.test(ch[i])) continue;
    const own = isH(ch[i + 1] || "") ? ch[i + 1] : "";
    const after = ch.slice(i + 1 + (own ? 1 : 0)).join("");
    const final = after === "";
    // previous vowel: a short vowel mark, or a long letter ا / و / ي, or a sukun on ي
    let j = i - 1, prevMark = "";
    if (isH(ch[j])) { prevMark = ch[j]; j--; }
    const prevLetter = ch[j];
    let prev = "";
    if (prevMark === KASRA || (prevMark === "" && prevLetter === "ي")) prev = "i";
    else if (prevMark === DAMMA || (prevMark === "" && prevLetter === "و")) prev = "u";
    else if (prevMark === FATHA) prev = "a";
    else if (prevMark === "" && prevLetter === "ا") prev = "A"; // long a
    else prev = "-"; // sukun / none

    let seat;
    if (final && !own) {
      // word-final, no vowel of its own (يَجِيءُ already stripped / جِءْ handled with sukun below)
      seat = prev === "i" && prevMark ? "ئ" : prev === "u" && prevMark ? "ؤ" : prev === "a" ? "أ" : "ء";
    } else if (final && own === SUKUN) {
      seat = prev === "i" ? "ئ" : prev === "u" ? "ؤ" : "أ";
    } else if (final) {
      // final with a case vowel: يَقْرَأُ، يَجِيءُ، يَشَاءُ، يَبْطُؤُ
      if (prevMark === "" && /[اوي]/.test(prevLetter)) seat = "ء";
      else if (own === KASRA || prev === "i") seat = "ئ";
      else if (prev === "u") seat = "ؤ";
      else seat = "أ";
    } else if (own === KASRA || prev === "i") seat = "ئ";
    else if (prevMark === "" && prevLetter === "و") seat = "ء"; // يَسُوءَانِ، يَسُوءُونَ
    else if (own === DAMMA || prev === "u") seat = "ؤ";
    else if (prev === "A" && own === FATHA) seat = "ء";
    else seat = "أ";
    ch[i] = seat;
  }
  return ch.join("");
}

function fix1s(word) {
  // أَأْكُلُ → آكُلُ
  return word.replace(/^أَأْ/, "آ");
}

/**
 * @param {string} present3ms fully vowelled, e.g. "يُسَافِرُ"
 * @param {string} weakType   from the root (used to confirm hollow verbs)
 * @param {string} form       "I" … "X"
 * @returns {{present, subjunctive, jussive, imperative}} 14-person maps (imperative: 2nd person only)
 */
export function buildMoods(present3ms, weakType, form, root = []) {
  if (!isVowelled(present3ms) || !/^[يتأن]/.test(present3ms)) return null;
  // write shadda before its vowel everywhere (مِّ → مّ + ِ) so endings match one way
  present3ms = present3ms.replace(/([َُِ])ّ/g, "ّ$1");

  const pv = present3ms[1]; // prefix vowel: َ or ُ
  if (pv !== FATHA && pv !== DAMMA) return null;

  // body = everything after prefix + its vowel, without the final indicative vowel
  let body = present3ms.slice(2).replace(/[َُِ]$/, "");
  // يَمُدُّ is written with damma before or after the shadda
  body = body.replace(/[َُِ]?ّ[َُِ]?$/, SHADDA);

  const type = classify(body, weakType);
  const pre = (k) => PREFIX[k] + pv;

  const present = {};
  const subjunctive = {};
  const jussive = {};

  for (const k of Object.keys(PREFIX)) {
    const p = pre(k);
    let ind, sub, jus;

    if (type === "sound") {
      if (SINGLE.includes(k)) { ind = p + body + DAMMA; sub = p + body + FATHA; jus = p + body + SUKUN; }
      if (DUAL.includes(k)) { ind = p + body + FATHA + "انِ"; sub = jus = p + body + FATHA + "ا"; }
      if (MASC_PL.includes(k)) { ind = p + body + DAMMA + "ونَ"; sub = jus = p + body + DAMMA + "وا"; }
      if (k === "2fs") { ind = p + body + KASRA + "ينَ"; sub = jus = p + body + KASRA + "ي"; }
      if (FEM_PL.includes(k)) { ind = sub = jus = p + body + SUKUN + "نَ"; }
    }

    else if (type === "hollow") {
      const short = shortenHollow(body);
      if (SINGLE.includes(k)) { ind = p + body + DAMMA; sub = p + body + FATHA; jus = p + short + SUKUN; }
      if (DUAL.includes(k)) { ind = p + body + FATHA + "انِ"; sub = jus = p + body + FATHA + "ا"; }
      if (MASC_PL.includes(k)) { ind = p + body + DAMMA + "ونَ"; sub = jus = p + body + DAMMA + "وا"; }
      if (k === "2fs") { ind = p + body + KASRA + "ينَ"; sub = jus = p + body + KASRA + "ي"; }
      if (FEM_PL.includes(k)) { ind = sub = jus = p + short + SUKUN + "نَ"; }
    }

    else if (type === "doubled") {
      const open = unpackDoubled(body, form);
      if (SINGLE.includes(k)) { ind = p + body + DAMMA; sub = p + body + FATHA; jus = p + body + FATHA; }
      if (DUAL.includes(k)) { ind = p + body + FATHA + "انِ"; sub = jus = p + body + FATHA + "ا"; }
      if (MASC_PL.includes(k)) { ind = p + body + DAMMA + "ونَ"; sub = jus = p + body + DAMMA + "وا"; }
      if (k === "2fs") { ind = p + body + KASRA + "ينَ"; sub = jus = p + body + KASRA + "ي"; }
      if (FEM_PL.includes(k)) { ind = sub = jus = p + open + SUKUN + "نَ"; }
    }

    else if (type === "defective-i") {
      // يَرْمِي
      const stem = body.replace(/ِي$/, ""); // يَرْم
      if (SINGLE.includes(k)) { ind = p + stem + KASRA + "ي"; sub = p + stem + KASRA + "يَ"; jus = p + stem + KASRA; }
      if (DUAL.includes(k)) { ind = p + stem + KASRA + "يَانِ"; sub = jus = p + stem + KASRA + "يَا"; }
      if (MASC_PL.includes(k)) { ind = p + stem + DAMMA + "ونَ"; sub = jus = p + stem + DAMMA + "وا"; }
      if (k === "2fs") { ind = p + stem + KASRA + "ينَ"; sub = jus = p + stem + KASRA + "ي"; }
      if (FEM_PL.includes(k)) { ind = sub = jus = p + stem + KASRA + "ينَ"; }
    }

    else if (type === "defective-u") {
      // يَدْعُو
      const stem = body.replace(/ُو$/, ""); // يَدْع
      if (SINGLE.includes(k)) { ind = p + stem + DAMMA + "و"; sub = p + stem + DAMMA + "وَ"; jus = p + stem + DAMMA; }
      if (DUAL.includes(k)) { ind = p + stem + DAMMA + "وَانِ"; sub = jus = p + stem + DAMMA + "وَا"; }
      if (MASC_PL.includes(k)) { ind = p + stem + DAMMA + "ونَ"; sub = jus = p + stem + DAMMA + "وا"; }
      if (k === "2fs") { ind = p + stem + KASRA + "ينَ"; sub = jus = p + stem + KASRA + "ي"; }
      if (FEM_PL.includes(k)) { ind = sub = jus = p + stem + DAMMA + "ونَ"; }
    }

    else if (type === "defective-a") {
      // يَنْسَى، يَتَوَلَّى
      const stem = body.replace(/ى$/, "").replace(/َ$/, "").replace(/َّ$/, "ّ"); // يَنْس، يَتَوَلّ
      if (SINGLE.includes(k)) { ind = sub = p + stem + FATHA + "ى"; jus = p + stem + FATHA; }
      if (DUAL.includes(k)) { ind = p + stem + FATHA + "يَانِ"; sub = jus = p + stem + FATHA + "يَا"; }
      if (MASC_PL.includes(k)) { ind = p + stem + FATHA + "وْنَ"; sub = jus = p + stem + FATHA + "وْا"; }
      if (k === "2fs") { ind = p + stem + FATHA + "يْنَ"; sub = jus = p + stem + FATHA + "يْ"; }
      if (FEM_PL.includes(k)) { ind = sub = jus = p + stem + FATHA + "يْنَ"; }
    }

    present[k] = fixHamzaSeat(k === "1s" ? fix1s(ind) : ind);
    subjunctive[k] = fixHamzaSeat(k === "1s" ? fix1s(sub) : sub);
    jussive[k] = fixHamzaSeat(k === "1s" ? fix1s(jus) : jus);
  }

  // Imperative: 2nd-person jussive without the prefix
  const imperative = {};
  // hamzat al-wasl vowel follows the stem vowel of "you (m.)": اُكْتُبْ، اُدْعُ، اِرْمِ
  const w = jussive["2ms"].slice(2);
  const wasl = w[3] === DAMMA ? "اُ" : "اِ";
  for (const k of ["2ms", "2fs", "2md", "2mp", "2fd", "2fp"]) {
    let rest = jussive[k].slice(2); // drop تَ / تُ
    const r = (root || []).join("");
    if (form === "IV" && /^ؤْ/.test(rest)) {
      rest = "آ" + rest.slice(2); // تُؤْمِنْ → آمِنْ
    } else if (form === "IV" && /^و[^ً-ْ]/.test(rest)) {
      rest = "أَوْ" + rest.slice(1); // تُوصِلْ → أَوْصِلْ
    } else if (form === "IV") {
      rest = "أَ" + rest; // أَرْسِلْ
    } else if (/^ؤَا/.test(rest)) {
      rest = "آ" + rest.slice(3); // تُؤَاخِذْ → آخِذْ
    } else if (/^ؤ/.test(rest)) {
      rest = "أ" + rest.slice(1); // تُؤَثِّرْ → أَثِّرْ
    } else if (/^أْ/.test(rest) && form === "I" && /^[أءا](كل|خذ|مر)$/.test(r)) {
      rest = rest.slice(2); // كُلْ، خُذْ، مُرْ
    } else if (/^أْ/.test(rest) && form === "I") {
      rest = (wasl === "اُ" ? "اؤْ" : "ائْ") + rest.slice(2); // ائْتِ
    } else if (/^ئِ/.test(rest)) {
      rest = "إ" + rest.slice(1); // تَئِدْ → إِدْ
    } else if (rest[1] === SUKUN) {
      // starts with a consonant cluster: add hamzat al-wasl
      rest = wasl + rest;
    }
    imperative[k] = rest;
  }

  return { present, subjunctive, jussive, imperative };
}
