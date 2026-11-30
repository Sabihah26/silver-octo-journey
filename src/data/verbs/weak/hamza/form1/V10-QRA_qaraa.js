export default {
  id: "V10_qaraa",
  type: "verb",

  arabic: {
    past: "قَرَأَ"
  },

  transliteration: {
    past: "qara'a",
    present: "yaqra'u",

    "passive-past": "quri'a",
    "passive-present": "yuqra'u",

    masdar1: "qirāʾa",
    masdar2: "qurʾān",

    "active-participle": "qāri'",
    "passive-participle": "maqrū'",

    subjunctive: "yaqra'a",
    jussive: "yaqra'",

    "negative-past": "mā qara'a",
    "negative-present": "lā yaqra'u",
    "negative-future": "lan yaqra'a",

    "future-sa": "sayaqra'u",
    "future-sawfa": "sawfa yaqra'u"
  },

  english: {
    simple: "to read",
    detailed: "to read; to recite written words"
  },

  englishByType: {
    past: "he read",
    present: "he reads",
    imperative: "read!",

    "passive-past": "it was read",
    "passive-present": "it is read",

    "negative-past": "he did not read",
    "negative-present": "he does not read",
    "negative-future": "he will not read",

    "future-sa": "he will read",
    "future-sawfa": "he will read",

    "active-participle": "reader",
    "passive-participle": "that which is read",

    masdar: "reading; recitation"
  },

  root: "ق-ر-أ",
  rootFamily: "قَرَأَ، قَارِئ، مَقْرُوء",

  form: "Form I",
  wazan: "فَعَلَ",

  formFamily: {
    name: "faʿala",
    past: "فَعَلَ",
    present: "يَفْعَلُ"
  },

  verbType: "hamzated",

  difficulty: {
    cefr: "A1",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Very common in education and everyday conversation.",
    learnerNotes: "The final hamza appears in the past and present forms. The imperative is اِقْرَأْ (iqraʾ).",
    corpusRank: 40
  },

  frequency: "Very High",

  past: "قَرَأَ",
  present: "يَقْرَأُ",
  imperative: "اِقْرَأْ",

  future_sa: "سَيَقْرَأُ",
  future_sawfa: "سَوْفَ يَقْرَأُ",

  masdar: [
    "قِرَاءَة",
    "قُرْآن"
  ],

  masdarNotes: [
    { ar: "قِرَاءَة", tr: "qirāʾa", en: "reading; recitation" },
    { ar: "قُرْآن", tr: "qurʾān", en: "recitation; the Qur'an" }
  ],

  activeParticiple: "قَارِئ",
  passiveParticiple: "مَقْرُوء",

  overrides: {
    past: "قَرَأَ",
    present: "يَقْرَأُ",
    passivePast: "قُرِئَ",
    passivePresent: "يُقْرَأُ",

    masdar: [
      "قِرَاءَة",
      "قُرْآن"
    ],

    form1VowelClass: "a"
  },

  superTopic: "Education & Reading",

  topics: [
    "reading",
    "education"
  ],

  semanticFamily: "reading verbs",

  categories: [
    "education"
  ],

  relatedVerbs: {
    root: [
      "قَرَأَ",
      "أَقْرَأَ",
      "اِقْتَرَأَ"
    ],

    semantic: [
      "تَلَا",
      "طَالَعَ"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "قِرَاءَة",
    "قَارِئ",
    "مَقْرُوء"
  ],

  synonyms: [
    "تَلَا",
    "طَالَعَ"
  ],

  antonyms: [
    "كَتَبَ"
  ],

  examples: {
    simple: {
      ar: "قَرَأَ الطَّالِبُ الكِتَابَ.",
      en: "The student read the book.",
      tr: "qara'a aṭ-ṭālibu al-kitāba",
      audio: ""
    },

    natural: {
      ar: "تَقْرَأُ أُخْتِي قِصَّةً قَبْلَ النَّوْمِ.",
      en: "My sister reads a story before bed.",
      tr: "taqra'u ukhtī qiṣṣatan qabla an-nawm",
      audio: ""
    },

    rich: {
      ar: "قَرَأَ المُعَلِّمُ النَّصَّ بِصَوْتٍ وَاضِحٍ أَمَامَ الطُّلَّابِ.",
      en: "The teacher read the text aloud clearly in front of the students.",
      tr: "qara'a al-muʿallimu an-naṣṣa bi-ṣawtin wāḍiḥin amāma aṭ-ṭullāb",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 26:199",
      arabic: "فَقَرَأَهُۥ عَلَيْهِم مَّا كَانُوا۟ بِهِۦ مُؤْمِنِينَ",
      focusWord: "فَقَرَأَهُۥ",
      lemma: "قَرَأَ",
      use: "verb",
      morphology: "Form I perfect, third-person masculine singular",
      translation: "And he (had) recited it to them, not they would in it (be) believers.",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=26&verse=199"
    }
  ]
};
