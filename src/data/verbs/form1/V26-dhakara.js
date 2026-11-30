export default {
  id: "V26_dhakara",
  type: "verb",

  arabic: {
    past: "ذَكَرَ"
  },

  transliteration: {
    past: "dhakara",
    present: "yadhkuru",

    "passive-past": "dhukira",
    "passive-present": "yudhkaru",

    masdar1: "dhikr",
    masdar2: "dhikrā",

    "active-participle": "dhākir",
    "passive-participle": "madhkūr",

    subjunctive: "yadhkura",
    jussive: "yadhkur",

    "negative-past": "mā dhakara",
    "negative-present": "lā yadhkuru",
    "negative-future": "lan yadhkura",

    "future-sa": "sayadhkuru",
    "future-sawfa": "sawfa yadhkuru"
  },

  english: {
    simple: "to mention; to remember",
    detailed: "to mention someone or something; to remember or recall"
  },

  englishByType: {
    past: "he mentioned; he remembered",
    present: "he mentions; he remembers",
    imperative: "mention; remember!",

    "passive-past": "it was mentioned",
    "passive-present": "it is mentioned",

    "negative-past": "he did not mention",
    "negative-present": "he does not mention",
    "negative-future": "he will not mention",

    "future-sa": "he will mention",
    "future-sawfa": "he will mention",

    "active-participle": "one who remembers",
    "passive-participle": "that which is mentioned",

    masdar: "mentioning; remembrance"
  },

  root: "ذ-ك-ر",
  rootFamily: "ذَكَرَ، ذَاكِر، مَذْكُور",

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
    usage: "Common in conversation, reading, and religious contexts.",
    learnerNotes: "The meaning depends on context: it can mean “mention” or “remember.”",
    corpusRank: 100
  },

  frequency: "Very High",

  past: "ذَكَرَ",
  present: "يَذْكُرُ",
  imperative: "اُذْكُرْ",

  future_sa: "سَيَذْكُرُ",
  future_sawfa: "سَوْفَ يَذْكُرُ",

  masdar: [
    "ذِكْر",
    "ذِكْرَى",
    "تَذْكَار"
  ],

  masdarNotes: [
    { ar: "ذِكْر", tr: "dhikr", en: "mentioning; remembrance (of God)" },
    { ar: "ذِكْرَى", tr: "dhikrā", en: "memory, remembrance; anniversary" },
    { ar: "تَذْكَار", tr: "tadhkār", en: "remembering; also “souvenir”" }
  ],

  activeParticiple: "ذَاكِر",
  passiveParticiple: "مَذْكُور",

  overrides: {
    past: "ذَكَرَ",
    present: "يَذْكُرُ",
    passivePast: "ذُكِرَ",
    passivePresent: "يُذْكَرُ",

    masdar: [
      "ذِكْر",
      "ذِكْرَى",
      "تَذْكَار"
    ],

    form1VowelClass: "u"
  },

  superTopic: "Communication & Memory",

  topics: [
    "mentioning",
    "memory"
  ],

  semanticFamily: "remembering and mentioning verbs",

  categories: [
    "communication",
    "memory"
  ],

  relatedVerbs: {
    root: [
      "ذَكَرَ",
      "ذَاكَرَ",
      "تَذَكَّرَ"
    ],

    semantic: [
      "تَذَكَّرَ",
      "أَشَارَ"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "ذِكْر",
    "ذِكْرَى",
    "مَذْكُور"
  ],

  synonyms: [
    "تَذَكَّرَ",
    "أَشَارَ"
  ],

  antonyms: [
    "نَسِيَ"
  ],

  examples: {
    simple: {
      ar: "ذَكَرَ الطَّالِبُ اسْمَ المُعَلِّمِ.",
      en: "The student mentioned the teacher's name.",
      tr: "dhakara aṭ-ṭālibu isma al-muʿallimi",
      audio: ""
    },

    natural: {
      ar: "أَذْكُرُ صَدِيقِي كُلَّمَا رَأَيْتُ هَذَا المَكَانَ.",
      en: "I remember my friend whenever I see this place.",
      tr: "adhkuru ṣadīqī kullamā raʾaytu hādhā al-makān",
      audio: ""
    },

    rich: {
      ar: "ذَكَرَ المُتَحَدِّثُ أَسْمَاءَ المُشَارِكِينَ فِي نِهَايَةِ الاِجْتِمَاعِ.",
      en: "The speaker mentioned the participants' names at the end of the meeting.",
      tr: "dhakara al-mutaḥaddithu asmāʾa al-mushārikīna fī nihāyati al-ijtimāʿ",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 74:55",
      arabic: "فَمَن شَآءَ ذَكَرَهُۥ",
      focusWord: "ذَكَرَهُۥ",
      lemma: "ذَكَرَ",
      use: "verb",
      morphology: "Form I perfect, third-person masculine singular",
      translation: "So whoever wills, (may) pay heed to it.",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=74&verse=55"
    }
  ]
};
