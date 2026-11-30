export default {
  id: "WVA10_nāla",
  type: "verb",

  arabic: {
    past: "نَالَ"
  },

  transliteration: {
    past: "nāla",
    present: "yanālu",

    "passive-past": "nīla",
    "passive-present": "yunālu",

    masdar1: "nayl",
    masdar2: "manāl",

    "active-participle": "nāʾil",
    "passive-participle": "manīl",

    subjunctive: "yanāla",
    jussive: "yanal",

    "negative-past": "mā nāla",
    "negative-present": "lā yanālu",
    "negative-future": "lan yanāla",

    "future-sa": "sayanālu",
    "future-sawfa": "sawfa yanālu"
  },

  english: {
    simple: "to obtain; to attain",
    detailed: "to obtain something; to attain or reach a goal"
  },

  englishByType: {
    past: "he obtained; he attained",
    present: "he obtains; he attains",
    imperative: "obtain!; attain!",

    "passive-past": "it was obtained; it was attained",
    "passive-present": "it is obtained; it is attained",

    "negative-past": "he did not obtain",
    "negative-present": "he does not obtain",
    "negative-future": "he will not obtain",

    "future-sa": "he will obtain",
    "future-sawfa": "he will obtain",

    "active-participle": "one who obtains; attaining",
    "passive-participle": "obtained; attainable",

    masdar: "obtaining; attainment"
  },

  root: "ن-ي-ل",
  rootFamily: "نَالَ، نَائِل، مَنِيل",

  form: "Form I",
  wazan: "فَعَلَ",

  formFamily: {
    name: "faʿala",
    past: "فَعَلَ",
    present: "يَفْعَلُ"
  },

  verbType: "hollow",

  difficulty: {
    cefr: "B1",
    english: "Medium",
    arabicLevel: "intermediate",
    usage: "Used for obtaining something, winning an award, or reaching a goal.",
    learnerNotes: "This hollow verb changes in the imperative: نَالَ، يَنَالُ، نَلْ.",
    corpusRank: 0
  },

  frequency: "Medium",

  past: "نَالَ",
  present: "يَنَالُ",
  imperative: "نَلْ",

  future_sa: "سَيَنَالُ",
  future_sawfa: "سَوْفَ يَنَالُ",

  masdar: [
    "نَيْل",
    "مَنَال"
  ],

  masdarNotes: [
    { ar: "نَيْل", tr: "nayl", en: "obtaining, attaining" },
    { ar: "مَنَال", tr: "manāl", en: "attainment (سَهْلُ المَنَالِ “easy to obtain”)" }
  ],

  activeParticiple: "نَائِل",
  passiveParticiple: "مَنِيل",

  overrides: {
    past: "نَالَ",
    present: "يَنَالُ",
    passivePast: "نِيلَ",
    passivePresent: "يُنَالُ",

    masdar: [
      "نَيْل",
      "مَنَال"
    ],

    form1VowelClass: "a"
  },

  superTopic: "Achievement & Goals",

  topics: [
    "achievement",
    "education",
    "goals"
  ],

  semanticFamily: "obtaining and attaining",

  categories: [
    "daily"
  ],

  relatedVerbs: {
    root: [
      "نَالَ",
      "نَائِل",
      "مَنِيل"
    ],

    semantic: [
      "حَصَلَ عَلَى",
      "بَلَغَ"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "نَيْل",
    "مَنَال",
    "مَنِيل"
  ],

  synonyms: [
    "حَصَلَ عَلَى",
    "بَلَغَ"
  ],

  antonyms: [
    "فَقَدَ"
  ],

  examples: {
    simple: {
      ar: "نَالَ الطَّالِبُ جَائِزَةً.",
      en: "The student received an award.",
      tr: "nāla aṭ-ṭālibu jāʾizatan",
      audio: ""
    },

    natural: {
      ar: "يَنَالُ العَامِلُ أَجْرَهُ فِي نِهَايَةِ الأُسْبُوعِ.",
      en: "The worker receives his pay at the end of the week.",
      tr: "yanālu al-ʿāmilu ajrahu fī nihāyati al-usbūʿi",
      audio: ""
    },

    rich: {
      ar: "نَالَتِ الفَرِيقَةُ المَرْكَزَ الأَوَّلَ بَعْدَ أَنْ تَدَرَّبَتْ أَشْهُرًا.",
      en: "The team took first place after training for months.",
      tr: "nālati al-farīqatu al-markaza al-awwala baʿda an tadarrabat ashhuran",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 7:49",
      arabic: "أَهَٰٓؤُلَآءِ ٱلَّذِينَ أَقْسَمْتُمْ لَا يَنَالُهُمُ ٱللَّهُ بِرَحْمَةٍ ٱدْخُلُوا۟ ٱلْجَنَّةَ لَا خَوْفٌ عَلَيْكُمْ وَلَآ أَنتُمْ تَحْزَنُونَ",
      focusWord: "يَنَالُهُمُ",
      lemma: "نَالَ",
      use: "verb",
      morphology: "Form I imperfect, third-person masculine singular",
      translation: "Are these the ones whom you had sworn (that) not (will) grant them Allah Mercy? \"Enter Paradise. (There will be) no fear upon you and not you will grieve.\"",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=7&verse=49"
    }
  ]
};
