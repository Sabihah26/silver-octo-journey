export default {
  id: "V518_salaka",
  type: "verb",

  arabic: {
    past: "سَلَكَ"
  },

  transliteration: {
    past: "salaka",
    present: "yasluku",

    "passive-past": "sulika",
    "passive-present": "yuslaku",

    masdar1: "sulūk",
    masdar2: "",

    "active-participle": "sālik",
    "passive-participle": "maslūk",

    subjunctive: "yasluka",
    jussive: "yasluk",

    "negative-past": "mā salaka",
    "negative-present": "lā yasluku",
    "negative-future": "lan yasluka",

    "future-sa": "sayasluku",
    "future-sawfa": "sawfa yasluku"
  },

  english: {
    simple: "to take (a road); to follow",
    detailed: "to take, follow (a road, a path, a course of action); to behave (in a certain way); to insert, thread (something فِي into)"
  },

  englishByType: {
    past: "he took (a path)",
    present: "he takes (a path)",
    imperative: "take!",

    "passive-past": "it was taken",
    "passive-present": "it is taken",

    "negative-past": "he did not take (a path)",
    "negative-present": "he does not take (a path)",
    "negative-future": "he will not take (a path)",

    "future-sa": "he will take (a path)",
    "future-sawfa": "he will take (a path)",

    "active-participle": "passable, open (road) (سَالِك)",
    "passive-participle": "travelled (road) (مَسْلُوك)",

    masdar: "behaviour; following (سُلُوك)"
  },

  root: "س-ل-ك",
  rootFamily: "سَلَكَ، سُلُوك، سُلُوكِيّ، مَسْلَك، مَسَالِك، سَالِك، سِلْك، أَسْلَاك، لَاسِلْكِيّ",

  form: "Form I",
  wazan: "فَعَلَ",

  formFamily: {
    name: "faʿala",
    past: "فَعَلَ",
    present: "يَفْعُلُ"
  },

  verbType: "sound",

  difficulty: {
    cefr: "B1",
    english: "Intermediate",
    arabicLevel: "intermediate",
    usage: "Register: MSA and Qur'anic. Transitive: سَلَكَ طَرِيقًا مُخْتَصَرًا “he took a short cut”, سَلَكَ طَرِيقَ العِلْمِ “he took the path of learning”, سَلَكَ سُلُوكًا غَرِيبًا “he behaved strangely”, الطَّرِيقُ سَالِكٌ “the road is open” (traffic news). Qur'an: فَاسْلُكِي سُبُلَ رَبِّكِ ذُلُلًا (16:69), مَا سَلَكَكُمْ فِي سَقَرَ “what put you into Saqar?” (74:42), اُسْلُكْ يَدَكَ فِي جَيْبِكَ “put your hand into your garment” (28:32). Related: سُلُوك “behaviour” (very common), سِلْك “wire”, لَاسِلْكِيّ “wireless”, مَسْلَك “route”.",
    learnerNotes: "Form I of س-ل-ك, sound: سَلَكَ – يَسْلُكُ (present with u), imperative اُسْلُكْ, passive سُلِكَ.",
    corpusRank: 2000
  },

  frequency: "Medium",

  past: "سَلَكَ",
  present: "يَسْلُكُ",
  imperative: "اُسْلُكْ",

  future_sa: "سَيَسْلُكُ",
  future_sawfa: "سَوْفَ يَسْلُكُ",

  masdar: [
    "سُلُوك"
  ],

  masdarNotes: [
    { ar: "سُلُوك", tr: "sulūk", en: "behaviour, conduct; following (a path)" }
  ],

  activeParticiple: "سَالِك",
  passiveParticiple: "مَسْلُوك",

  overrides: {
    past: "سَلَكَ",
    present: "يَسْلُكُ",
    passivePast: "سُلِكَ",
    passivePresent: "يُسْلَكُ",

    masdar: [
      "سُلُوك"
    ]
  },

  superTopic: "Travel & Behaviour",

  topics: [
    "travel",
    "behaviour",
    "roads"
  ],

  semanticFamily: "movement verbs",

  categories: [
    "daily",
    "formal"
  ],

  relatedVerbs: {
    root: [
      "تَسَلَّكَ"
    ],

    semantic: [
      "اِتَّبَعَ",
      "اِتَّخَذَ",
      "سَارَ فِي"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "سُلُوك",
    "مَسْلَك",
    "سِلْك",
    "سَالِك"
  ],

  synonyms: [
    "اِتَّبَعَ",
    "اِتَّخَذَ"
  ],

  antonyms: [
    "حَادَ عَنْ"
  ],

  examples: {
    simple: {
      ar: "اُسْلُكِ الطَّرِيقَ اليُمْنَى.",
      en: "Take the right-hand road.",
      tr: "usluki aṭ-ṭarīqa al-yumnā",
      audio: ""
    },

    natural: {
      ar: "الطَّرِيقُ سَالِكٌ الآنَ.",
      en: "The road is open now.",
      tr: "aṭ-ṭarīqu sālikun al-āna",
      audio: ""
    },

    rich: {
      ar: "سَلَكَ المُسَافِرُونَ طَرِيقًا جَبَلِيًّا ضَيِّقًا لِأَنَّ الطَّرِيقَ الرَّئِيسِيَّ كَانَ مُغْلَقًا بِسَبَبِ الثُّلُوجِ.",
      en: "The travellers took a narrow mountain road because the main road was closed by snow.",
      tr: "salaka al-musāfirūna ṭarīqan jabaliyyan ḍayyiqan li-ʾanna aṭ-ṭarīqa ar-raʾīsiyya kāna mughlaqan bi-sababi ath-thulūji",
      audio: ""
    }
  },

  audio: "",
  notes: "Form I of س-ل-ك (سَلَكَ – يَسْلُكُ). It means to take or follow (a road, a course), or to behave. Related: سُلُوك “behaviour”, سِلْك “wire”, مَسْلَك. Synonym: اِتَّبَعَ.",

  quranExamples: [
    {
      reference: "Qur'an 74:42",
      arabic: "مَا سَلَكَكُمْ فِى سَقَرَ",
      focusWord: "سَلَكَكُمْ",
      lemma: "سَلَكَ",
      use: "verb",
      morphology: "Form I perfect, third-person masculine singular",
      translation: "\"What led you into Hell?\"",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=74&verse=42"
    }
  ]
};
