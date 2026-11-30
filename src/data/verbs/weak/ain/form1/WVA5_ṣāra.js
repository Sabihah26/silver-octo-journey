export default {
  id: "WVA5_ṣāra",
  type: "verb",

  arabic: {
    past: "صَارَ"
  },

  transliteration: {
    past: "ṣāra",
    present: "yaṣīru",

    "passive-past": "ṣīra",
    "passive-present": "yuṣāru",

    masdar1: "ṣayrūra",
    masdar2: "maṣīr",

    "active-participle": "ṣāʾir",
    "passive-participle": "",

    subjunctive: "yaṣīra",
    jussive: "yaṣir",

    "negative-past": "mā ṣāra",
    "negative-present": "lā yaṣīru",
    "negative-future": "lan yaṣīra",

    "future-sa": "sayaṣīru",
    "future-sawfa": "sawfa yaṣīru"
  },

  english: {
    simple: "to become",
    detailed: "to become; to change into; to come to be"
  },

  englishByType: {
    past: "he became; it became",
    present: "he becomes; it becomes",
    imperative: "become!",

    "passive-past": "N/A (copular/intransitive; impersonal passive is rare)",
    "passive-present": "N/A (copular/intransitive; impersonal passive is rare)",

    "negative-past": "he did not become",
    "negative-present": "he does not become",
    "negative-future": "he will not become",

    "future-sa": "he will become",
    "future-sawfa": "he will become",

    "active-participle": "becoming; on the way to becoming",
    "passive-participle": "N/A (intransitive)",

    masdar: "becoming; transition"
  },

  root: "ص-ي-ر",
  rootFamily: "صَارَ، يَصِيرُ، صَائِر",

  form: "Form I",
  wazan: "فَعَلَ",

  formFamily: {
    name: "faʿala",
    past: "فَعَلَ",
    present: "يَفْعِلُ"
  },

  verbType: "hollow",

  difficulty: {
    cefr: "A1",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Very common as a linking verb meaning “become.”",
    learnerNotes: "صَارَ is often followed by a noun or adjective describing the new state: صَارَ الطَّالِبُ مُعَلِّمًا, “the student became a teacher.”",
    corpusRank: 0
  },

  frequency: "Very High",

  past: "صَارَ",
  present: "يَصِيرُ",
  imperative: "صِرْ",

  future_sa: "سَيَصِيرُ",
  future_sawfa: "سَوْفَ يَصِيرُ",

  masdar: [
    "صَيْرُورَة",
    "مَصِير",
    "صَيْر"
  ],

  masdarNotes: [
    { ar: "صَيْرُورَة", tr: "ṣayrūra", en: "becoming, process" },
    { ar: "مَصِير", tr: "maṣīr", en: "fate, destiny" },
    { ar: "صَيْر", tr: "ṣayr", en: "becoming (rare)" }
  ],

  activeParticiple: "صَائِر",
  passiveParticiple: "",

  overrides: {
    past: "صَارَ",
    present: "يَصِيرُ",
    passivePast: "صِيرَ",
    passivePresent: "يُصَارُ",

    masdar: [
      "صَيْرُورَة",
      "مَصِير",
      "صَيْر"
    ],

    form1VowelClass: "i"
  },

  superTopic: "Change & States",

  topics: [
    "change",
    "states",
    "life"
  ],

  semanticFamily: "becoming and transition",

  categories: [
    "daily"
  ],

  relatedVerbs: {
    root: [
      "صَارَ",
      "صَائِر",
      "صَيْرُورَة"
    ],

    semantic: [
      "أَصْبَحَ",
      "تَحَوَّلَ"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "صَيْرُورَة",
    "مَصِير",
    "صَائِر"
  ],

  synonyms: [
    "أَصْبَحَ",
    "تَحَوَّلَ"
  ],

  antonyms: [
    "بَقِيَ"
  ],

  examples: {
    simple: {
      ar: "صَارَ الجَوُّ مُعْتَدِلًا.",
      en: "The weather became mild.",
      tr: "ṣāra al-jawwu muʿtadilan",
      audio: ""
    },

    natural: {
      ar: "يَصِيرُ الطِّفْلُ أَهْدَأَ مَعَ الوَقْتِ.",
      en: "The child becomes calmer with time.",
      tr: "yaṣīru aṭ-ṭiflu ahdaʾa maʿa al-waqti",
      audio: ""
    },

    rich: {
      ar: "صَارَ الطَّالِبُ مُعَلِّمًا بَعْدَ سَنَوَاتٍ مِنَ الدِّرَاسَةِ.",
      en: "The student became a teacher after years of study.",
      tr: "ṣāra aṭ-ṭālibu muʿalliman baʿda sanawātin mina ad-dirāsati",
      audio: ""
    }
  },

  audio: "",
  notes: "صَارَ is a hollow, copular verb meaning “become.” Its passive forms are impersonal and rare.",

  quranExamples: [
    {
      reference: "Qur'an 42:53",
      arabic: "صِرَٰطِ ٱللَّهِ ٱلَّذِى لَهُۥ مَا فِى ٱلسَّمَٰوَٰتِ وَمَا فِى ٱلْأَرْضِ أَلَآ إِلَى ٱللَّهِ تَصِيرُ ٱلْأُمُورُ",
      focusWord: "تَصِيرُ",
      lemma: "صَارَ",
      use: "verb",
      morphology: "Form I imperfect, third-person feminine singular",
      translation: "(The) path (of) Allah, the One to Whom (belongs) whatever (is) in the heavens and whatever (is) in the earth. Unquestionably! To Allah reach all affairs.",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=42&verse=53"
    }
  ]
};
