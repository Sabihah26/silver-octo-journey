export default {
  id: "WVL1_da'a",
  type: "verb",

  arabic: {
    past: "دَعَا"
  },

  transliteration: {
    past: "daʿā",
    present: "yadʿū",

    "passive-past": "duʿiya",
    "passive-present": "yudʿā",

    masdar1: "duʿāʾ",
    masdar2: "daʿwa",

    "active-participle": "dāʿin",
    "passive-participle": "madʿū",

    subjunctive: "yadʿuwa",
    jussive: "yadʿu",

    "negative-past": "mā daʿā",
    "negative-present": "lā yadʿū",
    "negative-future": "lan yadʿuwa",

    "future-sa": "sayadʿū",
    "future-sawfa": "sawfa yadʿū"
  },

  english: {
    simple: "to call; to invite",
    detailed: "to call upon, invite, or summon someone"
  },

  englishByType: {
    past: "he called; he invited",
    present: "he calls; he invites",
    imperative: "call; invite!",

    "passive-past": "he was called; he was invited",
    "passive-present": "he is called; he is invited",

    "negative-past": "he did not call",
    "negative-present": "he does not call",
    "negative-future": "he will not call",

    "future-sa": "he will call",
    "future-sawfa": "he will call",

    "active-participle": "one who calls; caller",
    "passive-participle": "invited",
    masdar: "calling; invitation; supplication"
  },

  root: "د-ع-و",
  rootFamily: "دَعَا، دَاعٍ، مَدْعُوّ",

  form: "Form I",
  wazan: "فَعَلَ",

  formFamily: {
    name: "faʿala",
    past: "فَعَلَ",
    present: "يَفْعُلُ"
  },

  verbType: "defective",

  difficulty: {
    cefr: "A2",
    english: "Medium",
    arabicLevel: "beginner",
    usage: "Common for calling, inviting, and supplicating.",
    learnerNotes: "This is a weak-final verb. The final root و changes across its conjugation.",
    corpusRank: 100
  },

  frequency: "High",

  past: "دَعَا",
  present: "يَدْعُو",
  imperative: "اُدْعُ",

  future_sa: "سَيَدْعُو",
  future_sawfa: "سَوْفَ يَدْعُو",

  masdar: [
    "دُعَاء",
    "دَعْوَة"
  ],

  masdarNotes: [
    { ar: "دُعَاء", tr: "duʿāʾ", en: "supplication, prayer" },
    { ar: "دَعْوَة", tr: "daʿwa", en: "invitation; call" }
  ],

  activeParticiple: "دَاعٍ",
  passiveParticiple: "مَدْعُوّ",

  overrides: {
    past: "دَعَا",
    present: "يَدْعُو",
    passivePast: "دُعِيَ",
    passivePresent: "يُدْعَى",

    masdar: [
      "دُعَاء",
      "دَعْوَة"
    ]
  },

  superTopic: "Communication & Social Interaction",

  topics: [
    "calling",
    "inviting",
    "supplication"
  ],

  semanticFamily: "calling verbs",

  categories: [
    "communication",
    "social interaction"
  ],

  relatedVerbs: {
    root: [
      "دَعَا",
      "دَاعَى",
      "اِدَّعَى"
    ],

    semantic: [
      "نَادَى",
      "طَلَبَ"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "دُعَاء",
    "دَعْوَة",
    "دَاعٍ"
  ],

  synonyms: [
    "نَادَى",
    "طَلَبَ"
  ],

  antonyms: [
    "صَرَفَ"
  ],

  examples: {
    simple: {
      ar: "دَعَا الأَبُ ابْنَهُ إِلَى الطَّعَامِ.",
      en: "The father called his son to eat.",
      tr: "daʿā al-abu ibnahu ilā aṭ-ṭaʿām",
      audio: ""
    },

    natural: {
      ar: "يَدْعُو صَدِيقِي زُمَلَاءَهُ إِلَى الحَفْلِ.",
      en: "My friend invites his classmates to the party.",
      tr: "yadʿū ṣadīqī zumalāʾahu ilā al-ḥafl",
      audio: ""
    },

    rich: {
      ar: "دَعَا المُعَلِّمُ الطُّلَّابَ إِلَى المُشَارَكَةِ فِي النِّقَاشِ.",
      en: "The teacher invited the students to take part in the discussion.",
      tr: "daʿā al-muʿallimu aṭ-ṭullāba ilā al-mushārakāh fī an-niqāsh",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 54:10",
      arabic: "فَدَعَا رَبَّهُۥٓ أَنِّى مَغْلُوبٌ فَٱنتَصِرْ",
      focusWord: "فَدَعَا",
      lemma: "دَعَا",
      use: "verb",
      morphology: "Form I perfect, third-person masculine singular",
      translation: "So he called his Lord, \"I am one overpowered, so help.\"",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=54&verse=10"
    }
  ]
};
