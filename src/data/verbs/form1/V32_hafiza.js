export default {
  id: "V32",
  type: "verb",

  arabic: {
    past: "حَفِظَ"
  },

  transliteration: {
    past: "ḥafiẓa",
    present: "yaḥfaẓu",

    "passive-past": "ḥufiẓa",
    "passive-present": "yuḥfaẓu",

    masdar1: "ḥifẓ",
    masdar2: "",

    "active-participle": "ḥāfiẓ",
    "passive-participle": "maḥfūẓ",

    subjunctive: "yaḥfaẓa",
    jussive: "yaḥfaẓ",

    "negative-past": "mā ḥafiẓa",
    "negative-present": "lā yaḥfaẓu",
    "negative-future": "lan yaḥfaẓa",

    "future-sa": "sayaḥfaẓu",
    "future-sawfa": "sawfa yaḥfaẓu"
  },

  english: {
    simple: "to memorize",
    detailed: "to memorize; to keep, preserve, or protect"
  },

  englishByType: {
    past: "he memorized",
    present: "he memorizes",
    imperative: "memorize!",

    "passive-past": "it was memorized; it was preserved",
    "passive-present": "it is memorized; it is preserved",

    "negative-past": "he did not memorize",
    "negative-present": "he does not memorize",
    "negative-future": "he will not memorize",

    "future-sa": "he will memorize",
    "future-sawfa": "he will memorize",

    "active-participle": "one who memorizes; guardian",
    "passive-participle": "memorized; preserved",

    masdar: "memorization; preservation"
  },

  root: "ح-ف-ظ",
  rootFamily: "حفظ، حافظ، محفوظ",

  form: "Form I",
  wazan: "فَعِلَ",

  formFamily: {
    name: "faʿila",
    past: "فَعِلَ",
    present: "يَفْعَلُ"
  },

  verbType: "sound",

  difficulty: {
    cefr: "A2",
    english: "Elementary",
    arabicLevel: "beginner",
    usage: "Common in contexts about memorizing, keeping, and protecting.",
    learnerNotes: "Meaning depends on context: it can mean memorize, preserve, keep, or protect.",
    corpusRank: null
  },

  frequency: "High",

  past: "حَفِظَ",
  present: "يَحْفَظُ",
  imperative: "اِحْفَظْ",

  future_sa: "سَيَحْفَظُ",
  future_sawfa: "سَوْفَ يَحْفَظُ",

  masdar: [
    "حِفْظ"
  ],

  masdarNotes: [
    { ar: "حِفْظ", tr: "ḥifẓ", en: "memorizing; keeping, preserving" }
  ],

  activeParticiple: "حَافِظ",
  passiveParticiple: "مَحْفُوظ",

  overrides: {
    past: "حَفِظَ",
    present: "يَحْفَظُ",
    passivePast: "حُفِظَ",
    passivePresent: "يُحْفَظُ",

    masdar: [
      "حِفْظ"
    ]
  },

  superTopic: "Education Verbs",

  topics: [
    "learning",
    "memory"
  ],

  semanticFamily: "learning and preservation verbs",

  categories: [
    "education"
  ],

  relatedVerbs: {
    root: [
      "حَفِظَ",
      "حَافَظَ"
    ],

    semantic: [
      "تَذَكَّرَ",
      "صَانَ"
    ],

    formFamily: [
      "faʿila"
    ]
  },

  relatedNouns: [
    "حِفْظ",
    "حَافِظ",
    "مَحْفُوظ"
  ],

  synonyms: [
    "صَانَ",
    "حَرَسَ"
  ],

  antonyms: [
    "نَسِيَ",
    "أَهْمَلَ"
  ],

  examples: {
    simple: {
      ar: "حَفِظَ الطَّالِبُ الْمُفْرَدَاتِ.",
      en: "The student memorized the vocabulary.",
      tr: "ḥafiẓa aṭ-ṭālibu al-mufradāti",
      audio: ""
    },

    natural: {
      ar: "يَحْفَظُ الطِّفْلُ كَلِمَاتٍ جَدِيدَةً كُلَّ يَوْمٍ.",
      en: "The child memorizes new words every day.",
      tr: "yaḥfaẓu aṭ-ṭიფlu kalimātin jadīdatan kulla yawmin",
      audio: ""
    },

    rich: {
      ar: "حَفِظَتِ الطَّالِبَةُ الْقَصِيدَةَ وَرَدَّدَتْهَا أَمَامَ صَدِيقَاتِهَا.",
      en: "The student memorized the poem and recited it in front of her friends.",
      tr: "ḥafiẓati aṭ-ṭālibatu al-qaṣīdata wa-raddadathā amāma ṣadīqātihā",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 15:17",
      arabic: "وَحَفِظْنَٰهَا مِن كُلِّ شَيْطَٰنٍ رَّجِيمٍ",
      focusWord: "وَحَفِظْنَٰهَا",
      lemma: "حَفِظَ",
      use: "verb",
      morphology: "Form I perfect, first-person plural",
      translation: "And We have protected it from every devil accursed.",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=15&verse=17"
    }
  ]
};
