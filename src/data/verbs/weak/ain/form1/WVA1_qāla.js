export default {
  id: "WVA1_qāla",
  type: "verb",

  arabic: {
    past: "قَالَ"
  },

  transliteration: {
    past: "qāla",
    present: "yaqūlu",

    "passive-past": "qīla",
    "passive-present": "yuqālu",

    masdar1: "qawl",
    masdar2: "maqāl",

    "active-participle": "qāʾil",
    "passive-participle": "maqūl",

    subjunctive: "yaqūla",
    jussive: "yaqul",

    "negative-past": "mā qāla",
    "negative-present": "lā yaqūlu",
    "negative-future": "lan yaqūla",

    "future-sa": "sayaqūlu",
    "future-sawfa": "sawfa yaqūlu"
  },

  english: {
    simple: "to say",
    detailed: "to say; to tell; to speak"
  },

  englishByType: {
    past: "he said",
    present: "he says",
    imperative: "say!",

    "passive-past": "it was said",
    "passive-present": "it is said",

    "negative-past": "he did not say",
    "negative-present": "he does not say",
    "negative-future": "he will not say",

    "future-sa": "he will say",
    "future-sawfa": "he will say",

    "active-participle": "speaker; one who says",
    "passive-participle": "said",

    masdar: "saying; speech"
  },

  root: "ق-و-ل",
  rootFamily: "قَالَ، يَقُولُ، قَائِل، مَقُول",

  form: "Form I",
  wazan: "فَعَلَ",

  formFamily: {
    name: "faʿala",
    past: "فَعَلَ",
    present: "يَفْعُلُ"
  },

  verbType: "hollow",

  difficulty: {
    cefr: "A1",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Extremely common in everyday speech and writing.",
    learnerNotes: "This hollow verb changes shape in the imperative: قَالَ، يَقُولُ، قُلْ. It is often followed by لِـ when introducing the person spoken to.",
    corpusRank: 1
  },

  frequency: "Very High",

  past: "قَالَ",
  present: "يَقُولُ",
  imperative: "قُلْ",

  future_sa: "سَيَقُولُ",
  future_sawfa: "سَوْفَ يَقُولُ",

  masdar: [
    "قَوْل",
    "مَقَال",
    "قِيل"
  ],

  masdarNotes: [
    { ar: "قَوْل", tr: "qawl", en: "saying, statement" },
    { ar: "مَقَال", tr: "maqāl", en: "saying, speech" },
    { ar: "قِيل", tr: "qīl", en: "talk (قِيلَ وَقَالَ “gossip”)" }
  ],

  activeParticiple: "قَائِل",
  passiveParticiple: "مَقُول",

  overrides: {
    past: "قَالَ",
    present: "يَقُولُ",
    passivePast: "قِيلَ",
    passivePresent: "يُقَالُ",

    masdar: [
      "قَوْل",
      "مَقَال",
      "قِيل"
    ],

    form1VowelClass: "u"
  },

  superTopic: "Communication",

  topics: [
    "speaking",
    "communication",
    "opinions"
  ],

  semanticFamily: "speech and expression",

  categories: [
    "daily"
  ],

  relatedVerbs: {
    root: [
      "قَالَ",
      "قَائِل",
      "مَقُول"
    ],

    semantic: [
      "تَكَلَّمَ",
      "ذَكَرَ"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "قَوْل",
    "مَقَال",
    "مَقَالَة"
  ],

  synonyms: [
    "تَكَلَّمَ",
    "ذَكَرَ"
  ],

  antonyms: [
    "صَمَتَ"
  ],

  examples: {
    simple: {
      ar: "قَالَ الرَّجُلُ الحَقِيقَةَ.",
      en: "The man told the truth.",
      tr: "qāla ar-rajulu al-ḥaqīqata",
      audio: ""
    },

    natural: {
      ar: "يَقُولُ الطِّفْلُ لِأُمِّهِ: شُكْرًا.",
      en: "The child says to his mother, “Thank you.”",
      tr: "yaqūlu aṭ-ṭiflu li-ummihi: shukran",
      audio: ""
    },

    rich: {
      ar: "قَالَ المُعَلِّمُ إِنَّ القِرَاءَةَ تُسَاعِدُ عَلَى تَعَلُّمِ لُغَةٍ جَدِيدَةٍ.",
      en: "The teacher said that reading helps with learning a new language.",
      tr: "qāla al-muʿallimu inna al-qirāʾata tusāʿidu ʿalā taʿallumi lughatin jadīdatin",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 20:19",
      arabic: "قَالَ أَلْقِهَا يَٰمُوسَىٰ",
      focusWord: "قَالَ",
      lemma: "قَالَ",
      use: "verb",
      morphology: "Form I perfect, third-person masculine singular",
      translation: "He said, \"Throw it down, O Musa!\"",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=20&verse=19"
    }
  ]
};
