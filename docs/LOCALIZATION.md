# English and Russian localization

## Scope

The main UI uses `STRINGS.en` and `STRINGS.ru`; the optional companion uses its two `T` branches. The selected language follows X's document language, then its language cookie, then the browser language. Language tags are case-insensitive. Unsupported languages use English. Reload after changing X's interface language.

Both userscripts include English and Russian names/descriptions. Repository documentation, tests, commit messages and technical diagnostic JSON remain in English. User-authored post/quote text, account names, URLs, brand names, keyboard key labels, protocol identifiers and browser-native player controls are not translated by the userscript.

## Current coverage

- Checked all referenced `T` keys against both language tables, including tooltips, accessibility labels, dialogs, statuses and toasts.
- Localized previously exposed liked-state lookup details, network failures, request timeouts and generic server rejections.
- Kept raw exceptions available in the browser console while using translated UI errors. Exported diagnostics exclude raw messages and arbitrary stack names.
- Localized Home/artist feed labels in API feedback and the server retry-delay label.
- Matched compact counters and date tooltips to the selected language, including Russian decimal formatting and thousands/millions labels.
- Updated source explanations, About descriptions, text-post shortcut wording and companion metadata.
- Used informal Russian instructions consistently in the updated UI.
- Moved diagnostics to help, with a localized explanation of the excluded information.

## Adding or changing text

Add the same key in both languages and render through `T`. Do not put server-provided English errors directly into labels/toasts. Preserve useful error categories, with numeric HTTP status when appropriate. Use `dateLocale` and the existing count formatter rather than browser-default formatting.

Run `node --test tests/localization.test.js`, then the full `node scripts/check.cjs` suite. Verify actual dialogs in both X languages using `MANUAL_QA.md`; table parity does not prove layout or translation quality on its own.
