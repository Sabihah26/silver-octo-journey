export default {
  id: "V12_arsala",
  type: "verb",

  arabic: {
    past: "أَرْسَلَ"
  },

  transliteration: {
    past: "arsala",
    present: "yursilu",

    "passive-past": "ursila",
    "passive-present": "yursalu",

    masdar1: "irsāl",
    masdar2: "",

    "active-participle": "mursil",
    "passive-participle": "mursal",

    subjunctive: "yursila",
    jussive: "yursil",

    "negative-past": "mā arsala",
    "negative-present": "lā yursilu",
    "negative-future": "lan yursila",

    "future-sa": "sayursilu",
    "future-sawfa": "sawfa yursilu"
  },

  english: {
    simple: "to send",
    detailed: "to send; to dispatch or transmit something"
  },

  englishByType: {
    past: "he sent",
    present: "he sends",
    imperative: "send!",

    "passive-past": "it was sent",
    "passive-present": "it is sent",

    "negative-past": "he did not send",
    "negative-present": "he does not send",
    "negative-future": "he will not send",

    "future-sa": "he will send",
    "future-sawfa": "he will send",

    "active-participle": "sender",
    "passive-participle": "that which is sent",

    masdar: "sending; dispatch"
  },

  root: "ر-س-ل",
  rootFamily: "رَسُول، رِسَالَة، مُرْسِل",

  form: "Form IV",
  wazan: "أَفْعَلَ",

  formFamily: {
    name: "afʿala",
    past: "أَفْعَلَ",
    present: "يُفْعِلُ"
  },

  verbType: "sound",

  difficulty: {
    cefr: "A1",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Common in everyday communication. Transitive, with إِلَى or لِـ for the person: أَرْسَلَ رِسَالَةً إِلَى صَدِيقِهِ “he sent a message to his friend”. Useful phrases: أَرْسَلَ فَاتُورَةً “to send an invoice / a bill”, أَرْسَلَ بَرِيدًا إِلِكْتُرُونِيًّا “to send an email”, أَرْسَلَ طَرْدًا “to send a parcel”, أَرْسَلَ فِي طَلَبِهِ “to send for him”. رَسَائِلُ مَلْغُومَةٌ “letter bombs”. Related: رِسَالَة “message, letter”, رَسُول “messenger”, مُرْسِل “sender”, إِرْسَال “sending; broadcast”.",
    learnerNotes: "Often used for sending a message, letter, or item to someone.",
    corpusRank: 100
  },

  frequency: "Very High",

  past: "أَرْسَلَ",
  present: "يُرْسِلُ",
  imperative: "أَرْسِلْ",

  future_sa: "سَيُرْسِلُ",
  future_sawfa: "سَوْفَ يُرْسِلُ",

  masdar: [
    "إِرْسَال"
  ],

  masdarNotes: [
    { ar: "إِرْسَال", tr: "irsāl", en: "sending; dispatch" }
  ],

  activeParticiple: "مُرْسِل",
  passiveParticiple: "مُرْسَل",

  overrides: {
    past: "أَرْسَلَ",
    present: "يُرْسِلُ",
    passivePast: "أُرْسِلَ",
    passivePresent: "يُرْسَلُ",

    masdar: [
      "إِرْسَال"
    ]
  },

  superTopic: "Communication & Sending",

  topics: [
    "sending",
    "communication"
  ],

  semanticFamily: "sending verbs",

  categories: [
    "communication"
  ],

  relatedVerbs: {
    root: [
      "رَسَلَ",
      "أَرْسَلَ",
      "تَرَاسَلَ"
    ],

    semantic: [
      "بَعَثَ",
      "وَجَّهَ"
    ],

    formFamily: [
      "afʿala"
    ]
  },

  relatedNouns: [
    "إِرْسَال",
    "رِسَالَة",
    "مُرْسِل"
  ],

  synonyms: [
    "بَعَثَ"
  ],

  antonyms: [
    "اِسْتَقْبَلَ"
  ],

  examples: {
    simple: {
      ar: "أَرْسَلَ الوَلَدُ رِسَالَةً.",
      en: "The boy sent a message.",
      tr: "arsala al-waladu risālatan",
      audio: ""
    },

    natural: {
      ar: "يُرْسِلُ أَحْمَدُ صُورَةً إِلَى أُخْتِهِ.",
      en: "Ahmad sends a picture to his sister.",
      tr: "yursilu Aḥmadu ṣūratan ilā ukhtihi",
      audio: ""
    },

    rich: {
      ar: "أَرْسَلَتِ الشَّرِكَةُ المَعْلُومَاتِ إِلَى العُمَلَاءِ بِالبَرِيدِ الإِلِكْتُرُونِيِّ.",
      en: "The company sent the information to its clients by email.",
      tr: "arsalati ash-sharikatu al-maʿlūmāti ilā al-ʿumalāʾi bil-barīdi al-iliktrūniyy",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 105:3",
      arabic: "وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ",
      focusWord: "وَأَرْسَلَ",
      lemma: "أَرْسَلَ",
      use: "verb",
      morphology: "Form IV perfect, third-person masculine singular",
      translation: "And He sent against them birds (in) flocks.",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=105&verse=3"
    }
  ]
};
