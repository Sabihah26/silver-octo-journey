export default {
  id: "WVL25_adda",
  type: "verb",

  arabic: {
    past: "أَدَّى"
  },

  transliteration: {
    past: "ʾaddā",
    present: "yuʾaddī",

    "passive-past": "ʾuddiya",
    "passive-present": "yuʾaddā",

    masdar1: "ʾadāʾ",
    masdar2: "taʾdiya",

    "active-participle": "muʾaddin",
    "passive-participle": "muʾaddan",

    subjunctive: "yuʾaddiya",
    jussive: "yuʾaddi",

    "negative-past": "mā ʾaddā",
    "negative-present": "lā yuʾaddī",
    "negative-future": "lan yuʾaddiya",

    "future-sa": " sayuʾaddī",
    "future-sawfa": "sawfa yuʾaddī"
  },

  english: {
    simple: "to perform; to carry out",
    detailed: "to perform or complete a duty, task, or action; to lead to a result"
  },

  englishByType: {
    past: "he performed; he carried out",
    present: "he performs; he carries out",
    imperative: "perform!; carry it out!",

    "passive-past": "it was performed",
    "passive-present": "it is performed",

    "negative-past": "he did not perform",
    "negative-present": "he does not perform",
    "negative-future": "he will not perform",

    "future-sa": "he will perform",
    "future-sawfa": "he will perform",

    "active-participle": "performer; one who carries out",
    "passive-participle": "performed; carried out",

    masdar: "performance; carrying out"
  },

  root: "أ-د-ي",
  rootFamily: "أَدَّى، يُؤَدِّي، تَأْدِيَة، أَدَاء، مُؤَدٍّ، مُؤَدًّى",

  form: "Form II",
  wazan: "فَعَّلَ",

  formFamily: {
    name: "faʿʿala",
    past: "فَعَّلَ",
    present: "يُفَعِّلُ"
  },

  verbType: "defective",

  difficulty: {
    cefr: "A2",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Common in everyday, academic, and formal contexts.",
    learnerNotes: "Often used with tasks, duties, prayers, roles, or payments. أَدَّى إِلَى means “led to.”",
    corpusRank: 100
  },

  frequency: "Very High",

  past: "أَدَّى",
  present: "يُؤَدِّي",
  imperative: "أَدِّ",

  future_sa: "سَيُؤَدِّي",
  future_sawfa: "سَوْفَ يُؤَدِّي",

  masdar: [
    "أَدَاء",
    "تَأْدِيَة"
  ],

  masdarNotes: [
    { ar: "أَدَاء", tr: "ʾadāʾ", en: "performance; paying (a debt)" },
    { ar: "تَأْدِيَة", tr: "taʾdiya", en: "carrying out, performing" }
  ],

  activeParticiple: "مُؤَدٍّ",
  passiveParticiple: "مُؤَدًّى",

  overrides: {
    past: "أَدَّى",
    present: "يُؤَدِّي",
    passivePast: "أُدِّيَ",
    passivePresent: "يُؤَدَّى",

    masdar: [
      "أَدَاء",
      "تَأْدِيَة"
    ],

    form1VowelClass: ""
  },

  superTopic: "Action & Duties",

  topics: [
    "action",
    "work"
  ],

  semanticFamily: "performing and completing verbs",

  categories: [
    "weak"
  ],

  relatedVerbs: {
    root: [
      "أَدَّى",
      "يُؤَدِّي",
      "تَأْدِيَة"
    ],

    semantic: [
      "أَنْجَزَ",
      "قَامَ بِـ",
      "أَوْصَلَ"
    ],

    formFamily: [
      "faʿʿala"
    ]
  },

  relatedNouns: [
    "أَدَاء",
    "تَأْدِيَة",
    "مُؤَدٍّ"
  ],

  synonyms: [
    "أَنْجَزَ",
    "قَامَ بِـ"
  ],

  antonyms: [
    "أَهْمَلَ"
  ],

  examples: {
    simple: {
      ar: "أَدَّى المُوَظَّفُ عَمَلَهُ بِإِتْقَانٍ.",
      en: "The employee performed his work skillfully.",
      tr: "ʾaddā al-muwaẓẓafu ʿamalahu bi-itqānin",
      audio: ""
    },

    natural: {
      ar: "يُؤَدِّي الطَّالِبُ وَاجِبَهُ كُلَّ مَسَاءٍ.",
      en: "The student does his homework every evening.",
      tr: "yuʾaddī aṭ-ṭālibu wājibahu kulla masāʾin",
      audio: ""
    },

    rich: {
      ar: "أَدَّى التَّدْرِيبُ المُنَظَّمُ إِلَى نَتَائِجَ جَيِّدَةٍ.",
      en: "The organized training led to good results.",
      tr: "ʾaddā at-tadrību al-munaẓẓamu ilā natāʾija jayyidatin",
      audio: ""
    }
  },

  audio: "",
  notes: "Form II defective verb with a final ي. Also used in أَدَّى إِلَى, meaning “led to.”",

  quranExamples: [
    {
      reference: "Qur'an 44:18",
      arabic: "أَنْ أَدُّوٓا۟ إِلَىَّ عِبَادَ ٱللَّهِ إِنِّى لَكُمْ رَسُولٌ أَمِينٌ",
      focusWord: "أَدُّوٓا۟",
      lemma: "أَدَّى",
      use: "verb",
      morphology: "Form II imperative, second-person masculine plural",
      translation: "That, \"Deliver to me (the) servants (of) Allah. Indeed, I am to you a Messenger trustworthy.",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=44&verse=18"
    }
  ]
};
