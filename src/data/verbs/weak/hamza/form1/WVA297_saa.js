export default {
  id: "WVA297_saa",
  type: "verb",

  arabic: {
    past: "سَاءَ"
  },

  transliteration: {
    past: "sāʾa",
    present: "yasūʾu",

    "passive-past": "sīʾa",
    "passive-present": "yusāʾu",

    masdar1: "sūʾ",
    masdar2: "masāʾa",

    "active-participle": "sayyiʾ",
    "passive-participle": "masūʾ",

    subjunctive: "yasūʾa",
    jussive: "yasuʾ",

    "negative-past": "mā sāʾa",
    "negative-present": "lā yasūʾu",
    "negative-future": "lan yasūʾa",

    "future-sa": "sayasūʾu",
    "future-sawfa": "sawfa yasūʾu"
  },

  english: {
    simple: "to be bad; to displease",
    detailed: "to be bad or unpleasant; to upset or displease someone"
  },

  englishByType: {
    past: "it was bad; he displeased someone",
    present: "it is bad; he displeases someone",
    imperative: "be bad!",

    "passive-past": "he was treated badly",
    "passive-present": "he is treated badly",

    "negative-past": "it was not bad; he did not displease anyone",
    "negative-present": "it is not bad; he does not displease anyone",
    "negative-future": "it will not be bad; he will not displease anyone",

    "future-sa": "it will be bad; he will displease someone",
    "future-sawfa": "it will be bad; he will displease someone",

    "active-participle": "bad; displeasing",
    "passive-participle": "harmed; treated badly",

    masdar: "badness; displeasure"
  },

  root: "س-و-ء",
  rootFamily: "سَاءَ، يَسُوءُ، سُوء، مَسَاءَة",

  form: "Form I",
  wazan: "فَعَلَ",

  formFamily: {
    name: "faʿala",
    past: "فَعَلَ",
    present: "يَفْعُلُ"
  },

  verbType: "hollow",

  difficulty: {
    cefr: "A2",
    english: "Intermediate",
    arabicLevel: "intermediate",
    usage: "Common in everyday and formal Arabic.",
    learnerNotes: "Can mean “to be bad” on its own or “to displease” when used with an object.",
    corpusRank: 500
  },

  frequency: "High",

  past: "سَاءَ",
  present: "يَسُوءُ",
  imperative: "سُؤْ",

  future_sa: "سَيَسُوءُ",
  future_sawfa: "سَوْفَ يَسُوءُ",

  masdar: [
    "سُوء",
    "مَسَاءَة"
  ],

  masdarNotes: [
    { ar: "سُوء", tr: "sūʾ", en: "evil, badness" },
    { ar: "مَسَاءَة", tr: "masāʾa", en: "offence, harm" }
  ],

  activeParticiple: "سَيِّئ",
  passiveParticiple: "مَسُوء",

  overrides: {
    past: "سَاءَ",
    present: "يَسُوءُ",
    passivePast: "سِيءَ",
    passivePresent: "يُسَاءُ",

    masdar: [
      "سُوء",
      "مَسَاءَة"
    ],

    form1VowelClass: "u"
  },

  superTopic: "Feelings & Evaluation",

  topics: [
    "feelings",
    "evaluation"
  ],

  semanticFamily: "displeasure and negative evaluation verbs",

  categories: [
    "daily"
  ],

  relatedVerbs: {
    root: [
      "سَاءَ",
      "يَسُوءُ",
      "سُوء"
    ],

    semantic: [
      "قَبُحَ",
      "أَحْزَنَ",
      "آذَى"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "سُوء",
    "مَسَاءَة",
    "سَيِّئ"
  ],

  synonyms: [
    "قَبُحَ",
    "أَحْزَنَ",
    "آذَى"
  ],

  antonyms: [
    "سَرَّ"
  ],

  examples: {
    simple: {
      ar: "سَاءَ الطَّقْسُ اليَوْمَ.",
      en: "The weather was bad today.",
      tr: "sāʾa aṭ-ṭaqsu al-yawma",
      audio: ""
    },

    natural: {
      ar: "يَسُوءُهُ هَذَا الخَبَرُ.",
      en: "This news upsets him.",
      tr: "yasūʾuhu hādhā al-khabaru",
      audio: ""
    },

    rich: {
      ar: "سَاءَتْ نَتَائِجُ التَّجْرِبَةِ، وَسَاءَ المُدِيرَ ذَلِكَ.",
      en: "The experiment’s results were bad, and that displeased the manager.",
      tr: "sāʾat natāʾiju at-tajriba, wa-sāʾa al-mudīra dhālika",
      audio: ""
    }
  },

  audio: "",
  notes: "Hollow verb with a final hamza. It can be intransitive (“to be bad”) or transitive (“to displease someone”).",

  quranExamples: [
    {
      reference: "Qur'an 26:173",
      arabic: "وَأَمْطَرْنَا عَلَيْهِم مَّطَرًا فَسَآءَ مَطَرُ ٱلْمُنذَرِينَ",
      focusWord: "فَسَآءَ",
      lemma: "سَاءَ",
      use: "verb",
      morphology: "Form I perfect, third-person masculine singular",
      translation: "And We rained upon them a rain, and evil was (was) the rain (on) those who were warned.",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=26&verse=173"
    }
  ]
};
