export default {
  id: "V1576_ʾathara",
  type: "verb",

  arabic: {
    past: "أَثَرَ"
  },

  transliteration: {
    past: "ʾathara",
    present: "yaʾthuru",

    "passive-past": "ʾuthira",
    "passive-present": "yuʾtharu",

    masdar1: "ʾathr",
    masdar2: "ʾathāra",

    "active-participle": "ʾāthir",
    "passive-participle": "maʾthūr",

    subjunctive: "yaʾthura",
    jussive: "yaʾthur",

    "negative-past": "mā ʾathara",
    "negative-present": "lā yaʾthuru",
    "negative-future": "lan yaʾthura",

    "future-sa": "sayaʾthuru",
    "future-sawfa": "sawfa yaʾthuru"
  },

  english: {
    simple: "to relate, hand down (a report)",
    detailed: "to relate, transmit, hand down (a report or saying); passive: to be handed down"
  },

  englishByType: {
    past: "he related it",
    present: "he relates it",
    imperative: "",

    "passive-past": "it was handed down",
    "passive-present": "it is handed down",

    "negative-past": "he did not relate it",
    "negative-present": "he does not relate it",
    "negative-future": "he will not relate it",

    "future-sa": "he will relate it",
    "future-sawfa": "he will relate it",

    "active-participle": "relating (آثِر)",
    "passive-participle": "handed down, traditional (مَأْثُور)",

    masdar: "relating (أَثْر)"
  },

  root: "ء-ث-ر",
  rootFamily: "أَثَر، آثَار، أَثَرَ، مَأْثُور، أَثَّرَ، تَأْثِير، آثَرَ، إِيثَار، أَثَارَة",

  form: "Form I",
  wazan: undefined,

  formFamily: {
    name: undefined,
    past: undefined,
    present: undefined
  },

  verbType: "hamzated",

  difficulty: {
    cefr: "B2",
    english: undefined,
    arabicLevel: undefined,
    usage: "Register: Qur'anic and formal MSA. Qur'an, the disbeliever's verdict on the Qur'an: فَقَالَ إِنْ هَٰذَا إِلَّا سِحْرٌ يُؤْثَرُ “and said: this is nothing but magic handed down (from others)” (74:24). The masdar أَثَارَة “a remnant (of knowledge)” is in 46:4. MSA: قَوْلٌ مَأْثُورٌ “a traditional saying”, الأَدْعِيَةُ المَأْثُورَةُ “the duʿāʾs transmitted (from the Prophet ﷺ)”, يُؤْثَرُ عَنْهُ أَنَّهُ قَالَ… “it is reported of him that he said…”.",
    learnerNotes: "Form I of ء-ث-ر: أَثَرَ – يَأْثُرُ, usually passive: يُؤْثَرُ عَنْ فُلَانٍ “it is reported from so-and-so”. Do not confuse with أَثَّرَ “to influence” (V124) and آثَرَ “to prefer” (V240).",
    corpusRank: 3300
  },

  frequency: "Low",

  past: "أَثَرَ",
  present: "يَأْثُرُ",
  imperative: "",

  future_sa: "سَيَأْثُرُ",
  future_sawfa: "سَوْفَ يَأْثُرُ",

  masdar: [
    "أَثْر",
    "أَثَارَة"
  ],

  masdarNotes: [
    { ar: "أَثْر", tr: "ʾathr", en: "relating, transmitting" },
    { ar: "أَثَارَة", tr: "ʾathāra", en: "remnant, trace (of knowledge)" }
  ],

  activeParticiple: "آثِر",
  passiveParticiple: "مَأْثُور",

  overrides: {
    past: "أَثَرَ",
    present: "يَأْثُرُ",
    passivePast: "أُثِرَ",
    passivePresent: "يُؤْثَرُ",

    masdar: [
      "أَثْر",
      "أَثَارَة"
    ],

    form1VowelClass: "u",

    noImperative: true,

    activeParticiple: "آثِر",
    passiveParticiple: "مَأْثُور"
  },

  superTopic: "Speech & Communication",

  topics: [
    "reports",
    "tradition",
    "religion"
  ],

  semanticFamily: "reporting verbs",

  categories: [
    "formal",
    "religious"
  ],

  relatedVerbs: {
    root: [
      "أَثَّرَ",
      "آثَرَ"
    ],

    semantic: [
      "رَوَى",
      "نَقَلَ",
      "حَكَى"
    ],

    formFamily: [
      undefined
    ]
  },

  relatedNouns: [
    "أَثَر",
    "مَأْثُور"
  ],

  synonyms: [
    "رَوَى",
    "نَقَلَ"
  ],

  antonyms: [],

  examples: {
    simple: {
      ar: "يُؤْثَرُ عَنْهُ قَوْلٌ جَمِيلٌ.",
      en: "A beautiful saying is reported from him.",
      tr: "yuʾtharu ʿanhu qawlun jamīlun",
      audio: ""
    },

    natural: {
      ar: "هٰذَا دُعَاءٌ مَأْثُورٌ عَنِ النَّبِيِّ ﷺ.",
      en: "This is a duʿāʾ transmitted from the Prophet ﷺ.",
      tr: "hādhā duʿāʾun maʾthūrun ʿani an-nabiyyi",
      audio: ""
    },

    rich: {
      ar: "مِنَ الأَقْوَالِ المَأْثُورَةِ عَنِ العُلَمَاءِ: العِلْمُ بِلَا عَمَلٍ كَالشَّجَرِ بِلَا ثَمَرٍ.",
      en: "Among the sayings handed down from the scholars: knowledge without action is like a tree without fruit.",
      tr: "mina al-ʾaqwāli al-maʾthūrati ʿani al-ʿulamāʾi: al-ʿilmu bi-lā ʿamalin ka-sh-shajari bi-lā thamarin",
      audio: ""
    }
  },

  audio: "",
  notes: "Form I of ء-ث-ر, “to hand down (a report)”. Qur'an once (74:24, passive). The participle مَأْثُور “traditional, handed down” is the most useful form.",

  quranExamples: [
    {
      reference: "Qur'an 74:24",
      arabic: "فَقَالَ إِنْ هَٰذَآ إِلَّا سِحْرٌ يُؤْثَرُ",
      focusWord: "يُؤْثَرُ",
      lemma: "أَثَرَ",
      use: "verb",
      morphology: "Form I passive imperfect, third-person masculine singular",
      translation: "Then he said, \"Not (is) this but magic imitated.",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=74&verse=24"
    }
  ]
};
