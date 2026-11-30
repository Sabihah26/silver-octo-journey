export default {
  id: "V25_dhahaba",
  type: "verb",

  arabic: {
    past: "ذَهَبَ"
  },

  transliteration: {
    past: "dhahaba",
    present: "yadhhabu",

    "passive-past": "dhuhiba",
    "passive-present": "yudhhabu",

    masdar1: "dhahāb",
    masdar2: "dhuhūb",

    "active-participle": "dhāhib",
    "passive-participle": "madhḥūb",

    subjunctive: "yadhhaba",
    jussive: "yadhhab",

    "negative-past": "mā dhahaba",
    "negative-present": "lā yadhhabu",
    "negative-future": "lan yadhhaba",

    "future-sa": "sayadhhabu",
    "future-sawfa": "sawfa yadhhabu"
  },

  english: {
    simple: "to go",
    detailed: "to go or leave for a place"
  },

  englishByType: {
    past: "he went",
    present: "he goes",
    imperative: "go!",

    "passive-past": "He was gone",
    "passive-present": "He is gone",

    "negative-past": "he did not go",
    "negative-present": "he does not go",
    "negative-future": "he will not go",

    "future-sa": "he will go",
    "future-sawfa": "he will go",

    "active-participle": "one who is going; traveler",
    "passive-participle": "that which is gone",

    masdar: "going; departure"
  },

  root: "ذ-ه-ب",
  rootFamily: "ذَهَبَ، ذَهَاب، ذَاهِب",

  form: "Form I",
  wazan: "فَعَلَ",

  formFamily: {
    name: "faʿala",
    past: "فَعَلَ",
    present: "يَفْعَلُ"
  },

  verbType: "sound",

  difficulty: {
    cefr: "A1",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Very common in everyday conversation.",
    learnerNotes: "Often followed by إِلَى (ilā) to name the destination.",
    corpusRank: 25
  },

  frequency: "Very High",

  past: "ذَهَبَ",
  present: "يَذْهَبُ",
  imperative: "اِذْهَبْ",

  future_sa: "سَيَذْهَبُ",
  future_sawfa: "سَوْفَ يَذْهَبُ",

  masdar: [
    "ذَهَاب",
    "ذُهُوب"
  ],

  masdarNotes: [
    { ar: "ذَهَاب", tr: "dhahāb", en: "going, departure" },
    { ar: "ذُهُوب", tr: "dhuhūb", en: "going (less common)" }
  ],

  activeParticiple: "ذَاهِب",
  passiveParticiple: "",

  overrides: {
    past: "ذَهَبَ",
    present: "يَذْهَبُ",
    passivePast: "",
    passivePresent: "",

    masdar: [
      "ذَهَاب",
      "ذُهُوب"
    ],

    form1VowelClass: "a"
  },

  superTopic: "Daily Life & Movement",

  topics: [
    "going",
    "movement"
  ],

  semanticFamily: "movement verbs",

  categories: [
    "daily"
  ],

  relatedVerbs: {
    root: [
      "ذَهَبَ",
      "أَذْهَبَ",
      "اِذْهَبَّ"
    ],

    semantic: [
      "مَضَى",
      "رَاحَ"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "ذَهَاب",
    "ذَاهِب",
    "مَذْهَب"
  ],

  synonyms: [
    "مَضَى",
    "رَاحَ"
  ],

  antonyms: [
    "جَاءَ"
  ],

  examples: {
    simple: {
      ar: "ذَهَبَ الوَلَدُ إِلَى المَدْرَسَةِ.",
      en: "The boy went to school.",
      tr: "dhahaba al-waladu ilā al-madrasah",
      audio: ""
    },

    natural: {
      ar: "أَذْهَبُ إِلَى العَمَلِ كُلَّ صَبَاحٍ.",
      en: "I go to work every morning.",
      tr: "adhhabu ilā al-ʿamali kulla ṣabāḥin",
      audio: ""
    },

    rich: {
      ar: "ذَهَبَتِ الأُسْرَةُ إِلَى الحَدِيقَةِ بَعْدَ الغَدَاءِ.",
      en: "The family went to the park after lunch.",
      tr: "dhahabati al-usrah ilā al-ḥadīqati baʿda al-ghadāʾ",
      audio: ""
    }
  },

  audio: "",
  notes: "This verb is intransitive, so passive forms are not normally used.",

  quranExamples: [
    {
      reference: "Qur'an 75:33",
      arabic: "ثُمَّ ذَهَبَ إِلَىٰٓ أَهْلِهِۦ يَتَمَطَّىٰٓ",
      focusWord: "ذَهَبَ",
      lemma: "ذَهَبَ",
      use: "verb",
      morphology: "Form I perfect, third-person masculine singular",
      translation: "Then he went to his family, swaggering.",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=75&verse=33"
    }
  ]
};
