export default {
  id: "WVL2_rama",
  type: "verb",

  arabic: {
    past: "رَمَى"
  },

  transliteration: {
    past: "ramā",
    present: "yarmī",

    "passive-past": "rumiya",
    "passive-present": "yurmā",

    masdar1: "ramy",
    masdar2: "",

    "active-participle": "rāmin",
    "passive-participle": "marmiyy",

    subjunctive: "yarmiya",
    jussive: "yarmi",

    "negative-past": "mā ramā",
    "negative-present": "lā yarmī",
    "negative-future": "lan yarmiya",

    "future-sa": "sayarmī",
    "future-sawfa": "sawfa yarmī"
  },

  english: {
    simple: "to throw",
    detailed: "to throw or cast something"
  },

  englishByType: {
    past: "he threw",
    present: "he throws",
    imperative: "throw!",

    "passive-past": "it was thrown",
    "passive-present": "it is thrown",

    "negative-past": "he did not throw",
    "negative-present": "he does not throw",
    "negative-future": "he will not throw",

    "future-sa": "he will throw",
    "future-sawfa": "he will throw",

    "active-participle": "one who throws",
    "passive-participle": "that which is thrown",

    masdar: "throwing"
  },

  root: "ر-م-ي",
  rootFamily: "رَمَى، رَامٍ، مَرْمِيّ",

  form: "Form I",
  wazan: "فَعَلَ",

  formFamily: {
    name: "faʿala",
    past: "فَعَلَ",
    present: "يَفْعِلُ"
  },

  verbType: "defective",

  difficulty: {
    cefr: "A1",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Common in everyday speech and sports.",
    learnerNotes: "This is a weak-final verb. Its imperative is اِرْمِ (irmi).",
    corpusRank: 200
  },

  frequency: "High",

  past: "رَمَى",
  present: "يَرْمِي",
  imperative: "اِرْمِ",

  future_sa: "سَيَرْمِي",
  future_sawfa: "سَوْفَ يَرْمِي",

  masdar: [
    "رَمْي"
  ],

  masdarNotes: [
    { ar: "رَمْي", tr: "ramy", en: "throwing, shooting" }
  ],

  activeParticiple: "رَامٍ",
  passiveParticiple: "مَرْمِيّ",

  overrides: {
    past: "رَمَى",
    present: "يَرْمِي",
    passivePast: "رُمِيَ",
    passivePresent: "يُرْمَى",

    masdar: [
      "رَمْي"
    ]
  },

  superTopic: "Actions & Sports",

  topics: [
    "throwing",
    "sports"
  ],

  semanticFamily: "throwing verbs",

  categories: [
    "daily"
  ],

  relatedVerbs: {
    root: [
      "رَمَى",
      "رَامَى",
      "تَرَامَى"
    ],

    semantic: [
      "قَذَفَ",
      "أَلْقَى"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "رَمْي",
    "رَامٍ",
    "مَرْمِيّ"
  ],

  synonyms: [
    "قَذَفَ",
    "أَلْقَى"
  ],

  antonyms: [
    "أَمْسَكَ"
  ],

  examples: {
    simple: {
      ar: "رَمَى الوَلَدُ الكُرَةَ.",
      en: "The boy threw the ball.",
      tr: "ramā al-waladu al-kurata",
      audio: ""
    },

    natural: {
      ar: "يَرْمِي اللَّاعِبُ الكُرَةَ نَحْوَ المَرْمَى.",
      en: "The player throws the ball toward the goal.",
      tr: "yarmī al-lāʿibu al-kurata naḥwa al-marmā",
      audio: ""
    },

    rich: {
      ar: "رَمَى الصَّيَّادُ الشَّبَكَةَ فِي البَحْرِ لِيَصْطَادَ السَّمَكَ.",
      en: "The fisherman cast the net into the sea to catch fish.",
      tr: "ramā aṣ-ṣayyādu ash-shabakَata fī al-baḥri li-yaṣṭāda as-samak",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 8:17",
      arabic: "… قَتَلَهُمْ وَمَا رَمَيْتَ إِذْ رَمَيْتَ وَلَٰكِنَّ ٱللَّهَ رَمَىٰ وَلِيُبْلِىَ ٱلْمُؤْمِنِينَ مِنْهُ بَلَآءً حَسَنًا إِنَّ ٱللَّهَ …",
      focusWord: "رَمَىٰ",
      lemma: "رَمَى",
      use: "verb",
      morphology: "Form I perfect, third-person masculine singular",
      translation: "… killed them. And not you threw when you threw, but Allah threw and that He may test the believers from Him (with) a trial good. Indeed, Allah …",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=8&verse=17"
    }
  ]
};
