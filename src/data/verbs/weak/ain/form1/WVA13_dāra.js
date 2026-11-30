export default {
  id: "WVA13_dāra",
  type: "verb",

  arabic: {
    past: "دَارَ"
  },

  transliteration: {
    past: "dāra",
    present: "yadūru",

    "passive-past": "dīra",
    "passive-present": "yudāru",

    masdar1: "dawarān",
    masdar2: "dawr",

    "active-participle": "dāʾir",
    "passive-participle": "madūr",

    subjunctive: "yadūra",
    jussive: "yadur",

    "negative-past": "mā dāra",
    "negative-present": "lā yadūru",
    "negative-future": "lan yadūra",

    "future-sa": "sayadūru",
    "future-sawfa": "sawfa yadūru"
  },

  english: {
    simple: "to turn; to revolve",
    detailed: "to turn around; to revolve; to circulate"
  },

  englishByType: {
    past: "he turned; it revolved",
    present: "he turns; it revolves",
    imperative: "turn!; go around!",

    "passive-past": "it was turned; it was circulated",
    "passive-present": "it is turned; it is circulated",

    "negative-past": "he did not turn",
    "negative-present": "he does not turn",
    "negative-future": "he will not turn",

    "future-sa": "he will turn",
    "future-sawfa": "he will turn",

    "active-participle": "turning; revolving",
    "passive-participle": "turned; rotated",

    masdar: "turning; rotation; circulation"
  },

  root: "د-و-ر",
  rootFamily: "دَارَ، دَائِر، مَدَار",

  form: "Form I",
  wazan: "فَعَلَ",

  formFamily: {
    name: "faʿala",
    past: "فَعَلَ",
    present: "يَفْعُلُ"
  },

  verbType: "hollow",

  difficulty: {
    cefr: "A2",
    english: "Easy",
    arabicLevel: "beginner",
    usage: "Common for turning, revolving, or moving in a circle.",
    learnerNotes: "This hollow verb changes in the imperative: دَارَ، يَدُورُ، دُرْ. It can also take a direct object to mean “turn something around.”",
    corpusRank: 0
  },

  frequency: "High",

  past: "دَارَ",
  present: "يَدُورُ",
  imperative: "دُرْ",

  future_sa: "سَيَدُورُ",
  future_sawfa: "سَوْفَ يَدُورُ",

  masdar: [
    "دَوَرَان",
    "دَوْر"
  ],

  masdarNotes: [
    { ar: "دَوَرَان", tr: "dawarān", en: "turning, rotation, circulation" },
    { ar: "دَوْر", tr: "dawr", en: "turn; role" }
  ],

  activeParticiple: "دَائِر",
  passiveParticiple: "مَدُور",

  overrides: {
    past: "دَارَ",
    present: "يَدُورُ",
    passivePast: "دِيرَ",
    passivePresent: "يُدَارُ",

    masdar: [
      "دَوَرَان",
      "دَوْر"
    ],

    form1VowelClass: "u"
  },

  superTopic: "Movement & Direction",

  topics: [
    "movement",
    "directions",
    "science"
  ],

  semanticFamily: "turning and rotation",

  categories: [
    "daily"
  ],

  relatedVerbs: {
    root: [
      "دَارَ",
      "دَائِر",
      "مَدَار"
    ],

    semantic: [
      "لَفَّ",
      "اِسْتَدَارَ"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "دَوْر",
    "دَوَرَان",
    "مَدَار"
  ],

  synonyms: [
    "لَفَّ",
    "اِسْتَدَارَ"
  ],

  antonyms: [
    "ثَبَتَ"
  ],

  examples: {
    simple: {
      ar: "دَارَ الطِّفْلُ حَوْلَ الطَّاوِلَةِ.",
      en: "The child went around the table.",
      tr: "dāra aṭ-ṭiflu ḥawla aṭ-ṭāwilati",
      audio: ""
    },

    natural: {
      ar: "تَدُورُ الأَرْضُ حَوْلَ الشَّمْسِ.",
      en: "The Earth revolves around the sun.",
      tr: "tadūru al-arḍu ḥawla ash-shamsi",
      audio: ""
    },

    rich: {
      ar: "دَارَتِ السَّيَّارَةُ حَوْلَ المَبْنَى حَتَّى وَجَدَ السَّائِقُ مَدْخَلَ المَوْقِفِ.",
      en: "The car went around the building until the driver found the parking entrance.",
      tr: "dārati as-sayyāratu ḥawla al-mabnā ḥattā wajada as-sāʾiqu madkhala al-mawqifi",
      audio: ""
    }
  },

  audio: "",
  notes: "",

  quranExamples: [
    {
      reference: "Qur'an 33:19",
      arabic: "… عَلَيْكُمْ فَإِذَا جَآءَ ٱلْخَوْفُ رَأَيْتَهُمْ يَنظُرُونَ إِلَيْكَ تَدُورُ أَعْيُنُهُمْ كَٱلَّذِى يُغْشَىٰ عَلَيْهِ مِنَ ٱلْمَوْتِ فَإِذَا …",
      focusWord: "تَدُورُ",
      lemma: "دَارَ",
      use: "verb",
      morphology: "Form I imperfect, third-person feminine singular",
      translation: "… towards you. But when comes the fear, you see them looking at you, revolving their eyes like one who faints faints from [the] death. But when …",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=33&verse=19"
    }
  ]
};
