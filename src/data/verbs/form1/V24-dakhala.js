export default {
  id: "V24_dakhala",
  type: "verb",

  arabic: {
    past: "دَخَلَ"
  },

  transliteration: {
    past: "dakhala",
    present: "yadkhulu",

    "passive-past": "dukhila",
    "passive-present": "yudkhalu",

    masdar1: "dukhūl",
    masdar2: "madkhal",

    "active-participle": "dākhil",
    "passive-participle": "madkhūl",

    subjunctive: "yadkhula",
    jussive: "yadkhul",

    "negative-past": "mā dakhala",
    "negative-present": "lā yadkhulu",
    "negative-future": "lan yadkhula",

    "future-sa": "sayadkhulu",
    "future-sawfa": "sawfa yadkhulu"
  },

  english: {
    simple: "to enter",
    detailed: "to enter or go into a place"
  },

  englishByType: {
    past: "he entered",
    present: "he enters",
    imperative: "enter!",

    "passive-past": "it was entered",
    "passive-present": "it is entered",

    "negative-past": "he did not enter",
    "negative-present": "he does not enter",
    "negative-future": "he will not enter",

    "future-sa": "he will enter",
    "future-sawfa": "he will enter",

    "active-participle": "one who enters; someone inside",
    "passive-participle": "that which is entered",

    masdar: "entering"
  },

  root: "د-خ-ل",
  rootFamily: "دَخَلَ، دَاخِل، مَدْخَل",

  form: "Form I",
  wazan: "فَعَلَ",

  formFamily: {
    name: "faʿala",
    past: "فَعَلَ",
    present: "يَفْعُلُ"
  },

  verbType: "sound",

  difficulty: {
    cefr: "A1",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Very common in everyday conversation.",
    learnerNotes: "Often followed by فِي (fī) when naming the place entered.",
    corpusRank: 50
  },

  frequency: "Very High",

  past: "دَخَلَ",
  present: "يَدْخُلُ",
  imperative: "اُدْخُلْ",

  future_sa: "سَيَدْخُلُ",
  future_sawfa: "سَوْفَ يَدْخُلُ",

  masdar: [
    "دُخُول",
    "مَدْخَل"
  ],

  masdarNotes: [
    { ar: "دُخُول", tr: "dukhūl", en: "entering, entry" },
    { ar: "مَدْخَل", tr: "madkhal", en: "entering; also “entrance” (place)" }
  ],

  activeParticiple: "دَاخِل",
  passiveParticiple: "مَدْخُول",

  overrides: {
    past: "دَخَلَ",
    present: "يَدْخُلُ",
    passivePast: "دُخِلَ",
    passivePresent: "يُدْخَلُ",

    masdar: [
      "دُخُول",
      "مَدْخَل"
    ],

    form1VowelClass: "u"
  },

  superTopic: "Daily Life & Movement",

  topics: [
    "entering",
    "movement"
  ],

  semanticFamily: "movement verbs",

  categories: [
    "daily"
  ],

  relatedVerbs: {
    root: [
      "دَخَلَ",
      "أَدْخَلَ",
      "تَدَاخَلَ"
    ],

    semantic: [
      "وَلَجَ",
      "اِقْتَحَمَ"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "دُخُول",
    "مَدْخَل",
    "دَاخِل"
  ],

  synonyms: [
    "وَلَجَ"
  ],

  antonyms: [
    "خَرَجَ"
  ],

  examples: {
    simple: {
      ar: "دَخَلَ الوَلَدُ البَيْتَ.",
      en: "The boy entered the house.",
      tr: "dakhala al-waladu al-bayta",
      audio: ""
    },

    natural: {
      ar: "يَدْخُلُ المُعَلِّمُ إِلَى الصَّفِّ.",
      en: "The teacher enters the classroom.",
      tr: "yadkhulu al-muʿallimu ilā aṣ-ṣaffi",
      audio: ""
    },

    rich: {
      ar: "دَخَلَتِ الأُسْرَةُ المَطْعَمَ وَجَلَسَتْ بِالقُرْبِ مِنَ النَّافِذَةِ.",
      en: "The family entered the restaurant and sat near the window.",
      tr: "dakhalati al-usrah al-maṭʿama wa-jalasat bil-qurbi mina an-nāfidhah",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 18:35",
      arabic: "وَدَخَلَ جَنَّتَهُۥ وَهُوَ ظَالِمٌ لِّنَفْسِهِۦ قَالَ مَآ أَظُنُّ أَن تَبِيدَ هَٰذِهِۦٓ أَبَدًا",
      focusWord: "وَدَخَلَ",
      lemma: "دَخَلَ",
      use: "verb",
      morphology: "Form I perfect, third-person masculine singular",
      translation: "And he entered his garden while he (was) unjust to himself. He said, \"Not I think that will perish this ever.",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=18&verse=35"
    }
  ]
};
