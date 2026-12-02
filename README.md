# X Gallery Mode

Userscript for x.com that adds a **Gallery** tab to profiles and Home: photos, videos, text posts and quotes in a full-screen grid, with interactive likes, zoom and saved artist progress.

![Masonry layout, six columns](docs/gallery-1.jpg)

![Aligned rows, nine columns, collapsed vertical sets](docs/gallery-2.jpg)

## Features

* Full-size photos and videos in a full-width grid
* Artist feeds and Home For you and Following feeds
* Comments viewer with a pinned post and reply navigation
* X translation for post text and comments
* Like and unlike controls with shared state and counts
* Post text, quotes with full-size media and author attribution
* Zoom, pan and keyboard navigation
* Saved artist reading progress for each signed-in account
* Selection counters and page start markers
* Any number of columns
* **Popular** and Most recent sort orders
* Original quality downloads with dated file names
* Full-size photo copying from the grid and lightbox
* Photo group stitching with image copying and saving
* Post link copying with a configurable domain
* Video previews with seeking, viewer resume and progress
* Volume control
* Duplicate hiding
* Reply filtering with an option to keep own threads
* Reverse image search on IQDB in a background tab
* Multiple media per post as separate cards or a carousel
* Post grouping outlines and clear selection
* Group by month
* Masonry or aligned rows
* Choice of media, posts or feed sources
* Native X look with theme colours
* Shared menus and media controls across gallery and comments
* English and Russian interface
* About dialog with the version, update date and repository links
* Technical diagnostics in keyboard help
* Automatic updates from this repository

The **Gallery** tab appears in the profile tab bar on both the old and the new X web layouts. Home also has a Gallery entry for its feeds:

![The Gallery tab on a profile](docs/gallery-tab.png)

## Installation

1. Install a userscript manager: [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. Open the [main script install link](https://raw.githubusercontent.com/NANI-SORE/ImoutoXGalleryMode/personal-fork/x-gallery-mode.user.js) and confirm installation, or open [`x-gallery-mode.user.js`](x-gallery-mode.user.js) from a local copy of this repository. Disable any other installed copy, then reload X.
3. Sign in to X, open a profile or Home, and click **Gallery**.

The userscript manager checks this repository for updates on its usual schedule. Use **Check for userscript updates** in the manager to check immediately. Both scripts carry `@updateURL` and `@downloadURL` for the raw files on `master`.

You need to be logged in to X: the gallery uses the site's internal API with your existing session.

The image-search button opens IQDB with the selected image's large URL in a background tab. This sends the image URL to IQDB only when you click the button. Without `GM_openInTab`, a regular new tab opens.

For downloads in Tampermonkey, enable **Settings → Downloads BETA → Browser API** to use the browser's download handling. Otherwise, the script uses a blob link. Photos keep their original JPG or PNG format; videos and GIFs use the highest-bitrate MP4 available. File names follow `<handle>_<YYYYMMDD>_<post id>_<media index>.<ext>`, using the post's local date, for example `artist_20261128_123456789_1.jpg`.

The optional [local-check companion](x-gallery-local-check.user.js) checks original media against a local Kekkai service. Install it alongside the main script if you use that service.

## Details

- **Multiple media per post** — the stack menu offers **Show all separately**, **Collapse vertical sets** and **Collapse all**. A vertical set has several attachments, each at least 25% taller than it is wide. Collapsing puts the attachments in a carousel inside one cell. Its first visible attachment sets the frame size; the others fit inside it. Arrows change the attachment, and opening or downloading acts on the current one. Tap an attachment's index badge to collapse or expand just that post. The lightbox shows both the gallery position and the attachment's position within its post.
- **Data source** — choose **Auto**, **Media**, **Posts** or **Feed** on a profile. Auto loads media for Most recent, falling back to posts when the first media page is empty; Popular uses the original-post timeline. Media supports Most recent only. Media and Posts show the artist's own media. Feed follows the artist's native timeline, including reposts and text-only posts, using **Posts → All** on X's newer layout. Changing source restarts loading. After six consecutive pages add no new media, loading pauses with an explanation and a **Load more** button to check older pages. X's Media endpoint can stop returning posts before the profile's advertised media count. When Media returns repeated empty pages or ends on one, **Restart with Posts** starts a new chronological session through the Posts endpoint. Posts can reach deeper history but may omit media from replies; scrolling loads pages normally.
- **Home feeds** — switch between **For you** and **Following** or use **Refresh feed** to start again. Home keeps X's native order and starts fresh each time. Overlapping pages are deduplicated. If pages keep repeating or add very little visible content, loading pauses and offers **Load more** and **Refresh feed**; the cards already loaded stay available.
- **Whole images** — pictures keep their aspect ratio instead of being cropped to squares.
- **Any number of columns** — choose from 1 to 200 columns using the buttons, input field or `[` / `]`. In the grid, `-` / `+` also change the column count; inside the lightbox, they control zoom.
- **Full window width** — the gallery opens over the page and fills the window instead of X's narrow content column.
- **Two layouts** — masonry places cards in columns without vertical gaps; aligned rows give cards a shared row height and align their footers. Translucent outlines group attachments from the same post. A separate accent outline marks the selected item, including when its lightbox is open.
- **Group by month** — month headings separate media while preserving the selected sort order within each month. The lightbox follows the displayed order. Sorting and grouping controls that would change native feed order are disabled in feed mode.
- **Videos and GIFs** — cards show a poster, play badge and duration. Hovering or selecting a card with the keyboard starts its preview; moving away stops it. The progress bar supports seeking, and **Ctrl+Left** / **Ctrl+Right** move the active video backward / forward by ten seconds. Opening the video in the lightbox preserves its grid playback position. The lightbox has a video player and a slim progress bar along its bottom edge; downloads use the highest-bitrate MP4. The **Videos** toggle hides video cards. The **Sound** pill opens volume and mute controls shared by previews and the lightbox; GIFs stay silent. Native X videos stay paused while Gallery is open, including when switching feeds.
- **Post controls** — cards and the lightbox show available like, comment, repost and view counts. Like controls share state across every copy of a post and sit beside the drawer toggle on the right when the lightbox's text panel is hidden. Success appears after X confirms the action; failures restore the previous state. A failed write is checked before another attempt. Hovering or focusing a heart can refresh its state, with a short cache and spaced requests. Comment buttons open the comments viewer; Ctrl/Cmd-click or middle-click opens and switches to the X post. **Open post** works consistently in cards, comments and both media viewers: click for a background tab, or Ctrl/Cmd-click or middle-click to switch to it. IQDB opens a background tab.
- **Comments** — read replies below a pinned preview of the post whose replies are open. A breadcrumb trail and reply depth identify nested threads. Select with arrows or **J/K**, enter a reply with **Enter** or **R**, and use a breadcrumb, **Back** or **Esc** to return with selection and scroll position preserved. Sort by relevance, recency or likes; refreshing and sorting stay in the current thread. Load older replies and expand thread continuations. Comments support translation, likes, link copying, photo zoom, video/GIF playback and attachment downloads. Attachment viewers share zoom, navigation, help, volume and playback-progress controls; use the wheel to zoom or **Shift+wheel** to change attachments. GIFs stay silent. Closing media returns focus to its thumbnail. **P** opens the selected comment in an active X tab, **O** in a background tab. Loading failures offer Retry; rate limits show a countdown, and pages without new replies pause automatic loading. Closing restores Gallery's selection and focus.
- **Translation** — use **Translate** beside captions, post text, quotes or comments, or **Shift+T** on the selected post. A focused quote inside the selection translates independently. X's display language is the target, with the browser language as a fallback. **Show original** restores the original text. Results are shared across visible copies and cached in memory for the current account and target language; original saved post text stays unchanged. Requests use X's internal translation endpoint and current session. Availability and rate limits depend on X; failures offer a retry. Live account compatibility requires the checks in [MANUAL_QA.md](docs/MANUAL_QA.md).
- **Position and pages** — browsing counters show the selected position and available total for items, distinct posts, month groups, comments and attachments. An em dash means there is no selection in that list. A **Page N** marker appears on the first visible post of each loaded page, including comments. Markers follow filtering and collapsed attachments. Home page numbers are temporary; artist reading progress still saves the current page.
- **Post text and quotes** — the lightbox includes the author, post text, quoted post and statistics. Quoted media uses the full content width and its original aspect ratio, with a square fallback when dimensions are unavailable. Quoted videos and GIFs play on hover or focus, or when their feed card is selected with the keyboard and the media is visible, using the same seek bar and sound settings as regular previews. Click a quoted video to play it in place. Long post and quote texts have separate **Show more** controls when they exceed 75% of the window height. Press **I** or use the outside handle to hide the text panel. Grid captions expand on hover or focus; **T** toggles them. Feed text cards show the post and quote, with author and repost indicators.
- **Zoom and pan** — use the wheel, pinch, double-click or `+` / `-` in the lightbox. Drag a zoomed image to pan; **0** fits it again. Zooming a photo loads the original. Each new item resets zoom. Arrow keys and **Shift+wheel** move between items. A lightly blurred thumbnail or poster appears while the next item loads. Clicking empty lightbox space closes it.
- **Keyboard navigation** — arrows or **J/K** select the next or previous item; **Home/End** jump to the first or last loaded item; **Enter** opens the selection. **Ctrl+Left** / **Ctrl+Right** seek the active video by ten seconds. **L** toggles a like, **D** downloads, **O** opens the post in the background, **P** opens and switches to its tab, and **R** opens comments. **Esc** closes the active dialog, lightbox or gallery. **?** opens the full shortcut list. Physical letter keys also work with a Russian keyboard layout. Inputs, selected text and native video controls retain their usual behaviour. Closing the lightbox returns focus to its selected grid card.
- **Copy a photo** — press **Ctrl+C** (**Command+C** on Mac) on a selected grid photo or in the lightbox, or use the lightbox's Copy button. The original-resolution photo is encoded as PNG for the clipboard. Selected text keeps normal copying behaviour. Browser permissions and clipboard support still apply.
- **Stitch a photo group** — use **Stitch all photos** beside the attachment count on the first displayed card. Every photo in that post is joined horizontally in attachment order, at a common height without cropping, including collapsed or hidden photos. Groups containing a GIF, video or unavailable attachment have no stitch button, even with videos hidden. The combined PNG opens in the lightbox with zoom, **Copy** and **Download**, including **Ctrl+C** / **Command+C** and **D**. Oversized results are scaled to at most 16,384 pixels per edge and 32 million pixels. Saved names follow `<handle>_<YYYYMMDD>_<post id>_<media index>.<ext>`, with an attachment range such as `1-4` as the media index and `png` as the extension. Pages saved before this feature may need **Start from beginning** to refresh their attachment information.
- **Copy a post link** — **Shift+C** copies a clean HTTPS post URL. The toolbar's link settings let you choose a domain such as `x.com` or `fxtwitter.com`. Tracking parameters and media suffixes are removed. The chosen domain changes clipboard text only; the gallery does not contact that service.
- **Duplicate hiding** — repeated pictures collapse to the first match in the current order. Matching uses exact media keys, dHash and normalized correlation of 16×16 thumbnails. The toggle shows how many items are hidden and can be switched off at any time.
- **Replies** — choose **Show all**, **Own threads only** or **Hide all**. Own threads keeps the author's replies under their own posts while hiding replies addressed to other people. The choice persists and updates the current layout without reloading. Reply information comes from the timeline response.
- **Artist media and reposts** — Media and Posts keep the artist's own media. Artist Feed and Home can include reposts and identify both the author and the reposter.
- **Sort orders** — **Popular** uses X's paginated sort by likes; **Most recent** follows chronological order. Popular is the default for artist media. Feed sources keep native order.
- **Reading progress** — the current page, selection, filters and lightbox position are saved separately for each signed-in viewer, artist and source. Delegated accounts have separate saved positions too. Returning restores that page's post metadata and loads media as needed; earlier pages are not fetched again. **Start from beginning** clears the current saved position. Home always starts fresh. Older checkpoints without viewer ownership are ignored, and saving is disabled when the viewer cannot be identified.
- **Account changes** — when a session change is detected, the open gallery closes, cached likes are cleared, and old pending work cannot populate the new gallery or start a mutation under the new session. Reopen Gallery after switching accounts. Reading checkpoints contain post text and media metadata in local userscript storage, with `localStorage` as the fallback when testing without userscript APIs.
- **Native design** — the tab, theme colours, accent colour, Chirp font, controls and menus follow X. Header controls wrap to fit the available width. Source, sort, attachment grouping, reply filters and comment ranking share one menu pattern: opening focuses the selected option, arrows and Home/End move focus, Enter selects, Escape returns to the trigger, and Tab dismisses. Menus fit narrow windows. Native feed order is identified explicitly, and month grouping appears inactive in feeds while its saved profile preference is retained. Profiles and Home work with X's navigation; a profile URL ending in `#gallery` opens the gallery directly, and Back closes it. Layout, source, sound, filtering and other preferences persist.
- **English and Russian** — the interface follows X's language, with English as the fallback. Post text, names and native browser player controls keep their original language.
- **Optional local checks** — the companion fetches original media, computes MD5 locally and sends hashes to `http://localhost:11303/FileStatus`. Configure its token through the userscript-manager menu. Exact matches can be highlighted or hidden; related-file results are shown separately. Text-only cards have no media to check.

## How it works

| What | Where from |
| --- | --- |
| User by handle | GraphQL `UserByScreenName` |
| Popular sort | `UserOriginalsTimeline` with `sortByMostLiked: true` |
| Most recent and profile media | `UserMedia` and supported media-timeline variants, with the original-post fallback when the first Auto media page is empty |
| Artist Feed | An observed native `UserTweets` request from the legacy Posts tab or the newer Posts → All menu, matched by profile ID or screen name |
| Home feeds | Native `HomeTimeline`, `HomeLatestTimeline`, Relay `HomeLatestTimelineQuery` or supported feed requests captured through the page window, including POST parameters; cached native tabs are reactivated once if scrolling yields no request |
| Replies | Timeline reply fields, including `in_reply_to_status_id_str`, `in_reply_to_user_id_str` and `conversation_id_str` |
| Videos | `video_info.variants`; the highest-bitrate MP4 is used for playback and download, with grid playback position carried into the viewer and playback events driving its progress bar |
| Query identifiers and request signing | X's frontend bundles and native transaction middleware; discovery refreshes when cached query IDs become stale |
| Liked-state lookup | Loaded post data, then `TweetResultByRestId` when needed |
| Comment conversations | Relay `TweetDetail` with its own query flags, the focal post, selected ranking and separate timeline/thread continuation cursors; viewer history and replies stay in memory |
| Post translation | X's `POST /2/grok/translation.json` with the post ID and target language; bounded streaming JSON, session-scoped caching and original/translated display state |
| Positions and page markers | Loaded page metadata and cached indexes of the current visible item/post order; thread history keeps independent reply selections |
| Like and unlike | `FavoriteTweet` and `likeButtonControlUnfavoriteMutation`, with legacy support |
| Text, quotes, counts and avatars | Data already present in timeline responses; quoted media dimensions and MP4 variants also drive sizing and playback |
| Images | `pbs.twimg.com/media/<id>?format=<ext>&name=<small\|medium\|large\|orig>`; grid sizes follow card width and screen density |
| Stitched photo groups | Original photos combined locally into a PNG using a browser canvas; copying and saving use the same generated image |
| Shared controls | One choice-menu implementation and media-frame template; gallery and comments retain their own selection and loading state |

Feed request templates stay in memory and are discarded when the account changes. Legacy and Relay response layouts are supported. X's internal API can change independently of this script.

The API panel in the bottom-right corner shows the last gallery request. Its header displays the remaining request quota when X supplies it. Expand it for the operation, HTTP status, response time, quota, reset time and server retry delay. A rate-limited request shows a countdown using available reset/retry information, with a fallback delay. Like writes are never automatically retried, and no fixed number of likes per second is guaranteed.

Open **? → Copy diagnostics** to copy a technical report for troubleshooting. It includes allowlisted operation names, response structure, counts, relative timings, status codes and source line/column locations, with at most 100 events. It excludes account identifiers, post content, URLs, credentials, cursor values and arbitrary dictionary keys. If clipboard access fails, it downloads a JSON file. Reports are not automatically uploaded. Locally saved reading checkpoints are separate and do contain the current page's post metadata.

Comment diagnostics identify the selected sort, first-page or continuation requests, reply counts and request failures, including HTTP 422. Copy the report immediately after a failure so these events remain in its recent history.

## Development

Each userscript is one JavaScript file with no runtime dependencies or build step. The version history lives in the comment immediately after its metadata block and in [CHANGELOG.md](CHANGELOG.md).

Use Node.js 22 or later to run syntax checks and all tests:

```sh
node scripts/check.cjs
```

The command passes test files explicitly, including on Windows and Node 22. Tests execute script code with synthetic responses and do not connect to X. The GitHub Actions workflow checks Node 22 and 24 on Linux and Windows. These checks do not establish compatibility with X's live API; use the [manual browser checklist](docs/MANUAL_QA.md) for that.

See [development notes](docs/DEVELOPMENT.md) for test coverage and [localization notes](docs/LOCALIZATION.md) for English/Russian text conventions.

For one-off debugging, disable the installed copy and paste the script body, without its metadata header, into the console on a profile page. Without `GM_*`, settings use `localStorage` and styles use a `<style>` element. Remove `#xg-styles` before injecting another build.

## License

Copyright ImoutoChan, all rights reserved. Installing and using the script is allowed; redistribution and derivative works need the author's permission.
