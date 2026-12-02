export default {
  id: "V442_raḍiya",
  type: "verb",

  arabic: {
    past: "رَضِيَ"
  },

  transliteration: {
    past: "raḍiya",
    present: "yarḍā",

    "passive-past": "ruḍiya",
    "passive-present": "yurḍā",

    masdar1: "riḍan",
    masdar2: "riḍwān",

    "active-participle": "rāḍin",
    "passive-participle": "marḍiyy",

    subjunctive: "yarḍā",
    jussive: "yarḍa",

    "negative-past": "mā raḍiya",
    "negative-present": "lā yarḍā",
    "negative-future": "lan yarḍā",

    "future-sa": "sayarḍā",
    "future-sawfa": "sawfa yarḍā"
  },

  english: {
    simple: "to be satisfied; to accept",
    detailed: "to be pleased, satisfied (عَنْ with someone / بِـ with something); to accept, agree to (بِـ)"
  },

  englishByType: {
    past: "he was satisfied",
    present: "he is satisfied",
    imperative: "be content!",

    "passive-past": "it was accepted",
    "passive-present": "it is accepted",

    "negative-past": "he was not satisfied",
    "negative-present": "he is not satisfied",
    "negative-future": "he will not be satisfied",

    "future-sa": "he will be satisfied",
    "future-sawfa": "he will be satisfied",

    "active-participle": "satisfied, content (رَاضٍ)",
    "passive-participle": "satisfactory; approved (مَرْضِيّ)",

    masdar: "satisfaction (رِضًا)"
  },

  root: "ر-ض-و",
  rootFamily: "رَضِيَ، رِضًا، رَاضٍ، مَرْضِيّ، رِضْوَان، أَرْضَى، إِرْضَاء، تَرَاضَى، اِرْتَضَى",

  form: "Form I",
  wazan: "فَعِلَ",

  formFamily: {
    name: "faʿila",
    past: "فَعِلَ",
    present: "يَفْعَلُ"
  },

  verbType: "defective",

  difficulty: {
    cefr: "A2",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Register: MSA and Qur'anic. With بِـ / عَنْ: رَضِيتُ بِالنَّتِيجَةِ “I accepted the result”, لَا يَرْضَى بِالظُّلْمِ “he won't accept injustice”, رَضِيَ اللّٰهُ عَنْهُ “may God be pleased with him” (said after a Companion's name), أَنَا رَاضٍ عَنْ عَمَلِكَ “I'm satisfied with your work”, رَضِيَ أَنْ… “he agreed to…”. Related: رِضًا “satisfaction” (رِضَا العُمَلَاءِ “customer satisfaction”), Form IV أَرْضَى “to please”.",
    learnerNotes: "Form I of ر-ض-و; the final و becomes ي after the i-vowel: رَضِيَ – يَرْضَى (like نَسِيَ). Past رَضِيتُ، رَضُوا; jussive لَمْ يَرْضَ; imperative اِرْضَ. Passive رُضِيَ – يُرْضَى.",
    corpusRank: 1200
  },

  frequency: "Medium",

  past: "رَضِيَ",
  present: "يَرْضَى",
  imperative: "اِرْضَ",

  future_sa: "سَيَرْضَى",
  future_sawfa: "سَوْفَ يَرْضَى",

  masdar: [
    "رِضًا",
    "رِضْوَان"
  ],

  masdarNotes: [
    { ar: "رِضًا", tr: "riḍan", en: "contentment, satisfaction, approval" },
    { ar: "رِضْوَان", tr: "riḍwān", en: "God's good pleasure" }
  ],

  activeParticiple: "رَاضٍ",
  passiveParticiple: "مَرْضِيّ",

  overrides: {
    past: "رَضِيَ",
    present: "يَرْضَى",
    passivePast: "رُضِيَ",
    passivePresent: "يُرْضَى",

    masdar: [
      "رِضًا",
      "رِضْوَان"
    ]
  },

  superTopic: "Feelings",

  topics: [
    "feelings",
    "religion",
    "work"
  ],

  semanticFamily: "accepting verbs",

  categories: [
    "daily",
    "religious"
  ],

  relatedVerbs: {
    root: [
      "أَرْضَى",
      "اِرْتَضَى",
      "تَرَاضَى"
    ],

    semantic: [
      "قَبِلَ",
      "وَافَقَ",
      "قَنِعَ"
    ],

    formFamily: [
      "faʿila"
    ]
  },

  relatedNouns: [
    "رِضًا",
    "رَاضٍ",
    "رِضْوَان",
    "مَرْضِيّ"
  ],

  synonyms: [
    "قَبِلَ",
    "قَنِعَ"
  ],

  antonyms: [
    "سَخِطَ",
    "غَضِبَ",
    "رَفَضَ"
  ],

  examples: {
    simple: {
      ar: "أَنَا رَاضٍ بِذٰلِكَ.",
      en: "I'm satisfied with that.",
      tr: "ʾanā rāḍin bi-dhālika",
      audio: ""
    },

    natural: {
      ar: "رَضِيَ المُدِيرُ عَنْ عَمَلِي.",
      en: "The manager was pleased with my work.",
      tr: "raḍiya al-mudīru ʿan ʿamalī",
      audio: ""
    },

    rich: {
      ar: "لَمْ يَرْضَ الأَبُ بِأَنْ يُسَافِرَ ابْنُهُ وَحْدَهُ، فَقَرَّرَ أَنْ يُرَافِقَهُ فِي الرِّحْلَةِ.",
      en: "The father didn't agree to his son travelling alone, so he decided to go with him.",
      tr: "lam yarḍa al-ʾabu bi-ʾan yusāfira ibnuhu waḥdahu, fa-qarrara ʾan yurāfiqahu fī ar-riḥlati",
      audio: ""
    }
  },

  audio: "",
  notes: "Form I of ر-ض-و, defective (رَضِيَ – يَرْضَى). It means to be satisfied (عَنْ / بِـ) or accept. Related: رِضًا “satisfaction”, رَاضٍ “content”, أَرْضَى “to please”. Opposite: سَخِطَ.",

  quranExamples: [
    {
      reference: "Qur'an 20:109",
      arabic: "يَوْمَئِذٍ لَّا تَنفَعُ ٱلشَّفَٰعَةُ إِلَّا مَنْ أَذِنَ لَهُ ٱلرَّحْمَٰنُ وَرَضِىَ لَهُۥ قَوْلًا",
      focusWord: "وَرَضِىَ",
      lemma: "رَضِيَ",
      use: "verb",
      morphology: "Form I perfect, third-person masculine singular",
      translation: "(On) that Day not will benefit the intercession except (to) whom has given permission [to him] the Most Gracious, and He has accepted for him a word.",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=20&verse=109"
    }
  ]
};
