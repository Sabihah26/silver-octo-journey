export default {
  id: "V23_bahatha",
  type: "verb",

  arabic: {
    past: "بَحَثَ"
  },

  transliteration: {
    past: "baḥatha",
    present: "yabḥathu",

    "passive-past": "buḥitha",
    "passive-present": "yubḥathu",

    masdar1: "baḥth",
    masdar2: "",

    "active-participle": "bāḥith",
    "passive-participle": "mabḥūth",

    subjunctive: "yabḥatha",
    jussive: "yabḥath",

    "negative-past": "mā baḥatha",
    "negative-present": "lā yabḥathu",
    "negative-future": "lan yabḥatha",

    "future-sa": "sayabḥathu",
    "future-sawfa": "sawfa yabḥathu"
  },

  english: {
    simple: "to search; to research",
    detailed: "to search for something or investigate a subject"
  },

  englishByType: {
    past: "he searched; he researched",
    present: "he searches; he researches",
    imperative: "search; research!",

    "passive-past": "it was searched; it was researched",
    "passive-present": "it is searched; it is researched",

    "negative-past": "he did not search",
    "negative-present": "he does not search",
    "negative-future": "he will not search",

    "future-sa": "he will search",
    "future-sawfa": "he will search",

    "active-participle": "researcher; one who searches",
    "passive-participle": "that which is researched",

    masdar: "searching; research"
  },

  root: "ب-ح-ث",
  rootFamily: "بَحَثَ، بَاحِث، مَبْحُوث",

  form: "Form I",
  wazan: "فَعَلَ",

  formFamily: {
    name: "faʿala",
    past: "فَعَلَ",
    present: "يَفْعَلُ"
  },

  verbType: "sound",

  difficulty: {
    cefr: "A2",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Common in study, research, and everyday searches.",
    learnerNotes: "Often followed by عَنْ (ʿan) when saying what someone is searching for.",
    corpusRank: 150
  },

  frequency: "High",

  past: "بَحَثَ",
  present: "يَبْحَثُ",
  imperative: "اِبْحَثْ",

  future_sa: "سَيَبْحَثُ",
  future_sawfa: "سَوْفَ يَبْحَثُ",

  masdar: [
    "بَحْث"
  ],

  masdarNotes: [
    { ar: "بَحْث", tr: "baḥth", en: "search; research (pl. بُحُوث / أَبْحَاث)" }
  ],

  activeParticiple: "بَاحِث",
  passiveParticiple: "مَبْحُوث",

  overrides: {
    past: "بَحَثَ",
    present: "يَبْحَثُ",
    passivePast: "بُحِثَ",
    passivePresent: "يُبْحَثُ",

    masdar: [
      "بَحْث"
    ],

    form1VowelClass: "a"
  },

  superTopic: "Research & Discovery",

  topics: [
    "searching",
    "research"
  ],

  semanticFamily: "search and research verbs",

  categories: [
    "education",
    "science"
  ],

  relatedVerbs: {
    root: [
      "بَحَثَ",
      "بَاحَثَ",
      "تَبَاحَثَ"
    ],

    semantic: [
      "فَتَّشَ",
      "دَرَسَ"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "بَحْث",
    "بَاحِث",
    "مَبْحَث"
  ],

  synonyms: [
    "فَتَّشَ",
    "دَرَسَ"
  ],

  antonyms: [
    "أَهْمَلَ"
  ],

  examples: {
    simple: {
      ar: "بَحَثَ الطَّالِبُ عَنِ الكِتَابِ.",
      en: "The student searched for the book.",
      tr: "baḥatha aṭ-ṭālibu ʿani al-kitābi",
      audio: ""
    },

    natural: {
      ar: "يَبْحَثُ أَخِي عَنْ مِفْتَاحِهِ.",
      en: "My brother is looking for his key.",
      tr: "yabḥathu akhī ʿan miftāḥihi",
      audio: ""
    },

    rich: {
      ar: "بَحَثَتِ الفَرِيقَةُ فِي أَسْبَابِ المُشْكِلَةِ وَقَدَّمَتْ حُلُولًا مُنَاسِبَةً.",
      en: "The team researched the causes of the problem and proposed suitable solutions.",
      tr: "baḥathati al-farīqatu fī asbābi al-mushkilati wa-qaddamat ḥulūlan munāsibatan",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 5:31",
      arabic: "فَبَعَثَ ٱللَّهُ غُرَابًا يَبْحَثُ فِى ٱلْأَرْضِ لِيُرِيَهُۥ كَيْفَ يُوَٰرِى سَوْءَةَ أَخِيهِ …",
      focusWord: "يَبْحَثُ",
      lemma: "بَحَثَ",
      use: "verb",
      morphology: "Form I imperfect, third-person masculine singular",
      translation: "Then (was) sent (by) Allah a crow, it (was) scratching in the earth to show him how to hide (the) dead body (of) his brother. …",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=5&verse=31"
    }
  ]
};
