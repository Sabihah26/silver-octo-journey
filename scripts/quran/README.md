# Quran example scripts

These fill in `quranExamples` on the word files in `src/data/verbs/`, `nouns/`, `adjectives/` and `adverbs/`.

| Command | What it does |
| --- | --- |
| `npm run quran:examples` | Finds a verse for every verb that has no Quran example yet (same root and verb form, or a related word from the root) and adds it. |
| `npm run quran:word-examples` | Same for nouns, adjectives and adverbs, but only when the word itself occurs (same Corpus lemma, same vowels). Words that only share a root are left out. Options: `--skip=N35,D9` (leave out), `--alias=N52:nahar` (match this Corpus lemma instead), `--pick=N16:10:45` (use this verse). Report: `data/word-report.json`. To keep a word without an example for good, give it `quranExamples: []`. |
| `npm run quran:translations` | Adds the Quranic Arabic Corpus word-by-word English to any example whose `translation` is empty. Downloads one Corpus page per verse (cached in `data/wbw/`). |
| `npm run quran:check` | Checks every example: Arabic copied word for word, focus word present, translation filled in. |
| `npm run quran:update` | Runs all three in order. |

Run them from the project folder. Review the changes in git before committing.

## Words left without an example on purpose

`word-skip.json` lists nouns, adjectives and adverbs whose only Quran match has a different meaning (for example جَدّ, which means “majesty” in 72:3, not “grandfather”). `npm run quran:word-examples` never adds an example for them. Add an ID there, with the reason, whenever you remove a wrong-meaning example by hand.

## One-time setup: data files

Put these in `scripts/quran/data/` (that folder is not committed):

1. **`quranic-corpus-morphology-0.4.txt`**: from https://corpus.quran.com/download/ (enter an email address, unzip).
2. **`quran-uthmani.txt`**: from https://tanzil.net/download/ choose *Uthmani* text, format *Text (with aya numbers)*. The lines look like `1|1|بِسْمِ ...`.

## Licence

Both sources allow use in websites and apps as long as the text is copied verbatim and credited with a link. The examples page credits the Quranic Arabic Corpus and links to its usage terms. Never edit the Arabic of a Quran example by hand; `npm run quran:check` catches changes.
