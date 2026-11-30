export default {
  id: "V206_massa",
  type: "verb",

  arabic: {
    past: "مَسَّ"
  },

  transliteration: {
    past: "massa",
    present: "yamassu",

    "passive-past": "mussa",
    "passive-present": "yumassu",

    masdar1: "mass",
    masdar2: "",

    "active-participle": "māss",
    "passive-participle": "mamsūs",

    subjunctive: "yamassa",
    jussive: "yamassa",

    "negative-past": "mā massa",
    "negative-present": "lā yamassu",
    "negative-future": "lan yamassa",

    "future-sa": "sayamassu",
    "future-sawfa": "sawfa yamassu"
  },

  english: {
    simple: "to touch",
    detailed: "to touch; to affect, concern; to harm, infringe on (rights, dignity)"
  },

  englishByType: {
    past: "he touched",
    present: "he touches",
    imperative: "touch!",

    "passive-past": "it was touched",
    "passive-present": "it is touched",

    "negative-past": "he did not touch",
    "negative-present": "he does not touch",
    "negative-future": "he will not touch",

    "future-sa": "he will touch",
    "future-sawfa": "he will touch",

    "active-participle": "touching; urgent (مَاسّ)",
    "passive-participle": "touched; possessed (مَمْسُوس)",

    masdar: "touching; touch (مَسّ)"
  },

  root: "م-س-س",
  rootFamily: "مَسَّ، يَمَسُّ، مَسّ، مَاسّ، مَمْسُوس، تَمَاسَّ، مِسَاس",

  form: "Form I",
  wazan: "فَعِلَ",

  formFamily: {
    name: "faʿila",
    past: "فَعِلَ",
    present: "يَفْعَلُ"
  },

  verbType: "doubled",

  difficulty: {
    cefr: "B1",
    english: "Intermediate",
    arabicLevel: "intermediate",
    usage: "Transitive: لَا تَمَسَّ اللَّوْحَةَ “don't touch the painting”. Figurative, to affect or harm: يَمَسُّ حُقُوقَ المُوَاطِنِينَ “it affects citizens' rights”, المَسُّ بِالسِّيَادَةِ “infringing sovereignty”. The participle مَاسّ means “urgent”: حَاجَةٌ مَاسَّةٌ “an urgent need”. In everyday MSA, لَمَسَ is the usual verb for a physical touch.",
    learnerNotes: "Form I doubled verb with present vowel a: مَسَّ – يَمَسُّ. Before a consonant ending the past opens up with kasra: مَسِسْتُ “I touched”. Jussive and imperative: لَمْ يَمَسَّ، مَسَّ.",
    corpusRank: 2200
  },

  frequency: "Medium",

  past: "مَسَّ",
  present: "يَمَسُّ",
  imperative: "مَسَّ",

  future_sa: "سَيَمَسُّ",
  future_sawfa: "سَوْفَ يَمَسُّ",

  masdar: [
    "مَسّ"
  ],

  masdarNotes: [
    { ar: "مَسّ", tr: "mass", en: "touching, touch; (a) touch of" }
  ],

  activeParticiple: "مَاسّ",
  passiveParticiple: "مَمْسُوس",

  overrides: {
    past: "مَسَّ",
    present: "يَمَسُّ",
    passivePast: "مُسَّ",
    passivePresent: "يُمَسُّ",

    masdar: [
      "مَسّ"
    ]
  },

  superTopic: "Body & Senses",

  topics: [
    "senses",
    "body"
  ],

  semanticFamily: "touch verbs",

  categories: [
    "daily"
  ],

  relatedVerbs: {
    root: [
      "تَمَاسَّ"
    ],

    semantic: [
      "لَمَسَ"
    ],

    formFamily: [
      "faʿila"
    ]
  },

  relatedNouns: [
    "مَسّ",
    "مَاسّ"
  ],

  synonyms: [
    "لَمَسَ"
  ],

  antonyms: [],

  examples: {
    simple: {
      ar: "لَا تَمَسَّ الطَّعَامَ.",
      en: "Don't touch the food.",
      tr: "lā tamassa aṭ-ṭaʿāma",
      audio: ""
    },

    natural: {
      ar: "هٰذَا القَرَارُ يَمَسُّ حَيَاةَ النَّاسِ.",
      en: "This decision affects people's lives.",
      tr: "hādhā al-qarāru yamassu ḥayāta an-nāsi",
      audio: ""
    },

    rich: {
      ar: "نَحْنُ فِي حَاجَةٍ مَاسَّةٍ إِلَى مُسَاعَدَتِكُمْ، فَالوَضْعُ صَعْبٌ جِدًّا.",
      en: "We are in urgent need of your help; the situation is very difficult.",
      tr: "naḥnu fī ḥājatin māssatin ʾilā musāʿadatikum, fal-waḍʿu ṣaʿbun jiddan",
      audio: ""
    }
  },

  audio: "",
  notes: "Form I of م-س-س, doubled (مَسَّ – يَمَسُّ). It means to touch, or figuratively to affect or harm. Related: حَاجَةٌ مَاسَّةٌ “an urgent need”. Compare لَمَسَ “to touch”.",

  quranExamples: [
    {
      reference: "Qur'an 70:20",
      arabic: "إِذَا مَسَّهُ ٱلشَّرُّ جَزُوعًا",
      focusWord: "مَسَّهُ",
      lemma: "مَسَّ",
      use: "verb",
      morphology: "Form I perfect, third-person masculine singular",
      translation: "When touches him the evil, distressed.",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=70&verse=20"
    }
  ]
};
