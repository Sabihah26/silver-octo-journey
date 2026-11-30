export default {
  id: "V5_darrasa",
  type: "verb",

  arabic: {
    past: "دَرَّسَ"
  },

  transliteration: {
    past: "darrasa",
    present: "yudarrisu",

    "passive-past": "durrisa",
    "passive-present": "yudarrasu",

    masdar1: "tadrīs",
    masdar2: "",

    "active-participle": "mudarris",
    "passive-participle": "mudarras",

    subjunctive: "yudarrisa",
    jussive: "yudarris",

    "negative-past": "mā darrasa",
    "negative-present": "lā yudarrisu",
    "negative-future": "lan yudarrisa",

    "future-sa": "sayudarrisu",
    "future-sawfa": "sawfa yudarrisu"
  },

  english: {
    simple: "to teach",
    detailed: "to teach; to give lessons or instruction"
  },

  englishByType: {
    past: "he taught",
    present: "he teaches",
    imperative: "teach!",

    "passive-past": "it was taught",
    "passive-present": "it is taught",

    "negative-past": "he did not teach",
    "negative-present": "he does not teach",
    "negative-future": "he will not teach",

    "future-sa": "he will teach",
    "future-sawfa": "he will teach",

    "active-participle": "teacher",
    "passive-participle": "that which is taught",

    masdar: "teaching"
  },

  root: "د-ر-س",
  rootFamily: "دَرَسَ، دَرَّسَ، مَدْرُوس",

  form: "Form II",
  wazan: "فَعَّلَ",

  formFamily: {
    name: "faʿʿala",
    past: "فَعَّلَ",
    present: "يُفَعِّلُ"
  },

  verbType: "sound",

  difficulty: {
    cefr: "A1",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Common in education and everyday conversation.",
    learnerNotes: "دَرَسَ means “he studied”; دَرَّسَ means “he taught.”",
    corpusRank: 250
  },

  frequency: "High",

  past: "دَرَّسَ",
  present: "يُدَرِّسُ",
  imperative: "دَرِّسْ",

  future_sa: "سَيُدَرِّسُ",
  future_sawfa: "سَوْفَ يُدَرِّسُ",

  masdar: [
    "تَدْرِيس"
  ],

  masdarNotes: [
    { ar: "تَدْرِيس", tr: "tadrīs", en: "teaching" }
  ],

  activeParticiple: "مُدَرِّس",
  passiveParticiple: "مُدَرَّس",

  overrides: {
    past: "دَرَّسَ",
    present: "يُدَرِّسُ",
    passivePast: "دُرِّسَ",
    passivePresent: "يُدَرَّسُ",

    masdar: [
      "تَدْرِيس"
    ]
  },

  superTopic: "Education & Teaching",

  topics: [
    "teaching",
    "education"
  ],

  semanticFamily: "teaching verbs",

  categories: [
    "education"
  ],

  relatedVerbs: {
    root: [
      "دَرَسَ",
      "دَرَّسَ",
      "تَدَرَّسَ"
    ],

    semantic: [
      "عَلَّمَ",
      "لَقَّنَ"
    ],

    formFamily: [
      "faʿʿala"
    ]
  },

  relatedNouns: [
    "دَرْس",
    "تَدْرِيس",
    "مُدَرِّس"
  ],

  synonyms: [
    "عَلَّمَ"
  ],

  antonyms: [
    "تَعَلَّمَ"
  ],

  examples: {
    simple: {
      ar: "دَرَّسَ المُعَلِّمُ القَوَاعِدَ.",
      en: "The teacher taught grammar.",
      tr: "darrasa al-muʿallimu al-qawāʿida",
      audio: ""
    },

    natural: {
      ar: "يُدَرِّسُ أَحْمَدُ اللُّغَةَ العَرَبِيَّةَ فِي المَدْرَسَةِ.",
      en: "Ahmad teaches Arabic at the school.",
      tr: "yudarrisu Aḥmadu al-lughata al-ʿarabiyyata fī al-madrasah",
      audio: ""
    },

    rich: {
      ar: "دَرَّسَتِ المُعَلِّمَةُ الطُّلَّابَ كَيْفَ يَكْتُبُونَ رِسَالَةً رَسْمِيَّةً.",
      en: "The teacher taught the students how to write a formal letter.",
      tr: "darrasati al-muʿallimatu aṭ-ṭullāba kayfa yaktubūna risālatan rasmiyyatan",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 6:105",
      arabic: "وَكَذَٰلِكَ نُصَرِّفُ ٱلْـَٔايَٰتِ وَلِيَقُولُوا۟ دَرَسْتَ وَلِنُبَيِّنَهُۥ لِقَوْمٍ يَعْلَمُونَ",
      focusWord: "دَرَسْتَ",
      lemma: "دَرَّسَ",
      use: "related word",
      morphology: "Form I perfect, second-person masculine singular, a related verb from the same root د-ر-س",
      translation: "And thus We explain the Signs that they (may) say, \"You have studied,\" and that We (may) make it clear for a people who know.",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=6&verse=105"
    }
  ]
};
