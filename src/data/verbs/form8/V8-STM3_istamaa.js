export default {
  id: "V8_istamaa",
  type: "verb",

  arabic: {
    past: "اِسْتَمَعَ"
  },

  transliteration: {
    past: "istamaʿa",
    present: "yastamiʿu",

    "passive-past": "istumiʿa",
    "passive-present": "yustamaʿu",

    masdar1: "istimāʿ",
    masdar2: "",

    "active-participle": "mustamiʿ",
    "passive-participle": "mustamaʿ",

    subjunctive: "yastamiʿa",
    jussive: "yastamiʿ",

    "negative-past": "mā istamaʿa",
    "negative-present": "lā yastamiʿu",
    "negative-future": "lan yastamiʿa",

    "future-sa": "sayastamiʿu",
    "future-sawfa": "sawfa yastamiʿu"
  },

  english: {
    simple: "to listen",
    detailed: "to listen; to pay attention to sounds or speech"
  },

  englishByType: {
    past: "he listened",
    present: "he listens",
    imperative: "listen!",

    "passive-past": "it was listened to",
    "passive-present": "it is listened to",

    "negative-past": "he did not listen",
    "negative-present": "he does not listen",
    "negative-future": "he will not listen",

    "future-sa": "he will listen",
    "future-sawfa": "he will listen",

    "active-participle": "listener",
    "passive-participle": "that which is listened to",

    masdar: "listening"
  },

  root: "س-م-ع",
  rootFamily: "سَمِعَ، سَامِع، مَسْمُوع",

  form: "Form VIII",
  wazan: "اِفْتَعَلَ",

  formFamily: {
    name: "iftaʿala",
    past: "اِفْتَعَلَ",
    present: "يَفْتَعِلُ"
  },

  verbType: "sound",

  difficulty: {
    cefr: "A2",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Common in everyday conversation and instruction.",
    learnerNotes: "Usually followed by إِلَى (ilā) when naming what someone listens to.",
    corpusRank: 200
  },

  frequency: "High",

  past: "اِسْتَمَعَ",
  present: "يَسْتَمِعُ",
  imperative: "اِسْتَمِعْ",

  future_sa: "سَيَسْتَمِعُ",
  future_sawfa: "سَوْفَ يَسْتَمِعُ",

  masdar: [
    "اِسْتِمَاع"
  ],

  masdarNotes: [
    { ar: "اِسْتِمَاع", tr: "istimāʿ", en: "listening" }
  ],

  activeParticiple: "مُسْتَمِع",
  passiveParticiple: "مُسْتَمَع",

  overrides: {
    past: "اِسْتَمَعَ",
    present: "يَسْتَمِعُ",
    passivePast: "اُسْتُمِعَ",
    passivePresent: "يُسْتَمَعُ",

    masdar: [
      "اِسْتِمَاع"
    ]
  },

  superTopic: "Communication & Listening",

  topics: [
    "listening",
    "communication"
  ],

  semanticFamily: "hearing and listening verbs",

  categories: [
    "communication"
  ],

  relatedVerbs: {
    root: [
      "سَمِعَ",
      "أَسْمَعَ",
      "اِسْتَمَعَ"
    ],

    semantic: [
      "أَصْغَى",
      "أَنْصَتَ"
    ],

    formFamily: [
      "iftaʿala"
    ]
  },

  relatedNouns: [
    "سَمْع",
    "اِسْتِمَاع",
    "مُسْتَمِع"
  ],

  synonyms: [
    "أَصْغَى",
    "أَنْصَتَ"
  ],

  antonyms: [
    "تَجَاهَلَ"
  ],

  examples: {
    simple: {
      ar: "اِسْتَمَعَ الطَّالِبُ إِلَى المُعَلِّمِ.",
      en: "The student listened to the teacher.",
      tr: "istamaʿa aṭ-ṭālibu ilā al-muʿallimi",
      audio: ""
    },

    natural: {
      ar: "تَسْتَمِعُ أُخْتِي إِلَى المُوسِيقَى.",
      en: "My sister listens to music.",
      tr: "tastamiʿu ukhtī ilā al-mūsīqā",
      audio: ""
    },

    rich: {
      ar: "اِسْتَمَعَ الجُمْهُورُ بِاهْتِمَامٍ إِلَى خِطَابِ المُتَحَدِّثِ.",
      en: "The audience listened attentively to the speaker's address.",
      tr: "istamaʿa al-jumhūru bi-ihtimāmin ilā khiṭābi al-mutaḥaddithi",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 21:2",
      arabic: "مَا يَأْتِيهِم مِّن ذِكْرٍ مِّن رَّبِّهِم مُّحْدَثٍ إِلَّا ٱسْتَمَعُوهُ وَهُمْ يَلْعَبُونَ",
      focusWord: "ٱسْتَمَعُوهُ",
      lemma: "اِسْتَمَعَ",
      use: "verb",
      morphology: "Form VIII perfect, third-person masculine plural",
      translation: "Not comes to them of a Reminder from their Lord, anew except they listen to it while they (are at) play",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=21&verse=2"
    }
  ]
};
