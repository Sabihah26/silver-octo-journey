export default {
  id: "WVA3_ṣāma",
  type: "verb",

  arabic: {
    past: "صَامَ"
  },

  transliteration: {
    past: "ṣāma",
    present: "yaṣūmu",

    "passive-past": "ṣīma",
    "passive-present": "yuṣāmu",

    masdar1: "ṣawm",
    masdar2: "ṣiyām",

    "active-participle": "ṣāʾim",
    "passive-participle": "",

    subjunctive: "yaṣūma",
    jussive: "yaṣum",

    "negative-past": "mā ṣāma",
    "negative-present": "lā yaṣūmu",
    "negative-future": "lan yaṣūma",

    "future-sa": "sayaṣūmu",
    "future-sawfa": "sawfa yaṣūmu"
  },

  english: {
    simple: "to fast",
    detailed: "to abstain from food and drink; in Islamic practice, to fast from dawn until sunset"
  },

  englishByType: {
    past: "he fasted",
    present: "he fasts",
    imperative: "fast!",

    "passive-past": "fasting was observed (rare)",
    "passive-present": "fasting is observed (rare)",

    "negative-past": "he did not fast",
    "negative-present": "he does not fast",
    "negative-future": "he will not fast",

    "future-sa": "he will fast",
    "future-sawfa": "he will fast",

    "active-participle": "fasting; one who fasts",
    "passive-participle": "N/A (intransitive)",

    masdar: "fasting"
  },

  root: "ص-و-م",
  rootFamily: "صَامَ، يَصُومُ، صَائِم",

  form: "Form I",
  wazan: "فَعَلَ",

  formFamily: {
    name: "faʿala",
    past: "فَعَلَ",
    present: "يَفْعُلُ"
  },

  verbType: "hollow",

  difficulty: {
    cefr: "A1",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Common when talking about fasting, especially during Ramadan.",
    learnerNotes: "This hollow verb changes in the imperative: صَامَ، يَصُومُ، صُمْ.",
    corpusRank: 0
  },

  frequency: "High",

  past: "صَامَ",
  present: "يَصُومُ",
  imperative: "صُمْ",

  future_sa: "سَيَصُومُ",
  future_sawfa: "سَوْفَ يَصُومُ",

  masdar: [
    "صَوْم",
    "صِيَام"
  ],

  masdarNotes: [
    { ar: "صَوْم", tr: "ṣawm", en: "fasting" },
    { ar: "صِيَام", tr: "ṣiyām", en: "fasting (esp. Ramadan)" }
  ],

  activeParticiple: "صَائِم",
  passiveParticiple: "",

  overrides: {
    past: "صَامَ",
    present: "يَصُومُ",
    passivePast: "صِيمَ",
    passivePresent: "يُصَامُ",

    masdar: [
      "صَوْم",
      "صِيَام"
    ],

    form1VowelClass: "u"
  },

  superTopic: "Daily Life & Worship",

  topics: [
    "daily life",
    "food",
    "worship"
  ],

  semanticFamily: "fasting and abstention",

  categories: [
    "daily"
  ],

  relatedVerbs: {
    root: [
      "صَامَ",
      "صَائِم",
      "صِيَام"
    ],

    semantic: [
      "أَمْسَكَ",
      "اِمْتَنَعَ"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "صَوْم",
    "صِيَام",
    "صَائِم"
  ],

  synonyms: [
    "أَمْسَكَ",
    "اِمْتَنَعَ"
  ],

  antonyms: [
    "أَفْطَرَ"
  ],

  examples: {
    simple: {
      ar: "صَامَ الرَّجُلُ.",
      en: "The man fasted.",
      tr: "ṣāma ar-rajulu",
      audio: ""
    },

    natural: {
      ar: "يَصُومُ المُسْلِمُونَ فِي شَهْرِ رَمَضَانَ.",
      en: "Muslims fast during the month of Ramadan.",
      tr: "yaṣūmu al-muslimūna fī shahri ramaḍāna",
      audio: ""
    },

    rich: {
      ar: "صَامَتِ الأُسْرَةُ مِنَ الفَجْرِ حَتَّى غُرُوبِ الشَّمْسِ.",
      en: "The family fasted from dawn until sunset.",
      tr: "ṣāmati al-usrah mina al-fajri ḥattā ghurūbi ash-shamsi",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 2:185",
      arabic: "… مِّنَ ٱلْهُدَىٰ وَٱلْفُرْقَانِ فَمَن شَهِدَ مِنكُمُ ٱلشَّهْرَ فَلْيَصُمْهُ وَمَن كَانَ مَرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ …",
      focusWord: "فَلْيَصُمْهُ",
      lemma: "صَامَ",
      use: "verb",
      morphology: "Form I imperfect jussive, third-person masculine singular",
      translation: "… of [the] Guidance and the Criterion. So whoever witnesses among you the month, then he should fast in it, and whoever is sick or on a journey then prescribed number (should be made up) …",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=2&verse=185"
    }
  ]
};
