// src/data/verbs.js

function importAll(r) {
  return r.keys().map(r);
}

// Automatically import ALL verb files in all subfolders
const modules = importAll(
  require.context("./verbs", true, /\.js$/)
);

const verbs = modules
  .map((m) => m.default)
  .filter((v) => v && v.type === "verb")
  // ⭐ Hand the verb's own participles and imperative to the conjugation engine
  // (via overrides), so every page uses the curated spelling: بَانٍ، مَبْنِيّ، آكِل…
  .map((v) => {
    const extra = {};
    if (v.activeParticiple && !v.overrides?.activeParticiple) extra.activeParticiple = v.activeParticiple;
    if (v.passiveParticiple && !v.overrides?.passiveParticiple) extra.passiveParticiple = v.passiveParticiple;
    return Object.keys(extra).length ? { ...v, overrides: { ...(v.overrides || {}), ...extra } } : v;
  })
  .sort((a, b) => {
    const aId = String(a.id);
    const bId = String(b.id);
    const aNumber = Number(aId.match(/\d+/)?.[0]);
    const bNumber = Number(bId.match(/\d+/)?.[0]);

    if (Number.isFinite(aNumber) && Number.isFinite(bNumber) && aNumber !== bNumber) {
      return aNumber - bNumber;
    }

    return aId.localeCompare(bId, undefined, { numeric: true });
  });

export default verbs;
