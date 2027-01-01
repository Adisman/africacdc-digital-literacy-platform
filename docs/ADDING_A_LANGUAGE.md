# Adding or completing a language

| Language | Interface | Frontline courses | Academy courses |
|---|---|---|---|
| English | complete | complete | complete |
| French | complete | complete | seven courses in French, the others in English |
| Portuguese, Arabic | draft: 500 of 1,300 texts (all screens of a learner in the academy). Marked as *beta* | in English | in English |

The two drafts were written without a native speaker. **Let a native speaker check them before you use them in a training.** Missing texts appear in English, and the page says so.

The list that visitors see comes from one file, `public/locales/index.json`. Remove a line there and the language is gone from the list. People who had chosen it see English.

A draft in Amharic is kept in `content/locales/am.json`. It has not been offered since version 2.3.1. To offer it again, move the file to `public/locales/` and follow steps 2 to 5.

## Interface

1. Copy `public/locales/en.json` to `public/locales/<code>.json`, or open the draft. Translate the values, not the keys. Keep parts in braces such as `{n}`.
2. Add the language to `public/locales/index.json`: `"sw": { "name": "Kiswahili", "dir": "ltr", "partial": true }`. Use `"dir": "rtl"` for languages that are written from right to left. The layout turns around by itself.
3. Run `npm run check:i18n`. It finds wrong keys and wrong parts in braces. Without `"partial": true` it also asks for every missing text. Remove `partial` when the language is complete: the word *beta* and the notice disappear.
4. Add the file to the list `SHELL` in `public/sw.js` and raise the version there, so that the language works offline.
5. Add the code to the list in `PATCH /api/me` in `public/js/core.js` (en, fr, pt and ar are there).
6. Official logos, taglines and sign-offs exist in the six languages of the African Union, so also in Kiswahili and Spanish. Ask ICD for the files (see [BRANDING.md](BRANDING.md)), put them into `public/brand/` and add the language in `public/js/brand.js`. Other languages show the English version, because the marks may not be translated by anybody else.
7. Look at every page: `node test/ui/crawl.mjs http://127.0.0.1:8099/ <code>`.

## Frontline courses

The texts in `content/` are objects such as `{ "en": "…", "fr": "…" }`. Add a key for the new language. Missing texts fall back to English.

## Academy courses

A translation is a course file of its own with `language:` and `translates:` in the head. See [ACADEMY_AUTHORING.md](ACADEMY_AUTHORING.md), section 6. On screens in another language, course text keeps its own language mark and reading direction, so screen readers pronounce it correctly.
