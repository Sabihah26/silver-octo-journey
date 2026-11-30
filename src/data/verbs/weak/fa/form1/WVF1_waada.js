export default {
  id: "WVF1_waada",
  type: "verb",

  arabic: {
    past: "وَعَدَ"
  },

  transliteration: {
    past: "waʿada",
    present: "yaʿidu",

    "passive-past": "wuʿida",
    "passive-present": "yūʿadu",

    masdar1: "waʿd",
    masdar2: "mawʿid",

    "active-participle": "wāʿid",
    "passive-participle": "mawʿūd",

    subjunctive: "yaʿida",
    jussive: "yaʿid",

    "negative-past": "mā waʿada",
    "negative-present": "lā yaʿidu",
    "negative-future": "lan yaʿida",

    "future-sa": "sayaʿidu",
    "future-sawfa": "sawfa yaʿidu"
  },

  english: {
    simple: "to promise",
    detailed: "to promise someone that you will do or provide something"
  },

  englishByType: {
    past: "he promised",
    present: "he promises",
    imperative: "promise!",

    "passive-past": "it was promised",
    "passive-present": "it is promised",

    "negative-past": "he did not promise",
    "negative-present": "he does not promise",
    "negative-future": "he will not promise",

    "future-sa": "he will promise",
    "future-sawfa": "he will promise",

    "active-participle": "one who promises",
    "passive-participle": "promised",

    masdar: "promise"
  },

  root: "و-ع-د",
  rootFamily: "وَعَدَ، وَاعِد، مَوْعُود",

  form: "Form I",
  wazan: "فَعَلَ",

  formFamily: {
    name: "faʿala",
    past: "فَعَلَ",
    present: "يَفْعِلُ"
  },

  verbType: "assimilated",

  difficulty: {
    cefr: "A1",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Common in everyday conversation.",
    learnerNotes: "The initial و drops from the active present and imperative: وَعَدَ، يَعِدُ، عِدْ.",
    corpusRank: 50
  },

  frequency: "Very High",

  past: "وَعَدَ",
  present: "يَعِدُ",
  imperative: "عِدْ",

  future_sa: "سَيَعِدُ",
  future_sawfa: "سَوْفَ يَعِدُ",

  masdar: [
    "وَعْد",
    "مَوْعِد"
  ],

  masdarNotes: [
    { ar: "وَعْد", tr: "waʿd", en: "promise (pl. وُعُود)" },
    { ar: "مَوْعِد", tr: "mawʿid", en: "appointment" }
  ],

  activeParticiple: "وَاعِد",
  passiveParticiple: "مَوْعُود",

  overrides: {
    past: "وَعَدَ",
    present: "يَعِدُ",
    passivePast: "وُعِدَ",
    passivePresent: "يُوعَدُ",

    masdar: [
      "وَعْد",
      "مَوْعِد"
    ]
  },

  superTopic: "Communication & Relationships",

  topics: [
    "promises",
    "communication"
  ],

  semanticFamily: "promising verbs",

  categories: [
    "daily"
  ],

  relatedVerbs: {
    root: [
      "وَعَدَ",
      "أَوْعَدَ",
      "تَوَعَّدَ"
    ],

    semantic: [
      "اِلْتَزَمَ",
      "تَعَهَّدَ"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "وَعْد",
    "وَعِيد",
    "مَوْعِد"
  ],

  synonyms: [
    "اِلْتَزَمَ",
    "تَعَهَّدَ"
  ],

  antonyms: [
    "أَخْلَفَ"
  ],

  examples: {
    simple: {
      ar: "وَعَدَ الأَبُ ابْنَهُ بِهَدِيَّةٍ.",
      en: "The father promised his son a gift.",
      tr: "waʿada al-abu ibnahu bihadiyyah",
      audio: ""
    },

    natural: {
      ar: "يَعِدُ صَدِيقِي بِزِيَارَتِنَا غَدًا.",
      en: "My friend promises to visit us tomorrow.",
      tr: "yaʿidu ṣadīqī biziāratinā ghadan",
      audio: ""
    },

    rich: {
      ar: "وَعَدَتِ الشَّرِكَةُ العُمَلَاءَ بِتَحْسِينِ الخِدْمَةِ قَرِيبًا.",
      en: "The company promised its customers that it would improve the service soon.",
      tr: "waʿadati ash-sharikatu al-ʿumalāʾa bit-taḥsīni al-khidmati qarīban",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 5:9",
      arabic: "وَعَدَ ٱللَّهُ ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ لَهُم مَّغْفِرَةٌ وَأَجْرٌ عَظِيمٌ",
      focusWord: "وَعَدَ",
      lemma: "وَعَدَ",
      use: "verb",
      morphology: "Form I perfect, third-person masculine singular",
      translation: "Has promised Allah those who believe and do the righteous deeds - for them (is) forgiveness and a reward great.",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=5&verse=9"
    }
  ]
};
