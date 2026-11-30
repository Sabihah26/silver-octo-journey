export default {
  id: "WVA7_sāra",
  type: "verb",

  arabic: {
    past: "سَارَ"
  },

  transliteration: {
    past: "sāra",
    present: "yasīru",

    "passive-past": "sīra",
    "passive-present": "yusāru",

    masdar1: "sayr",
    masdar2: "masīr",

    "active-participle": "sāʾir",
    "passive-participle": "masīr",

    subjunctive: "yasīra",
    jussive: "yasir",

    "negative-past": "mā sāra",
    "negative-present": "lā yasīru",
    "negative-future": "lan yasīra",

    "future-sa": "sayasīru",
    "future-sawfa": "sawfa yasīru"
  },

  english: {
    simple: "to walk; to travel",
    detailed: "to walk; to travel; to proceed or move along"
  },

  englishByType: {
    past: "he walked; he traveled",
    present: "he walks; he travels",
    imperative: "walk!; travel!",

    "passive-past": "he was taken along (impersonal or formal)",
    "passive-present": "he is taken along (impersonal or formal)",

    "negative-past": "he did not walk",
    "negative-present": "he does not walk",
    "negative-future": "he will not walk",

    "future-sa": "he will walk",
    "future-sawfa": "he will walk",

    "active-participle": "walking; traveling",
    "passive-participle": "moved along; traveled",

    masdar: "walking; travel; movement"
  },

  root: "س-ي-ر",
  rootFamily: "سَارَ، يَسِيرُ، سَائِر",

  form: "Form I",
  wazan: "فَعَلَ",

  formFamily: {
    name: "faʿala",
    past: "فَعَلَ",
    present: "يَفْعِلُ"
  },

  verbType: "hollow",

  difficulty: {
    cefr: "A2",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Common when talking about walking, travel, or how a situation proceeds.",
    learnerNotes: "This hollow verb changes in the imperative: سَارَ، يَسِيرُ، سِرْ. The passive is uncommon with the ordinary meaning “walk/travel.”",
    corpusRank: 0
  },

  frequency: "High",

  past: "سَارَ",
  present: "يَسِيرُ",
  imperative: "سِرْ",

  future_sa: "سَيَسِيرُ",
  future_sawfa: "سَوْفَ يَسِيرُ",

  masdar: [
    "سَيْر",
    "مَسِير",
    "مَسِيرَة"
  ],

  masdarNotes: [
    { ar: "سَيْر", tr: "sayr", en: "walking, going; traffic flow" },
    { ar: "مَسِير", tr: "masīr", en: "march, journey" },
    { ar: "مَسِيرَة", tr: "masīra", en: "march, procession; career" }
  ],

  activeParticiple: "سَائِر",
  passiveParticiple: "مَسِير",

  overrides: {
    past: "سَارَ",
    present: "يَسِيرُ",
    passivePast: "سِيرَ",
    passivePresent: "يُسَارُ",

    masdar: [
      "سَيْر",
      "مَسِير",
      "مَسِيرَة"
    ],

    form1VowelClass: "i"
  },

  superTopic: "Movement & Travel",

  topics: [
    "movement",
    "travel",
    "daily routine"
  ],

  semanticFamily: "walking and traveling",

  categories: [
    "daily"
  ],

  relatedVerbs: {
    root: [
      "سَارَ",
      "سَائِر",
      "مَسِير"
    ],

    semantic: [
      "مَشَى",
      "اِنْطَلَقَ"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "سَيْر",
    "سَيْرُورَة",
    "مَسِير",
    "مَسِيرَة"
  ],

  synonyms: [
    "مَشَى",
    "اِنْطَلَقَ"
  ],

  antonyms: [
    "وَقَفَ"
  ],

  examples: {
    simple: {
      ar: "سَارَ الرَّجُلُ فِي الطَّرِيقِ.",
      en: "The man walked along the road.",
      tr: "sāra ar-rajulu fī aṭ-ṭarīqi",
      audio: ""
    },

    natural: {
      ar: "يَسِيرُ الرُّكَّابُ إِلَى المَحَطَّةِ.",
      en: "The passengers are walking to the station.",
      tr: "yasīru ar-rukkābu ilā al-maḥaṭṭati",
      audio: ""
    },

    rich: {
      ar: "سَارَتِ العَائِلَةُ سَاعَتَيْنِ قَبْلَ أَنْ تَصِلَ إِلَى القَرْيَةِ.",
      en: "The family traveled for two hours before arriving at the village.",
      tr: "sārati al-ʿāʾilatu sāʿatayni qabla an taṣila ilā al-qaryati",
      audio: ""
    }
  },

  audio: "",
  notes: "The passive is mainly used impersonally or in formal constructions; it is uncommon with the ordinary intransitive meaning.",

  quranExamples: [
    {
      reference: "Qur'an 28:29",
      arabic: "فَلَمَّا قَضَىٰ مُوسَى ٱلْأَجَلَ وَسَارَ بِأَهْلِهِۦٓ ءَانَسَ مِن جَانِبِ ٱلطُّورِ نَارًا قَالَ …",
      focusWord: "وَسَارَ",
      lemma: "سَارَ",
      use: "verb",
      morphology: "Form I perfect, third-person masculine singular",
      translation: "Then when Musa fulfilled Musa fulfilled the term and was traveling with his family, he saw in (the) direction (of) Mount Tur a fire. He said …",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=28&verse=29"
    }
  ]
};
