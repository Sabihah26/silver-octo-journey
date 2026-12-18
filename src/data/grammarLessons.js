// Grammar lessons — original explanations, tables and examples.
// Quran quotations were checked on corpus.quran.com.
//
// Section shape: { heading, text?, points?, table?: { head: [], rows: [[]] }, examples?: [[arabic, english]] }

const lessons = [
  {
    slug: "past-tense",
    title: "How the Past Tense Ends",
    arabic: "بِنَاءُ الفِعْلِ المَاضِي",
    level: "Beginner",
    summary:
      "The past tense never changes for case or mood. Its last letter takes one of three fixed endings, depending on what is attached to it.",
    sections: [
      {
        heading: "The basic idea",
        text:
          "Grammarians call the past tense مَبْنِيّ, meaning “fixed”: no particle can change its ending. The ending depends only on the pronoun suffix attached to it. There are three possibilities.",
        points: [
          "Fatḥa (-a) is the default: كَتَبَ, كَتَبَا, كَتَبَتْ, كَتَبَتَا.",
          "Ḍamma (-u) comes before the plural wāw: كَتَبُوا “they wrote”.",
          "Sukūn (no vowel) comes before a subject suffix that starts with a vowelled letter (-tu, -ta, -ti, -nā, -tum…) and before the feminine-plural nūn: كَتَبْتُ, كَتَبْنَا, كَتَبْنَ. Arabic avoids four voweled letters in a row, so the last root letter loses its vowel.",
        ],
      },
      {
        heading: "Full table (كَتَبَ “to write”)",
        table: {
          head: ["Pronoun", "Verb", "Ending on the 3rd root letter"],
          rows: [
            ["هُوَ he", "كَتَبَ", "fatḥa"],
            ["هُمَا they two", "كَتَبَا", "fatḥa"],
            ["هُمْ they (m.)", "كَتَبُوا", "ḍamma (before wāw)"],
            ["هِيَ she", "كَتَبَتْ", "fatḥa"],
            ["هُمَا they two (f.)", "كَتَبَتَا", "fatḥa"],
            ["هُنَّ they (f.)", "كَتَبْنَ", "sukūn (before nūn)"],
            ["أَنْتَ you (m.)", "كَتَبْتَ", "sukūn"],
            ["أَنْتِ you (f.)", "كَتَبْتِ", "sukūn"],
            ["أَنْتُمَا you two", "كَتَبْتُمَا", "sukūn"],
            ["أَنْتُمْ you (m. pl.)", "كَتَبْتُمْ", "sukūn"],
            ["أَنْتُنَّ you (f. pl.)", "كَتَبْتُنَّ", "sukūn"],
            ["أَنَا I", "كَتَبْتُ", "sukūn"],
            ["نَحْنُ we", "كَتَبْنَا", "sukūn"],
          ],
        },
      },
      {
        heading: "Hidden endings",
        text:
          "In verbs that end in alif, such as رَمَى “he threw” or دَعَا “he called”, the fatḥa is still there in theory, but it cannot be pronounced on an alif. Grammarians call it “assumed” (مُقَدَّرَة). For learners, the practical rule is simple: the alif stays in هُوَ and changes before suffixes (رَمَيْتُ, دَعَوْتُ).",
        examples: [
          ["سَافَرْنَا إِلَى المَغْرِبِ فِي الصَّيْفِ.", "We travelled to Morocco in the summer."],
          ["الطُّلَّابُ كَتَبُوا الوَاجِبَ.", "The students wrote the homework."],
          ["البَنَاتُ لَعِبْنَ فِي الحَدِيقَةِ.", "The girls played in the garden."],
        ],
      },
    ],
  },
  {
    slug: "imperative",
    title: "How the Imperative Is Formed",
    arabic: "بِنَاءُ فِعْلِ الأَمْرِ",
    level: "Beginner",
    summary:
      "The command form is made from the jussive. Whatever the jussive does to the ending, the imperative does too.",
    sections: [
      {
        heading: "Four rules",
        points: [
          "Sukūn for a sound verb addressed to one man: اُكْتُبْ “write!”, اِفْتَحْ “open!”.",
          "Dropped nūn for the “five verbs” forms: اُكْتُبَا (you two), اُكْتُبُوا (you all), اُكْتُبِي (you, f.).",
          "Sukūn before the feminine-plural nūn: اُكْتُبْنَ.",
          "A dropped weak letter in verbs ending in و/ي/ى: اُدْعُ “call!”, اِرْمِ “throw!”, اِسْعَ “strive!”.",
        ],
      },
      {
        heading: "Making it step by step",
        text:
          "Take the jussive (تَكْتُبْ), remove the prefix تَ, and if the word now begins with a consonant that has a sukūn (كْتُبْ), add a helping hamza. The hamza takes ḍamma if the middle vowel is u (اُكْتُبْ) and kasra otherwise (اِجْلِسْ, اِفْتَحْ). Form IV always takes أَ: أَرْسِلْ “send!”.",
        table: {
          head: ["Addressee", "Sound (كَتَبَ)", "Hollow (قَالَ)", "Defective (رَمَى)", "Doubled (مَدَّ)"],
          rows: [
            ["أَنْتَ", "اُكْتُبْ", "قُلْ", "اِرْمِ", "مُدَّ / اُمْدُدْ"],
            ["أَنْتِ", "اُكْتُبِي", "قُولِي", "اِرْمِي", "مُدِّي"],
            ["أَنْتُمَا", "اُكْتُبَا", "قُولَا", "اِرْمِيَا", "مُدَّا"],
            ["أَنْتُمْ", "اُكْتُبُوا", "قُولُوا", "اِرْمُوا", "مُدُّوا"],
            ["أَنْتُنَّ", "اُكْتُبْنَ", "قُلْنَ", "اِرْمِينَ", "اُمْدُدْنَ"],
          ],
        },
      },
      {
        heading: "Examples",
        examples: [
          ["اِجْلِسْ هُنَا، مِنْ فَضْلِكَ.", "Sit here, please."],
          ["قُولِي الحَقِيقَةَ.", "Tell the truth (to a woman)."],
          ["اُدْعُ أَصْدِقَاءَكَ إِلَى العَشَاءِ.", "Invite your friends to dinner."],
        ],
      },
    ],
  },
  {
    slug: "present-moods",
    title: "The Three Moods of the Present Tense",
    arabic: "إِعْرَابُ الفِعْلِ المُضَارِعِ",
    level: "Intermediate",
    summary:
      "Unlike the past, the present tense changes its ending. It is indicative (-u) by default, subjunctive (-a) after certain particles, and jussive (sukūn) after others.",
    sections: [
      {
        heading: "Overview",
        table: {
          head: ["Mood", "Arabic name", "Ending", "Used when", "Example"],
          rows: [
            ["Indicative", "مَرْفُوع", "-u (ḍamma)", "no special particle before it", "يَكْتُبُ"],
            ["Subjunctive", "مَنْصُوب", "-a (fatḥa)", "after أَنْ، لَنْ، كَيْ، إِذَنْ and لِـ، حَتَّى…", "لَنْ يَكْتُبَ"],
            ["Jussive", "مَجْزُوم", "sukūn", "after لَمْ، لَمَّا، لِـ (command), لَا (prohibition), and conditional words", "لَمْ يَكْتُبْ"],
          ],
        },
      },
      {
        heading: "1. Indicative (المَرْفُوع)",
        text:
          "This is the normal present: it is used when nothing triggers another mood. For verbs ending in a weak letter the ḍamma is hidden (يَرْمِي, يَدْعُو, يَسْعَى), because it is too heavy on ī and ū and impossible on ā.",
        examples: [["أَخِي يَدْرُسُ الطِّبَّ.", "My brother studies medicine."]],
      },
      {
        heading: "2. Subjunctive (المَنْصُوب)",
        text:
          "Four particles make the verb subjunctive by themselves: أَنْ “to / that”, لَنْ “will not”, كَيْ “so that”, إِذَنْ “in that case”. Six more do it through a hidden أَنْ: لِـ “in order to”, حَتَّى “until / so that”, فَـ, وَ, أَوْ and لِـ of denial after a negated كَانَ. The ending is a visible fatḥa, even on ي and و (لَنْ يَرْمِيَ, أَنْ يَدْعُوَ), but it stays hidden on alif (لَنْ يَسْعَى).",
        examples: [
          ["أُرِيدُ أَنْ أَتَعَلَّمَ العَرَبِيَّةَ.", "I want to learn Arabic."],
          ["لَنْ نَتَأَخَّرَ.", "We won't be late."],
          ["جِئْتُ لِأُسَاعِدَكَ.", "I came to help you."],
          [
            "لَن تَنَالُوا الْبِرَّ حَتَّىٰ تُنفِقُوا مِمَّا تُحِبُّونَ",
            "You will not reach true righteousness until you give from what you love. (Qur'an 3:92). Note لَنْ تَنَالُوا and حَتَّى تُنْفِقُوا, both subjunctive, with the nūn dropped.",
          ],
        ],
      },
      {
        heading: "3. Jussive (المَجْزُوم)",
        text:
          "One-verb triggers: لَمْ “did not”, لَمَّا “not yet”, the lām of command لِـ “let…”, and لَا of prohibition “don't”. Two-verb triggers are conditional words that make both the condition and the result jussive: إِنْ، مَنْ، مَا، مَهْمَا، مَتَى، أَيْنَ، أَيْنَمَا، حَيْثُمَا، كَيْفَمَا، أَنَّى، أَيّ، إِذْمَا. The sound verb takes sukūn. A verb ending in a weak letter drops it: لَمْ يَرْمِ، لَمْ يَدْعُ، لَمْ يَسْعَ. A hollow verb loses its long vowel: لَمْ يَقُلْ، لَمْ يَبِعْ، لَمْ يَخَفْ.",
        examples: [
          ["لَمْ أَنَمْ جَيِّدًا.", "I didn't sleep well."],
          ["لَا تَنْسَ مِفْتَاحَكَ.", "Don't forget your key."],
          ["إِنْ تَدْرُسْ تَنْجَحْ.", "If you study, you will succeed."],
          ["لَمْ يَلِدْ وَلَمْ يُولَدْ", "He has not fathered anyone, nor was He born. (Qur'an 112:3). Both verbs are jussive after لَمْ."],
        ],
      },
      {
        heading: "Doubled verbs in the jussive",
        text:
          "A doubled verb such as مَدَّ may keep its doubled letter and take fatḥa, or split the doubling: لَمْ يَمُدَّ or لَمْ يَمْدُدْ. Both are correct; the split form is common in the Qur'an and formal writing.",
      },
    ],
  },
  {
    slug: "five-verbs",
    title: "The “Five Verbs”",
    arabic: "الأَفْعَالُ الخَمْسَة",
    level: "Intermediate",
    summary:
      "Five present-tense forms end in nūn. They show mood by keeping or dropping the nūn, not by changing a vowel.",
    sections: [
      {
        heading: "Which forms?",
        text:
          "They are the forms with a dual alif, a plural wāw or the feminine yāʾ: يَفْعَلَانِ / تَفْعَلَانِ, يَفْعَلُونَ / تَفْعَلُونَ, and تَفْعَلِينَ.",
        table: {
          head: ["Pronoun", "Indicative (nūn kept)", "Subjunctive (nūn dropped)", "Jussive (nūn dropped)"],
          rows: [
            ["هُمَا", "يَكْتُبَانِ", "لَنْ يَكْتُبَا", "لَمْ يَكْتُبَا"],
            ["أَنْتُمَا", "تَكْتُبَانِ", "لَنْ تَكْتُبَا", "لَمْ تَكْتُبَا"],
            ["هُمْ", "يَكْتُبُونَ", "لَنْ يَكْتُبُوا", "لَمْ يَكْتُبُوا"],
            ["أَنْتُمْ", "تَكْتُبُونَ", "لَنْ تَكْتُبُوا", "لَمْ تَكْتُبُوا"],
            ["أَنْتِ", "تَكْتُبِينَ", "لَنْ تَكْتُبِي", "لَمْ تَكْتُبِي"],
          ],
        },
      },
      {
        heading: "Don't confuse with the feminine plural",
        text:
          "The nūn of هُنَّ / أَنْتُنَّ (يَكْتُبْنَ) is a pronoun, not a mood marker. It never drops: لَنْ يَكْتُبْنَ, لَمْ يَكْتُبْنَ. The verb is called “fixed” (مَبْنِيّ) in that form.",
        examples: [
          ["الأَوْلَادُ يَلْعَبُونَ فِي الشَّارِعِ.", "The boys are playing in the street."],
          ["لَمْ يَلْعَبُوا اليَوْمَ بِسَبَبِ المَطَرِ.", "They didn't play today because of the rain."],
          ["هَلْ تُحِبِّينَ القَهْوَةَ؟ — لَا، لَنْ أَشْرَبَهَا الآنَ.", "Do you (f.) like coffee? — No, I won't drink it now."],
        ],
      },
    ],
  },
  {
    slug: "moods-by-verb-type",
    title: "The Moods Across Verb Types",
    arabic: "جَدْوَلُ مُقَارَنَةٍ فِي أَحْوَالِ المُضَارِعِ",
    level: "Intermediate",
    summary:
      "One comparison table that shows how sound, doubled, hamzated, hollow, defective and doubly-weak verbs behave in each mood.",
    sections: [
      {
        heading: "Third person singular (هُوَ)",
        table: {
          head: ["Type", "Example", "Indicative", "Subjunctive (لَنْ)", "Jussive (لَمْ)"],
          rows: [
            ["Sound سَالِم", "كَتَبَ write", "يَكْتُبُ", "لَنْ يَكْتُبَ", "لَمْ يَكْتُبْ"],
            ["Doubled مُضَاعَف", "مَدَّ extend", "يَمُدُّ", "لَنْ يَمُدَّ", "لَمْ يَمُدَّ / يَمْدُدْ"],
            ["Hamza at end مَهْمُوز اللَّام", "قَرَأَ read", "يَقْرَأُ", "لَنْ يَقْرَأَ", "لَمْ يَقْرَأْ"],
            ["Hollow أَجْوَف", "قَالَ say", "يَقُولُ", "لَنْ يَقُولَ", "لَمْ يَقُلْ"],
            ["Defective (و) نَاقِص", "دَعَا call", "يَدْعُو", "لَنْ يَدْعُوَ", "لَمْ يَدْعُ"],
            ["Defective (ي) نَاقِص", "رَمَى throw", "يَرْمِي", "لَنْ يَرْمِيَ", "لَمْ يَرْمِ"],
            ["Defective (ى) نَاقِص", "سَعَى strive", "يَسْعَى", "لَنْ يَسْعَى", "لَمْ يَسْعَ"],
            ["Doubly weak لَفِيف", "وَقَى protect", "يَقِي", "لَنْ يَقِيَ", "لَمْ يَقِ"],
          ],
        },
      },
      {
        heading: "Rules to remember",
        points: [
          "Indicative: ḍamma shows on sound, doubled and hamzated verbs; it is hidden on ī, ū (too heavy) and ā (impossible).",
          "Subjunctive: fatḥa shows everywhere except on final ā.",
          "Jussive: sukūn on sound verbs; the weak final letter drops in defective verbs; the long middle vowel shortens in hollow verbs (يَقُولُ → لَمْ يَقُلْ).",
          "In all types, the five verbs drop their nūn in the subjunctive and jussive.",
        ],
      },
      {
        heading: "Examples",
        examples: [
          ["لَمْ يَقُلْ شَيْئًا.", "He didn't say anything."],
          ["لَا تَرْمِ الأَوْسَاخَ فِي الشَّارِعِ.", "Don't throw rubbish in the street."],
          ["لَنْ أَنْسَى هٰذَا اليَوْمَ.", "I will never forget this day."],
        ],
      },
    ],
  },
  {
    slug: "emphatic-nun",
    title: "The Emphatic Nūn",
    arabic: "نُونُ التَّوْكِيدِ",
    level: "Advanced",
    summary:
      "A nūn added to the end of a verb to make it emphatic: “I will certainly…”, “do it!”. There is a heavy form -anna and a light form -an.",
    sections: [
      {
        heading: "Where it can go",
        points: [
          "Imperative: always possible. اُكْتُبَنَّ “do write!”.",
          "Present: only when it refers to the future, usually after a lām of oath (لَـ), لَا of prohibition, or a question/request. لَأَكْتُبَنَّ “I will certainly write”.",
          "Past: never.",
        ],
      },
      {
        heading: "Heavy and light",
        text:
          "The heavy nūn (ـَنَّ) is stronger than the light nūn (ـَنْ). With هُوَ / أَنَا / نَحْنُ / أَنْتَ the last root letter takes fatḥa before it: لَيَكْتُبَنَّ. The light nūn is not used after a dual alif or before the feminine-plural nūn.",
        table: {
          head: ["Pronoun", "Heavy (sound verb)", "Light (sound verb)", "Hollow (قَالَ)"],
          rows: [
            ["أَنْتَ", "اُكْتُبَنَّ", "اُكْتُبَنْ", "قُولَنَّ"],
            ["أَنْتُمَا", "اُكْتُبَانِّ", "—", "قُولَانِّ"],
            ["أَنْتُمْ", "اُكْتُبُنَّ", "اُكْتُبُنْ", "قُولُنَّ"],
            ["أَنْتِ", "اُكْتُبِنَّ", "اُكْتُبِنْ", "قُولِنَّ"],
            ["أَنْتُنَّ", "اُكْتُبْنَانِّ", "—", "قُلْنَانِّ"],
          ],
        },
      },
      {
        heading: "What happens to the endings",
        points: [
          "With هُمَا / أَنْتُمَا: the nūn of the verb drops and the emphatic nūn takes kasra: لَتَكْتُبَانِّ.",
          "With هُنَّ / أَنْتُنَّ: an extra alif separates the two nūns: لَتَكْتُبْنَانِّ.",
          "With the plural wāw: the wāw drops and the ḍamma remains: لَتَكْتُبُنَّ.",
          "With the feminine yāʾ: the yāʾ drops and the kasra remains: لَتَكْتُبِنَّ.",
          "In the hollow verb the long vowel comes back, because the last letter is no longer silent: قُلْ → قُولَنَّ.",
        ],
      },
      {
        heading: "Examples",
        examples: [
          ["وَاللهِ لَأَزُورَنَّكَ غَدًا.", "By God, I will certainly visit you tomorrow."],
          ["لَا تَتَأَخَّرَنَّ!", "Don't you dare be late!"],
          [
            "لَيُسْجَنَنَّ وَلَيَكُونًا مِّنَ الصَّاغِرِينَ",
            "He will surely be imprisoned and will surely be among the humbled. (Qur'an 12:32). This shows both kinds: لَيُسْجَنَنَّ with the heavy nūn, and لَيَكُونًا with the light nūn, written as tanwīn.",
          ],
        ],
      },
    ],
  },
  {
    slug: "frozen-verbs",
    title: "Frozen Verbs",
    arabic: "الفِعْلُ الجَامِد",
    level: "Advanced",
    summary:
      "Some verbs have lost the ability to conjugate fully. They act more like fixed expressions, used in one tense only.",
    sections: [
      {
        heading: "Why they freeze",
        text:
          "A verb becomes “frozen” (جَامِد) when it is used to express a meaning that is normally carried by a particle, such as negation (لَيْسَ) or hope (عَسَى), or when it becomes a fixed formula for praise, blame or wonder.",
      },
      {
        heading: "The main groups",
        table: {
          head: ["Group", "Verbs", "Meaning", "Only in"],
          rows: [
            ["Praise and blame", "نِعْمَ، بِئْسَ، سَاءَ، حَبَّذَا", "how good! / how bad!", "past form"],
            ["Wonder", "مَا أَفْعَلَهُ، أَفْعِلْ بِهِ", "how … he is!", "fixed patterns"],
            ["Exception", "خَلَا، عَدَا، حَاشَا", "except", "past form"],
            ["Sisters of كَانَ", "لَيْسَ", "is not", "past form"],
            ["Hope and closeness", "عَسَى، حَرَى، اِخْلَوْلَقَ، كَرَبَ", "perhaps / was about to", "past form"],
            ["Starting", "أَخَذَ، جَعَلَ، شَرَعَ، طَفِقَ، أَنْشَأَ، هَبَّ، عَلِقَ", "began to (when followed by a present verb)", "past form"],
            ["Command only", "هَبْ، تَعَلَّمْ، هَلُمَّ، هَاتِ، تَعَالَ", "suppose / know / come on / give / come", "imperative"],
            ["Fused with مَا", "قَلَّمَا، طَالَمَا، كَثُرَمَا، شَدَّمَا", "rarely / often / how much", "past form"],
          ],
        },
      },
      {
        heading: "Conjugating لَيْسَ and عَسَى",
        text:
          "Although frozen in tense, لَيْسَ and عَسَى still change for person: لَسْتُ، لَسْتَ، لَيْسُوا، لَسْنَ… and عَسَيْتُ، عَسَيْتُمْ. They have no present or imperative.",
      },
      {
        heading: "Examples",
        examples: [
          ["نِعْمَ الصَّدِيقُ الكِتَابُ.", "What an excellent friend a book is!"],
          ["مَا أَجْمَلَ السَّمَاءَ اللَّيْلَةَ!", "How beautiful the sky is tonight!"],
          ["لَسْتُ مُتْعَبًا.", "I'm not tired."],
          ["عَسَى أَنْ يَنْتَهِيَ المَطَرُ قَرِيبًا.", "Hopefully the rain will stop soon."],
          ["هَاتِ الكِتَابَ، وَتَعَالَ اجْلِسْ مَعَنَا.", "Hand me the book, and come sit with us."],
        ],
      },
    ],
  },
];

export default lessons;
