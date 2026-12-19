// src/utils/verbCategory.js
// Works out which Verb Category pages (Action, Motion, Food…) a verb belongs to.
// Verb files store a superTopic ("Food & Drink") and topics (["food", "cooking"]);
// the category pages are derived from those, so new verbs are sorted
// automatically without a separate field to keep up to date.

const RULES = {
  motion: /movement|motion|travel|transport|direction|arrival|position|placement|distance/,
  social: /social|relationship|family|friendship|greeting|manners|hospitality|society|people|cooperation|bonds|sympathy/,
  thinking: /thinking|mind|knowledge|understanding|decision|opinion|belief|memory|judg|thoughts|awareness|wishes|intention|plans?\b|planning/,
  education: /school|education|learning|study|reading|writing|grammar|teaching|research|academic/,
  religion: /religion|worship|prayer|faith|belief|purity|guidance|revelation|creation|charity/,
  daily: /daily|home|routine|household|sleep|clothes|clothing|shopping|cleaning|everyday|living/,
  state: /feeling|emotion|character|condition|state|existence|change|description|qualit|colou?r|size|health|personality|behaviou?r|grief|hope/,
  perception: /sense|perception|light|visibility|seeing|hearing|smell|taste|listening|appearance/,
  worktools: /work|business|industry|building|construction|tools|farming|agriculture|technology|office|money|economy|trade|admin|management|organisation|crafts/,
  communication: /communication|speech|speaking|media|news|language|expression|gestures|reporting|information|instructions|advice|interpretation/,
  action: /food|cooking|kitchen|eating|drink|meal|action|sport|conflict|fire|crime|war|damage|competition|power|control|safety|emergenc|accident|disaster|play|leisure/,
};

export function verbCategories(v) {
  const text = [v.superTopic, ...(v.topics || [])].join(" | ").toLowerCase();
  const cats = new Set(v.categories || []);
  const main = (v.superTopic || "").toLowerCase();
  for (const [key, re] of Object.entries(RULES)) {
    // Many verbs are tagged "religion" only because they have a Qur'an
    // example, so Religion is decided by the verb's main topic alone.
    if (re.test(key === "religion" ? main : text)) cats.add(key);
  }
  if (v.verbType && v.verbType !== "sound") cats.add("weak");
  return [...cats];
}

export function verbInCategory(v, category) {
  return verbCategories(v).includes(category);
}
