export default {
  id: "V35",
  type: "verb",

  arabic: {
    past: "حَرَّكَ"
  },

  transliteration: {
    past: "ḥarraka",
    present: "yuḥarriku",

    "passive-past": "ḥurrika",
    "passive-present": "yuḥarraku",

    masdar1: "taḥrīk",
    masdar2: "",

    "active-participle": "muḥarrik",
    "passive-participle": "muḥarrak",

    subjunctive: "yuḥarrika",
    jussive: "yuḥarrik",

    "negative-past": "mā ḥarraka",
    "negative-present": "lā yuḥarriku",
    "negative-future": "lan yuḥarrika",

    "future-sa": "sayaḥarriku",
    "future-sawfa": "sawfa yuḥarriku"
  },

  english: {
    simple: "to move",
    detailed: "to move; to set in motion; to stir"
  },

  englishByType: {
    past: "he moved",
    present: "he moves",
    imperative: "move!",

    "passive-past": "it was moved",
    "passive-present": "it is moved",

    "negative-past": "he did not move",
    "negative-present": "he does not move",
    "negative-future": "he will not move",

    "future-sa": "he will move",
    "future-sawfa": "he will move",

    "active-participle": "one who moves; moving",
    "passive-participle": "moved",

    masdar: "moving; motion"
  },

  root: "ح-ر-ك",
  rootFamily: "حَرَكَ، حَرَّكَ، تَحْرِيك",

  form: "Form II",
  wazan: "فَعَّلَ",

  formFamily: {
    name: "faʿʿala",
    past: "فَعَّلَ",
    present: "يُفَعِّلُ"
  },

  verbType: "sound",

  difficulty: {
    cefr: "A2",
    english: "Elementary",
    arabicLevel: "beginner",
    usage: "Common in contexts involving movement or causing something to move.",
    learnerNotes: "This is a transitive Form II verb. The shadda marks the pattern; the root itself is not doubled.",
    corpusRank: null
  },

  frequency: "High",

  past: "حَرَّكَ",
  present: "يُحَرِّكُ",
  imperative: "حَرِّكْ",

  future_sa: "سَيُحَرِّكُ",
  future_sawfa: "سَوْفَ يُحَرِّكُ",

  masdar: [
    "تَحْرِيك"
  ],

  masdarNotes: [
    { ar: "تَحْرِيك", tr: "taḥrīk", en: "moving; motion" }
  ],

  activeParticiple: "مُحَرِّك",
  passiveParticiple: "مُحَرَّك",

  overrides: {
    past: "حَرَّكَ",
    present: "يُحَرِّكُ",
    passivePast: "حُرِّكَ",
    passivePresent: "يُحَرَّكُ",

    masdar: [
      "تَحْرِيك"
    ]
  },

  superTopic: "Motion Verbs",

  topics: [
    "movement",
    "physical action"
  ],

  semanticFamily: "movement verbs",

  categories: [
    "motion"
  ],

  relatedVerbs: {
    root: [
      "حَرَكَ",
      "حَرَّكَ"
    ],

    semantic: [
      "نَقَلَ",
      "هَزَّ"
    ],

    formFamily: [
      "faʿʿala"
    ]
  },

  relatedNouns: [
    "حَرَكَة",
    "تَحْرِيك"
  ],

  synonyms: [
    "نَقَلَ",
    "هَزَّ"
  ],

  antonyms: [
    "ثَبَّتَ"
  ],

  examples: {
    simple: {
      ar: "حَرَّكَ الرَّجُلُ الْكُرْسِيَّ.",
      en: "The man moved the chair.",
      tr: "ḥarraka ar-rajulu al-kursiyya",
      audio: ""
    },

    natural: {
      ar: "حَرَّكَتِ الرِّيحُ أَغْصَانَ الشَّجَرَةِ.",
      en: "The wind moved the tree branches.",
      tr: "ḥarrakati ar-rīḥu aghṣāna ash-shajarati",
      audio: ""
    },

    rich: {
      ar: "حَرَّكَ الْمُدَرِّبُ اللَّاعِبِينَ نَحْوَ الْمَلْعَبِ لِيَبْدَؤُوا التَّمْرِينَ.",
      en: "The coach moved the players toward the field so they could begin practice.",
      tr: "ḥarraka al-mudarribu al-lāʿibīna naḥwa al-malʿabi li-yabdaʾū at-tamrīna",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 75:16",
      arabic: "لَا تُحَرِّكْ بِهِۦ لِسَانَكَ لِتَعْجَلَ بِهِۦٓ",
      focusWord: "تُحَرِّكْ",
      lemma: "حَرَّكَ",
      use: "verb",
      morphology: "Form II imperfect jussive, second-person masculine singular",
      translation: "Not move with it your tongue to hasten with it.",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=75&verse=16"
    }
  ]
};
