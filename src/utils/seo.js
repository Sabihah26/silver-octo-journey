// src/utils/seo.js
//
// Page titles and descriptions for search engines. <RouteMeta /> in Layout
// calls metaForPath() on every page change and writes the result into
// <head>. The sitemap is built separately by scripts/seo/build-sitemap.cjs.

import { ALL_WORDS } from "../data/access";

export const SITE_URL = "https://www.arabicdictionary.online";
export const SITE_NAME = "Arabic Dictionary";
export const DEFAULT_DESCRIPTION =
  "Learn Arabic vocabulary: verbs with full conjugations, nouns with plurals, " +
  "adjectives and adverbs, each with roots, example sentences and Qur'an examples.";

// Word pages: path pattern → word type. Verb sub-pages (grid, tenses,
// Qur'an examples) all point Google at the main verb page.
const WORD_ROUTES = [
  { type: "verb", re: /^\/verb\/([^/]+)/, base: "/verb/" },
  { type: "noun", re: /^\/noun\/([^/]+)\/?$/, base: "/noun/" },
  { type: "adjective", re: /^\/adjectives\/(?!category(?:\/|$))([^/]+)\/?$/, base: "/adjectives/" },
  { type: "adverb", re: /^\/adverbs\/(?!category(?:\/|$))([^/]+)\/?$/, base: "/adverbs/" },
];

const PAGE_TITLES = {
  "/terms": ["Terms of Service", "The terms for using Arabic Dictionary and buying Premium."],
  "/privacy": ["Privacy Policy", "What personal data Arabic Dictionary collects, why, and your rights."],
  "/refunds": ["Refund Policy", "Arabic Dictionary Premium refunds and cancelling renewal."],
  "/": null, // home uses the plain site name
  "/verbs": ["Arabic verbs", "Arabic verbs by root and form, each with full conjugation tables, masdar, participles and example sentences."],
  "/verbs/categories": ["Arabic verbs by topic", "Arabic verbs grouped by topic, with conjugations and example sentences."],
  "/forms": ["Arabic verb forms I–X", "The ten Arabic verb forms (أوزان) explained, with patterns and example verbs for each."],
  "/nouns": ["Arabic nouns", "Arabic nouns with singular, dual and plural, gender, root and example sentences."],
  "/nouns/categories": ["Arabic nouns by category", "Arabic nouns grouped by category, with plurals, roots and example sentences."],
  "/adjectives": ["Arabic adjectives", "Arabic adjectives with masculine, feminine and plural forms, roots and example sentences."],
  "/adjectives/category": ["Arabic adjectives by category", "Arabic adjectives grouped by category, with all their forms and example sentences."],
  "/adverbs": ["Arabic adverbs", "Arabic adverbs and particles with meanings, roots and example sentences."],
  "/topics": ["Arabic vocabulary by topic", "Arabic words grouped by topic, from food and family to nature and ideas."],
  "/word-of-the-day": ["Arabic word of the day", "A new Arabic word every day, with its meaning, root and example sentences."],
  "/weak-verbs": ["Arabic weak verbs", "Arabic weak verbs (hollow, defective and assimilated) and how they conjugate."],
};

// Personal or account pages: keep them out of search results.
const NOINDEX = /^\/(auth|billing|admin|dev|recent|favourites|study\/(settings|mastery))(\/|$)/;

export function findWord(type, id) {
  const list = ALL_WORDS[type] || [];
  return list.find((w) => String(w.id) === String(id)) || null;
}

// The basic, always-public facts about a word, whatever its data shape.
export function wordBasics(type, w) {
  if (!w) return null;
  const pick = (v) => (v && typeof v === "object" ? v.past || v.simple || "" : v || "");
  const arabic = type === "adjective" ? w.ar : pick(w.arabic) || w.past;
  const tr = type === "adjective" ? w.tr : pick(w.transliteration);
  const english = type === "adjective" ? w.en : type === "verb" ? w.english?.simple || w.english?.detailed : w.english;
  return {
    arabic: arabic || "",
    tr: tr || "",
    present: type === "verb" ? w.transliteration?.present || "" : "",
    english: english || "",
    root: w.root || "",
    plural: type === "noun" ? w.plural || "" : "",
    form: type === "verb" ? w.form || "" : "",
  };
}

const shortMeaning = (english) => {
  const first = String(english).split(/[;(]/)[0].trim();
  return first.length > 50 ? first.slice(0, 47).replace(/[\s,]+\S*$/, "") + "…" : first;
};

export function wordMeta(type, w) {
  const b = wordBasics(type, w);
  if (!b || !b.arabic) return null;
  const meaning = shortMeaning(b.english);
  const title = `${b.arabic} (${b.tr}) – ${meaning} | Arabic ${type}`;
  const facts = [];
  if (b.form) facts.push(`${b.form} verb`);
  if (b.root) facts.push(`root ${b.root}`);
  if (b.plural) facts.push(`plural ${b.plural}`);
  const extras = {
    verb: "Full conjugation, masdar, participles and example sentences",
    noun: "Singular, dual and plural, gender and example sentences",
    adjective: "Masculine, feminine and plural forms and example sentences",
    adverb: "Meaning, usage and example sentences",
  }[type];
  const quran = w.quranExamples?.length ? ", with Qur'an examples" : "";
  const description =
    `${b.arabic} (${b.tr}) means “${b.english}” in Arabic.` +
    (facts.length ? ` ${facts.join(", ").replace(/^./, (c) => c.toUpperCase())}.` : "") +
    ` ${extras}${quran}.`;
  return { title, description };
}

// Everything <RouteMeta /> needs for one URL path.
export function metaForPath(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";

  for (const r of WORD_ROUTES) {
    const m = path.match(r.re);
    if (!m) continue;
    const id = decodeURIComponent(m[1]);
    const meta = wordMeta(r.type, findWord(r.type, id));
    if (meta) return { ...meta, canonical: r.base + encodeURIComponent(id), noindex: false };
    // No such word: keep the "not found" page out of search results.
    return { title: SITE_NAME, description: DEFAULT_DESCRIPTION, canonical: path, noindex: true };
  }

  const cat = path.match(/^\/(verbs|nouns|adjectives|adverbs)\/category\/([^/]+)/) ||
    path.match(/^\/(topics)\/([^/]+)/);
  if (cat) {
    const name = decodeURIComponent(cat[2]).replace(/[-_]+/g, " ");
    const kind = cat[1] === "topics" ? "words" : cat[1];
    return {
      title: `Arabic ${kind}: ${name} | ${SITE_NAME}`,
      description: `Arabic ${kind} for “${name}”, each with its meaning, root and example sentences.`,
      canonical: path,
      noindex: false,
    };
  }

  const page = PAGE_TITLES[path];
  return {
    title: page ? `${page[0]} | ${SITE_NAME}` : `${SITE_NAME} – learn Arabic verbs, nouns and roots`,
    description: page ? page[1] : DEFAULT_DESCRIPTION,
    canonical: path,
    noindex: NOINDEX.test(path),
  };
}

function setTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

export function applyMeta({ title, description, canonical, noindex }) {
  document.title = title;
  const meta = (name, prop = "name") => () => {
    const el = document.createElement("meta");
    el.setAttribute(prop, name);
    return el;
  };
  setTag('meta[name="description"]', meta("description"), "content", description);
  setTag('meta[property="og:title"]', meta("og:title", "property"), "content", title);
  setTag('meta[property="og:description"]', meta("og:description", "property"), "content", description);
  setTag('meta[property="og:url"]', meta("og:url", "property"), "content", SITE_URL + canonical);
  setTag('link[rel="canonical"]', () => {
    const el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    return el;
  }, "href", SITE_URL + canonical);
  setTag('meta[name="robots"]', meta("robots"), "content", noindex ? "noindex" : "index, follow");
}
