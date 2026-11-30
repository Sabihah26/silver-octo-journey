export default {
  id: "V1_akala",
  type: "verb",

  arabic: {
    past: "أَكَلَ"
  },

  transliteration: {
    past: "akala",
    present: "ya'kulu",

    "passive-past": "ukila",
    "passive-present": "yu'kalu",

    masdar1: "ʾakl",
    masdar2: "",

    "active-participle": "ākil",
    "passive-participle": "ma'kūl",

    subjunctive: "ya'kula",
    jussive: "ya'kul",

    "negative-past": "mā akala",
    "negative-present": "lā ya'kulu",
    "negative-future": "lan ya'kula",

    "future-sa": "sayakulu",
    "future-sawfa": "sawfa ya'kulu"
  },

  english: {
    simple: "to eat",
    detailed: "to eat; to consume food"
  },

  englishByType: {
    past: "he ate",
    present: "he eats",
    imperative: "eat!",

    "passive-past": "it was eaten",
    "passive-present": "it is eaten",

    "negative-past": "he did not eat",
    "negative-present": "he does not eat",
    "negative-future": "he will not eat",

    "future-sa": "he will eat",
    "future-sawfa": "he will eat",

    "active-participle": "one who eats",
    "passive-participle": "that which is eaten",

    masdar: "eating"
  },

  root: "أ-ك-ل",
  rootFamily: "أَكَلَ، آكِل، مَأْكُول",

  form: "Form I",
  wazan: "فَعَلَ",

  formFamily: {
    name: "faʿala",
    past: "فَعَلَ",
    present: "يَفْعُلُ"
  },

  verbType: "hamzated",

  difficulty: {
    cefr: "A1",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Very common in everyday conversation.",
    learnerNotes: "The imperative is كُلْ (kul); the initial hamza is dropped.",
    corpusRank: 50
  },

  frequency: "Very High",

  past: "أَكَلَ",
  present: "يَأْكُلُ",
  imperative: "كُلْ",

  future_sa: "سَيَأْكُلُ",
  future_sawfa: "سَوْفَ يَأْكُلُ",

  masdar: [
    "أَكْل"
  ],

  masdarNotes: [
    { ar: "أَكْل", tr: "ʾakl", en: "eating; food" }
  ],

  activeParticiple: "آكِل",
  passiveParticiple: "مَأْكُول",

  overrides: {
    past: "أَكَلَ",
    present: "يَأْكُلُ",
    passivePast: "أُكِلَ",
    passivePresent: "يُؤْكَلُ",

    masdar: [
      "أَكْل"
    ],

    form1VowelClass: "u"
  },

  superTopic: "Food & Eating",

  topics: [
    "food",
    "eating"
  ],

  semanticFamily: "eating verbs",

  categories: [
    "food"
  ],

  relatedVerbs: {
    root: [
      "أَكَلَ",
      "آكَلَ",
      "تَآكَلَ"
    ],

    semantic: [
      "تَنَاوَلَ",
      "اِلْتَهَمَ"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "أَكْل",
    "أُكْل",
    "مَأْكُول"
  ],

  synonyms: [
    "تَنَاوَلَ"
  ],

  antonyms: [
    "صَامَ"
  ],

  examples: {
    simple: {
      ar: "أَكَلَ الطِّفْلُ تُفَّاحَةً.",
      en: "The child ate an apple.",
      tr: "akala aṭ-ṭiflu tuffāḥatan",
      audio: ""
    },

    natural: {
      ar: "يَأْكُلُ أَخِي الفُطُورَ فِي البَيْتِ.",
      en: "My brother eats breakfast at home.",
      tr: "ya'kulu akhī al-fuṭūra fī al-bayt",
      audio: ""
    },

    rich: {
      ar: "أَكَلَتِ العَائِلَةُ وَجْبَةً لَذِيذَةً فِي المَطْعَمِ.",
      en: "The family ate a delicious meal at the restaurant.",
      tr: "akalati al-ʿāʾilatu wajbatan ladhīdhatan fī al-maṭʿam",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 12:14",
      arabic: "قَالُوا۟ لَئِنْ أَكَلَهُ ٱلذِّئْبُ وَنَحْنُ عُصْبَةٌ إِنَّآ إِذًا لَّخَٰسِرُونَ",
      focusWord: "أَكَلَهُ",
      lemma: "أَكَلَ",
      use: "verb",
      morphology: "Form I perfect, third-person masculine singular",
      translation: "They said, \"If eats him the wolf while we (are) a group, indeed, we then surely (would be) losers.\"",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=12&verse=14"
    }
  ]
};
