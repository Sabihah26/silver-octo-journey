export default {
  id: "WVF8_waritha",
  type: "verb",

  arabic: {
    past: "وَرِثَ"
  },

  transliteration: {
    past: "waritha",
    present: "yarithu",

    "passive-past": "wuritha",
    "passive-present": "yūrathu",

    masdar1: "ʾirth",
    masdar2: "wirātha",

    "active-participle": "wārith",
    "passive-participle": "mawrūth",

    subjunctive: "yaritha",
    jussive: "yarith",

    "negative-past": "mā waritha",
    "negative-present": "lā yarithu",
    "negative-future": "lan yaritha",

    "future-sa": "sayarithu",
    "future-sawfa": "sawfa yarithu"
  },

  english: {
    simple: "to inherit",
    detailed: "to inherit; to receive something from someone who has died"
  },

  englishByType: {
    past: "he inherited",
    present: "he inherits",
    imperative: "inherit!",

    "passive-past": "it was inherited",
    "passive-present": "it is inherited",

    "negative-past": "he did not inherit",
    "negative-present": "he does not inherit",
    "negative-future": "he will not inherit",

    "future-sa": "he will inherit",
    "future-sawfa": "he will inherit",

    "active-participle": "heir; inheritor",
    "passive-participle": "inherited",

    masdar: "inheritance"
  },

  root: "و-ر-ث",
  rootFamily: "وَرِثَ، وَارِث، مَوْرُوث",

  form: "Form I",
  wazan: "فَعِلَ",

  formFamily: {
    name: "faʿila",
    past: "فَعِلَ",
    present: "يَفْعِلُ"
  },

  verbType: "assimilated",

  difficulty: {
    cefr: "A2",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Common when talking about family, property, and heritage.",
    learnerNotes: "The initial و drops in the active present and imperative: وَرِثَ، يَرِثُ، رِثْ.",
    corpusRank: 0
  },

  frequency: "Medium",

  past: "وَرِثَ",
  present: "يَرِثُ",
  imperative: "رِثْ",

  future_sa: "سَيَرِثُ",
  future_sawfa: "سَوْفَ يَرِثُ",

  masdar: [
    "إِرْث",
    "وِرَاثَة",
    "مِيرَاث"
  ],

  masdarNotes: [
    { ar: "إِرْث", tr: "ʾirth", en: "inheritance" },
    { ar: "وِرَاثَة", tr: "wirātha", en: "inheriting; heredity" },
    { ar: "مِيرَاث", tr: "mīrāth", en: "inheritance, legacy" }
  ],

  activeParticiple: "وَارِث",
  passiveParticiple: "مَوْرُوث",

  overrides: {
    past: "وَرِثَ",
    present: "يَرِثُ",
    passivePast: "وُرِثَ",
    passivePresent: "يُورَثُ",

    masdar: [
      "إِرْث",
      "وِرَاثَة",
      "مِيرَاث"
    ],

    form1VowelClass: "i"
  },

  superTopic: "Family & Society",

  topics: [
    "family",
    "property",
    "heritage"
  ],

  semanticFamily: "inheritance",

  categories: [
    "daily"
  ],

  relatedVerbs: {
    root: [
      "وَرِثَ",
      "وَارِث",
      "مَوْرُوث"
    ],

    semantic: [
      "تَلَقَّى",
      "اِكْتَسَبَ"
    ],

    formFamily: [
      "faʿila"
    ]
  },

  relatedNouns: [
    "وِرَاثَة",
    "مِيرَاث",
    "تُرَاث"
  ],

  synonyms: [
    "اِسْتَحَقَّ"
  ],

  antonyms: [
    "وَرَّثَ"
  ],

  examples: {
    simple: {
      ar: "وَرِثَ الاِبْنُ البَيْتَ.",
      en: "The son inherited the house.",
      tr: "waritha al-ibnu al-bayta",
      audio: ""
    },

    natural: {
      ar: "وَرِثَتْ مَرْيَمُ مِيرَاثًا كَبِيرًا مِنْ جَدِّهَا.",
      en: "Maryam inherited a large estate from her grandfather.",
      tr: "warithat Maryamu mīrāthan kabīran min jaddihā",
      audio: ""
    },

    rich: {
      ar: "يَرِثُ الأَطْفَالُ بَيْتَ العَائِلَةِ بَعْدَ وَفَاةِ وَالِدِهِمْ.",
      en: "The children inherit the family home after their father's death.",
      tr: "yarithu al-aṭfālu bayta al-ʿāʾilati baʿda wafāti wālidihim",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 27:16",
      arabic: "وَوَرِثَ سُلَيْمَٰنُ دَاوُۥدَ وَقَالَ يَٰٓأَيُّهَا ٱلنَّاسُ عُلِّمْنَا مَنطِقَ ٱلطَّيْرِ وَأُوتِينَا مِن كُلِّ شَىْءٍ إِنَّ هَٰذَا لَهُوَ ٱلْفَضْلُ ٱلْمُبِينُ",
      focusWord: "وَوَرِثَ",
      lemma: "وَرِثَ",
      use: "verb",
      morphology: "Form I perfect, third-person masculine singular",
      translation: "And inherited Sulaiman Dawood. And he said, \"O people! We have been taught (the) language (of) the birds, and we have been given from every thing. Indeed, this surely, it (is) the favor evident.\"",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=27&verse=16"
    }
  ]
};
