export default {
  id: "WVF4_waṣala",
  type: "verb",

  arabic: {
    past: "وَصَلَ"
  },

  transliteration: {
    past: "waṣala",
    present: "yaṣilu",

    "passive-past": "wuṣila",
    "passive-present": "yūṣalu",

    masdar1: "wuṣūl",
    masdar2: "waṣl",

    "active-participle": "wāṣil",
    "passive-participle": "mawṣūl",

    subjunctive: "yaṣila",
    jussive: "yaṣil",

    "negative-past": "mā waṣala",
    "negative-present": "lā yaṣilu",
    "negative-future": "lan yaṣila",

    "future-sa": "sayaṣilu",
    "future-sawfa": "sawfa yaṣilu"
  },

  english: {
    simple: "to arrive; to connect",
    detailed: "to arrive; to reach; to connect"
  },

  englishByType: {
    past: "he arrived; he connected",
    present: "he arrives; he connects",
    imperative: "arrive!; connect!",

    "passive-past": "it was connected",
    "passive-present": "it is connected",

    "negative-past": "he did not arrive",
    "negative-present": "he does not arrive",
    "negative-future": "he will not arrive",

    "future-sa": "he will arrive",
    "future-sawfa": "he will arrive",

    "active-participle": "arriving; connected",
    "passive-participle": "connected; joined",

    masdar: "arrival; connection"
  },

  root: "و-ص-ل",
  rootFamily: "وَصَلَ، وَاصِل، مَوْصُول",

  form: "Form I",
  wazan: "فَعَلَ",

  formFamily: {
    name: "faʿala",
    past: "فَعَلَ",
    present: "يَفْعِلُ"
  },

  verbType: "assimilated",

  difficulty: {
    cefr: "A1",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Common in everyday speech.",
    learnerNotes: "The initial و drops in the active present and imperative: وَصَلَ، يَصِلُ، صِلْ.",
    corpusRank: 0
  },

  frequency: "High",

  past: "وَصَلَ",
  present: "يَصِلُ",
  imperative: "صِلْ",

  future_sa: "سَيَصِلُ",
  future_sawfa: "سَوْفَ يَصِلُ",

  masdar: [
    "وُصُول",
    "وَصْل",
    "صِلَة"
  ],

  masdarNotes: [
    { ar: "وُصُول", tr: "wuṣūl", en: "arrival" },
    { ar: "وَصْل", tr: "waṣl", en: "connecting, linking; receipt" },
    { ar: "صِلَة", tr: "ṣila", en: "link, connection" }
  ],

  activeParticiple: "وَاصِل",
  passiveParticiple: "مَوْصُول",

  overrides: {
    past: "وَصَلَ",
    present: "يَصِلُ",
    passivePast: "وُصِلَ",
    passivePresent: "يُوصَلُ",

    masdar: [
      "وُصُول",
      "وَصْل",
      "صِلَة"
    ],

    form1VowelClass: "i"
  },

  superTopic: "Daily Life",

  topics: [
    "daily life",
    "travel",
    "communication"
  ],

  semanticFamily: "arrival and connection",

  categories: [
    "daily"
  ],

  relatedVerbs: {
    root: [
      "وَصَلَ",
      "وَاصِل",
      "مَوْصُول"
    ],

    semantic: [
      "بَلَغَ",
      "اِتَّصَلَ"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "وُصُول",
    "وَصْل",
    "صِلَة"
  ],

  synonyms: [
    "بَلَغَ"
  ],

  antonyms: [
    "اِنْقَطَعَ"
  ],

  examples: {
    simple: {
      ar: "وَصَلَ المُسَافِرُ إِلَى المَطَارِ.",
      en: "The traveler arrived at the airport.",
      tr: "waṣala al-musāfiru ilā al-maṭāri",
      audio: ""
    },

    natural: {
      ar: "يَصِلُ البَرِيدُ كُلَّ صَبَاحٍ.",
      en: "The mail arrives every morning.",
      tr: "yaṣilu al-barīdu kulla ṣabāḥin",
      audio: ""
    },

    rich: {
      ar: "وَصَلَ العَامِلُ السِّلْكَ بِالجِهَازِ.",
      en: "The worker connected the wire to the device.",
      tr: "waṣala al-ʿāmilu as-silka bil-jihāzi",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 6:136",
      arabic: "… بِزَعْمِهِمْ وَهَٰذَا لِشُرَكَآئِنَا فَمَا كَانَ لِشُرَكَآئِهِمْ فَلَا يَصِلُ إِلَى ٱللَّهِ وَمَا كَانَ لِلَّهِ فَهُوَ يَصِلُ …",
      focusWord: "يَصِلُ",
      lemma: "وَصَلَ",
      use: "verb",
      morphology: "Form I imperfect, third-person masculine singular",
      translation: "… by their claim, \"And this (is) for our partners.\" But what is for their partners (does) not reach [to] Allah, while what is for Allah then it reaches …",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=6&verse=136"
    }
  ]
};
