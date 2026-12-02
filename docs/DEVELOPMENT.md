# Development

Each userscript is a standalone JavaScript file. There are no runtime dependencies, npm packages, compilation steps or bundlers.

## Checks

Run `node scripts/check.cjs` with Node 22 or later. It first checks the syntax of both scripts, then invokes `node --test` with explicit filenames. This avoids the Node 22 directory behavior and Windows wildcard differences. A single suite can be run with `node --test tests/home-feed.test.js`.

| Suite | Coverage |
| --- | --- |
| gallery | Pagination, loading errors, layout, media lifecycle, keyboard behavior and viewport synchronization |
| likes | Viewer isolation, pending requests, state sharing, hover caching, rollback, rate limits, synthetic middleware and success toasts |
| translation | Fragmented UTF-8/NDJSON, malformed and bounded responses, cancellation, request contract, cached toggles, retry, viewer isolation and shortcut targeting |
| comments | Conversation parsing, pagination, thread continuations, diagnostics, breadcrumb history and selection preservation during loading |
| home-feed | Request discovery/recovery, account changes, legacy/Relay parsing, reposts, sparse/repeated pages and diagnostic privacy |
| zoom | Wheel/pinch geometry, pointer capture, pan coalescing, video controls and reset behavior |
| post-cards | Text, notes, quotes, collapse thresholds, authors and attachment grouping |
| navigation-perf | Cached indexes/geometry and navigation work with many loaded cards |
| post-outline | Group contours across rows and masonry steps |
| reading-progress | Viewer and delegate isolation, current-page restoration, filters, selection and separate artist/feed checkpoints |
| local-check | MD5 hashing, local API validation, cancellation and companion behaviour |
| localization | EN/RU key coverage, locale selection, errors, counters, dates and metadata |
| post-links | Domain validation, canonical copied URLs and clipboard completion/failure |
| ui-controls | Shared menus, modal focus, media progress, wheel navigation, player volume and post-link activation |

These tests execute slices of the real userscripts in Node VM contexts with small DOM/network stubs. They are unit and regression tests, not a complete browser or live-X compatibility test. There is no account login, network capture or live mutation in the test runner.

The maintained browser procedure is [MANUAL_QA.md](MANUAL_QA.md).

Tests use two-space indentation and single-quoted strings. Keep setup, actions and assertions on separate lines, and expand long objects and callbacks so failures are easy to trace.

## Architecture and contracts

- `HomeFeed` observes native read requests and stores templates only in memory. Never persist headers or session credentials.
- `ViewerSession` identifies the signed-in viewer and any delegated account. Session snapshots change when identity or credentials change; credentials stay in memory.
- `PostLikes` owns post state, read caching and mutation rollback within that session. Queued work and delayed completions must not affect another session.
- `Gallery` owns rendering, selection, pagination and the viewer. It closes when its captured session becomes stale.
- `ReadingProgress` stores one page per viewer, artist and source. Version 2 checkpoints contain stable viewer IDs and post metadata, never credentials. Unowned version 1 records are not restored; missing identity disables persistence.
- `FeedDiagnostics` accepts fixed technical fields and sanitizes again on export. New events must extend explicit field/value allowlists and privacy tests; never log raw requests or response values.
- `STRINGS` contains all main UI translations; the companion's `T` branches contain its translations.
- The companion contract is `[data-xg-gallery]`, `.xg-card`, `data-xg-download-url` and `data-xg-hide`.

Do not change fallback query IDs speculatively. Verify them against a current public X bundle or a redacted native request. Keep unknown liked state distinct from false, do not retry mutations blindly, and do not mistake a filtered/sparse page for a permanent end.

## CI

`.github/workflows/test.yml` uses the official [checkout](https://github.com/actions/checkout) and [setup-node](https://github.com/actions/setup-node) actions. It has read-only repository permission, no deployment step, and no package cache. The matrix checks Node 22/24 on Linux/Windows.

## Test data

Responses, account identities and credential markers are synthetic. [likes.test.js](../tests/likes.test.js) contains small authored query and middleware examples for discovery tests. Download-name tests retain a public filename example. Keep session dumps, real credentials and private post content out of test inputs.
