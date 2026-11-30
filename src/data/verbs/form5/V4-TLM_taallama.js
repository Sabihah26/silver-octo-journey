export default {
  id: "V4_taallama",
  type: "verb",

  arabic: {
    past: "تَعَلَّمَ"
  },

  transliteration: {
    past: "taʿallama",
    present: "yataʿallamu",

    "passive-past": "tuʿullima",
    "passive-present": "yutaʿallamu",

    masdar1: "taʿallum",
    masdar2: "",

    "active-participle": "mutaʿallim",
    "passive-participle": "mutaʿallam",

    subjunctive: "yataʿallama",
    jussive: "yataʿallam",

    "negative-past": "mā taʿallama",
    "negative-present": "lā yataʿallamu",
    "negative-future": "lan yataʿallama",

    "future-sa": "sayaʿallamu",
    "future-sawfa": "sawfa yataʿallamu"
  },

  english: {
    simple: "to learn",
    detailed: "to learn; to acquire knowledge or a skill"
  },

  englishByType: {
    past: "he learned",
    present: "he learns",
    imperative: "learn!",

    "passive-past": "it was learned",
    "passive-present": "it is learned",

    "negative-past": "he did not learn",
    "negative-present": "he does not learn",
    "negative-future": "he will not learn",

    "future-sa": "he will learn",
    "future-sawfa": "he will learn",

    "active-participle": "learner",
    "passive-participle": "that which is learned",

    masdar: "learning"
  },

  root: "ع-ل-م",
  rootFamily: "عَلِمَ، عَالِم، مَعْلُوم",

  form: "Form V",
  wazan: "تَفَعَّلَ",

  formFamily: {
    name: "tafaʿʿala",
    past: "تَفَعَّلَ",
    present: "يَتَفَعَّلُ"
  },

  verbType: "sound",

  difficulty: {
    cefr: "A1",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Common in everyday conversation and education.",
    learnerNotes: "Often used for learning a subject, language, or skill.",
    corpusRank: 150
  },

  frequency: "High",

  past: "تَعَلَّمَ",
  present: "يَتَعَلَّمُ",
  imperative: "تَعَلَّمْ",

  future_sa: "سَيَتَعَلَّمُ",
  future_sawfa: "سَوْفَ يَتَعَلَّمُ",

  masdar: [
    "تَعَلُّم"
  ],

  masdarNotes: [
    { ar: "تَعَلُّم", tr: "taʿallum", en: "learning" }
  ],

  activeParticiple: "مُتَعَلِّم",
  passiveParticiple: "مُتَعَلَّم",

  overrides: {
    past: "تَعَلَّمَ",
    present: "يَتَعَلَّمُ",
    passivePast: "تُعُلِّمَ",
    passivePresent: "يُتَعَلَّمُ",

    masdar: [
      "تَعَلُّم"
    ]
  },

  superTopic: "Education & Learning",

  topics: [
    "learning",
    "education"
  ],

  semanticFamily: "learning verbs",

  categories: [
    "education"
  ],

  relatedVerbs: {
    root: [
      "عَلِمَ",
      "عَلَّمَ",
      "تَعَلَّمَ"
    ],

    semantic: [
      "دَرَسَ",
      "اِكْتَسَبَ"
    ],

    formFamily: [
      "tafaʿʿala"
    ]
  },

  relatedNouns: [
    "عِلْم",
    "تَعَلُّم",
    "مُتَعَلِّم"
  ],

  synonyms: [
    "دَرَسَ"
  ],

  antonyms: [
    "جَهِلَ"
  ],

  examples: {
    simple: {
      ar: "تَعَلَّمَ الطَّالِبُ كَلِمَةً جَدِيدَةً.",
      en: "The student learned a new word.",
      tr: "taʿallama aṭ-ṭālibu kalimatan jadīdatan",
      audio: ""
    },

    natural: {
      ar: "يَتَعَلَّمُ أَخِي اللُّغَةَ العَرَبِيَّةَ.",
      en: "My brother is learning Arabic.",
      tr: "yataʿallamu akhī al-lughata al-ʿarabiyyah",
      audio: ""
    },

    rich: {
      ar: "تَعَلَّمَتِ الطَّالِبَةُ كَيْفَ تَكْتُبُ رِسَالَةً رَسْمِيَّةً.",
      en: "The student learned how to write a formal letter.",
      tr: "taʿallamati aṭ-ṭālibatu kayfa taktubu risālatan rasmiyyatan",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 2:102",
      arabic: "… حَتَّىٰ يَقُولَآ إِنَّمَا نَحْنُ فِتْنَةٌ فَلَا تَكْفُرْ فَيَتَعَلَّمُونَ مِنْهُمَا مَا يُفَرِّقُونَ بِهِۦ بَيْنَ ٱلْمَرْءِ وَزَوْجِهِۦ …",
      focusWord: "فَيَتَعَلَّمُونَ",
      lemma: "تَعَلَّمَ",
      use: "verb",
      morphology: "Form V imperfect, third-person masculine plural",
      translation: "… unless they [both] say, \"Only we (are) a trial, so (do) not disbelieve.\" But they learn from those two what [they] causes separation with it between the man and his spouse. …",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=2&verse=102"
    }
  ]
};
