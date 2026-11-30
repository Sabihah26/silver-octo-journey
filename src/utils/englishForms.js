// src/utils/englishForms.js
// ------------------------------------------------------------------
// English gloss for one person of one tense, e.g.
//   englishForPerson(verb, "past", "3mp")        → "they (m) bought"
//   englishForPerson(verb, "present", "1s")      → "I buy"
//   englishForPerson(verb, "passivePast", "2fs") → "you (f) were sent"
// Built from the verb's own "he …" phrases (englishByType) so irregular
// English forms (bought, sent, was taken) come from the data.
// ------------------------------------------------------------------

export const EN_PRONOUNS = {
  "3ms": "he",
  "3md": "they two (m)",
  "3mp": "they (m)",
  "3fs": "she",
  "3fd": "they two (f)",
  "3fp": "they (f)",
  "2ms": "you (m)",
  "2md": "you two (m)",
  "2mp": "you (m, pl)",
  "2fs": "you (f)",
  "2fd": "you two (f)",
  "2fp": "you (f, pl)",
  "1s": "I",
  "1p": "we",
};

// engine tense name → englishByType key in the verb files
const TYPE_KEY = {
  past: "past",
  present: "present",
  imperative: "imperative",
  passivePast: "passive-past",
  passivePresent: "passive-present",
  negativePast: "negative-past",
  negativePresent: "negative-present",
  negativeFuture: "negative-future",
  future_sa: "future-sa",
  future_sawfa: "future-sawfa",
  jussive: "jussive",
  subjunctive: "subjunctive",
};

const isThirdSingular = (p) => p === "3ms" || p === "3fs";
const ARABIC = /[؀-ۿ]/;

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** "to take part, share; to join" → "take part". Skips Arabic phrases. */
export function bareVerb(verb) {
  const simple = verb?.english?.simple || "";
  const part = simple.split(/[;,]/).find((x) => x.trim() && !ARABIC.test(x)) || "";
  return part.replace(/^\s*to\s+/i, "").trim();
}

/** Put the right pronoun on a "he …" / "it …" / "they …" phrase and fix be/do/have agreement. */
function swapSubject(phrase, p) {
  const pron = EN_PRONOUNS[p];
  const start = (verbWord) => new RegExp(`^(${escapeRe(pron)}) ${verbWord}\\b`);
  return phrase
    .split(/\s*;\s*/)
    .map((seg) => {
      if (/^they\b/i.test(seg)) {
        // "they were equal" → "she was equal", "I was equal"
        let t = seg.replace(/^they\b/i, pron);
        if (isThirdSingular(p) || p === "1s") {
          t = t
            .replace(start("were"), "$1 was")
            .replace(start("are"), `$1 ${p === "1s" ? "am" : "is"}`);
        }
        return t;
      }
      if (!/^(he|she|it)\b/i.test(seg)) return seg;
      let s = seg.replace(/^(he|she|it)\b/i, pron);
      if (!isThirdSingular(p)) {
        const I = p === "1s";
        s = s
          .replace(start("was"), `$1 ${I ? "was" : "were"}`)
          .replace(start("is"), `$1 ${I ? "am" : "are"}`)
          .replace(start("does"), "$1 do")
          .replace(start("has"), "$1 have");
      }
      return s;
    })
    .join("; ");
}

/**
 * @param {object} verb   verb data object
 * @param {string} tense  engine tense name (past, present, passivePast, jussive, …)
 * @param {string} p      person key (3ms … 1p)
 */
export function englishForPerson(verb, tense, p) {
  const byType = verb?.englishByType || {};
  const bare = bareVerb(verb);
  const pron = EN_PRONOUNS[p] || "";
  const phrase = byType[TYPE_KEY[tense]];

  // "be able (to)" → I am able / she is able / they are able
  const be = /^be\s+/i.test(bare) ? bare.replace(/^be\s+/i, "") : null;
  const beForm = p === "1s" ? "am" : isThirdSingular(p) ? "is" : "are";

  switch (tense) {
    case "present":
      if (be) return `${pron} ${beForm} ${be}`;
      // "he buys" from the data for he/she; everyone else takes the bare verb
      if (isThirdSingular(p) && phrase && /^(he|she|it)\b/i.test(phrase)) return swapSubject(phrase, p);
      return bare ? `${pron} ${bare}` : swapSubject(phrase || "", p);

    case "negativePresent":
      if (be) return `${pron} ${beForm} not ${be}`;
      return bare
        ? `${pron} ${isThirdSingular(p) ? "does" : "do"} not ${bare}`
        : swapSubject(phrase || "", p);

    case "imperative":
      return phrase || (bare ? `${bare}!` : "");

    case "jussive":
    case "subjunctive":
      return bare ? `(that) ${pron} ${bare}` : "";

    case "future_sa":
    case "future_sawfa":
      return bare ? `${pron} will ${bare}` : swapSubject(phrase || "", p);

    case "negativeFuture":
      return bare ? `${pron} will not ${bare}` : swapSubject(phrase || "", p);

    case "negativePast":
      return bare ? `${pron} did not ${bare}` : swapSubject(phrase || "", p);

    default: {
      // past, passivePast, passivePresent: the data has the irregular English
      const passive = tense === "passivePast" || tense === "passivePresent";
      if (!phrase || /^(n\/a|not normally used)/i.test(phrase)) return passive ? "—" : "";
      if (/^(he|she|it|they)\b/i.test(phrase)) return swapSubject(phrase, p);
      // impersonal ("victory was achieved"): only the he-form has it
      return p === "3ms" ? phrase : "—";
    }
  }
}
