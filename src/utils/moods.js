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
  if (/[وي]$/.test(body) || /ى$/.test(body) || /يَا$/.test(body)) {
    if (/ى$/.test(body)) return "defective-a"; // يَنْسَى
    if (/يَا$/.test(body)) return "defective-a"; // يُحْيَا (ى is written ا after ي)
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
  if (form === "IX" || (prevVowel === FATHA && (form === "VII" || form === "VIII"))) {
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
  // Two hamzas, the second with sukun, merge into a long vowel:
  // أَأْكُلُ → آكُلُ ، أُؤْبَى → أُوبَى ، أُؤْمِنُ → أُومِنُ
  return word.replace(/^أَأْ/, "آ").replace(/^أُ[أؤ]ْ(?!و)/, "أُو");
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
      const stem = body.replace(/[ىا]$/, "").replace(/َ$/, "").replace(/َّ$/, "ّ"); // يَنْس، يَتَوَلّ، يُحْي
      if (SINGLE.includes(k)) { ind = sub = p + stem + FATHA + "ى"; jus = p + stem + FATHA; }
      if (DUAL.includes(k)) { ind = p + stem + FATHA + "يَانِ"; sub = jus = p + stem + FATHA + "يَا"; }
      if (MASC_PL.includes(k)) { ind = p + stem + FATHA + "وْنَ"; sub = jus = p + stem + FATHA + "وْا"; }
      if (k === "2fs") { ind = p + stem + FATHA + "يْنَ"; sub = jus = p + stem + FATHA + "يْ"; }
      if (FEM_PL.includes(k)) { ind = sub = jus = p + stem + FATHA + "يْنَ"; }
    }

    const tidy = (x) => fixHamzaSeat(k === "1s" ? fix1s(x) : x).replace(/أَا/g, "آ").replace(/يَى$/, "يَا").replace(/نْنَ$/, "نَّ"); // يَقْرَآنِ ; يُحْيَا ; يَكُنْنَ → يَكُنَّ
    present[k] = tidy(ind);
    subjunctive[k] = tidy(sub);
    jussive[k] = tidy(jus);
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
    } else if (rest[1] === SUKUN || rest[1] === SHADDA) {
      // starts with a consonant cluster (اُكْتُبْ) or a doubled letter (اِتَّخِذْ): add hamzat al-wasl
      // When "you (m.)" has no cluster to judge by (doubled شُكَّ), use this form's own vowel: اُشْكُكْنَ
      rest = (w[1] === SUKUN ? wasl : rest[3] === DAMMA ? "اُ" : "اِ") + rest;
    }
    // اِأْتَمِرْ → اِئْتَمِرْ (forms already written ائْ / اؤْ are left as they are)
    imperative[k] = /^ا[ئؤ]/.test(rest) ? rest : fixHamzaSeat(rest);
    imperative[k] = imperative[k].replace(/نْنَ$/, "نَّ"); // كُنْنَ → كُنَّ
  }

  return { present, subjunctive, jussive, imperative };
}

// ------------------------------------------------------------------
// PAST (active or passive) from one fully vowelled 3ms past form,
// e.g. كَتَبَ، عَاشَ، أَرَادَ، رَمَى، دَعَا، نَسِيَ، مَدَّ، أَحَبَّ، كُتِبَ
// `present` (3ms, vowelled) is used for Form I hollow / doubled vowels.
// ------------------------------------------------------------------
const SUFFIX_V = { "3ms": FATHA, "3md": FATHA + "ا", "3mp": DAMMA + "وا", "3fs": FATHA + "تْ", "3fd": FATHA + "تَا" };
const SUFFIX_C = {
  "3fp": "نَ", "2ms": "تَ", "2md": "تُمَا", "2mp": "تُمْ", "2fs": "تِ", "2fd": "تُمَا", "2fp": "تُنَّ",
  "1s": "تُ", "1p": "نَا",
};

/** stem ending in a consonant + a suffix starting with a consonant: كَتَبْ + تُ ; ثَبَتْ+تُ → ثَبَتُّ ; سَكَنْ+نَا → سَكَنَّا */
function joinC(stem, suf) {
  const last = stem[stem.length - 1];
  if (last === suf[0] && (last === "ت" || last === "ن")) {
    return stem + SHADDA + suf.slice(1);
  }
  return stem + SUKUN + suf;
}

export function buildPast(past3ms, { weakType = "", form = "I", present = "", passive = false, pastOnly = false } = {}) {
  if (!isVowelled(past3ms)) return null;
  let w = past3ms.replace(/([َُِ])ّ/g, "ّ$1"); // shadda before vowel
  const out = {};
  const all = [...Object.keys(SUFFIX_V), ...Object.keys(SUFFIX_C)];

  // ---- defective, -ā type: رَمَى، دَعَا، أَعْطَى، اِشْتَرَى، سَمَّى، رَأَى
  if (/[ىا]$/.test(w) && !/َّ?$/.test(w)) {
    const y = w.endsWith("ا") && form === "I" ? "و" : "ي";
    const stem = w.replace(/َ?[ىا]$/, ""); // رَم
    const s = stem + FATHA;
    Object.assign(out, {
      "3ms": w, "3md": s + y + "َا", "3mp": s + "وْا", "3fs": s + "تْ", "3fd": s + "تَا", "3fp": s + y + "ْنَ",
      "2ms": s + y + "ْتَ", "2md": s + y + "ْتُمَا", "2mp": s + y + "ْتُمْ", "2fs": s + y + "ْتِ", "2fd": s + y + "ْتُمَا",
      "2fp": s + y + "ْتُنَّ", "1s": s + y + "ْتُ", "1p": s + y + "ْنَا",
    });
  }

  // ---- defective, -iya type: نَسِيَ، بَقِيَ، رُمِيَ (passive)
  else if (/ِيَ$/.test(w)) {
    const s = w.replace(/ِيَ$/, ""); // نَس
    Object.assign(out, {
      "3ms": w, "3md": s + "ِيَا", "3mp": s + "ُوا", "3fs": s + "ِيَتْ", "3fd": s + "ِيَتَا", "3fp": s + "ِينَ",
      "2ms": s + "ِيتَ", "2md": s + "ِيتُمَا", "2mp": s + "ِيتُمْ", "2fs": s + "ِيتِ", "2fd": s + "ِيتُمَا",
      "2fp": s + "ِيتُنَّ", "1s": s + "ِيتُ", "1p": s + "ِينَا",
    });
  }

  // ---- doubled: مَدَّ، ظَلَّ، أَحَبَّ، اِحْمَرَّ، اِنْضَمَّ، مُدَّ (passive)
  else if (/َّ$/.test(w)) {
    const m = w.match(/^(.*?)([^ً-ْ])([َُِْ]?)([^ً-ْ])َّ$/u);
    for (const k of Object.keys(SUFFIX_V)) out[k] = w.slice(0, -1) + SUFFIX_V[k];
    if (m) {
      const [, before, prev, prevVowel, c] = m;
      let open;
      if (form === "IV" || form === "X") {
        // أَحَبَّ → أَحْبَبْ ، اِسْتَمَرَّ → اِسْتَمْرَرْ
        open = before + prev + SUKUN + c + (passive ? KASRA : FATHA) + c;
      } else {
        // مَدَّ → مَدَدْ ، ظَلَّ (يَظَلُّ) → ظَلِلْ ، اِحْمَرَّ → اِحْمَرَرْ ، مُدَّ → مُدِدْ
        let v = FATHA;
        if (passive) v = KASRA;
        else if (form === "I" && /َ[^ً-ْ]ّ[َُِ]?$/.test(present.replace(/([َُِ])ّ/g, "ّ$1"))) v = KASRA; // يَظَلُّ → ظَلِلْتُ
        open = before + prev + prevVowel + c + v + c;
      }
      for (const k of Object.keys(SUFFIX_C)) out[k] = joinC(open, SUFFIX_C[k]);
    }
  }

  // ---- hollow: عَاشَ، قَالَ، خَافَ، أَرَادَ، اِحْتَاجَ، اِسْتَطَاعَ، قِيلَ (passive)
  else if (
    (weakType === "hollow" || /^[^ً-ْ]َا[^ً-ْ]َ$/.test(w)) &&
    /(َا|ِي)[^ً-ْ]َ$/.test(w)
  ) {
    const body = w.slice(0, -1); // عَاش
    for (const k of Object.keys(SUFFIX_V)) out[k] = body + SUFFIX_V[k];
    let short;
    if (form === "I" && !passive) {
      // vowel of the first letter from the present: يَقُولُ → قُلْتُ ، يَعِيشُ / يَخَافُ → عِشْتُ / خِفْتُ
      const v = /ُو[^ً-ْ]/.test(present) ? DAMMA : KASRA;
      short = body.replace(/^([^ً-ْ])َا/, `$1${v}`);
    } else {
      // derived forms and passive: just drop the long vowel (أَرَادَ → أَرَدْ ، قِيلَ → قِلْ)
      short = body.replace(/(َ)ا([^ً-ْ])$/, "$1$2").replace(/(ِ)ي([^ً-ْ])$/, "$1$2");
    }
    for (const k of Object.keys(SUFFIX_C)) out[k] = joinC(short, SUFFIX_C[k]);
  }

  // ---- لَيْسَ (past-only): the ي drops before a consonant ending: لَسْتُ، لَسْنَا
  else if (pastOnly && /َيْ[^ً-ْ]َ$/.test(w)) {
    const body = w.slice(0, -1); // لَيْس
    for (const k of Object.keys(SUFFIX_V)) out[k] = body + SUFFIX_V[k];
    const short = body.replace(/َيْ([^ً-ْ])$/, "َ$1"); // لَس
    for (const k of Object.keys(SUFFIX_C)) out[k] = joinC(short, SUFFIX_C[k]);
  }

  // ---- sound (incl. hamzated / assimilated)
  else {
    const body = w.replace(/َ$/, ""); // كَتَب
    for (const k of Object.keys(SUFFIX_V)) out[k] = body + SUFFIX_V[k];
    for (const k of Object.keys(SUFFIX_C)) out[k] = joinC(body, SUFFIX_C[k]);
  }

  for (const k of all) out[k] = fixHamzaSeat(out[k]).replace(/أَا/g, "آ"); // قَرَأَا → قَرَآ
  out["3ms"] = past3ms;
  return out;
}
