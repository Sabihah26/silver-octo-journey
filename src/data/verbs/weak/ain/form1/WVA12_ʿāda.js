export default {
  id: "WVA12_ʿāda",
  type: "verb",

  arabic: {
    past: "عَادَ"
  },

  transliteration: {
    past: "ʿāda",
    present: "yaʿūdu",

    "passive-past": "ʿīda",
    "passive-present": "yuʿādu",

    masdar1: "ʿawda",
    masdar2: "ʿawd",

    "active-participle": "ʿāʾid",
    "passive-participle": "maʿūd",

    subjunctive: "yaʿūda",
    jussive: "yaʿud",

    "negative-past": "mā ʿāda",
    "negative-present": "lā yaʿūdu",
    "negative-future": "lan yaʿūda",

    "future-sa": "sayaʿūdu",
    "future-sawfa": "sawfa yaʿūdu"
  },

  english: {
    simple: "to return",
    detailed: "to return; to come back; to resume"
  },

  englishByType: {
    past: "he returned; he came back",
    present: "he returns; he comes back",
    imperative: "come back!; return!",

    "passive-past": "it was returned to (impersonal, rare)",
    "passive-present": "it is returned to (impersonal, rare)",

    "negative-past": "he did not return",
    "negative-present": "he does not return",
    "negative-future": "he will not return",

    "future-sa": "he will return",
    "future-sawfa": "he will return",

    "active-participle": "returning; one who returns",
    "passive-participle": "returned to",

    masdar: "return; coming back"
  },

  root: "ع-و-د",
  rootFamily: "عَادَ، عَائِد، مَعَاد",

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
    usage: "Very common in everyday speech.",
    learnerNotes: "This hollow verb changes in the imperative: عَادَ، يَعُودُ، عُدْ. It can also mean “to resume” when followed by a present-tense verb.",
    corpusRank: 0
  },

  frequency: "Very High",

  past: "عَادَ",
  present: "يَعُودُ",
  imperative: "عُدْ",

  future_sa: "سَيَعُودُ",
  future_sawfa: "سَوْفَ يَعُودُ",

  masdar: [
    "عَوْدَة",
    "عَوْد",
    "مَعَاد"
  ],

  masdarNotes: [
    { ar: "عَوْدَة", tr: "ʿawda", en: "return, returning" },
    { ar: "عَوْد", tr: "ʿawd", en: "return (formal)" },
    { ar: "مَعَاد", tr: "maʿād", en: "return; the Hereafter" }
  ],

  activeParticiple: "عَائِد",
  passiveParticiple: "مَعُود",

  overrides: {
    past: "عَادَ",
    present: "يَعُودُ",
    passivePast: "عِيدَ",
    passivePresent: "يُعَادُ",

    masdar: [
      "عَوْدَة",
      "عَوْد",
      "مَعَاد"
    ],

    form1VowelClass: "u"
  },

  superTopic: "Daily Life & Movement",

  topics: [
    "daily routine",
    "travel",
    "movement"
  ],

  semanticFamily: "returning and resuming",

  categories: [
    "daily"
  ],

  relatedVerbs: {
    root: [
      "عَادَ",
      "عَائِد",
      "مَعَاد"
    ],

    semantic: [
      "رَجَعَ",
      "اِسْتَأْنَفَ"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "عَوْد",
    "عَوْدَة",
    "مَعَاد"
  ],

  synonyms: [
    "رَجَعَ"
  ],

  antonyms: [
    "ذَهَبَ"
  ],

  examples: {
    simple: {
      ar: "عَادَ المُسَافِرُ إِلَى البَيْتِ.",
      en: "The traveler returned home.",
      tr: "ʿāda al-musāfiru ilā al-bayti",
      audio: ""
    },

    natural: {
      ar: "يَعُودُ أَخِي مِنَ العَمَلِ فِي المَسَاءِ.",
      en: "My brother comes back from work in the evening.",
      tr: "yaʿūdu akhī mina al-ʿamali fī al-masāʾi",
      audio: ""
    },

    rich: {
      ar: "عَادَتِ الطَّالِبَةُ إِلَى دِرَاسَتِهَا بَعْدَ العُطْلَةِ.",
      en: "The student returned to her studies after the break.",
      tr: "ʿādat aṭ-ṭālibatu ilā dirāsatihā baʿda al-ʿuṭlati",
      audio: ""
    }
  },

  audio: "",
  notes: "The passive is generally impersonal and uncommon with the usual meaning “return.”",

  quranExamples: [
    {
      reference: "Qur'an 36:39",
      arabic: "وَٱلْقَمَرَ قَدَّرْنَٰهُ مَنَازِلَ حَتَّىٰ عَادَ كَٱلْعُرْجُونِ ٱلْقَدِيمِ",
      focusWord: "عَادَ",
      lemma: "عَادَ",
      use: "verb",
      morphology: "Form I perfect, third-person masculine singular",
      translation: "And the moon - We have ordained for it phases until, it returns like the date stalk, the old.",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=36&verse=39"
    }
  ]
};
