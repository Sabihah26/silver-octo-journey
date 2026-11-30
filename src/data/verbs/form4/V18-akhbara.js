export default {
  id: "V18_akhbara",
  type: "verb",

  arabic: {
    past: "أَخْبَرَ"
  },

  transliteration: {
    past: "akhbara",
    present: "yukhbiru",

    "passive-past": "ukhbira",
    "passive-present": "yukhbaru",

    masdar1: "ikhbār",
    masdar2: "",

    "active-participle": "mukhbir",
    "passive-participle": "mukhbar",

    subjunctive: "yukhbira",
    jussive: "yukhbir",

    "negative-past": "mā akhbara",
    "negative-present": "lā yukhbiru",
    "negative-future": "lan yukhbira",

    "future-sa": "sayukhbiru",
    "future-sawfa": "sawfa yukhbiru"
  },

  english: {
    simple: "to inform; to tell",
    detailed: "to inform or tell someone about something"
  },

  englishByType: {
    past: "he informed; he told",
    present: "he informs; he tells",
    imperative: "inform; tell!",

    "passive-past": "he was informed",
    "passive-present": "he is informed",

    "negative-past": "he did not inform",
    "negative-present": "he does not inform",
    "negative-future": "he will not inform",

    "future-sa": "he will inform",
    "future-sawfa": "he will inform",

    "active-participle": "one who informs",
    "passive-participle": "one who is informed",

    masdar: "informing; information"
  },

  root: "خ-ب-ر",
  rootFamily: "خَبَر، إِخْبَار، مُخْبِر",

  form: "Form IV",
  wazan: "أَفْعَلَ",

  formFamily: {
    name: "afʿala",
    past: "أَفْعَلَ",
    present: "يُفْعِلُ"
  },

  verbType: "sound",

  difficulty: {
    cefr: "A2",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Common in conversation, news, and formal communication.",
    learnerNotes: "Often used with a person being informed and information introduced by بِـ (bi-).",
    corpusRank: 150
  },

  frequency: "High",

  past: "أَخْبَرَ",
  present: "يُخْبِرُ",
  imperative: "أَخْبِرْ",

  future_sa: "سَيُخْبِرُ",
  future_sawfa: "سَوْفَ يُخْبِرُ",

  masdar: [
    "إِخْبَار"
  ],

  masdarNotes: [
    { ar: "إِخْبَار", tr: "ikhbār", en: "informing; information" }
  ],

  activeParticiple: "مُخْبِر",
  passiveParticiple: "مُخْبَر",

  overrides: {
    past: "أَخْبَرَ",
    present: "يُخْبِرُ",
    passivePast: "أُخْبِرَ",
    passivePresent: "يُخْبَرُ",

    masdar: [
      "إِخْبَار"
    ]
  },

  superTopic: "Communication & Information",

  topics: [
    "informing",
    "communication"
  ],

  semanticFamily: "communication verbs",

  categories: [
    "communication"
  ],

  relatedVerbs: {
    root: [
      "خَبَرَ",
      "أَخْبَرَ",
      "اِسْتَخْبَرَ"
    ],

    semantic: [
      "أَعْلَمَ",
      "أَنْبَأَ"
    ],

    formFamily: [
      "afʿala"
    ]
  },

  relatedNouns: [
    "خَبَر",
    "إِخْبَار",
    "مُخْبِر"
  ],

  synonyms: [
    "أَعْلَمَ",
    "أَنْبَأَ"
  ],

  antonyms: [
    "كَتَمَ"
  ],

  examples: {
    simple: {
      ar: "أَخْبَرَ المُعَلِّمُ الطَّالِبَ بِالنَّتِيجَةِ.",
      en: "The teacher informed the student of the result.",
      tr: "akhbara al-muʿallimu aṭ-ṭāliba bin-natījati",
      audio: ""
    },

    natural: {
      ar: "يُخْبِرُنِي صَدِيقِي بِكُلِّ جَدِيدٍ.",
      en: "My friend tells me all the latest news.",
      tr: "yukhbirunī ṣadīqī bikulli jadīdin",
      audio: ""
    },

    rich: {
      ar: "أَخْبَرَتِ المُدِيرَةُ المُوَظَّفِينَ بِمَوْعِدِ الاِجْتِمَاعِ الجَدِيدِ.",
      en: "The director informed the employees of the new meeting time.",
      tr: "akhbarati al-mudīratu al-muwaẓẓafīna bimawʿidi al-ijtimāʿi al-jadīd",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 99:4",
      arabic: "يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا",
      focusWord: "أَخْبَارَهَا",
      lemma: "أَخْبَرَ",
      use: "related word",
      morphology: "Noun from the same root خ-ب-ر",
      translation: "That Day, it will report its news,",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=99&verse=4"
    }
  ]
};
