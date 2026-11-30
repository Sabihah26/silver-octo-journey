export default {
  id: "V11_saafara",
  type: "verb",

  arabic: {
    past: "سَافَرَ"
  },

  transliteration: {
    past: "sāfara",
    present: "yusāfiru",

    "passive-past": "sūfira",
    "passive-present": "yusāfaru",

    masdar1: "safar",
    masdar2: "musāfara",

    "active-participle": "musāfir",
    "passive-participle": "musāfar",

    subjunctive: "yusāfira",
    jussive: "yusāfir",

    "negative-past": "mā sāfara",
    "negative-present": "lā yusāfiru",
    "negative-future": "lan yusāfira",

    "future-sa": "sayusāfiru",
    "future-sawfa": "sawfa yusāfiru"
  },

  english: {
    simple: "to travel",
    detailed: "to travel; to go on a journey"
  },

  englishByType: {
    past: "he traveled",
    present: "he travels",
    imperative: "travel!",

    "passive-past": "it was traveled",
    "passive-present": "it is traveled",

    "negative-past": "he did not travel",
    "negative-present": "he does not travel",
    "negative-future": "he will not travel",

    "future-sa": "he will travel",
    "future-sawfa": "he will travel",

    "active-participle": "traveler",
    "passive-participle": "traveled",

    masdar: "travel; journey"
  },

  root: "س-ف-ر",
  rootFamily: "سَفَر، مُسَافِر، سَفِير",

  form: "Form III",
  wazan: "فَاعَلَ",

  formFamily: {
    name: "fāʿala",
    past: "فَاعَلَ",
    present: "يُفَاعِلُ"
  },

  verbType: "sound",

  difficulty: {
    cefr: "A1",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Common in everyday conversation.",
    learnerNotes: "Often followed by إِلَى (ilā) to name the destination.",
    corpusRank: 100
  },

  frequency: "Very High",

  past: "سَافَرَ",
  present: "يُسَافِرُ",
  imperative: "سَافِرْ",

  future_sa: "سَيُسَافِرُ",
  future_sawfa: "سَوْفَ يُسَافِرُ",

  masdar: [
    "سَفَر",
    "مُسَافَرَة"
  ],

  masdarNotes: [
    { ar: "سَفَر", tr: "safar", en: "travel, journey" },
    { ar: "مُسَافَرَة", tr: "musāfara", en: "travelling (formal)" }
  ],

  activeParticiple: "مُسَافِر",
  passiveParticiple: "مُسَافَر",

  overrides: {
    past: "سَافَرَ",
    present: "يُسَافِرُ",
    passivePast: "سُوفِرَ",
    passivePresent: "يُسَافَرُ",

    masdar: [
      "سَفَر",
      "مُسَافَرَة"
    ]
  },

  superTopic: "Travel & Transportation",

  topics: [
    "travel",
    "transportation"
  ],

  semanticFamily: "travel verbs",

  categories: [
    "motion",
  ],

  relatedVerbs: {
    root: [
      "سَفَرَ",
      "سَافَرَ",
      "أَسْفَرَ"
    ],

    semantic: [
      "رَحَلَ",
      "اِرْتَحَلَ"
    ],

    formFamily: [
      "fāʿala"
    ]
  },

  relatedNouns: [
    "سَفَر",
    "مُسَافِر",
    "سَفَرِيَّة"
  ],

  synonyms: [
    "رَحَلَ",
    "اِرْتَحَلَ"
  ],

  antonyms: [
    "أَقَامَ"
  ],

  examples: {
    simple: {
      ar: "سَافَرَ الرَّجُلُ إِلَى القَاهِرَةِ.",
      en: "The man traveled to Cairo.",
      tr: "sāfara ar-rajulu ilā al-Qāhirah",
      audio: ""
    },

    natural: {
      ar: "تُسَافِرُ أُسْرَتِي فِي العُطْلَةِ الصَّيْفِيَّةِ.",
      en: "My family travels during the summer vacation.",
      tr: "tusāfiru usratī fī al-ʿuṭlati aṣ-ṣayfiyyah",
      audio: ""
    },

    rich: {
      ar: "سَافَرَ الطَّالِبُ إِلَى دِمَشْقَ لِدِرَاسَةِ اللُّغَةِ العَرَبِيَّةِ.",
      en: "The student traveled to Damascus to study Arabic.",
      tr: "sāfara aṭ-ṭālibu ilā Dimashqa li-dirāsati al-lughati al-ʿarabiyyah",
      audio: ""
    }
  },

  audio: "",
  notes: "This verb is usually intransitive; its passive forms are uncommon.",

  quranExamples: [
    {
      reference: "Qur'an 74:34",
      arabic: "وَٱلصُّبْحِ إِذَآ أَسْفَرَ",
      focusWord: "أَسْفَرَ",
      lemma: "سَافَرَ",
      use: "related word",
      morphology: "Form IV perfect, third-person masculine singular, a related verb from the same root س-ف-ر",
      translation: "And the morning when it brightens,",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=74&verse=34"
    }
  ]
};
