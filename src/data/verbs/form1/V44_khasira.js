export default {
  id: "V44_khasira",
  type: "verb",

  arabic: {
    past: "خَسِرَ"
  },

  transliteration: {
    past: "khasira",
    present: "yakhsaru",

    "passive-past": "khusira",
    "passive-present": "yukhsaru",

    masdar1: "khasāra",
    masdar2: "khusrān",

    "active-participle": "khāsir",
    "passive-participle": "makhsūr",

    subjunctive: "yakhsara",
    jussive: "yakhsar",

    "negative-past": "mā khasira",
    "negative-present": "lā yakhsaru",
    "negative-future": "lan yakhsara",

    "future-sa": "sayakhsaru",
    "future-sawfa": "sawfa yakhsaru"
  },

  english: {
    simple: "to lose",
    detailed: "to lose (money, a match, a job, a friend); to suffer a loss; to be the loser, come to ruin"
  },

  englishByType: {
    past: "he lost",
    present: "he loses",
    imperative: "lose!",

    "passive-past": "it was lost",
    "passive-present": "it is lost",

    "negative-past": "he did not lose",
    "negative-present": "he does not lose",
    "negative-future": "he will not lose",

    "future-sa": "he will lose",
    "future-sawfa": "he will lose",

    "active-participle": "losing; loser",
    "passive-participle": "lost",

    masdar: "loss; losing"
  },

  root: "خ-س-ر",
  rootFamily: "خَسِرَ، يَخْسَرُ، خَسَّرَ، أَخْسَرَ، خَسَارَة، خَسَائِر، خُسْرَان، خُسْر، خَاسِر، أَخْسَرُ",

  form: "Form I",
  wazan: "فَعِلَ",

  formFamily: {
    name: "faʿila",
    past: "فَعِلَ",
    present: "يَفْعَلُ"
  },

  verbType: "sound",

  difficulty: {
    cefr: "A2",
    english: "Elementary",
    arabicLevel: "beginner",
    usage: "Common in sport, business and daily life: خَسِرَ فَرِيقُنَا المُبَارَاةَ “our team lost the match”, خَسِرَتِ الشَّرِكَةُ مَلَايِينَ “the company lost millions”, خَسِرَ عَمَلَهُ “he lost his job”. The masdar خَسَارَة means “loss” (plural خَسَائِر “losses, damage”), and يَا خَسَارَة! means “what a pity!”.",
    learnerNotes: "Form I on the pattern فَعِلَ – يَفْعَلُ: past vowel i, present vowel a (خَسِرَ – يَخْسَرُ). It means losing in a contest or losing something you had. For losing something you can't find, Arabic uses ضَيَّعَ or أَضَاعَ (ضَاعَ مِنِّي المِفْتَاحُ “I lost my key”). Its opposite is رَبِحَ “to win; to profit” (also فَعِلَ – يَفْعَلُ) or فَازَ “to win”.",
    corpusRank: 1100
  },

  frequency: "High",

  past: "خَسِرَ",
  present: "يَخْسَرُ",
  imperative: "اِخْسَرْ",

  future_sa: "سَيَخْسَرُ",
  future_sawfa: "سَوْفَ يَخْسَرُ",

  masdar: [
    "خَسَارَة",
    "خُسْرَان",
    "خُسْر"
  ],

  masdarNotes: [
    { ar: "خَسَارَة", tr: "khasāra", en: "loss (pl. خَسَائِر)" },
    { ar: "خُسْرَان", tr: "khusrān", en: "loss, ruin (formal, Qur'anic)" },
    { ar: "خُسْر", tr: "khusr", en: "loss (Qur'anic)" }
  ],

  activeParticiple: "خَاسِر",
  passiveParticiple: "مَخْسُور",

  overrides: {
    past: "خَسِرَ",
    present: "يَخْسَرُ",
    passivePast: "خُسِرَ",
    passivePresent: "يُخْسَرُ",

    masdar: [
      "خَسَارَة",
      "خُسْرَان",
      "خُسْر"
    ],

    form1VowelClass: "a"
  },

  superTopic: "Work & Society",

  topics: [
    "sport",
    "money",
    "business"
  ],

  semanticFamily: "winning and losing verbs",

  categories: [
    "daily"
  ],

  relatedVerbs: {
    root: [
      "خَسَّرَ",
      "أَخْسَرَ"
    ],

    semantic: [
      "فَقَدَ",
      "أَضَاعَ",
      "اِنْهَزَمَ"
    ],

    formFamily: [
      "faʿila"
    ]
  },

  relatedNouns: [
    "خَسَارَة",
    "خَسَائِر",
    "خُسْرَان",
    "خَاسِر"
  ],

  synonyms: [
    "فَقَدَ",
    "اِنْهَزَمَ"
  ],

  antonyms: [
    "رَبِحَ",
    "فَازَ",
    "كَسَبَ"
  ],

  examples: {
    simple: {
      ar: "خَسِرَ فَرِيقُنَا المُبَارَاةَ.",
      en: "Our team lost the match.",
      tr: "khasira farīqunā al-mubārāta",
      audio: ""
    },

    natural: {
      ar: "لَا تَخْسَرْ صَدِيقًا بِسَبَبِ كَلِمَةٍ.",
      en: "Don't lose a friend over a single word.",
      tr: "lā takhsar ṣadīqan bi-sababi kalimatin",
      audio: ""
    },

    rich: {
      ar: "خَسِرَتِ الشَّرِكَةُ مَلَايِينَ الدُّولَارَاتِ هٰذَا العَامَ، وَخَسِرَ كَثِيرٌ مِنَ المُوَظَّفِينَ وَظَائِفَهُمْ.",
      en: "The company lost millions of dollars this year, and many employees lost their jobs.",
      tr: "khasirati ash-sharikatu malāyīna ad-dūlārāti hādhā al-ʿāma, wa-khasira kathīrun mina al-muwaẓẓafīna waẓāʾifahum",
      audio: ""
    }
  },

  audio: "",
  notes: "Form I, sound, pattern فَعِلَ – يَفْعَلُ (خَسِرَ – يَخْسَرُ). It means to lose (a match, money, a job). For losing an object you can't find, use أَضَاعَ. Opposites: رَبِحَ, فَازَ.",

  quranExamples: [
    {
      reference: "Qur'an 40:85",
      arabic: "فَلَمْ يَكُ يَنفَعُهُمْ إِيمَٰنُهُمْ لَمَّا رَأَوْا۟ بَأْسَنَا سُنَّتَ ٱللَّهِ ٱلَّتِى قَدْ خَلَتْ فِى عِبَادِهِۦ وَخَسِرَ هُنَالِكَ ٱلْكَٰفِرُونَ",
      focusWord: "وَخَسِرَ",
      lemma: "خَسِرَ",
      use: "verb",
      morphology: "Form I perfect, third-person masculine singular",
      translation: "But did not benefit them their faith when they saw Our punishment. (Such is the) Way (of) Allah which (has) indeed preceded among His slaves. And are lost there the disbelievers.",
      source: "Quranic Arabic Corpus",
      sourceUrl: "https://corpus.quran.com/wordbyword.jsp?chapter=40&verse=85"
    }
  ]
};
