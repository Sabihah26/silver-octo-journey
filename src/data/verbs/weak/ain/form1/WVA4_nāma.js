export default {
  id: "WVA4_nāma",
  type: "verb",

  arabic: {
    past: "نَامَ"
  },

  transliteration: {
    past: "nāma",
    present: "yanāmu",

    "passive-past": "nīma",
    "passive-present": "yunāmu",

    masdar1: "nawm",
    masdar2: "manām",

    "active-participle": "nāʾim",
    "passive-participle": "",

    subjunctive: "yanāma",
    jussive: "yanam",

    "negative-past": "mā nāma",
    "negative-present": "lā yanāmu",
    "negative-future": "lan yanāma",

    "future-sa": "sayanāmu",
    "future-sawfa": "sawfa yanāmu"
  },

  english: {
    simple: "to sleep",
    detailed: "to sleep; to go to sleep"
  },

  englishByType: {
    past: "he slept",
    present: "he sleeps",
    imperative: "sleep!",

    "passive-past": "someone slept (impersonal, rare)",
    "passive-present": "someone sleeps (impersonal, rare)",

    "negative-past": "he did not sleep",
    "negative-present": "he does not sleep",
    "negative-future": "he will not sleep",

    "future-sa": "he will sleep",
    "future-sawfa": "he will sleep",

    "active-participle": "sleeping; asleep",
    "passive-participle": "N/A (intransitive)",

    masdar: "sleep; sleeping"
  },

  root: "ن-و-م",
  rootFamily: "نَامَ، يَنَامُ، نَائِم",

  form: "Form I",
  wazan: "فَعَلَ",

  formFamily: {
    name: "faʿala",
    past: "فَعَلَ",
    present: "يَفْعَلُ"
  },

  verbType: "hollow",

  difficulty: {
    cefr: "A1",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Very common in everyday speech.",
    learnerNotes: "This hollow verb changes in the imperative: نَامَ، يَنَامُ، نَمْ.",
    corpusRank: 0
  },

  frequency: "Very High",

  past: "نَامَ",
  present: "يَنَامُ",
  imperative: "نَمْ",

  future_sa: "سَيَنَامُ",
  future_sawfa: "سَوْفَ يَنَامُ",

  masdar: [
    "نَوْم",
    "مَنَام"
  ],

  masdarNotes: [
    { ar: "نَوْم", tr: "nawm", en: "sleep, sleeping" },
    { ar: "مَنَام", tr: "manām", en: "sleep; dream" }
  ],

  activeParticiple: "نَائِم",
  passiveParticiple: "",

  overrides: {
    past: "نَامَ",
    present: "يَنَامُ",
    passivePast: "نِيمَ",
    passivePresent: "يُنَامُ",

    masdar: [
      "نَوْم",
      "مَنَام"
    ],

    form1VowelClass: "a"
  },

  superTopic: "Daily Life",

  topics: [
    "daily routine",
    "health",
    "rest"
  ],

  semanticFamily: "sleep and rest",

  categories: [
    "daily"
  ],

  relatedVerbs: {
    root: [
      "نَامَ",
      "نَائِم",
      "نَوْم"
    ],

    semantic: [
      "اِسْتَرَاحَ",
      "نَعَسَ"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "نَوْم",
    "مَنَام",
    "مَنَامَة"
  ],

  synonyms: [
    "اِسْتَرَاحَ"
  ],

  antonyms: [
    "اِسْتَيْقَظَ"
  ],

  examples: {
    simple: {
      ar: "نَامَ الطِّفْلُ مُبَكِّرًا.",
      en: "The child slept early.",
      tr: "nāma aṭ-ṭiflu mubakkiran",
      audio: ""
    },

    natural: {
      ar: "يَنَامُ أَخِي بَعْدَ العَشَاءِ.",
      en: "My brother sleeps after dinner.",
      tr: "yanāmu akhī baʿda al-ʿashāʾi",
      audio: ""
    },

    rich: {
      ar: "نَامَ المُسَافِرُونَ فِي الفُنْدُقِ بَعْدَ يَوْمٍ طَوِيلٍ.",
      en: "The travelers slept at the hotel after a long day.",
      tr: "nāma al-musāfirūna fī al-funduqi baʿda yawmin ṭawīlin",
      audio: ""
    }
  },

  audio: "",
  notes: "The passive is generally impersonal and uncommon with this intransitive verb.",

  quranExamples: [
    {
      reference: "Qur'an 78:9",
      arabic: "وَجَعَلْنَا نَوْمَكُمْ سُبَاتًا",
      focusWord: "نَوْمَكُمْ",
      lemma: "نَامَ",
      use: "related word",
      morphology: "Noun from the same root ن-و-م",
      translation: "And We made your sleep (for) rest,",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=78&verse=9"
    }
  ]
};
