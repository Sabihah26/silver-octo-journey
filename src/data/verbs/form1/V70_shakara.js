export default {
  id: "V70_shakara",
  type: "verb",

  arabic: {
    past: "شَكَرَ"
  },

  transliteration: {
    past: "shakara",
    present: "yashkuru",

    "passive-past": "shukira",
    "passive-present": "yushkaru",

    masdar1: "shukr",
    masdar2: "shukrān",

    "active-participle": "shākir",
    "passive-participle": "mashkūr",

    subjunctive: "yashkura",
    jussive: "yashkur",

    "negative-past": "mā shakara",
    "negative-present": "lā yashkuru",
    "negative-future": "lan yashkura",

    "future-sa": "sayashkuru",
    "future-sawfa": "sawfa yashkuru"
  },

  english: {
    simple: "to thank; to be grateful",
    detailed: "to thank someone (for عَلَى something); to be grateful or give thanks (to God, لِـ or direct object); to praise or speak well of someone"
  },

  englishByType: {
    past: "he thanked",
    present: "he thanks",
    imperative: "thank!",

    "passive-past": "he was thanked",
    "passive-present": "he is thanked",

    "negative-past": "he did not thank",
    "negative-present": "he does not thank",
    "negative-future": "he will not thank",

    "future-sa": "he will thank",
    "future-sawfa": "he will thank",

    "active-participle": "thankful; grateful",
    "passive-participle": "thanked; (مَشْكُور) appreciated, praiseworthy",

    masdar: "thanks; gratitude"
  },

  root: "ش-ك-ر",
  rootFamily: "شَكَرَ، يَشْكُرُ، تَشَكَّرَ، شُكْر، شُكْرًا، شُكْرَان، شَاكِر، مَشْكُور، شَكُور، الشَّكُور",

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
    usage: "An everyday verb: أَشْكُرُكَ عَلَى مُسَاعَدَتِكَ “thank you for your help”, شَكَرْتُهُ عَلَى الهَدِيَّةِ “I thanked him for the present”. What you thank someone for takes عَلَى. The masdar شُكْرًا means “thank you”, and شُكْرًا جَزِيلًا “thank you very much”. مَشْكُور is a common reply or compliment: مَشْكُور! “thanks; much appreciated”. In religious language, الحَمْدُ وَالشُّكْرُ لِلَّهِ “praise and thanks be to God”.",
    learnerNotes: "Form I with the present vowel u: شَكَرَ – يَشْكُرُ, imperative اُشْكُرْ. The person thanked is a direct object (شَكَرَهُ), not with لِـ, but with God both شَكَرَ اللهَ and شَكَرَ لِلَّهِ are used. Its opposite is كَفَرَ (بِـ) النِّعْمَةَ “to be ungrateful for a blessing”.",
    corpusRank: 1300
  },

  frequency: "High",

  past: "شَكَرَ",
  present: "يَشْكُرُ",
  imperative: "اُشْكُرْ",

  future_sa: "سَيَشْكُرُ",
  future_sawfa: "سَوْفَ يَشْكُرُ",

  masdar: [
    "شُكْر",
    "شُكْرَان"
  ],

  masdarNotes: [
    { ar: "شُكْر", tr: "shukr", en: "thanks, gratitude" },
    { ar: "شُكْرَان", tr: "shukrān", en: "gratitude (formal)" }
  ],

  activeParticiple: "شَاكِر",
  passiveParticiple: "مَشْكُور",

  overrides: {
    past: "شَكَرَ",
    present: "يَشْكُرُ",
    passivePast: "شُكِرَ",
    passivePresent: "يُشْكَرُ",

    masdar: [
      "شُكْر",
      "شُكْرَان"
    ],

    form1VowelClass: "u"
  },

  superTopic: "Emotions & Feelings",

  topics: [
    "politeness",
    "gratitude",
    "religion"
  ],

  semanticFamily: "thanking and praising verbs",

  categories: [
    "daily"
  ],

  relatedVerbs: {
    root: [
      "تَشَكَّرَ"
    ],

    semantic: [
      "حَمِدَ",
      "أَثْنَى",
      "اِمْتَنَّ"
    ],

    formFamily: [
      "faʿala"
    ]
  },

  relatedNouns: [
    "شُكْر",
    "شُكْرًا",
    "شُكْرَان",
    "مَشْكُور"
  ],

  synonyms: [
    "حَمِدَ"
  ],

  antonyms: [
    "كَفَرَ",
    "جَحَدَ"
  ],

  examples: {
    simple: {
      ar: "أَشْكُرُكَ عَلَى مُسَاعَدَتِكَ.",
      en: "Thank you for your help.",
      tr: "ʾashkuruka ʿalā musāʿadatika",
      audio: ""
    },

    natural: {
      ar: "شَكَرَتِ الطِّفْلَةُ جَدَّتَهَا عَلَى الهَدِيَّةِ.",
      en: "The little girl thanked her grandmother for the present.",
      tr: "shakarati aṭ-ṭiflatu jaddatahā ʿalā al-hadiyyati",
      audio: ""
    },

    rich: {
      ar: "فِي نِهَايَةِ الحَفْلِ شَكَرَ المُدِيرُ جَمِيعَ المُتَطَوِّعِينَ، وَقَالَ: لَوْلَاكُمْ مَا نَجَحْنَا.",
      en: "At the end of the event the director thanked all the volunteers and said: “Without you we would not have succeeded.”",
      tr: "fī nihāyati al-ḥafli shakara al-mudīru jamīʿa al-mutaṭawwiʿīna, wa-qāla: lawlākum mā najaḥnā",
      audio: ""
    }
  },

  audio: "",
  notes: "Form I, sound, present vowel u (يَشْكُرُ). It means to thank someone (direct object) for something (عَلَى), or to be grateful. شُكْرًا “thank you” and مَشْكُور “thanks; appreciated” come from it. Opposite: كَفَرَ (النِّعْمَةَ) “to be ungrateful”.",

  quranExamples: [
    {
      reference: "Qur'an 54:35",
      arabic: "نِّعْمَةً مِّنْ عِندِنَا كَذَٰلِكَ نَجْزِى مَن شَكَرَ",
      focusWord: "شَكَرَ",
      lemma: "شَكَرَ",
      use: "verb",
      morphology: "Form I perfect, third-person masculine singular",
      translation: "(As) a favor from Us. Thus We reward (one) who (is) grateful.",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=54&verse=35"
    }
  ]
};
