export default {
  id: "V3_kataba",
  type: "verb",

  arabic: {
    past: "كَتَبَ"
  },

  transliteration: {
    past: "kataba",
    present: "yaktubu",

    "passive-past": "kutiba",
    "passive-present": "yuktabu",

    masdar1: "kitāba",
    masdar2: "katb",

    "active-participle": "kātib",
    "passive-participle": "maktūb",

    subjunctive: "yaktuba",
    jussive: "yaktub",

    "negative-past": "mā kataba",
    "negative-present": "lā yaktubu",
    "negative-future": "lan yaktuba",

    "future-sa": "sayaktubu",
    "future-sawfa": "sawfa yaktubu"
  },

  english: {
    simple: "to write",
    detailed: "to write; to record in writing"
  },

  englishByType: {
    past: "he wrote",
    present: "he writes",
    imperative: "write!",

    "passive-past": "it was written",
    "passive-present": "it is written",

    "negative-past": "he did not write",
    "negative-present": "he does not write",
    "negative-future": "he will not write",

    "future-sa": "he will write",
    "future-sawfa": "he will write",

    "active-participle": "one who writes",
    "passive-participle": "that which is written",

    masdar: "writing"
  },

  root: "ك-ت-ب",
  rootFamily: "كتب، كاتب، مكتوب",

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
    usage: "Very high frequency in daily speech.",
    learnerNotes: "Essential verb for reading, writing and communication.",
    corpusRank: 75
  },

  frequency: "Very High",

  past: "كَتَبَ",
  present: "يَكْتُبُ",
  imperative: "اُكْتُبْ",

  future_sa: "سَيَكْتُبُ",
  future_sawfa: "سَوْفَ يَكْتُبُ",

  masdar: [
    "كِتَابَة",
    "كَتْب"
  ],

  masdarNotes: [
    { ar: "كِتَابَة", tr: "kitāba", en: "writing" },
    { ar: "كَتْب", tr: "katb", en: "writing (classical)" }
  ],

  activeParticiple: "كَاتِب",
  passiveParticiple: "مَكْتُوب",

  overrides: {
    past: "كَتَبَ",
    present: "يَكْتُبُ",
    passivePast: "كُتِبَ",
    passivePresent: "يُكْتَبُ",

    masdar: [
      "كِتَابَة",
      "كَتْب"
    ],

    form1VowelClass: "u"
  },

  superTopic: "Communication & Writing",

  topics: [
    "writing",
    "communication"
  ],

  semanticFamily: "writing verbs",

  categories: [
    "education"
  ],

  relatedVerbs: {
    root: [
      "كتب",
      "كاتب",
      "مكتوب"
    ],

    semantic: [
      "دَوَّنَ",
      "سَجَّلَ"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "كِتَاب",
    "كِتَابَة",
    "مَكْتُوب"
  ],

  synonyms: [
    "دَوَّنَ"
  ],

  antonyms: [
    "مَحَا"
  ],

  examples: {
    simple: {
      ar: "كَتَبَ الطَّالِبُ الدَّرْسَ.",
      en: "The student wrote the lesson.",
      tr: "kataba aṭ-ṭālibu ad-darsa",
      audio: ""
    },

    natural: {
      ar: "يَكْتُبُ الرَّجُلُ رِسَالَةً إِلَى صَدِيقِهِ.",
      en: "The man writes a letter to his friend.",
      tr: "yaktubu ar-rajulu risālatan ilā ṣadīqihi",
      audio: ""
    },

    rich: {
      ar: "كَتَبَ المُؤَلِّفُ كِتَابًا مُفِيدًا فِي تَعَلُّمِ اللُّغَةِ العَرَبِيَّةِ.",
      en: "The author wrote a useful book about learning Arabic.",
      tr: "kataba al-muʾallifu kitāban mufīdan fī taʿallumi al-lughati al-ʿarabiyyah",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 58:21",
      arabic: "كَتَبَ ٱللَّهُ لَأَغْلِبَنَّ أَنَا۠ وَرُسُلِىٓ إِنَّ ٱللَّهَ قَوِىٌّ عَزِيزٌ",
      focusWord: "كَتَبَ",
      lemma: "كَتَبَ",
      use: "verb",
      morphology: "Form I perfect, third-person masculine singular",
      translation: "Allah has decreed, Allah has decreed, \"Surely, I will overcome, I and My Messengers.\" Indeed, Allah (is) All-Strong, All-Mighty.",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=58&verse=21"
    }
  ]
};
