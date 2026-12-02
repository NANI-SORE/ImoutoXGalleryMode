// ==UserScript==
// @name         X Gallery Mode
// @name:ru      X Галерея
// @namespace    imouto.x-gallery-mode
// @version      1.26.0
// @description  Fullscreen X/Twitter gallery for profiles and For you / Following feeds: photos, videos, text and quotes, likes, zoom/pan, keyboard controls, original downloads, clipboard copying and saved artist progress.
// @description:ru  Полноэкранная галерея профилей и лент X/Twitter: фото, видео, текст и цитаты, лайки, масштабирование, горячие клавиши, скачивание оригиналов, копирование изображений и ссылок, сохранение позиции у авторов.
// @author       ImoutoChan, NaniDeagle
// @license      Copyright ImoutoChan
// @homepageURL  https://github.com/NANI-SORE/ImoutoXGalleryMode
// @supportURL   https://github.com/NANI-SORE/ImoutoXGalleryMode/issues
// @updateURL    https://raw.githubusercontent.com/NANI-SORE/ImoutoXGalleryMode/personal-fork/x-gallery-mode.user.js
// @downloadURL  https://raw.githubusercontent.com/NANI-SORE/ImoutoXGalleryMode/personal-fork/x-gallery-mode.user.js
// @match        https://x.com/*
// @match        https://twitter.com/*
// @icon         data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz48c3ZnIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmlld0JveD0iMCAwIDMxLjM0IDI3LjI3Ij48ZGVmcz48c3R5bGU+LmR7ZmlsbDojZmZmO30uZXtmaWxsOiMyMzFmMjA7fTwvc3R5bGU+PC9kZWZzPjxnIGlkPSJhIi8+PGcgaWQ9ImIiPjxnIGlkPSJjIj48Zz48cGF0aCBjbGFzcz0iZSIgZD0iTTE5Ljk2LC44MmgwYy0xLjY2LC42LTMuMjMsMS42LTQuNDQsMi44NmgwYy0uOTYtMS4yMy0yLjQyLTIuMi00LjA0LTIuODRoMEM2LjA2LTEuNjYtMS43NywxLjU4LC4zNiw5LjR2LjAzYy41NiwxLjc4LDEuODQsNC4yOCw0LjE3LDZ2MGgwYzMuMTksMi4zMywxMC4zMiw4LjksMTEuMDgsMTEuODNoMGMuODEtMy4yNyw2LjcyLTcuMjgsMTEuMDctMTEuNTZoMGMyLjA0LTIsMy43My00LjA4LDQuMzYtNi4yMUMzMi44MSwyLjQ3LDI2LjAzLTEuOTEsMTkuOTYsLjgyWiIvPjxwYXRoIGNsYXNzPSJkIiBkPSJNMTkuOTcsLjgyYy0xLjY3LC42LTMuMjMsMS42LTQuNDUsMi44Ni0uOTYtMS4yMi0yLjQxLTIuMi00LjA0LTIuODNDNi4wNS0xLjY3LTEuNzcsMS41OCwuMzYsOS40YzAsLjAxLDAsLjAyLDAsLjAyLC41NywxLjc4LDEuODUsNC4yOCw0LjE4LDYuMDEsMS41OSwxLjE3LDQuMTgsMy4zOSw2LjQ2LDUuNjksMi4yNywyLjMsNC4yNSw0LjY4LDQuNjMsNi4xNCwuNC0xLjY0LDIuMDgtMy40Niw0LjItNS40LDIuMTMtMS45NSw0LjctNC4wMiw2Ljg3LTYuMTYsMi4wNi0yLjAxLDMuNzMtNC4wOCw0LjM3LTYuMkMzMi44MSwyLjQ3LDI2LjA0LTEuOTEsMTkuOTcsLjgyWm0tLjMsMS41MmMuMTMsLjEsMS45NCwxLjg3LDMuMjIsNi44NS0uNjgsMS4wOC0yLjA2LDMuMTItMi43Niw0LjE1LDEuMzUtMi40Mi0zLjktOC42Ni0zLjktOC42NiwxLTEuMDUsMi4wNy0xLjgzLDMuNDQtMi4zM1ptLTcuNzcsLjA3YzEuMjksLjUyLDIuMTgsMS4xOSwyLjk0LDIuMTgsMCwwLTQuODQsNS4xNS00Ljg5LDcuNDItLjY3LTEuMDctMS4wOS0xLjUyLTEuNzEtMi43NiwuNTEtMS43NCwxLjk3LTUuNTUsMy42Ny02Ljg0Wm0tMS45Ni0uOTJjLS4zLC4xMi0yLjMsMS4wMS01LjQsMy4zNkMxLjc0LDYuOTksMS4zMiw3LjUsMS4yNCw3Ljc5LC40MiwyLjI3LDYuMjcsMCw5Ljk0LDEuNVpNMS44NCw5LjY5Yy4wOS0uMywuNTctMS44NCwzLjQzLTQsMy4yNy0yLjUsNS41MS0zLjU3LDUuNTktMy42LTEuODEsMS4zNy0zLjAzLDQuOTMtMy41OCw2Ljc5LS40MSwxLjA1LTEuNTgsMi43Mi0yLjE0LDUuMzYtMS45My0xLjQ0LTIuODItMy4wNi0zLjMtNC41NFptMTMuMTEsMTQuOTFjLS42MS0yLjQzLTguOTUtOS41MS04Ljk1LTkuNTEsLjU4LTIuNzIsMS4zLTMuMTQsMS43MS00LjM0LDIuNjEsNC43Nyw3LjEyLDkuNjgsNy4yNCwxMy44NFptLTQuMzQtMTEuMzVjLjA1LTIuMzYsNC45Mi03Ljg0LDQuOTItNy44NCwxLjc0LDIuNzUsMi42OSw0LjAyLDMuMyw1LjI5LDIuMjcsNC43OC0xLjYyLDQuMzctMi45NywxMi43LTEuMDItMy41Ny0zLjEyLTYuMTgtNS4yNC0xMC4xNVptNS45OCwxMS4xMWMxLjUyLTcuNTcsNC4yNy05Ljk3LDYuODItMTQuMjcsMS4wMywxLjcyLDEuNCwyLjk5LDEuODgsNS4zLTMuNTcsMy41NS04LjA1LDYuMjYtOC43LDguOTdabTkuNTctOS43N2MtLjQ3LTIuMzEtMS4wOC0zLjkxLTIuMTEtNS42NC0xLjItNC42NS0zLjA0LTYuNC0zLjM3LTYuNjgsMy4zNywxLjk1LDcuNzksNC4xMyw5LjA3LDcuMTctLjUyLDEuNzYtMS45MSwzLjQ5LTMuNTksNS4xNVptMy45Ni02LjQyYy0xLjI2LTIuOTktNS40OS00LjcxLTguODItNi42NCw0LjYyLTEuOTgsOS41NCwyLjA3LDguODIsNi42NFoiLz48cGF0aCBjbGFzcz0iZCIgZD0iTTE1LjMyLDYuMjRjMCwxLjM3LS44NywyLjY1LTEuMDYsMy4wMS0zLjIyLDQuNDgtLjYsNy4xMiwxLjA1LDExLjE5LDUuMDctOC44MSwyLjMxLTYuNTQsMC0xNC4yWm0uMDgsNy40OWMtLjQ4LC45Mi0uNjksMi4xNi0uNjYsMy4zNy0uOTMtMS45My0xLjczLTMuNTEtLjA1LTUuODgsLjEzLS4yNCwuNjktMS4wNywuNjktMS45NiwxLjM5LDQuNjEsMi45OCwzLjc3LC41OCw4LjE3LC4xMS0xLjM1LS4wOC0yLjc2LS41Ni0zLjdaIi8+PC9nPjwvZz48L2c+PC9zdmc+
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addStyle
// @grant        GM_download
// @grant        GM_openInTab
// @grant        unsafeWindow
// @run-at       document-start
// @sandbox      raw
// @inject-into  page
// @noframes
// ==/UserScript==

/*
  Changelog

  1.26.0 — 2026-12-03
    • Translate captions, posts, quotes and comments through X; use Shift+T on the selected post.
    • Show nested reply breadcrumbs and pin the current thread's post, with selection and scroll restored on Back.
    • Show selected positions in browsing counters and label the first visible post of each loaded page.
    • Keep group indicators in their usual position and place page labels below them when both are present.
    • Unify profile, feed and comment menus with keyboard navigation and consistent focus handling.
    • Keep dropdowns open during pointer focus changes so option clicks apply reliably.
    • Share media viewer controls; fix comment media sizing and add wheel zoom, navigation and playback progress.
    • Synchronize comment player sound, restore attachment focus and clarify inactive feed controls.
    • Use consistent post links: click for a background tab, Ctrl/Cmd-click or middle-click to switch to it.

  1.25.1 — 2026-12-01
    • Keep comment query flags separate from post-reading flags to prevent first-open HTTP 422 errors.
    • Include redacted comment request, pagination and failure events in Help diagnostics.

  1.25.0 — 2026-11-28
    • Browse comments inside Gallery with a pinned original post, reply navigation, sorting and pagination.
    • View comment media, zoom photos, play videos, like replies, copy links and download attachments.
    • Use P to open the selected post or comment in an active tab, O for a background tab and R for replies.
    • Ctrl/Cmd-click or middle-click a comment button to open and switch to its X tab.

  1.24.0 — 2026-11-28
    • Show Gallery after refreshing Media when X replaces its link with a Videos or Photos menu.
    • Restore the Gallery tab during busy page loads, late tab hydration and history navigation.
    • Keep Russian interface wording informal and conversational.
    • Show a slim video progress bar along the bottom of the viewer.
    • Explain profile loading pauses after pages without new media; Load more continues browsing.
    • Explain empty Media history and offer an explicit restart with Posts to try deeper history.
    • Include redacted profile pagination, cursor progress and request failures in diagnostics.

  1.23.0 — 2026-11-28
    • Seek the active grid or viewer video by ten seconds with Ctrl+Left / Ctrl+Right.
    • Resume the grid video's playback position when opening it in the viewer.
    • Place the viewer's collapsed-drawer like control beside the drawer toggle on the right.

  1.22.1 — 2026-11-28
    • Capture feed requests from the page window so switching feeds retains native POST parameters.
    • Pause native X videos while Gallery is open, including autoplay during feed discovery.
    • Recognize Relay's HomeLatestTimelineQuery as Following during capture and late-start recovery.
    • Recover Home feeds when an already-selected native tab does not issue a fresh request.
    • Retry unacknowledged Home tab selections and report bounded native reactivation attempts.

  1.22.0 — 2026-11-28
    • Stitch a photo-only post into one horizontal PNG from its first displayed attachment's badge.
      View, zoom, copy or save the result; groups containing videos or GIFs have no stitch action.

  1.21.8 — 2026-11-28
    • Retry unacknowledged artist-feed menu actions within the existing discovery timeout.
    • Report redacted native-control states and activation attempts in feed diagnostics.

  1.21.7 — 2026-11-28
    • Discover artist feeds through the new Posts → All menu as well as legacy profile tabs.
    • Match Relay feed requests by screen name while preserving profile and viewer isolation.
    • Wait for native profile controls to mount instead of failing immediately.

  1.21.6 — 2026-11-28
    • Show quoted media at full width with its original aspect ratio and sharper images.
    • Play quoted videos and GIFs on hover or selection, with seeking and shared sound controls.

  1.21.5 — 2026-11-28
    • Isolate saved progress and like state by signed-in viewer, including delegated accounts.
    • Close stale galleries and discard pending reads and writes when the session changes.
    • Ignore older checkpoints without viewer ownership.

  1.21.4 — 2026-11-28
    • Use X Gallery Mode consistently across project descriptions and publishing instructions.
    • Keep the About dialog focused on the project repository and issue tracker.

  1.21.3 — 2026-11-28
    • Move diagnostics into keyboard help and make both help actions keyboard accessible.
    • Allowlist diagnostic fields, schema keys, type names and operations; remove request URLs,
      dynamic object keys, arbitrary stack names, account identifiers and all request/post values.

  1.21.2 — 2026-11-28
    • Complete the English/Russian UI audit: localize error messages, feed operation labels,
      compact counts and date tooltips; correct source descriptions and companion metadata.
    • Package the current regression suite, localization checks, release checks and publishing docs.

  1.21.1 — 2026-11-28
    • Carry the gallery's recent post IDs into Home pagination instead of clearing seenTweetIds on
      every page. Keep the request bounded and reset it when refreshing or switching feeds.
    • Pause repeated cursors and sustained low-yield pages with explicit Continue/Refresh controls,
      preserving loaded cards. Count visible additions so filtered pages cannot cause endless loading.
    • Diagnose repeated posts, visible additions, cursor progress, and unresolved repost schemas
      without logging post IDs, text, cursor values or credentials.

  1.21.0 — 2026-11-28
    • Press Shift+C in the grid or viewer to copy the selected post's URL, with success/error feedback.
    • Choose a custom copied-link domain from the toolbar's link settings; remember it across sessions.
      Copy a clean HTTPS post link without media suffixes or tracking parameters.

  1.20.1 — 2026-11-28
    • Collapsing a post with its index badge starts at the first visible attachment and selects it.
    • Press C in the grid or viewer to open the current post's comments in an active new tab.

  1.20.0 — 2026-11-28
    • Keep an interactive like/count control visible over media while the viewer drawer is collapsed.
    • Collapse viewer post/quote text only beyond 75% of viewport height; expand grid captions on
      hover or keyboard focus with animation, up to half the card height, without reflowing the grid.
    • Open comment counters in an active new tab. Close on empty viewer-space taps at any zoom,
      while preserving image clicks and suppressing clicks produced by pan/pinch gestures.
    • Show author avatars on Home-feed cards, with both accounts and a repost badge for reposts.
    • Copy the selected photo at its original resolution with Ctrl/Cmd+C from either grid or viewer.

  1.19.1 — 2026-11-27
    • Show the current attachment's position within its post beside the viewer's overall item counter.
      Keep the post's full group numbering when grid groups are collapsed or attachments are filtered.

  1.19.0 — 2026-11-27
    • Parse the Relay feed format shown in diagnostics: nested content, snake-case cursors, details,
      media_entities2 and quoted_tweet_results, alongside existing GraphQL/REST timelines.
    • Add an artist Feed source using X's native UserTweets request, including text-only posts and
      repost attribution while keeping likes/downloads attached to the original post.
    • Keep artist-feed checkpoints separate from media-gallery progress and preserve native order.
    • Toggle the viewer's content drawer with I or an outside >> / << handle; remember the preference.

  1.18.2 — 2026-11-27
    • Recover named home-feed GET requests from Resource Timing when X loaded them before the
      userscript observer, preserving live query parameters without extra discovery requests.
    • Keep recovery separate for For you / Following, discard old-account and rejected templates,
      and report missing request parameters instead of silently depending on native scrolling.

  1.18.1 — 2026-11-27
    • Add bounded, redacted home-feed diagnostics: request names/status, response schemas, parser rejection,
      template discovery and rendering counts. Copy the report from the Home toolbar or error state.
    • Observe unrecognized read operations without replaying them, and associate named home requests
      before tabs mount. Stop discovery on a rejected home response and limit background scrolling to two attempts.

  1.18.0 — 2026-11-27
    • Render author, full note text and quoted posts in a responsive viewer panel. Long post and quote
      texts collapse independently by default; unavailable quotes keep an explicit placeholder.
    • Add quote indicators, one-line grid captions and a Text / T toggle. Tap an attachment's index badge
      to collapse or expand that post's media without changing the global grouping preference.
    • Include text-only posts in Home, with full post/quote previews capped by half the viewport or the
      surrounding row height, whichever is larger. Keep text cards navigable and likeable.

  1.17.0 — 2026-11-27
    • Add Gallery on Home with For you / Following switches and Refresh. Home feeds always start fresh;
      artist checkpoints remain separate and unchanged. Preserve native feed order and include reposted media.
    • Observe home reads from document start and learn each feed's current request from X itself, keeping its query, features and feed options
      in memory only. Support GraphQL and REST timeline responses, pagination, ads and stale-request guards.
    • Show the post author in home cards and the viewer. Keep likes, shortcuts, zoom and video controls.

  1.16.0 — 2026-11-27
    • Save the current page, item and reading position separately for each artist across tabs and sessions.
      Restore only that page from cached metadata, then continue with its next cursor; never replay earlier pages.
    • Restore the account's timeline/filter choices and viewer state. Save after navigation/scrolling and on exit.
    • Add a page indicator and Start from beginning button that clears only the current artist's checkpoint.

  1.15.1 — 2026-11-27
    • Cache navigation indexes and viewport geometry so moving between cards does not scan the
      full gallery or measure every scroll target after changing selection.
    • Swap collapsed attachments inside their existing slots without relaying out the gallery.
    • Skip rendering off-screen card contents and keep gallery-only mutations out of profile-tab discovery.

  1.15.0 — 2026-11-27
    • Show comment counts from the timeline's existing reply_count in cards and the viewer;
      omit unavailable counts and make no additional requests for them.
    • Leave 80 px plus the device safe area below items scrolled into view, including the last row.
    • Lightly blur cached photo thumbnails and video posters while the full media loads.
      Clear the blur on success or failure and ignore loads from previously viewed items.

  1.14.2 — 2026-11-27
    • Increase row and column spacing to 10 px and strengthen the rounded post-group borders.
    • Draw the selected card's 4 px accent border above images and videos, with light/dark
      contrast edges. Keep selection below the sticky toolbar and transparent to pointer input.

  1.14.1 — 2026-11-27
    • Start video/GIF previews when navigating or focusing grid items, including collapsed slides.
      Stop the previous preview when moving away, reuse it when staying on the same item, and
      ignore hover changes caused by scrolling until the pointer actually moves.

  1.14.0 — 2026-11-27
    • Add translucent rounded outlines around media belonging to the same post. Borders follow
      adjacent cards across rows and masonry steps; separate sections share a stable color.
    • Highlight the complete post outline on pointer/keyboard selection. Rebuild outlines after
      resizing, filtering, loading more media or changing collapsed attachments without moving cards.

  1.13.0 — 2026-11-24
    • Keyboard controls in the grid and viewer: L likes/unlikes, arrows or J/K navigate, Enter opens,
      Home/End jump to the first/last loaded item, D downloads, O opens the post, and ? shows help.
      Physical letter keys work with non-English layouts; typing and held action keys are protected.
    • Viewer navigation scrolls and selects the corresponding grid card, including collapsed media.
      Closing the viewer restores focus there for continued keyboard navigation.
    • Show a short success toast only after X confirms a like/unlike; preserve error feedback.

  1.12.3 — 2026-11-24
    • Reuse X's transaction-header middleware and its cached signer instead of initializing the
      low-level signer again after the page's loading-animation nodes have been removed.
    • Missing, broken or stalled optional signing can no longer prevent the actual API request.
      Keep the existing hover cache, rate-limit backoff and single-attempt mutations.

  1.12.2 — 2026-11-24
    • Allow clicks using known liked state even when an optional hover lookup fails. Ignore stale
      lookups after a click; verify uncertain state after failed writes before another mutation.
    • Coalesce pan/pinch updates into animation frames, cache viewport geometry, and avoid redundant
      layout/control updates during dragging.

  1.12.1 — 2026-11-24
    • Fix likes for the new X frontend: api.x.com endpoints, current mutation names, camelCase variables,
      Relay query discovery and fresh transaction headers generated by X's own current module.
    • Read existing likes from both legacy responses and the new perspective/counts fields.

  1.12.0 — 2026-11-24
    • Zoom photos, GIFs and videos in the lightbox with the wheel, pinch, +/- or the zoom buttons.
    • Drag to pan, double-click to zoom/reset, and press 0 or the percentage to fit the viewport.
      Arrows and Shift+wheel navigate; each new item resets the view. Zooming a photo loads its original.

  1.11.0 — 2026-11-24
    • Like and unlike posts from grid cards and the lightbox, with synchronized counts and filled hearts.
    • Preserve timeline liked state; refresh on hover/focus or before clicking, with a two-minute cache,
      debounced hovers, serialized lookups and shared rate-limit backoff. No bulk state requests.

  1.10.2 — 2026-11-24
    • Restore the Gallery tab on profiles using the new X web layout.

  1.10.0 — 2026-11-24
    • Copy the full-size photo from the lightbox with Ctrl+C (Command+C on Mac) or the Copy button.

  1.9.0 — 2026-09-18
    • "Replies" menu in the header: "Show all" (default), "Own threads only" — replies addressed to other
      people leave the grid while the author's replies under their own posts stay — and "Hide all".
      The mode persists and switches without reloading the feed.
    • A reply is recognised by in_reply_to_status_id_str, with conversation_id_str as a fallback should X
      stop sending the field; the addressee comes from in_reply_to_user_id_str. Only the Media source
      carries replies to other people, Posts never returns them, but replies to one's own posts appear
      in both.

  1.8.2 — 2026-09-09
    • New logo: the heart mark as an embedded SVG, used for the script icon, the About button and the About
      dialog. Much smaller than the previous PNGs. The About button grew from 36 to 54 px; the API panel moved
      left to make room.
    • The header carries "@license Copyright ImoutoChan": all rights reserved, installing and using the
      script is allowed. Greasy Fork shows the line on the script page.

  1.8.1 — 2026-09-06
    • The About dialog no longer lists a license line.

  1.8.0 — 2026-09-06
    • Round logo button in the bottom-right corner, next to the API panel, with an "About this extension"
      tooltip. It opens a centred About dialog: version, date of the last update, license and links to the
      GitHub repository and its issues. The logo is embedded and also serves as the script icon.

  1.7.1 — 2026-09-06
    • Update and download URLs point at the GitHub repository (ImoutoChan/ImoutoXGalleryMode), so
      userscript managers pick up new versions on their own; homepage and support URLs added.

  1.7.0 — 2026-09-06
    • Header tools follow the profile name and wrap onto further lines only when they run out of room,
      so the first line is no longer left empty on the right.
    • The Sound pill opens a volume popover: a slider, a mute button and the level in per cent. The level
      applies to hover previews and to the lightbox player and is remembered; changes made in the player
      itself are picked up too.
    • "Search image" button on every card and in the lightbox: a reverse image search on IQDB opens in a
      background tab (GM_openInTab; a regular new tab when it is unavailable).
    • The lightbox shows the photo at once, using the variant already loaded for the grid, and swaps in
      the large one when it arrives instead of keeping the previous photo on screen.
    • Spinner in the lightbox while a sharper photo or a video is still loading (it only appears when the
      wait is noticeable, so cached images never blink).
    • Downloads are guaranteed to take the original: name=orig in the original format for photos and the
      highest-bitrate mp4 for videos and GIFs; resized variants are never used.

  1.6.0 — 2026-09-06
    • The header wraps its tools onto a second line when they do not fit in one.
    • Sound toggle in the header (off by default) applies to hover previews and to the lightbox player;
      muting or unmuting in the player itself is remembered.
    • Progress bar under a playing preview: click or drag it to seek.
    • Cards carrying the data-xg-hide attribute are excluded from the layout — an extension point for
      companion scripts (used by the "Hide saved" button of the local file check).

  1.5.2 — 2026-09-06
    • DOM markers on the gallery and download URLs on cards for the separate local file check extension.

  1.5.1 — 2026-09-06
    • Translucent play badge centred on videos and GIFs; it fades out once the preview starts.

  1.5.0 — 2026-09-06
    • Multiple media per post: separate cards, a carousel for vertical sets, or a carousel for every set.
      Switching does not reload the feed; every attachment stays reachable in the card and the lightbox.

  1.4.1 — 2026-09-06
    • The source is chosen through a menu styled like the rest of the gallery controls.
    • The API panel is collapsed by default; its header shows remaining / limit of requests.

  1.4.0 — 2026-09-06
    • Source selector: Auto (original behaviour), Media or Posts. An explicit choice never switches the
      source automatically. Media supports chronological order only.

  1.3.4 — 2026-09-06
    • Restored the original Most recent source selection: an empty first UserMedia page switches to
      UserOriginalsTimeline right away, whether or not a cursor is present.

  1.3.3 — 2026-09-06
    • A panel in the bottom-right corner shows the status and rate-limit headers of the last API response.

  1.3.2 — 2026-09-06
    • An empty page with a fresh cursor no longer ends loading or switches the source.
    • A missing timeline structure and GraphQL errors are shown as an error with a retry button.
    • Video previews start again after the lightbox is closed.

  1.3.1 — 2026-09-06
    • Videos and GIFs autoplay muted while the card is hovered; leaving the card stops playback and
      brings the poster back.

  1.3.0 — 2026-09-06
    • Videos and GIFs in the gallery: the grid shows a poster with a ▶ badge and the duration (or "GIF"),
      the lightbox has a player (GIFs loop silently), downloads take the best-bitrate mp4.
    • "Videos" toggle in the header (on by default) hides or shows videos and GIFs.
    • "Most recent" now uses UserMedia (photos + videos) instead of UserPhotoTimeline; the fallback to the
      chronological UserOriginalsTimeline for sensitive accounts is kept.
    • Duplicates are only searched among media of the same kind: a video poster is never folded into a
      photo of the same frame.
    • Counters in the header and in month headers say "media" instead of "photos".

  1.2.2 — 2026-09-06
    • Download file names now include the post date: <handle>_<YYYYMMDD>_<post id>_<photo index>.<ext>,
      e.g. Annu_art__20260819_2096226125081104526_1.jpg. The date is local, as shown in the gallery.

  1.2.1 — 2026-09-06
    • Fix: X returns an empty photo timeline for age-restricted (sensitive) accounts, so "Most recent"
      showed "No photos yet". An empty first page now falls back to the chronological
      UserOriginalsTimeline automatically (the same source "Popular" uses).

  1.2.0 — 2026-09-06
    • Two layouts with a header switch: "masonry" and "aligned rows" — every card in a row shares the
      height of the tallest one (capped at 1.5 × column width) and images fit inside.
    • "Group by month" toggle: month separators from newest to oldest, the current sort order inside a
      month. The lightbox follows the on-screen order.
    • Fix: display:flex overrode the hidden attribute — stale month headers and hidden duplicates stayed
      painted on top of cards.
    • The columns icon is now "bars"; toggle labels collapse to icons on windows narrower than 1280px.

  1.1.0 — 2026-09-06
    • Mouse wheel / touchpad flips photos in the lightbox (one notch = one photo, touchpad inertia is
      swallowed); the grid underneath does not scroll.

  1.0.0 — 2026-09-05
    • "Gallery" tab on profiles (a clone of the native tab), full-screen gallery across the whole window.
    • Uncropped masonry, any number of columns (1…∞), image quality picked for the column width and DPR.
    • Under each photo: likes, date, download original, open post; lightbox with arrows and stats.
    • Duplicate hiding (dHash + thumbnail correlation + media key); reposts are never shown.
    • Sort orders "Popular" (server-side, UserOriginalsTimeline + sortByMostLiked) and "Most recent"
      (UserPhotoTimeline); "Popular" by default.
    • Palette taken from the X theme (Lights out / Dim / Default + accent), en/ru interface, settings persist.
    • queryIds are read from X's main bundle with a cache and fallbacks; 429 rate limits are handled.
*/

(() => {
  'use strict';

  /* ═══════════════════════════════════════════════════════════════════════
     Constants
     ═══════════════════════════════════════════════════════════════════════ */

  const BEARER = 'AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA';

  // Fallback query ids (verified 2026-09). The live ids are re-read from X's main bundle, see QueryIds.
  const DEFAULT_QUERY_IDS = {
    UserByScreenName: 'Gb-d6r0vxPOADdG62OEBpQ',
    UserMedia: 'VyudDWQnr9vJNw7GasFz2g',
    UserOriginalsTimeline: 'F3G579cN5xm0xa_j76q08Q',
  };

  const LIKE_OPERATIONS = ['TweetResultByRestId', 'FavoriteTweet', 'UnfavoriteTweet', 'likeButtonControlUnfavoriteMutation'];

  const TIMELINE_FEATURES = {
    rweb_video_screen_enabled: false, rweb_cashtags_enabled: true,
    profile_label_improvements_pcf_label_in_post_enabled: true, responsive_web_profile_redirect_enabled: true,
    rweb_tipjar_consumption_enabled: false, verified_phone_label_enabled: false,
    creator_subscriptions_tweet_preview_api_enabled: true, responsive_web_graphql_timeline_navigation_enabled: true,
    premium_content_api_read_enabled: false, communities_web_enable_tweet_community_results_fetch: true,
    c9s_tweet_anatomy_moderator_badge_enabled: true, responsive_web_grok_analyze_button_fetch_trends_enabled: false,
    responsive_web_grok_analyze_post_followups_enabled: true, rweb_cashtags_composer_attachment_enabled: true,
    responsive_web_jetfuel_frame: true, responsive_web_grok_share_attachment_enabled: true,
    responsive_web_grok_annotations_enabled: true, articles_preview_enabled: true,
    responsive_web_edit_tweet_api_enabled: true, rweb_conversational_replies_downvote_enabled: false,
    graphql_is_translatable_rweb_tweet_is_translatable_enabled: true, view_counts_everywhere_api_enabled: true,
    longform_notetweets_consumption_enabled: true, responsive_web_twitter_article_tweet_consumption_enabled: true,
    content_disclosure_indicator_enabled: true, content_disclosure_ai_generated_indicator_enabled: true,
    responsive_web_grok_show_grok_translated_post: true, responsive_web_grok_analysis_button_from_backend: true,
    post_ctas_fetch_enabled: false, freedom_of_speech_not_reach_fetch_enabled: true, standardized_nudges_misinfo: true,
    tweet_with_visibility_results_prefer_gql_limited_actions_policy_enabled: true,
    longform_notetweets_rich_text_read_enabled: true, longform_notetweets_inline_media_enabled: false,
    responsive_web_grok_image_annotation_enabled: true, responsive_web_grok_imagine_annotation_enabled: true,
    responsive_web_grok_community_note_auto_translation_is_enabled: true, responsive_web_enhance_cards_enabled: false,
  };

  const USER_FEATURES = {
    hidden_profile_subscriptions_enabled: true, profile_label_improvements_pcf_label_in_post_enabled: true,
    responsive_web_profile_redirect_enabled: true, rweb_tipjar_consumption_enabled: false,
    verified_phone_label_enabled: false, subscriptions_verification_info_is_identity_verified_enabled: true,
    subscriptions_verification_info_verified_since_enabled: true, highlights_tweets_tab_ui_enabled: true,
    responsive_web_twitter_article_notes_tab_enabled: true, subscriptions_feature_can_gift_premium: true,
    creator_subscriptions_tweet_preview_api_enabled: true, responsive_web_graphql_timeline_navigation_enabled: true,
  };

  const PAGE_SIZE = 40;
  const MAX_EMPTY_PAGES = 6;      // consecutive pages without photos before auto-loading pauses
  const GRID_GAP = 8;
  const CARD_TEXT_HEIGHT = 24;
  const META_HEIGHT = 36;
  const META_HEIGHT_COMPACT = 28;
  const NARROW_BELOW = 235;       // column width (px) below which the date is hidden
  const COMPACT_BELOW = 150;      // … below which the footer shrinks
  const TINY_BELOW = 110;         // … below which the footer buttons move to the lightbox only
  const WHEEL_STEP = 60;          // accumulated wheel delta (px) that flips one photo in the lightbox
  const WHEEL_COOLDOWN = 220;     // ms to ignore wheel inertia after a flip
  const GROUP_HEADER_H = 60;      // month header height (px) when grouping by month
  const ROW_MAX_RATIO = 1.5;      // "aligned rows": cell image height is capped at this × column width

  // Duplicate detection thresholds (see Signature).
  const DUP_MAX_DHASH = 14;       // of 64 bits
  const DUP_MIN_NCC = 0.96;       // normalized cross-correlation on a 16x16 grayscale thumbnail
  const DUP_MAX_RATIO_DIFF = 0.05;

  const SETTINGS_KEY = 'xg.settings';
  const QUERY_IDS_KEY = 'xg.queryIds';
  const DEFAULT_SETTINGS = { columns: 4, showText: true, showViewerPost: true, copyPostDomain: 'x.com', sort: 'popular', source: 'auto', multiMedia: 'all', replies: 'all', hideDuplicates: true, layout: 'masonry', groupByMonth: false, showVideos: true, sound: false, volume: 0.5 };

  // Shown in the About dialog. VERSION and UPDATED must match @version and the newest changelog entry;
  // tests/gallery.test.js fails when they drift apart.
  const VERSION = '1.26.0';
  const UPDATED = '2026-12-03';
  const REPO_URL = 'https://github.com/ImoutoChan/ImoutoXGalleryMode';
  const LOGO = 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz48c3ZnIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmlld0JveD0iMCAwIDMxLjM0IDI3LjI3Ij48ZGVmcz48c3R5bGU+LmR7ZmlsbDojZmZmO30uZXtmaWxsOiMyMzFmMjA7fTwvc3R5bGU+PC9kZWZzPjxnIGlkPSJhIi8+PGcgaWQ9ImIiPjxnIGlkPSJjIj48Zz48cGF0aCBjbGFzcz0iZSIgZD0iTTE5Ljk2LC44MmgwYy0xLjY2LC42LTMuMjMsMS42LTQuNDQsMi44NmgwYy0uOTYtMS4yMy0yLjQyLTIuMi00LjA0LTIuODRoMEM2LjA2LTEuNjYtMS43NywxLjU4LC4zNiw5LjR2LjAzYy41NiwxLjc4LDEuODQsNC4yOCw0LjE3LDZ2MGgwYzMuMTksMi4zMywxMC4zMiw4LjksMTEuMDgsMTEuODNoMGMuODEtMy4yNyw2LjcyLTcuMjgsMTEuMDctMTEuNTZoMGMyLjA0LTIsMy43My00LjA4LDQuMzYtNi4yMUMzMi44MSwyLjQ3LDI2LjAzLTEuOTEsMTkuOTYsLjgyWiIvPjxwYXRoIGNsYXNzPSJkIiBkPSJNMTkuOTcsLjgyYy0xLjY3LC42LTMuMjMsMS42LTQuNDUsMi44Ni0uOTYtMS4yMi0yLjQxLTIuMi00LjA0LTIuODNDNi4wNS0xLjY3LTEuNzcsMS41OCwuMzYsOS40YzAsLjAxLDAsLjAyLDAsLjAyLC41NywxLjc4LDEuODUsNC4yOCw0LjE4LDYuMDEsMS41OSwxLjE3LDQuMTgsMy4zOSw2LjQ2LDUuNjksMi4yNywyLjMsNC4yNSw0LjY4LDQuNjMsNi4xNCwuNC0xLjY0LDIuMDgtMy40Niw0LjItNS40LDIuMTMtMS45NSw0LjctNC4wMiw2Ljg3LTYuMTYsMi4wNi0yLjAxLDMuNzMtNC4wOCw0LjM3LTYuMkMzMi44MSwyLjQ3LDI2LjA0LTEuOTEsMTkuOTcsLjgyWm0tLjMsMS41MmMuMTMsLjEsMS45NCwxLjg3LDMuMjIsNi44NS0uNjgsMS4wOC0yLjA2LDMuMTItMi43Niw0LjE1LDEuMzUtMi40Mi0zLjktOC42Ni0zLjktOC42NiwxLTEuMDUsMi4wNy0xLjgzLDMuNDQtMi4zM1ptLTcuNzcsLjA3YzEuMjksLjUyLDIuMTgsMS4xOSwyLjk0LDIuMTgsMCwwLTQuODQsNS4xNS00Ljg5LDcuNDItLjY3LTEuMDctMS4wOS0xLjUyLTEuNzEtMi43NiwuNTEtMS43NCwxLjk3LTUuNTUsMy42Ny02Ljg0Wm0tMS45Ni0uOTJjLS4zLC4xMi0yLjMsMS4wMS01LjQsMy4zNkMxLjc0LDYuOTksMS4zMiw3LjUsMS4yNCw3Ljc5LC40MiwyLjI3LDYuMjcsMCw5Ljk0LDEuNVpNMS44NCw5LjY5Yy4wOS0uMywuNTctMS44NCwzLjQzLTQsMy4yNy0yLjUsNS41MS0zLjU3LDUuNTktMy42LTEuODEsMS4zNy0zLjAzLDQuOTMtMy41OCw2Ljc5LS40MSwxLjA1LTEuNTgsMi43Mi0yLjE0LDUuMzYtMS45My0xLjQ0LTIuODItMy4wNi0zLjMtNC41NFptMTMuMTEsMTQuOTFjLS42MS0yLjQzLTguOTUtOS41MS04Ljk1LTkuNTEsLjU4LTIuNzIsMS4zLTMuMTQsMS43MS00LjM0LDIuNjEsNC43Nyw3LjEyLDkuNjgsNy4yNCwxMy44NFptLTQuMzQtMTEuMzVjLjA1LTIuMzYsNC45Mi03Ljg0LDQuOTItNy44NCwxLjc0LDIuNzUsMi42OSw0LjAyLDMuMyw1LjI5LDIuMjcsNC43OC0xLjYyLDQuMzctMi45NywxMi43LTEuMDItMy41Ny0zLjEyLTYuMTgtNS4yNC0xMC4xNVptNS45OCwxMS4xMWMxLjUyLTcuNTcsNC4yNy05Ljk3LDYuODItMTQuMjcsMS4wMywxLjcyLDEuNCwyLjk5LDEuODgsNS4zLTMuNTcsMy41NS04LjA1LDYuMjYtOC43LDguOTdabTkuNTctOS43N2MtLjQ3LTIuMzEtMS4wOC0zLjkxLTIuMTEtNS42NC0xLjItNC42NS0zLjA0LTYuNC0zLjM3LTYuNjgsMy4zNywxLjk1LDcuNzksNC4xMyw5LjA3LDcuMTctLjUyLDEuNzYtMS45MSwzLjQ5LTMuNTksNS4xNVptMy45Ni02LjQyYy0xLjI2LTIuOTktNS40OS00LjcxLTguODItNi42NCw0LjYyLTEuOTgsOS41NCwyLjA3LDguODIsNi42NFoiLz48cGF0aCBjbGFzcz0iZCIgZD0iTTE1LjMyLDYuMjRjMCwxLjM3LS44NywyLjY1LTEuMDYsMy4wMS0zLjIyLDQuNDgtLjYsNy4xMiwxLjA1LDExLjE5LDUuMDctOC44MSwyLjMxLTYuNTQsMC0xNC4yWm0uMDgsNy40OWMtLjQ4LC45Mi0uNjksMi4xNi0uNjYsMy4zNy0uOTMtMS45My0xLjczLTMuNTEtLjA1LTUuODgsLjEzLS4yNCwuNjktMS4wNywuNjktMS45NiwxLjM5LDQuNjEsMi45OCwzLjc3LC41OCw4LjE3LC4xMS0xLjM1LS4wOC0yLjc2LS41Ni0zLjdaIi8+PC9nPjwvZz48L2c+PC9zdmc+';

  /* ═══════════════════════════════════════════════════════════════════════
     i18n
     ═══════════════════════════════════════════════════════════════════════ */

  const LANG = (document.documentElement?.lang || (document.cookie.match(/(?:^|;\s*)lang=([a-z]{2})/i) || [])[1] || navigator.language || 'en').slice(0, 2).toLowerCase();
  const STRINGS = {
    en: {
      translate: 'Translate', showOriginal: 'Show original', translating: 'Translating…', translatedByX: 'Translated by X',
      translationFailed: 'Could not translate this post.', translationRetry: 'Retry translation',
      shortcutTranslate: 'Translate selected post / show original', translationWait: 'Translation is limited. Try again in',
      originalPost: 'Original post', threadDepth: 'Reply depth', conversationPath: 'Conversation path',
      selectedPosition: 'Selected / loaded', noSelection: 'No selection',
      viewComments: 'View comments', commentsClickHint: 'View comments (R) · Ctrl/Cmd-click or middle-click: open and switch to X',
      openPostForeground: 'Open post and switch to tab', commentSort: 'Sort comments', commentRelevant: 'Most relevant',
      openPostHint: 'Open post in background · Ctrl/Cmd-click or middle-click to switch to its tab',
      commentNavigation: '↑ / ↓ or K / J: select · Enter / R: replies · P: open and switch · O: background tab · Esc: back',
      commentRepliesTo: 'Replies to', commentMoreReplies: 'Load more replies in thread',
      commentSomeUnavailable: 'Some posts are unavailable.', commentsEmpty: 'No replies to show.',
      commentsUnavailable: 'Could not read this conversation. Open the post in X or try again.',
      commentWait: 'X limited these requests. Retry available in', commentRefresh: 'Refresh comments',
      commentRateLimited: 'X limited these requests. You can retry now.', commentSparse: 'This page added no new replies. Choose Load more to continue.',
      mediaUnavailable: 'Could not load this media. Open the post in X to view it.',
      copyDiagnostics: 'Copy diagnostics', diagnosticsHint: 'Copy technical loading diagnostics. Account details, post content, URLs and credentials are excluded.',
      diagnosticsCopied: 'Diagnostics copied', diagnosticsDownloaded: 'Diagnostics downloaded',
      homePayloadUnsupported: 'X returned a feed response this version cannot read. Open ? → Copy diagnostics and send the report.',
      homeRequestUnreadable: 'Could not capture the feed request format. Open ? → Copy diagnostics and send the report.',
      homeRequestMissing: 'A native feed request was found, but its recorded URL has no request parameters. Open ? → Copy diagnostics and send the report.',
      items: 'items', text: 'Text', textToggle: 'Show card captions (T)', quote: 'Quoted post', quoteUnavailable: 'Quoted post unavailable',
      showMore: 'Show more', showLess: 'Show less', collapsePost: 'Collapse this post’s media', expandPost: 'Expand this post’s media',
      stitch: 'Stitch all photos', stitching: 'Stitching photos…', stitched: 'Stitched photos', stitchFailed: 'Could not stitch photos. Please try again.',
      textPost: 'Text post',
      home: 'Home', forYou: 'For you', following: 'Following', refresh: 'Refresh feed',
      homeHint: 'Posts from this feed, in feed order. Reading progress is not saved.',
      feedSparse: 'Recent pages added very few visible items. Automatic loading is paused.',
      profileSparse: 'Recent pages added no new media. Loading is paused; choose Load more to check older posts.',
      mediaHistoryLimited: 'X returned no posts from Media. This source can stop before the profile\'s media count. Try Posts for more history; some replies may be missing.',
      restartWithPosts: 'Restart with Posts',
      videoProgress: 'Video progress',
      feedRepeating: 'This feed is repeating pages. Automatic loading is paused.',
      homeUnavailable: 'Could not read this feed. Close the gallery, open that feed in X, scroll once, then try Gallery again.',
      tab: 'Gallery', photos: 'media', posts: 'posts', videos: 'Videos', popular: 'Popular', recent: 'Most recent',
      sortBy: 'Sort by', columns: 'Columns', fewer: 'Fewer columns', more: 'More columns',
      hideDups: 'Hide duplicates', hidden: 'hidden', download: 'Download', open: 'Open post',
      copy: 'Copy', copyFull: 'Copy image at full resolution', copying: 'Copying…', copied: 'Copied', copyFailed: 'Could not copy photo',
      copyPostUrl: 'Copy post URL', postUrlCopied: 'Post URL copied', postUrlCopyFailed: 'Could not copy post URL',
      copiedLinkSettings: 'Copied link settings', copiedLinkDomain: 'Post URL domain',
      copiedLinkHint: 'Choose the domain used by Shift+C, for example x.com or fxtwitter.com.',
      invalidLinkDomain: 'Enter a domain such as fxtwitter.com, without a path or port.',
      save: 'Save', useXDomain: 'Use x.com', settingsSaved: 'Settings saved', settingsSaveFailed: 'Could not save settings',
      loading: 'Loading…', end: 'You’ve seen it all', empty: 'No photos yet', emptyFeed: 'No posts yet', retry: 'Retry',
      error: 'Something went wrong', rateLimited: 'X is rate limiting requests. Retrying in',
      networkError: 'Network request failed. Check your connection and try again.', requestTimeout: 'The request timed out. Try again.',
      requestCancelled: 'The request was cancelled.', apiRejected: 'X could not complete the request.',
      likeMissingResult: 'Post data is missing', likeWrongPost: 'The response refers to a different post', likeMissingFlag: 'Like status is missing',
      loadMore: 'Load more', back: 'Back', close: 'Close', prev: 'Previous', next: 'Next',
      zoomIn: 'Zoom in', zoomOut: 'Zoom out', zoomFit: 'Fit to window (0)',
      zoomHint: 'Wheel: zoom · Drag: pan · Double-click: zoom/reset · Shift+wheel: previous/next',
      like: 'Like', unlike: 'Unlike', checkingLike: 'Checking like status…', savingLike: 'Saving…',
      likeUnknown: 'Hover or click to check like status', likeStateFailed: 'Could not check like status',
      likeFailed: 'Could not update like', likeApiMissing: 'Like controls unavailable. Reload X and try again.',
      likeWait: 'X limited these requests. Try again in', seconds: 's',
      likedSuccess: 'Liked', unlikedSuccess: 'Like removed',
      shortcuts: 'Keyboard shortcuts', shortcutLike: 'Like / unlike', shortcutNavigate: 'Previous / next item', shortcutSeek: 'Seek video −10 / +10 seconds',
      shortcutOpen: 'Open selected item', shortcutEnds: 'First / last loaded item', shortcutZoom: 'Zoom in / out (viewer)',
      shortcutFit: 'Reset zoom (viewer)', shortcutClose: 'Close viewer / gallery',
      shortcutTarget: 'In the grid, hover or focus a card to select it. Navigating to a video starts playback. In the viewer, shortcuts act on the open item.',
      chooseItem: 'Select a card with the mouse or arrow keys first.',
      page: 'Page', progressHint: 'Your position is saved automatically for this artist across tabs and sessions.',
      startOver: 'Start from beginning', startOverHint: 'Clear this artist’s saved position and load the first page.',
      resumed: 'Resumed saved page', progressFailed: 'Could not save your reading position.',
      likes: 'Likes', comments: 'Comments', reposts: 'Reposts', views: 'Views', loginRequired: 'Log in to X to use Gallery mode.',
      noReposts: 'Profile media sources show the author’s own posts; Feed also includes reposts.',
      layoutMasonry: 'Masonry', layoutRows: 'Aligned rows', groupByMonth: 'Group by month',
      apiStatus: 'Last API response', apiWaiting: 'No responses yet', apiReceived: 'Received',
      apiLimit: 'Request limit', apiRemaining: 'Remaining', apiReset: 'Limit resets',
      apiRetry: 'Scheduled retry', apiMissing: 'Not provided',
      apiRetryAfter: 'Server retry delay', artistFeed: 'Artist feed',
      source: 'Source', sourceAuto: 'Auto', sourceMedia: 'Media', sourcePosts: 'Posts', sourceFeed: 'Feed', feedOrder: 'Native feed order, including reposts',
      reposted: 'Reposted', groupPosition: 'Item in this post', hidePostDrawer: 'Hide post drawer (I)', showPostDrawer: 'Show post drawer (I)', togglePostDrawer: 'Toggle post drawer (viewer)',
      mediaRecentOnly: 'Media source supports Most recent only',
      multiMedia: 'Multiple media per post', multiAll: 'Show all separately', multiVertical: 'Collapse vertical sets', multiCollapse: 'Collapse all',
      replies: 'Replies', repliesAll: 'Show all', repliesThreads: 'Own threads only', repliesNone: 'Hide all',
      sound: 'Sound', soundOn: 'Sound on', soundOff: 'Muted', seek: 'Seek',
      volume: 'Volume', mute: 'Mute', unmute: 'Unmute', search: 'Search image',
      searchHint: 'Reverse image search on IQDB (opens in a background tab)',
      about: 'About this extension', aboutTagline: 'Photos, videos, posts and quotes from profiles and home feeds in one full-screen gallery.',
      version: 'Version', updated: 'Updated', github: 'GitHub repository', issues: 'Report an issue',
    },
    ru: {
      translate: 'Перевести', showOriginal: 'Показать оригинал', translating: 'Перевожу…', translatedByX: 'Переведено в X',
      translationFailed: 'Не удалось перевести пост.', translationRetry: 'Повторить перевод',
      shortcutTranslate: 'Перевести выбранный пост / показать оригинал', translationWait: 'X ограничил переводы. Попробуй через',
      originalPost: 'Исходный пост', threadDepth: 'Уровень ответов', conversationPath: 'Путь обсуждения',
      selectedPosition: 'Выбрано / загружено', noSelection: 'Ничего не выбрано',
      viewComments: 'Посмотреть комментарии', commentsClickHint: 'Посмотреть комментарии (R) · Ctrl/Cmd или средняя кнопка мыши: открыть X и перейти во вкладку',
      openPostForeground: 'Открыть пост и перейти во вкладку', commentSort: 'Сортировка комментариев', commentRelevant: 'Самые интересные',
      openPostHint: 'Открыть пост в фоне · Ctrl/Cmd-клик или средняя кнопка — перейти во вкладку',
      commentNavigation: '↑ / ↓ или K / J: выбор · Enter / R: ответы · P: открыть и перейти · O: фоновая вкладка · Esc: назад',
      commentRepliesTo: 'Ответы на пост', commentMoreReplies: 'Загрузить ещё ответы в ветке',
      commentSomeUnavailable: 'Некоторые посты недоступны.', commentsEmpty: 'Пока нет ответов.',
      commentsUnavailable: 'Не удалось загрузить обсуждение. Открой пост в X или попробуй ещё раз.',
      commentWait: 'X ограничил запросы. Можно повторить через', commentRefresh: 'Обновить комментарии',
      commentRateLimited: 'X ограничил запросы. Теперь можно повторить.', commentSparse: 'На этой странице нет новых ответов. Нажми «Загрузить ещё», чтобы продолжить.',
      mediaUnavailable: 'Не удалось загрузить медиа. Открой пост в X, чтобы посмотреть его.',
      copyDiagnostics: 'Скопировать диагностику', diagnosticsHint: 'Скопировать техническую диагностику загрузки. Данные аккаунтов, содержимое постов, ссылки и данные входа исключены.',
      diagnosticsCopied: 'Диагностика скопирована', diagnosticsDownloaded: 'Диагностика скачана',
      homePayloadUnsupported: 'X вернул ленту в неподдерживаемом формате. Открой ? → Скопировать диагностику и отправь отчёт.',
      homeRequestUnreadable: 'Не удалось прочитать формат запроса ленты. Открой ? → Скопировать диагностику и отправь отчёт.',
      homeRequestMissing: 'Запрос ленты найден, но в сохранённом URL нет его параметров. Открой ? → Скопировать диагностику и отправь отчёт.',
      items: 'элементов', text: 'Текст', textToggle: 'Показывать подписи карточек (T)', quote: 'Цитируемый пост', quoteUnavailable: 'Цитируемый пост недоступен',
      showMore: 'Показать ещё', showLess: 'Свернуть', collapsePost: 'Свернуть медиа этого поста', expandPost: 'Развернуть медиа этого поста',
      stitch: 'Объединить все фото', stitching: 'Объединение фото…', stitched: 'Объединённые фото', stitchFailed: 'Не удалось объединить фото. Попробуй ещё раз.',
      textPost: 'Текстовый пост',
      home: 'Главная', forYou: 'Для тебя', following: 'Подписки', refresh: 'Обновить ленту',
      homeHint: 'Посты в порядке ленты. Позиция просмотра не сохраняется.',
      feedSparse: 'На последних страницах мало новых видимых элементов. Автозагрузка приостановлена.',
      profileSparse: 'На последних страницах нет новых медиа. Загрузка на паузе. Нажми «Загрузить ещё», чтобы поискать старые посты.',
      mediaHistoryLimited: 'X не вернул постов из «Медиа», хотя счётчик профиля может показывать больше. Попробуй «Посты», чтобы найти старые записи; там могут быть не все ответы.',
      restartWithPosts: 'Начать заново с «Постов»',
      videoProgress: 'Прогресс видео',
      feedRepeating: 'Лента повторяет страницы. Автозагрузка приостановлена.',
      homeUnavailable: 'Не удалось прочитать ленту. Закрой галерею, открой эту ленту в X, прокрути её и снова открой галерею.',
      tab: 'Галерея', photos: 'медиа', posts: 'постов', videos: 'Видео', popular: 'Популярные', recent: 'Сначала новые',
      sortBy: 'Сортировка', columns: 'Колонки', fewer: 'Меньше колонок', more: 'Больше колонок',
      hideDups: 'Скрывать дубликаты', hidden: 'скрыто', download: 'Скачать', open: 'Открыть пост',
      copy: 'Скопировать', copyFull: 'Скопировать изображение в полном разрешении', copying: 'Копирование…', copied: 'Скопировано', copyFailed: 'Не удалось скопировать фото',
      copyPostUrl: 'Скопировать ссылку на пост', postUrlCopied: 'Ссылка на пост скопирована', postUrlCopyFailed: 'Не удалось скопировать ссылку на пост',
      copiedLinkSettings: 'Настройки копирования ссылок', copiedLinkDomain: 'Домен ссылки на пост',
      copiedLinkHint: 'Выбери домен для Shift+C, например x.com или fxtwitter.com.',
      invalidLinkDomain: 'Введи домен, например fxtwitter.com, без пути и порта.',
      save: 'Сохранить', useXDomain: 'Использовать x.com', settingsSaved: 'Настройки сохранены', settingsSaveFailed: 'Не удалось сохранить настройки',
      loading: 'Загрузка…', end: 'Это всё', empty: 'Фото пока нет', emptyFeed: 'Постов пока нет', retry: 'Повторить',
      error: 'Что-то пошло не так', rateLimited: 'X ограничил частоту запросов. Повтор через',
      networkError: 'Не удалось выполнить сетевой запрос. Проверь соединение и попробуй снова.', requestTimeout: 'Время ожидания запроса истекло. Попробуй снова.',
      requestCancelled: 'Запрос отменён.', apiRejected: 'X не смог выполнить запрос.',
      likeMissingResult: 'Нет данных поста', likeWrongPost: 'В ответе указан другой пост', likeMissingFlag: 'Нет данных о лайке',
      loadMore: 'Загрузить ещё', back: 'Назад', close: 'Закрыть', prev: 'Предыдущее', next: 'Следующее',
      zoomIn: 'Приблизить', zoomOut: 'Отдалить', zoomFit: 'Вписать в окно (0)',
      zoomHint: 'Колесо: масштаб · Перетаскивание: перемещение · Двойной клик: масштаб/сброс · Shift+колесо: назад/вперёд',
      like: 'Нравится', unlike: 'Убрать лайк', checkingLike: 'Проверяем лайк…', savingLike: 'Сохраняем…',
      likeUnknown: 'Наведи или нажми, чтобы проверить лайк', likeStateFailed: 'Не удалось проверить лайк',
      likeFailed: 'Не удалось изменить лайк', likeApiMissing: 'Лайки недоступны. Перезагрузи X и попробуй снова.',
      likeWait: 'X ограничил эти запросы. Попробуй через', seconds: 'с',
      likedSuccess: 'Лайк поставлен', unlikedSuccess: 'Лайк убран',
      shortcuts: 'Горячие клавиши', shortcutLike: 'Поставить / убрать лайк', shortcutNavigate: 'Предыдущий / следующий элемент', shortcutSeek: 'Перемотать видео на −10 / +10 секунд',
      shortcutOpen: 'Открыть выбранный элемент', shortcutEnds: 'Первый / последний загруженный элемент', shortcutZoom: 'Приблизить / отдалить (просмотр)',
      shortcutFit: 'Сбросить масштаб (просмотр)', shortcutClose: 'Закрыть просмотр / галерею',
      shortcutTarget: 'В сетке наведи мышь на карточку или выбери её клавиатурой. Переход к видео запускает воспроизведение. В просмотре клавиши действуют на открытое медиа.',
      chooseItem: 'Сначала выбери карточку мышью или стрелками.',
      page: 'Страница', progressHint: 'Позиция для этого автора сохраняется между вкладками и сессиями.',
      startOver: 'С начала', startOverHint: 'Сбросить позицию для этого автора и загрузить первую страницу.',
      resumed: 'Сохранённая страница восстановлена', progressFailed: 'Не удалось сохранить позицию просмотра.',
      likes: 'Лайки', comments: 'Комментарии', reposts: 'Репосты', views: 'Просмотры', loginRequired: 'Войди в X, чтобы использовать галерею.',
      noReposts: 'Медиа-источники профиля показывают посты автора; источник «Лента» включает и репосты.',
      layoutMasonry: 'Плитка', layoutRows: 'Ровные ряды', groupByMonth: 'По месяцам',
      apiStatus: 'Последний ответ API', apiWaiting: 'Ответов пока нет', apiReceived: 'Получен',
      apiLimit: 'Лимит запросов', apiRemaining: 'Осталось', apiReset: 'Сброс лимита',
      apiRetry: 'Повтор назначен', apiMissing: 'Не передано',
      apiRetryAfter: 'Задержка перед повтором', artistFeed: 'Лента автора',
      source: 'Источник', sourceAuto: 'Авто', sourceMedia: 'Медиа', sourcePosts: 'Посты', sourceFeed: 'Лента', feedOrder: 'Порядок ленты, включая репосты',
      reposted: 'Репост', groupPosition: 'Элемент в этом посте', hidePostDrawer: 'Скрыть панель поста (I)', showPostDrawer: 'Показать панель поста (I)', togglePostDrawer: 'Панель поста (просмотр)',
      mediaRecentOnly: 'Для источника «Медиа» доступна только сортировка «Сначала новые»',
      multiMedia: 'Множество медиа в посте', multiAll: 'Показывать все отдельно', multiVertical: 'Схлопывать вертикальные', multiCollapse: 'Схлопывать все',
      replies: 'Ответы', repliesAll: 'Показывать все', repliesThreads: 'Только свои треды', repliesNone: 'Скрывать все',
      sound: 'Звук', soundOn: 'Звук включён', soundOff: 'Без звука', seek: 'Перемотка',
      volume: 'Громкость', mute: 'Выключить звук', unmute: 'Включить звук', search: 'Найти похожие',
      searchHint: 'Поиск по картинке на IQDB (откроется в фоновой вкладке)',
      about: 'Об этом расширении', aboutTagline: 'Фото, видео, посты и цитаты профилей и главной ленты в полноэкранной галерее.',
      version: 'Версия', updated: 'Обновлено', github: 'Репозиторий на GitHub', issues: 'Сообщить о проблеме',
    },
  };
  const T = STRINGS[LANG] || STRINGS.en;

  /* ═══════════════════════════════════════════════════════════════════════
     Small utilities
     ═══════════════════════════════════════════════════════════════════════ */

  // GM_* live in the userscript sandbox scope, so probe them by identifier (typeof never throws).
  /* global GM_getValue, GM_setValue, GM_addStyle, GM_download, GM_openInTab, GM_info */
  const GM = {
    getValue: typeof GM_getValue === 'function' ? GM_getValue : null,
    setValue: typeof GM_setValue === 'function' ? GM_setValue : null,
    addStyle: typeof GM_addStyle === 'function' ? GM_addStyle : null,
    download: typeof GM_download === 'function' ? GM_download : null,
    openInTab: typeof GM_openInTab === 'function' ? GM_openInTab : null,
  };

  const storage = {
    get(key, fallback) {
      try {
        const raw = GM.getValue ? GM.getValue(key) : JSON.parse(localStorage.getItem(key));
        return raw == null ? fallback : raw;
      } catch { return fallback; }
    },
    set(key, value) {
      try { GM.setValue ? GM.setValue(key, value) : localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
    },
  };

  // Credentials stay in memory; only stable viewer IDs may be used in checkpoint keys.
  const ViewerSession = {
    signature: null, session: null, onChange: null,
    current() {
      const cookie = document.cookie || '';
      const account = (cookie.match(/(?:^|;\s*)twid=([^;]+)/) || [])[1] || '';
      const csrf = (cookie.match(/(?:^|;\s*)ct0=([^;]+)/) || [])[1] || '';
      const acting = new URL(location.href).searchParams.get('actAsUserId') || '';
      const signature = JSON.stringify([account, acting, csrf]);
      if (signature !== this.signature) {
        let viewer = null;
        try {
          const id = decodeURIComponent(account).match(/^u=(\d+)$/)?.[1];
          if (id && csrf && (!acting || /^\d+$/.test(acting))) viewer = `${id}:${acting || id}`;
        } catch { /* Unknown identity must never share saved content or mutation state. */ }
        const previous = this.session;
        this.signature = signature;
        this.session = Object.freeze({ viewer });
        if (previous) this.onChange?.();
      }
      return this.session;
    },
  };

  // One page per viewer, artist and source. Unowned v1 checkpoints are never restored.
  const ReadingProgress = {
    key(userId, source = '', session = ViewerSession.current()) {
      return session.viewer ? `xg.reading.v2.${session.viewer}.${source === 'feed' ? 'feed.' : ''}${userId}` : null;
    },
    load(userId, source = '', session = ViewerSession.current()) {
      const key = this.key(userId, source, session);
      if (!key || session !== ViewerSession.current()) return null;
      const raw = storage.get(key, null);
      if (!raw || raw.version !== 2 || raw.viewer !== session.viewer || String(raw.userId) !== String(userId) || !raw.page) return null;
      const page = raw.page, feed = source === 'feed';
      if ((page.source === 'feed') !== feed || !['media', 'originals', 'feed'].includes(page.source) || !['recent', 'popular'].includes(page.sort)
        || !['auto', 'media', 'originals', 'feed'].includes(page.sourceChoice)
        || (feed && (page.sort !== 'recent' || page.sourceChoice !== 'feed')) || (!feed && page.sourceChoice === 'feed')
        || !Number.isInteger(page.number) || page.number < 1 || !Array.isArray(page.tweets)
        || !page.tweets.length || page.tweets.length > 200
        || ![page.inputCursor, page.nextCursor].every((c) => c === null || typeof c === 'string')) return null;
      const tweets = [];
      for (const tweet of page.tweets) {
        if (!tweet || typeof tweet.id !== 'string' || typeof tweet.text !== 'string'
          || !Array.isArray(tweet.media) || (!feed && !tweet.media.length) || tweet.isRetweet
          || (!feed && tweet.userId && String(tweet.userId) !== String(userId))) return null;
        const createdAt = new Date(tweet.createdAt);
        if (!Number.isFinite(createdAt.getTime()) || tweet.media.some((m) => !m || !['photo', 'video', 'gif'].includes(m.kind)
          || !(m.w > 0) || !(m.h > 0) || typeof m.base !== 'string')) return null;
        // Cached likes are not authoritative in a later session; use the normal lazy hover/click check.
        tweets.push({ ...tweet, createdAt, liked: null, media: tweet.media.map((m) => ({ ...m })) });
      }
      return { ...raw, page: { ...page, tweets } };
    },
    save(userId, record, session = ViewerSession.current()) {
      const key = this.key(userId, record.page?.source, session);
      if (!key || session !== ViewerSession.current()) return false;
      const previous = storage.get(key, null);
      // An idle/closing tab must not overwrite newer activity or a reset made in another tab.
      if (previous?.updatedAt > record.updatedAt) return true;
      try { return storage.set(key, JSON.parse(JSON.stringify({ ...record, version: 2, viewer: session.viewer }))) !== false; } catch { return false; }
    },
    clear(userId, source = '', session = ViewerSession.current()) {
      const key = this.key(userId, source, session);
      if (!key || session !== ViewerSession.current()) return false;
      return storage.set(key, { version: 2, viewer: session.viewer, userId: String(userId), updatedAt: Date.now(), cleared: true }) !== false;
    },
  };

  function normalizePostLinkDomain(value) {
    const input = String(value ?? '').trim();
    if (!input) return 'x.com';
    if (/[\\\s?#@]/.test(input)) return '';
    try {
      const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(input) ? input : `https://${input}`);
      const host = url.hostname.replace(/\.$/, '');
      if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.port
        || url.pathname !== '/' || !host.includes('.') || host.length > 253
        || !host.split('.').every(part => /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i.test(part))) return '';
      return host;
    } catch { return ''; }
  }

  const settings = Object.assign({}, DEFAULT_SETTINGS, storage.get(SETTINGS_KEY, {}));
  settings.copyPostDomain = normalizePostLinkDomain(settings.copyPostDomain) || DEFAULT_SETTINGS.copyPostDomain;
  if (!['auto', 'media', 'originals', 'feed'].includes(settings.source)) settings.source = 'auto';
  if (['media', 'feed'].includes(settings.source)) settings.sort = 'recent';
  if (!['all', 'vertical', 'collapse'].includes(settings.multiMedia)) settings.multiMedia = 'all';
  if (!['all', 'threads', 'none'].includes(settings.replies)) settings.replies = 'all';
  if (!(settings.volume >= 0 && settings.volume <= 1)) settings.volume = DEFAULT_SETTINGS.volume;
  const saveSettings = () => storage.set(SETTINGS_KEY, settings);

  const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const el = (tag, className, html) => { const e = document.createElement(tag); if (className) e.className = className; if (html != null) e.innerHTML = html; return e; };
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const decodeEntities = (() => { const ta = document.createElement('textarea'); return (s) => { ta.innerHTML = s; return ta.value; }; })();

  function formatCount(n) {
    n = Number(n) || 0;
    if (n < 1000) return String(n);
    return compactCountFmt.format(n);
  }
  const compactCountFmt = new Intl.NumberFormat(LANG === 'ru' ? 'ru' : 'en', { notation: 'compact', maximumFractionDigits: 1 });

  function commentCountMarkup(tweet, { always = false } = {}) {
    const known = Number.isFinite(tweet.replyCount) && tweet.replyCount >= 0;
    if (!known && !always) return '';
    const label = escapeHtml(known ? `${T.comments}: ${tweet.replyCount}` : T.comments);
    return `<a class="xg-comments" data-xg-comment-id="${escapeHtml(tweet.id)}" href="${escapeHtml(postLink(tweet.url))}" target="_blank" rel="noopener noreferrer" title="${label} · ${escapeHtml(T.commentsClickHint)}" aria-label="${label} · ${escapeHtml(T.viewComments)}" aria-keyshortcuts="R">${ICONS.comment}<span>${known ? formatCount(tweet.replyCount) : escapeHtml(T.comments)}</span></a>`;
  }

  const dateLocale = LANG === 'ru' ? 'ru' : 'en';
  const dateFmtSameYear = new Intl.DateTimeFormat(dateLocale, { day: 'numeric', month: 'short' });
  const dateFmtFull = new Intl.DateTimeFormat(dateLocale, { day: 'numeric', month: 'short', year: 'numeric' });
  const formatDate = (d) => (d.getFullYear() === new Date().getFullYear() ? dateFmtSameYear : dateFmtFull).format(d);
  const formatDuration = (ms) => { const s = Math.round((ms || 0) / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  // YYYYMMDD in local time (matches the dates shown in the gallery), used in download file names.
  const fileDate = (d) => (Number.isNaN(d.getTime()) ? '00000000' : `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`);
  const monthFmt = new Intl.DateTimeFormat(dateLocale, { month: 'long', year: 'numeric' });
  const monthKey = (d) => (Number.isNaN(d.getTime()) ? '0000-00' : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
  const monthLabel = (d) => { const s = Number.isNaN(d.getTime()) ? '—' : monthFmt.format(d); return s.charAt(0).toUpperCase() + s.slice(1); };

  const ICONS = {
    link: '<svg viewBox="0 0 24 24"><path d="M10.6 13.4a1 1 0 0 0 1.4 0l4-4a3 3 0 0 0-4.2-4.2L9.7 7.3 8.3 5.9l2.1-2.1a5 5 0 0 1 7.1 7.1l-4.1 4a3 3 0 0 1-4.2 0l1.4-1.5zm2.8-2.8a1 1 0 0 0-1.4 0l-4 4a3 3 0 1 0 4.2 4.2l2.1-2.1 1.4 1.4-2.1 2.1a5 5 0 0 1-7.1-7.1l4.1-4a3 3 0 0 1 4.2 0l-1.4 1.5z"/></svg>',
    quote: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M5 4h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-7l-5 4v-4H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zm0 2a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h4v2l2.4-2H19a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5zm2 3h4v4H8v2H6v-3l1-3zm7 0h4v4h-3v2h-2v-3l1-3z"/></svg>',
    comment: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-9 9c0 2.1.72 4.03 1.93 5.56L3.5 21l4.1-1.05A9 9 0 1 0 12 3Zm0 2a7 7 0 1 1-3.86 12.84l-.37-.24-1.84.47.6-1.43-.4-.47A7 7 0 0 1 12 5Z"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M7.414 13l5.043 5.04-1.414 1.42L3.586 12l7.457-7.46 1.414 1.42L7.414 11H21v2H7.414z"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M10.59 12L4.54 5.96l1.42-1.42L12 10.59l6.04-6.05 1.42 1.42L13.41 12l6.05 6.04-1.42 1.42L12 13.41l-6.04 6.05-1.42-1.42L10.59 12z"/></svg>',
    heartFilled: '<svg viewBox="0 0 24 24"><path d="M20.884 13.19c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09-.806-1.09C9.984 6.01 8.526 5.44 7.304 5.5c-1.243.07-2.349.78-2.91 1.91-.552 1.12-.633 2.78.479 4.82 1.074 1.97 3.257 4.27 7.129 6.61 3.87-2.34 6.052-4.64 7.126-6.61 1.111-2.04 1.03-3.7.477-4.82-.561-1.13-1.666-1.84-2.908-1.91zm4.187 7.69c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z"/></svg>',
    repost: '<svg viewBox="0 0 24 24"><path d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.79-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.79 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z"/></svg>',
    views: '<svg viewBox="0 0 24 24"><path d="M8.75 21V3h2v18h-2zM18 21V8.5h2V21h-2zM4 21l.004-10h2L6 21H4zm9.248 0v-7h2v7h-2z"/></svg>',
    download: '<svg viewBox="0 0 24 24"><path d="M12 16.5l-5.5-5.5 1.41-1.41L11 12.67V3h2v9.67l3.09-3.08L17.5 11 12 16.5zM4 18h16v2H4v-2z"/></svg>',
    external: '<svg viewBox="0 0 24 24"><path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3zM5 5h5v2H7v10h10v-3h2v5H5V5z"/></svg>',
    chevron: '<svg viewBox="0 0 24 24"><path d="M3.543 8.96l1.414-1.42L12 14.59l7.043-7.05 1.414 1.42L12 17.41 3.543 8.96z"/></svg>',
    chevronLeft: '<svg viewBox="0 0 24 24"><path d="M14.59 3.54l1.42 1.42L8.96 12l7.05 7.04-1.42 1.42L6.13 12l8.46-8.46z"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24"><path d="M9.41 3.54L7.99 4.96 15.04 12l-7.05 7.04 1.42 1.42L17.87 12 9.41 3.54z"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M9.64 18.952l-5.55-4.861 1.317-1.504 3.951 3.459 8.459-10.948L19.4 6.32 9.64 18.952z"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><path d="M12 3.75c-4.56 0-8.25 3.69-8.25 8.25s3.69 8.25 8.25 8.25 8.25-3.69 8.25-8.25S16.56 3.75 12 3.75zM1.75 12C1.75 6.34 6.34 1.75 12 1.75S22.25 6.34 22.25 12 17.66 22.25 12 22.25 1.75 17.66 1.75 12zm9.25-5h2v4.59l3.2 3.2-1.41 1.42L11 12.41V7z"/></svg>',
    grid: '<svg viewBox="0 0 24 24"><path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm8-2h8v8h-8v-8zm2 2v4h4v-4h-4z"/></svg>',
    minus: '<svg viewBox="0 0 24 24"><path d="M5 11h14v2H5z"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6V5z"/></svg>',
    copies: '<svg viewBox="0 0 24 24"><path d="M4 4h11v2H6v9H4V4zm4 4h12v12H8V8zm2 2v8h8v-8h-8z"/></svg>',
    stitch: '<svg viewBox="0 0 24 24"><path d="M4 2h16v8h-2V4H6v6H4V2zm0 12h2v6h12v-6h2v8H4v-8zm7-7h2v4h4v2h-4v4h-2v-4H7v-2h4V7z"/></svg>',
    columns: '<svg viewBox="0 0 24 24"><path d="M3 4h4v16H3V4zm7 0h4v16h-4V4zm7 0h4v16h-4V4z"/></svg>',
    masonry: '<svg viewBox="0 0 24 24"><path d="M3 3h8v11H3V3zm2 2v7h4V5H5zm8-2h8v6h-8V3zm2 2v2h4V5h-4zM3 16h8v5H3v-5zm2 2v1h4v-1H5zm8-7h8v10h-8V11zm2 2v6h4v-6h-4z"/></svg>',
    rows: '<svg viewBox="0 0 24 24"><path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm8-2h8v8h-8v-8zm2 2v4h4v-4h-4z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24"><path d="M7 2h2v2h6V2h2v2h4v18H3V4h4V2zM5 6v3h14V6H5zm0 5v9h14v-9H5zm2 2h3v3H7v-3zm5 0h3v3h-3v-3z"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M21 12L4 2v20l17-10z"/></svg>',
    reply: '<svg viewBox="0 0 24 24"><path d="M1.751 10c0-4.42 3.584-8 8.005-8h4.366c4.49 0 8.129 3.64 8.129 8.13 0 2.96-1.607 5.68-4.196 7.11l-8.054 4.46v-3.69h-.067c-4.49.1-8.183-3.51-8.183-8.01zm8.005-6c-3.317 0-6.005 2.69-6.005 6 0 3.37 2.77 6.08 6.138 6.01l.351-.01h1.761v2.3l5.087-2.81c1.951-1.08 3.163-3.13 3.163-5.36 0-3.39-2.744-6.13-6.129-6.13H9.756z"/></svg>',
    search: '<svg viewBox="0 0 24 24"><path d="M10.25 3.75c-3.59 0-6.5 2.91-6.5 6.5s2.91 6.5 6.5 6.5c1.795 0 3.419-.726 4.596-1.904 1.178-1.177 1.904-2.801 1.904-4.596 0-3.59-2.91-6.5-6.5-6.5zm-8.5 6.5c0-4.694 3.806-8.5 8.5-8.5s8.5 3.806 8.5 8.5c0 1.986-.682 3.815-1.824 5.262l4.781 4.781-1.414 1.414-4.781-4.781c-1.447 1.142-3.276 1.824-5.262 1.824-4.694 0-8.5-3.806-8.5-8.5z"/></svg>',
    volume: '<svg viewBox="0 0 24 24"><path d="M3 9h4.3L12 5.2v13.6L7.3 15H3V9zm13.95-1.95A7 7 0 0 1 16.95 16.95l-1.41-1.41a5 5 0 0 0 0-7.08l1.41-1.41zm2.83-2.83A11 11 0 0 1 19.78 19.78l-1.42-1.42a9 9 0 0 0 0-12.72l1.42-1.42z"/></svg>',
    mute: '<svg viewBox="0 0 24 24"><path d="M3 9h4.3L12 5.2v13.6L7.3 15H3V9zm13.59 3L14.4 9.82l1.42-1.42L18 10.59l2.18-2.19 1.42 1.42L19.41 12l2.19 2.18-1.42 1.42L18 13.41l-2.18 2.19-1.42-1.42L16.59 12z"/></svg>',
  };

  /* ═══════════════════════════════════════════════════════════════════════
     Theme — derive the palette from the page so the overlay matches
     "Lights out" / "Dim" / "Default" and the user's accent colour.
     ═══════════════════════════════════════════════════════════════════════ */

  const PALETTES = {
    dark:  { bg: '#000000', bgA: 'rgba(0,0,0,0.85)',       surface: '#16181c', surface2: '#202327', text: '#e7e9ea', text2: '#71767b', border: '#2f3336', hover: 'rgba(231,233,234,0.1)', shadow: 'rgba(255,255,255,0.2) 0 0 15px, rgba(255,255,255,0.15) 0 0 3px 1px' },
    dim:   { bg: '#15202b', bgA: 'rgba(21,32,43,0.85)',    surface: '#1e2732', surface2: '#273340', text: '#f7f9f9', text2: '#8b98a5', border: '#38444d', hover: 'rgba(247,249,249,0.1)', shadow: 'rgba(136,153,166,0.2) 0 0 15px, rgba(136,153,166,0.15) 0 0 3px 1px' },
    light: { bg: '#ffffff', bgA: 'rgba(255,255,255,0.85)', surface: '#f7f9f9', surface2: '#eff3f4', text: '#0f1419', text2: '#536471', border: '#eff3f4', hover: 'rgba(15,20,25,0.1)',   shadow: 'rgba(101,119,134,0.2) 0 0 15px, rgba(101,119,134,0.15) 0 0 3px 1px' },
  };

  function detectPalette() {
    const rgb = (getComputedStyle(document.body).backgroundColor.match(/\d+/g) || [255, 255, 255]).map(Number);
    const lum = (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000;
    const key = lum > 128 ? 'light' : (rgb[2] > rgb[0] + 10 ? 'dim' : 'dark');
    return { key, accent: detectAccent(), ...PALETTES[key] };
  }

  function detectAccent() {
    for (const sel of ['[data-testid="UserUrl"]', '[data-testid="tweetText"] a', 'a[href*="/hashtag/"]', 'a[href^="https://t.co/"]']) {
      const node = document.querySelector(sel);
      if (!node) continue;
      const c = getComputedStyle(node).color;
      if (c && c !== 'rgba(0, 0, 0, 0)') return c;
    }
    return 'rgb(29, 155, 240)';
  }

  /* ═══════════════════════════════════════════════════════════════════════
     API layer
     ═══════════════════════════════════════════════════════════════════════ */

  class ApiError extends Error {
    constructor(message, { status, retryAt, external = false } = {}) { super(message); this.status = status; this.retryAt = retryAt; this.external = external; }
  }

  // Raw server/browser messages remain available to the console, but are not UI translations.
  function userErrorMessage(error) {
    if (error?.status === 401 || error?.status === 403) return T.loginRequired;
    if (error?.external) return `${T.apiRejected}${error.status ? ` (HTTP ${error.status})` : ''}`;
    if (error instanceof ApiError) return error.message || T.error;
    if (error?.name === 'TimeoutError') return T.requestTimeout;
    if (error?.name === 'AbortError') return T.requestCancelled;
    if (/fetch|network|load failed|offline/i.test(error?.message || '')) return T.networkError;
    return T.error;
  }

  const ApiStatus = {
    last: null,
    onChange: null,
    record(operation, response) {
      const receivedAt = Date.now();
      const reset = response.headers.get('x-rate-limit-reset');
      const resetAt = reset && Number.isFinite(Number(reset)) && Number(reset) > 0 ? Number(reset) * 1000 : null;
      const retryAfter = response.headers.get('retry-after');
      const retryAfterAt = retryAfter ? (/^\d+$/.test(retryAfter) ? receivedAt + Number(retryAfter) * 1000 : Date.parse(retryAfter)) : 0;
      this.last = {
        operation, status: response.status, receivedAt,
        limit: response.headers.get('x-rate-limit-limit'),
        remaining: response.headers.get('x-rate-limit-remaining'),
        reset, resetAt, retryAfter: response.headers.get('retry-after'),
        retryAt: response.status === 429 ? Math.max(resetAt || 0, retryAfterAt || 0, receivedAt + 60_000) : null,
      };
      this.onChange?.();
      return this.last;
    },
  };

  const QueryIds = {
    promise: null,

    mainBundleUrl() {
      return [...document.scripts].map((s) => s.src).find((s) => /\/client-web(?:-legacy)?\/main\.[\w-]+\.js/.test(s)) || null;
    },

    get() {
      if (!this.promise) this.promise = this.resolve().catch(() => ({ ...DEFAULT_QUERY_IDS }));
      return this.promise;
    },

    invalidate() { this.promise = null; storage.set(QUERY_IDS_KEY, null); },

    async resolve() {
      const mainUrl = this.mainBundleUrl();
      const cached = storage.get(QUERY_IDS_KEY, null);
      if (cached && cached.mainUrl === mainUrl && cached.ids && LIKE_OPERATIONS.every((op) => cached.ids[op])) return { ...DEFAULT_QUERY_IDS, ...cached.ids };
      if (!mainUrl) return { ...DEFAULT_QUERY_IDS };
      const text = await (await fetch(mainUrl, { signal: AbortSignal.timeout(20_000) })).text();
      const ids = {};
      const re = /queryId:"([\w-]+)",operationName:"(\w+)"/g;
      let m;
      while ((m = re.exec(text))) if (m[2] in DEFAULT_QUERY_IDS || LIKE_OPERATIONS.includes(m[2])) ids[m[2]] = m[1];
      if (Object.keys(ids).length) storage.set(QUERY_IDS_KEY, { mainUrl, ids, at: Date.now() });
      return { ...DEFAULT_QUERY_IDS, ...ids };
    },
  };

  const csrfToken = () => (document.cookie.match(/(?:^|;\s*)ct0=([^;]+)/) || [])[1] || '';

  // X's new Relay frontend uses api.x.com, camelCase variables and fresh transaction IDs.
  // Mutation IDs below come from successful requests; the read ID is verified in X's current bundle.
  const XWEB_QUERY_IDS = {
    FavoriteTweet: 'gWHQmsY1Atd_XuOoMR2v5A',
    likeButtonControlUnfavoriteMutation: 'jd_5MSDRzKH4MJ3c4BmrqQ',
    TweetResultByRestId: 'hFiWoIcIn2olYvlMWM62Bg',
    TweetDetail: '01_HYhKlYld-p7abawwlww',
  };
  const XWEB_READ_PROVIDERS = [
    'xclientsfeaturesappviewerisloggedinrelayprovider', 'replydownvoteenabledrelayprovider',
    'xclientsfeaturestranslationgroktranslatedpostenabledrelayprovider', 'postctafetchenabledrelayprovider',
    'xclientsfeaturestweetcomponentsgrokanalyzepostrelayprovider', 'xclientsfeaturestranslationnoteautotranslationenabledrelayprovider',
    'liveeventpostcontextenabledrelayprovider', 'xclientsfeaturestweetsportspostcontextenabledrelayprovider',
  ];
  // Paired with the fallback TweetDetail artifact above. Its provider names may differ from
  // TweetResultByRestId even within one frontend deployment (verified again on 2026-12-01).
  const XWEB_COMMENT_PROVIDERS = Object.fromEntries([
    'xclientsfeaturesappviewerisloggedinrelayprovider', 'replydownvoteenabledrelayprovider',
    'xclientsfeaturestranslationgroktranslatedpostenabledrelayprovider', 'postctafetchenabledrelayprovider',
    'xclientsfeaturestweetcomponentsgrokanalyzepostrelayprovider', 'xclientsfeaturestranslationnoteautotranslationenabledrelayprovider',
    'liveeventpostcontextenabledrelayprovider', 'xclientsfeaturestweetsportspostcontextenabledrelayprovider',
    'timelineuserbioautotranslationrelayprovider'].map(name => [`__relay_internal__pv__${name}`, /loggedin/.test(name)]));

  function xwebAssetUrl(value, base = location.href) {
    try {
      const url = new URL(value, base);
      return url.origin === 'https://abs.twimg.com' && /^\/x-web\/x-web\/(?:assets\/)?[\w-]+\.js$/.test(url.pathname) ? url.href : null;
    } catch { return null; }
  }

  function inspectXWebBundle(text, url) {
    const ids = {}, providers = {}, commentProviders = {}, dependencies = [];
    // Relay artifacts use backticks and params.id/name, rather than queryId/operationName.
    const requests = /params\s*:\s*\{\s*id\s*:\s*["'`]([\w-]+)["'`]\s*,\s*metadata\s*:\s*\{[^}]*\}\s*,\s*name\s*:\s*["'`](\w+)["'`]/g;
    for (const match of text.matchAll(requests)) {
      if (!(match[2] in XWEB_QUERY_IDS)) continue;
      ids[match[2]] = match[1];
      if (['TweetResultByRestId', 'TweetDetail'].includes(match[2])) {
        const fields = text.slice(match.index, match.index + 3500).match(/providedVariables\s*:\s*\{([^}]+)\}/)?.[1] || '';
        const target = match[2] === 'TweetDetail' ? commentProviders : providers;
        for (const key of fields.match(/__relay_internal__pv__\w+(?=\s*:)/g) || []) target[key] = /loggedin/.test(key);
      }
    }
    for (const match of text.matchAll(/\bfrom\s*["'`]([^"'`]+\.js)["'`]/g)) {
      const child = xwebAssetUrl(match[1], url); if (child) dependencies.push(child);
    }
    // Locate the exported middleware, not the low-level signer factory: X initializes that
    // factory once, then removes DOM nodes that another initialization would need.
    let transaction = null;
    const header = text.indexOf('x-client-transaction-id');
    if (header >= 0) {
      const nearby = text.slice(Math.max(0, header - 1000), header);
      const middleware = [...nearby.matchAll(/function\s+([\w$]+)\([\w$]+\)\s*\{\s*return\s+async\s+function\(/g)].at(-1)?.[1];
      const initialize = text.slice(header, header + 600).match(/\}\s*\}\s*var\s+[\w$,]+;\s*function\s+([\w$]+)\(\)\s*\{\s*return/)?.[1];
      const exports = new Map([...text.slice(text.lastIndexOf('export{')).matchAll(/([\w$]+)\s+as\s+([\w$]+)/g)]
        .map((match) => [match[1], match[2]]));
      const moduleUrl = xwebAssetUrl(url);
      if (moduleUrl && exports.has(middleware) && exports.has(initialize)) {
        transaction = { url: moduleUrl, middleware: exports.get(middleware), initialize: exports.get(initialize) };
      }
    }
    // The read query may be lazy even when all profile resources have already loaded.
    const reader = text.indexOf('prefetchTweetResultByRestId');
    if (reader >= 0) {
      for (const match of text.slice(reader, reader + 500).matchAll(/import\(\s*["'`]([^"'`]+\.js)["'`]\s*\)/g)) {
        const child = xwebAssetUrl(match[1], url); if (child) dependencies.push(child);
      }
    }
    return { ids, providers, commentProviders, transaction, dependencies };
  }

  const XWebApi = {
    promise: null,
    transactionPromise: null,
    signingWarningShown: false,
    assetUrls() {
      const urls = [...document.scripts].map((node) => node.src);
      for (const node of document.querySelectorAll('link[rel="modulepreload"][href]')) urls.push(node.href);
      if (typeof performance !== 'undefined') for (const entry of performance.getEntriesByType('resource')) urls.push(entry.name);
      return [...new Set(urls.map((url) => xwebAssetUrl(url)).filter(Boolean))];
    },
    active() { return this.assetUrls().length > 0; },
    get() { return this.promise ??= this.resolve().catch((error) => { this.promise = null; throw error; }); },
    invalidate() { this.promise = null; this.transactionPromise = null; },
    async resolve() {
      const result = { ids: { ...XWEB_QUERY_IDS }, providers: Object.fromEntries(XWEB_READ_PROVIDERS.map((name) =>
        [`__relay_internal__pv__${name}`, /loggedin/.test(name)])), commentProviders: { ...XWEB_COMMENT_PROVIDERS }, transaction: null };
      const queue = this.assetUrls();
      const seen = new Set();
      let readVerified = false;
      // Public static bundles only, once per page. This never enumerates posts or sends account data.
      while (queue.length && seen.size < 40) {
        const batch = [];
        while (queue.length && batch.length < 4 && seen.size < 40) {
          const url = queue.shift(); if (seen.has(url)) continue;
          seen.add(url); batch.push(url);
        }
        const loaded = await Promise.allSettled(batch.map(async (url) => {
          const response = await fetch(url, { credentials: 'omit', signal: AbortSignal.timeout(8000) });
          if (!response.ok) throw new Error('Bundle unavailable');
          return inspectXWebBundle(await response.text(), url);
        }));
        for (const entry of loaded) {
          if (entry.status !== 'fulfilled') continue;
          const parsed = entry.value;
          Object.assign(result.ids, parsed.ids);
          if (parsed.ids.TweetResultByRestId) {
            readVerified = true;
            if (Object.keys(parsed.providers).length) result.providers = parsed.providers;
          }
          if (parsed.ids.TweetDetail) result.commentProviders = parsed.commentProviders;
          if (parsed.transaction) result.transaction = parsed.transaction;
          // Prefer direct imports over unrelated resources already in the browser's performance log.
          queue.unshift(...parsed.dependencies.filter((url) => !seen.has(url)));
        }
        if (result.transaction && readVerified) break;
      }
      return result;
    },
    importModule(url) { return import(url); },
    async loadTransaction(config) {
      const target = config.transaction;
      if (!target || !xwebAssetUrl(target.url)) return null;
      const module = await this.importModule(target.url);
      if (typeof module[target.initialize] !== 'function' || typeof module[target.middleware] !== 'function') return null;
      module[target.initialize](); // X's initializer is idempotent; use the page's existing module state.
      const middleware = module[target.middleware](() => true);
      if (typeof middleware !== 'function') return null;
      return async (url, method) => {
        // The continuation only extracts a header. It never sends or retries a request.
        const headers = await middleware({ url: new URL(url), method, headers: new Headers() }, (request) => request.headers);
        return new Headers(headers).get('x-client-transaction-id');
      };
    },
    async transaction(url, method, config) {
      // X's native wrapper catches signer errors and continues the request (with an error
      // marker header). Discovery/import errors must likewise not block a gallery action.
      let timer;
      try {
        this.transactionPromise ??= this.loadTransaction(config);
        const value = await Promise.race([
          this.transactionPromise.then((sign) => sign ? sign(url, method) : null),
          new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('Transaction header timeout')), 4000); }),
        ]);
        return typeof value === 'string' && value ? value : null;
      } catch (error) {
        if (!this.signingWarningShown) {
          this.signingWarningShown = true;
          console.warn('[X Gallery] Optional transaction header failed; continuing the API request.', error?.message || String(error));
        }
        return null;
      } finally {
        clearTimeout(timer);
      }
    },
  };

  async function gql(operation, variables, features, fieldToggles, { retried = false, method = 'GET', strict = false, timeoutMs = 0, signal, xweb = false, viewerSession = ViewerSession.current() } = {}) {
    const modern = xweb ? await XWebApi.get() : null;
    const ids = modern ? modern.ids : await QueryIds.get();
    if (modern && operation === 'TweetResultByRestId') variables = { ...variables, ...modern.providers };
    if (modern && operation === 'TweetDetail') variables = { ...variables, ...(modern.commentProviders || XWEB_COMMENT_PROVIDERS) };
    if (!ids[operation]) throw new ApiError(T.likeApiMissing);
    const params = new URLSearchParams({ variables: JSON.stringify(variables) });
    if (!modern || features) params.set('features', JSON.stringify(features || {}));
    if (fieldToggles) params.set('fieldToggles', JSON.stringify(fieldToggles));
    const base = modern ? 'https://api.x.com/graphql' : `${location.origin}/i/api/graphql`;
    const url = `${base}/${ids[operation]}/${operation}${method === 'GET' ? `?${params}` : ''}`;
    const transaction = modern ? await XWebApi.transaction(url, method, modern) : null;
    signal?.throwIfAborted();
    if (viewerSession !== ViewerSession.current()) throw new ApiError(T.requestCancelled);
    const res = await fetch(url, {
      credentials: 'include', mode: 'cors', method,
      ...(method === 'POST' ? { body: JSON.stringify({ variables, queryId: ids[operation], ...(features ? { features } : {}) }) } : {}),
      ...(signal || timeoutMs ? { signal: timeoutMs ? (signal ? AbortSignal.any([signal, AbortSignal.timeout(timeoutMs)]) : AbortSignal.timeout(timeoutMs)) : signal } : {}),
      headers: {
        ...(modern || method === 'POST' ? { 'content-type': 'application/json' } : {}),
        ...(transaction ? { 'x-client-transaction-id': transaction } : {}),
        authorization: `Bearer ${BEARER}`,
        'x-csrf-token': csrfToken(),
        'x-twitter-auth-type': 'OAuth2Session',
        'x-twitter-active-user': 'yes',
        'x-twitter-client-language': LANG,
      },
    });

    if (viewerSession !== ViewerSession.current()) throw new ApiError(T.requestCancelled);
    const apiStatus = ApiStatus.record(operation, res);
    if (res.status === 429) throw new ApiError('rate-limited', { status: 429, retryAt: apiStatus.retryAt });
    if (method === 'GET' && (res.status === 404 || res.status === 400) && !retried) {
      // Most likely a stale persisted-query id: re-read the bundle and retry once.
      if (modern) XWebApi.invalidate(); else QueryIds.invalidate();
      return gql(operation, variables, features, fieldToggles, { retried: true, method, strict, timeoutMs, signal, xweb, viewerSession });
    }
    if (method === 'POST' && (res.status === 400 || res.status === 404)) {
      if (modern) XWebApi.invalidate(); else QueryIds.invalidate();
    }
    if (modern && !res.ok) {
      const detail = await res.json().catch(() => null);
      const message = detail?.errors?.map((error) => error.message).filter(Boolean).join('; ');
      throw new ApiError(message || `${T.likeFailed} (HTTP ${res.status})`, { status: res.status, external: Boolean(message) });
    }
    if (res.status === 401 || res.status === 403) throw new ApiError(T.loginRequired, { status: res.status });
    if (!res.ok) throw new ApiError(`${T.error} (HTTP ${res.status})`, { status: res.status });

    const json = await res.json();
    if (viewerSession !== ViewerSession.current()) throw new ApiError(T.requestCancelled);
    if (json.errors?.some((e) => e.code === 88)) throw new ApiError('rate-limited', { status: 429, retryAt: Math.max(apiStatus.resetAt || 0, Date.now() + 60_000) });
    if ((strict || !json.data) && json.errors?.length) throw new ApiError(json.errors.map((e) => e.message).join('; '), { external: true });
    return json;
  }

  async function fetchUser(screenName) {
    const json = await gql('UserByScreenName', { screen_name: screenName, withGrokTranslatedBio: false }, USER_FEATURES, { withPayments: false, withAuxiliaryUserLabels: true });
    const r = json.data?.user?.result;
    if (!r || !r.rest_id) throw new ApiError(T.error);
    const avatar = r.avatar?.image_url || r.legacy?.profile_image_url_https || '';
    return {
      id: r.rest_id,
      name: r.core?.name || r.legacy?.name || screenName,
      screenName: r.core?.screen_name || r.legacy?.screen_name || screenName,
      avatar: avatar.replace('_normal.', '_bigger.'),
    };
  }

  // source: 'media' = UserMedia (Media tab; photos + videos only, dense pages),
  //         'originals' = UserOriginalsTimeline (Posts tab; text posts included, sortable by likes).
  // In Auto mode only, an empty first media page falls back to 'originals'.
  async function fetchTimelinePage(sort, source, userId, cursor) {
    const id = ++FeedDiagnostics.sequence, endpoint = source === 'media' ? 'UserMedia' : 'UserOriginalsTimeline';
    FeedDiagnostics.record('profile-request', { id, endpoint, sort, hasCursor: Boolean(cursor) });
    let json;
    try {
      if (source === 'media') {
        const variables = { userId, count: PAGE_SIZE, includePromotedContent: false, withClientEventToken: false, withBirdwatchNotes: false, withVoice: true };
        if (cursor) variables.cursor = cursor;
        json = await gql('UserMedia', variables, TIMELINE_FEATURES, { withArticlePlainText: false });
      } else {
        const variables = { userId, count: PAGE_SIZE, sortByMostLiked: sort !== 'recent', includePromotedContent: false, withQuickPromoteEligibilityTweetFields: true, withVoice: true };
        if (cursor) variables.cursor = cursor;
        json = await gql('UserOriginalsTimeline', variables, TIMELINE_FEATURES, { withArticlePlainText: false });
      }
      const page = parseTimeline(json);
      FeedDiagnostics.record('profile-page', { id, posts: page.tweets.length, mediaPosts: page.tweets.filter(tweet => tweet.media?.length).length, hasNextCursor: Boolean(page.cursor),
        cursorChanged: Boolean(page.cursor && page.cursor !== cursor), repeatedCursor: Boolean(page.cursor && page.cursor === cursor) });
      if (!page.tweets.length) FeedDiagnostics.record('response-schema', { id, ...FeedDiagnostics.responseShape(json) });
      return page;
    } catch (error) {
      FeedDiagnostics.record('profile-request-error', { id, ...FeedDiagnostics.error(error) });
      if (json) FeedDiagnostics.record('response-schema', { id, ...FeedDiagnostics.responseShape(json) });
      throw error;
    }
  }

  function parseTimeline(json) {
    // Do not turn a partial/failed response into a successful end of the timeline.
    if (json?.errors?.length) throw new ApiError(json.errors.map((e) => e.message).join('; ') || T.error, { external: true });
    const timeline = json?.data?.user?.result?.timeline?.timeline || json?.data?.user?.result?.timeline_v2?.timeline;
    if (!Array.isArray(timeline?.instructions)) throw new ApiError(T.error);
    const tweets = [];
    let cursor = null;

    const pushTweet = (result) => { const t = normalizeTweet(result); if (t) tweets.push(t); };
    const visitEntry = (entry) => {
      const c = entry?.content;
      if (!c) return;
      if (c.cursorType) { if (c.cursorType === 'Bottom') cursor = c.value; return; }
      if (c.itemContent?.tweet_results) pushTweet(c.itemContent.tweet_results.result);
      for (const it of c.items || []) if (it.item?.itemContent?.tweet_results) pushTweet(it.item.itemContent.tweet_results.result);
    };

    for (const ins of timeline.instructions) {
      if (ins.type === 'TimelineAddEntries') (ins.entries || []).forEach(visitEntry);
      else if (ins.type === 'TimelineAddToModule') for (const it of ins.moduleItems || []) if (it.item?.itemContent?.tweet_results) pushTweet(it.item.itemContent.tweet_results.result);
      else if ((ins.type === 'TimelineReplaceEntry' || ins.type === 'TimelinePinEntry') && ins.entry) visitEntry(ins.entry);
    }
    return { tweets, cursor };
  }

  // Home uses the page's own read request rather than a fixed, soon-stale query ID.
  // Only the latest request template per feed is kept in memory; request headers are never saved.
  function nativeHomeTabs() {
    if (!/^\/home\/?$/.test(location.pathname)) return null;
    for (const tablist of document.querySelectorAll('main [role="tablist"], [data-testid="primaryColumn"] [role="tablist"]')) {
      const tabs = [...tablist.querySelectorAll('[role="tab"]')].filter((tab) => !tab.classList.contains('xg-tab'));
      if (tabs.length < 2) continue;
      // X keeps For you / Following first, before pinned lists; independent of UI language.
      return { tablist, tabs, feed: tabs[1].getAttribute('aria-selected') === 'true' ? 'following' : 'for-you' };
    }
    return null;
  }

  function profileLinkPath(link) {
    try {
      const href = link.getAttribute('href');
      if (!href) return null;
      const url = new URL(href, location.href);
      return url.origin === new URL(location.href).origin ? url.pathname.replace(/\/$/, '').toLowerCase() : null;
    } catch { return null; }
  }

  function nativeArtistTabs() {
    const profile = location.pathname.split('/')[1];
    if (!/^[A-Za-z0-9_]{1,15}$/.test(profile || '') || /^(home|explore|notifications|messages|i)$/i.test(profile)) return null;
    const path = `/${profile.toLowerCase()}`;
    for (const tablist of document.querySelectorAll('main [role="tablist"], [data-testid="primaryColumn"] [role="tablist"]')) {
      const links = [...tablist.querySelectorAll('a[role="tab"][href]')].filter(tab => !tab.classList.contains('xg-tab'));
      const tab = links.find(tab => profileLinkPath(tab) === `${path}/all`) || links.find(tab => profileLinkPath(tab) === path);
      if (tab) return { tabs: [tab], feed: tab.getAttribute('aria-selected') === 'true' ? 'artist' : null };
      // Relay renders Posts as a menu button; its All item opens the native UserTweets feed.
      const posts = [...tablist.querySelectorAll('[role="tab"]')].filter(tab => !tab.classList.contains('xg-tab'))[0];
      if (posts?.getAttribute('aria-haspopup') === 'menu' && links.some(tab =>
        [`${path}/with_replies`, `${path}/reposts`, `${path}/media`].includes(profileLinkPath(tab)))) {
        return { tabs: [posts], menuPath: `${path}/all`,
          feed: location.pathname.replace(/\/$/, '').toLowerCase() === `${path}/all` && posts.getAttribute('aria-selected') === 'true' ? 'artist' : null };
      }
    }
    return null;
  }

  // Bounded, in-memory diagnostics. Values from posts, cursors and credentials are never retained.
  const FeedDiagnostics = {
    events: [], sequence: 0, started: Date.now(),
    apiUrl(value) {
      try {
        const url = new URL(value, location.href);
        if (!['https://x.com', 'https://twitter.com', 'https://api.x.com'].includes(url.origin)) return null;
        if (url.origin !== 'https://api.x.com' && !/^\/(?:i\/api\/|graphql\/|[12](?:\.1)?\/)/.test(url.pathname)) return null;
        if (/(?:favorite|unfavorite|mutation|create|delete|update|send|bookmark|retweet|dm\/|chat|message|inbox|account|auth|login|session|flow|notification|subscription)/i.test(url.pathname)) return null;
        return url;
      } catch { return null; }
    },
    // Only fixed, public operation names are useful here. URLs can contain arbitrary identifiers.
    operations: new Set(['HomeTimeline', 'HomeLatestTimeline', 'HomeLatestTimelineQuery', 'UserTweets', 'UserMedia', 'UserPhotoTimeline',
      'UserOriginalsTimeline', 'UserByScreenName', 'TweetResultByRestId', 'TweetDetail']),
    schemaKeys: new Set(`data home home_timeline_urt home_timeline timeline timeline_response user result results
      instructions entries entry content item itemContent item_type itemType entryType entryId entry_id items
      type __typename tweet tweet_results tweet_result quoted_tweet_results quoted_status_result retweeted_status_result
      retweeted_status_id_str quoted_status_id_str rest_id id id_str user_id_str userId tweetId legacy core user_results
      globalObjects tweets users full_text text note_tweet note_tweet_results note_tweet_result noteText
      created_at createdAt screen_name name avatar profile_image_url_https counts perspective favorited liked
      favorite_count like_count retweet_count reply_count view_count views count media_count conversation_id_str
      in_reply_to_status_id_str in_reply_to_user_id_str extended_entities entities media media_entities media_entities2
      media_key media_url_https original_info width height sizes video_info variants bitrate content_type url
      quoted_tweet quoted_tweet_result details display_text_range is_quote_status isRetweet isRetweetResult
      cursor cursorType cursor_type value operation bottom top next_cursor previous_cursor
      addEntries add_entries replaceEntry replace_entry pinEntry pin_entry addToModule add_to_module moduleItems module_items
      timelineModule timeline_module promotedMetadata promoted_metadata errors code message
      body bodyEncoding queryId variables features fieldToggles seenTweetIds enableRanking requestContext
      includePromotedContent withVoice withV2Timeline max_id min_id since_id`.split(/\s+/)),
    types: new Set(['TimelineAddEntries', 'TimelineAddToModule', 'TimelineReplaceEntry', 'TimelinePinEntry',
      'TimelineClearCache', 'TimelineTerminateTimeline', 'TimelineShowAlert', 'TimelineTimelineItem',
      'TimelineTimelineModule', 'TimelineTimelineCursor', 'TimelineTweet', 'TimelineUser', 'Tweet',
      'TweetWithVisibilityResults', 'TweetUnavailable', 'TweetTombstone', 'User', 'UserUnavailable',
      'Bottom', 'Top', 'ShowMore', 'Gap']),
    schemaKey(key) {
      if (/authorization|cookie|csrf|token|password|secret|credential|email|phone|encrypted/i.test(key)) return '<redacted>';
      if (/^\d+$/.test(key)) return '<id>';
      return this.schemaKeys.has(key) ? key : '<field>';
    },
    endpoint(value) {
      const url = this.apiUrl(value);
      if (!url) return '[not a feed read]';
      const operation = url.pathname.split('/').pop();
      return this.operations.has(operation) ? operation : '[other API read]';
    },
    // Defense in depth for stored events, console snapshots and final exports. Unknown strings/keys
    // never survive even when a future caller accidentally supplies an unsanitized response.
    sanitize(value, depth = 0) {
      if (depth > 24) return '[budget]';
      if (value == null || typeof value === 'boolean') return value ?? null;
      if (typeof value === 'number') return Number.isSafeInteger(value) && value >= 0 && value <= 1e9 ? value : null;
      if (typeof value === 'string') {
        if (this.types.has(value) || this.operations.has(value) || this.schemaKeys.has(value) || this.safeWords.has(value)
          || /^\[(?:string|array):\d{1,9}\]$/.test(value)) return value;
        if (value.startsWith('$.')) return '$.' + value.slice(2).split('.').slice(0, 24)
          .map(key => key === '*' ? '*' : this.schemaKey(key)).join('.');
        return '[redacted]';
      }
      if (Array.isArray(value)) return value.slice(0, 100).map(item => this.sanitize(item, depth + 1));
      if (typeof value !== 'object') return '[redacted]';
      const result = {};
      for (const [key, child] of Object.entries(value).slice(0, 100)) {
        const safe = this.detailKeys.has(key) ? key : this.schemaKey(key);
        result[safe] = safe === '<redacted>' || this.privateFields.has(key) ? '[redacted]' : this.sanitize(child, depth + 1);
      }
      return result;
    },
    privateFields: new Set(`rest_id id_str user_id_str userId tweetId screen_name name avatar profile_image_url_https
      full_text text noteText created_at createdAt url media_url_https value cursor next_cursor previous_cursor
      seenTweetIds conversation_id_str in_reply_to_status_id_str in_reply_to_user_id_str
      quoted_status_id_str retweeted_status_id_str`.split(/\s+/)),
    detailKeys: new Set(`ms event feed activeFeed endpoint method transport matchedHome nativeTabs queryKeys id
      schema root timelines sampleTweet errorCodes path count length sample keys truncated errorType status frames line column
      source sort reason recovered hasVariables hasFeatures posts mediaPosts hasCursor stats currentAccount code readable payload
      beforeDocumentReady attempt seenTweetIdsCount filters replies videos duplicates columns loadedItems
      receivedPosts repeatedPosts newPosts addedItems visibleAdded totalItems visibleItems hasNextCursor cursorChanged
      repeatedCursor emptyPages recentVisibleAdded paused ended pages tweetResults normalized missingLegacy unresolvedReposts
      promoted unsupportedItems control selected expanded menuFound menuItemFound activationAttempts action rankingMode continuations unavailable
      <redacted> <field> <id>`.split(/\s+/)),
    safeWords: new Set(`for-you following artist profile media originals recent popular all threads none Relevance Recency Likes GET POST fetch xhr xmlhttprequest resource-timing
      http-error missing-parameters invalid-parameters other-profile unreadable-request unsupported-response cursor sparse
      Error ApiError TypeError ReferenceError SyntaxError AbortError TimeoutError NetworkError
      resource-rate-limit resource-home-request template-recovered template-rejected template-accepted native-request
      request-schema native-response response-not-json response-schema native-rate-limit request-not-recognized-as-home
      feed-not-associated request-template native-observer-or-network-error xhr-observer-error native-network-error
      observer-installed template-cache-hit discovery-start discovery-controls discovery-action discovery-scroll discovery-timeout gallery-request
      menu tab select-tab open-menu select-all switch-away return-tab
      gallery-response page-parse-failed unresolved-repost-schema page-parsed gallery-error gallery-load-start grid-added
      profile-request profile-page profile-request-error profile-grid-added pagination-paused comments-request comments-page comments-request-error null [redacted] [budget] [number] [boolean] [undefined] [object] <redacted> <field> <id>`
      .split(/\s+/).concat(['[other API read]', '[not a feed read]', '[no numeric code]'])),
    shape(value, maxDepth = 5, limit = 180) {
      let remaining = limit;
      const secret = /authorization|cookie|csrf|token|password|secret|credential|email|phone|encrypted/i;
      const visit = (v, depth, key = '') => {
        if (--remaining < 0) return '[budget]';
        if (secret.test(key)) return '[redacted]';
        if (v === null) return 'null';
        if (typeof v === 'string') {
          if (['__typename', 'type', 'cursorType', 'cursor_type', 'entryType', 'itemType'].includes(key) && this.types.has(v)) return v;
          return `[string:${v.length}]`;
        }
        if (typeof v !== 'object') return `[${typeof v}]`;
        if (depth <= 0) return Array.isArray(v) ? `[array:${v.length}]` : { keys: Object.keys(v).slice(0, 30).map(k => this.schemaKey(k)) };
        if (Array.isArray(v)) return { length: v.length, sample: v.slice(0, 2).map(item => visit(item, depth - 1)) };
        const result = {};
        for (const key of Object.keys(v).slice(0, 35)) {
          if (remaining < 0) { result.truncated = true; break; }
          const safeKey = this.schemaKey(key);
          if (safeKey === '__proto__') continue;
          result[safeKey] = visit(v[key], depth - 1, key);
        }
        return result;
      };
      return visit(value, maxDepth);
    },
    responseShape(json) {
      const summary = { root: this.shape(json, 3, 90), timelines: [], sampleTweet: null,
        errorCodes: (Array.isArray(json?.errors) ? json.errors : []).slice(0, 5).map(e => typeof e?.code === 'number' ? e.code : '[no numeric code]') };
      const queue = [{ value: json, path: '$', depth: 0 }];
      const seen = new Set();
      for (let i = 0; i < queue.length && i < 1800; i++) {
        const { value, path, depth } = queue[i];
        if (!value || typeof value !== 'object' || seen.has(value) || depth > 18) continue;
        seen.add(value);
        if (Array.isArray(value.instructions) && summary.timelines.length < 3) {
          summary.timelines.push({ path: `${path}.instructions`, count: value.instructions.length, schema: this.shape(value.instructions, 9, 320) });
        }
        if (!summary.sampleTweet && (value.__typename === 'Tweet' || value.__typename === 'TweetWithVisibilityResults'
          || value.tweet_results || value.legacy?.full_text || value.core?.user_results)) summary.sampleTweet = { path, schema: this.shape(value, 6, 240) };
        const children = Array.isArray(value) ? value.slice(0, 4).map((v, index) => [String(index), v]) : Object.entries(value).slice(0, 45);
        for (const [key, child] of children) if (child && typeof child === 'object' && !/cookie|auth|token|secret|credential/i.test(key)) {
          queue.push({ value: child, path: `${path}.${/^\d+$/.test(key) ? '*' : this.schemaKey(key)}`, depth: depth + 1 });
        }
      }
      return summary;
    },
    record(event, detail = {}) {
      const row = this.sanitize({ ...detail, ms: Date.now() - this.started, event });
      this.events.push(row);
      if (this.events.length > 100) this.events.shift();
      // A snapshot string prevents DevTools from expanding live request/response objects later.
      if (!['response-schema', 'request-schema', 'unresolved-repost-schema'].includes(event)) console.info('[X Gallery feed]', JSON.stringify(row));
    },
    error(error) {
      const type = ['Error', 'ApiError', 'TypeError', 'ReferenceError', 'SyntaxError', 'AbortError', 'TimeoutError', 'NetworkError'].includes(error?.name) ? error.name : 'Error';
      const frames = String(error?.stack || '').split('\n').slice(1, 6).map(line => {
        const position = line.match(/:(\d+):(\d+)\)?$/);
        return { line: position ? Number(position[1]) : null, column: position ? Number(position[2]) : null };
      });
      return { errorType: type, status: Number.isInteger(error?.status) ? error.status : null, frames };
    },
    report() {
      const resources = typeof performance === 'undefined' ? [] : performance.getEntriesByType('resource')
        .map(entry => entry.name).filter(url => this.apiUrl(url)).slice(-40).map(url => this.endpoint(url));
      const native = nativeHomeTabs() || nativeArtistTabs();
      return JSON.stringify({ format: 'x-gallery-feed-diagnostics-v2', version: typeof VERSION === 'string' ? VERSION : 'test',
        readyState: ['loading', 'interactive', 'complete'].includes(document.readyState) ? document.readyState : 'unknown', route: /^\/home\/?$/.test(location.pathname) ? '/home' : '[outside Home]',
        nativeTabs: Boolean(native), nativeFeed: ['for-you', 'following', 'artist'].includes(native?.feed) ? native.feed : null,
        fetchHookActive: Boolean(HomeFeed.fetchWrapper && HomeFeed.pageWindow?.fetch === HomeFeed.fetchWrapper), knownTemplates: [...HomeFeed.templates.keys()].filter(key => ['for-you', 'following', 'artist'].includes(key)),
        recentOperations: [...new Set(resources)], redaction: 'Only allowlisted technical fields and counters; no account identifiers, post content, request URLs, headers, cookies, tokens or cursor values.',
        events: this.sanitize(this.events) }, null, 2);
    },
    async copy() {
      const report = this.report();
      try {
        await navigator.clipboard.writeText(report);
        showLikeNotice(T.diagnosticsCopied, { success: true });
      } catch {
        const url = URL.createObjectURL(new Blob([report], { type: 'application/json' }));
        const link = el('a'); link.href = url; link.download = 'x-gallery-feed-diagnostics.json';
        document.body.append(link); link.click(); link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 30_000);
        showLikeNotice(T.diagnosticsDownloaded, { success: true });
      }
    },
  };

  function feedDiagnosticButton() {
    const button = el('button', 'xg-pill'); button.textContent = T.copyDiagnostics; button.title = T.diagnosticsHint;
    button.addEventListener('click', () => { void FeedDiagnostics.copy(); });
    return button;
  }

  function homeReadUrl(value) {
    try {
      const url = new URL(value, location.href);
      if (!['https://x.com', 'https://twitter.com', 'https://api.x.com'].includes(url.origin)) return null;
      if (/\/(?:i\/api\/)?(?:2\/timeline\/home[^/]*\.json|graphql\/[\w-]+\/(?:Home\w*|\w*HomeTimeline\w*|Following\w*|ForYou\w*|UserTweets))$/i.test(url.pathname)) return url;
    } catch { /* Not a home read. */ }
    return null;
  }

  function homeRequestTemplate(url, method, body) {
    url = homeReadUrl(url);
    method = (method || 'GET').toUpperCase();
    if (!url || !['GET', 'POST'].includes(method)) return null;
    try {
      const payload = method === 'POST' ? JSON.parse(body) : null;
      if (method === 'POST' && (!payload?.variables || typeof payload.variables !== 'object')) return null;
      if (url.searchParams.has('variables')) JSON.parse(url.searchParams.get('variables'));
      return { url: url.href, method, payload };
    } catch { return null; }
  }

  function namedHomeFeed(url) {
    // Relay's following-preload artifact uses the Query suffix; legacy X omits it.
    return /\/UserTweets$/i.test(url.pathname) ? 'artist'
      : /\/(?:HomeLatestTimeline(?:Query)?|Following\w*)$/i.test(url.pathname) ? 'following'
      : /\/(?:HomeTimeline|ForYou\w*)$/i.test(url.pathname) ? 'for-you' : null;
  }

  function matchesArtistTemplate(template, userId, screenName = null) {
    try {
      const variables = template?.payload?.variables || JSON.parse(new URL(template.url).searchParams.get('variables'));
      if (!variables || typeof variables !== 'object') return false;
      if ('userId' in variables) return typeof variables.userId === 'string' && variables.userId === String(userId);
      return typeof screenName === 'string' && /^[A-Za-z0-9_]{1,15}$/.test(screenName)
        && typeof variables.screenName === 'string' && variables.screenName.toLowerCase() === screenName.toLowerCase();
    } catch { return false; }
  }

  function homePageRequest(template, cursor, seenTweetIds = []) {
    const url = new URL(template.url);
    const payload = template.payload ? JSON.parse(JSON.stringify(template.payload)) : null;
    const variables = payload?.variables || (url.searchParams.has('variables') ? JSON.parse(url.searchParams.get('variables')) : null);
    let seenTweetIdsCount = 0;
    if (variables) {
      if (cursor) variables.cursor = cursor; else delete variables.cursor;
      // Start fresh, then carry this gallery's recent history instead of the native page's history.
      // 100 is our payload bound, not an assumed API rate or maximum-history limit.
      if ('seenTweetIds' in variables || namedHomeFeed(url) === 'for-you') {
        variables.seenTweetIds = cursor ? [...new Set(seenTweetIds.filter(id => typeof id === 'string' && id))].slice(-100) : [];
        seenTweetIdsCount = variables.seenTweetIds.length;
      }
      if (!payload) url.searchParams.set('variables', JSON.stringify(variables));
    } else {
      if (cursor) url.searchParams.set('cursor', cursor); else url.searchParams.delete('cursor');
      url.searchParams.delete('max_id'); url.searchParams.delete('min_id'); url.searchParams.delete('since_id');
    }
    return { url: url.href, method: template.method, seenTweetIdsCount, ...(payload ? { body: JSON.stringify(payload) } : {}) };
  }

  function parseHomeTimeline(json, { onUnresolvedRepost } = {}) {
    const stats = { tweetResults: 0, normalized: 0, missingLegacy: 0, unresolvedReposts: 0, duplicates: 0, promoted: 0, unsupportedItems: 0 };
    if (json?.errors?.length) throw new ApiError(json.errors.map((error) => error.message).join('; ') || T.error, { external: true });
    const globals = json?.globalObjects;
    let timeline = globals ? json.timeline : json?.data?.home?.home_timeline_urt || json?.data?.home_timeline?.home_timeline_urt;
    // Relay home queries can rename the outer field. Only run this parser on known home reads;
    // never treat a random tweet/user lookup as the feed.
    if (!timeline) {
      const queue = [json?.data];
      for (let i = 0; i < queue.length && i < 80; i++) {
        const value = queue[i];
        if (!value || typeof value !== 'object') continue;
        if (Array.isArray(value.instructions)) { timeline = value; break; }
        for (const child of Object.values(value)) if (child && typeof child === 'object' && !Array.isArray(child)) queue.push(child);
      }
    }
    if (!Array.isArray(timeline?.instructions)) throw new ApiError(T.homeUnavailable);
    const tweets = [], seen = new Set(), seenTweetIds = new Set();
    let cursor = null;
    const restResult = (id, depth = 0) => {
      const legacy = globals?.tweets?.[id];
      if (!legacy) return null;
      const user = globals.users?.[legacy.user_id_str];
      return { rest_id: legacy.id_str || id, legacy: { ...legacy, full_text: legacy.full_text || legacy.text || '',
        ...(depth < 2 && legacy.retweeted_status_id_str ? { retweeted_status_result: { result: restResult(legacy.retweeted_status_id_str, depth + 1) } } : {}) },
        ...(depth < 2 && legacy.quoted_status_id_str ? { quoted_status_result: { result: restResult(legacy.quoted_status_id_str, depth + 1) } } : {}),
        core: { user_results: { result: { legacy: user } } } };
    };
    const add = (result) => {
      if (result?.__typename === 'TweetWithVisibilityResults') result = result.tweet;
      stats.tweetResults++;
      const unwrapped = result?.__typename === 'TweetWithVisibilityResults' ? result.tweet : result;
      const rawId = unwrapped?.rest_id || unwrapped?.legacy?.id_str;
      if (typeof rawId === 'string' && rawId) seenTweetIds.add(rawId);
      if (!unwrapped?.legacy) stats.missingLegacy++;
      const tweet = normalizeFeedTweet(result);
      // A repost must point at the original post for likes/downloads; omit unresolved envelopes.
      if (!tweet?.id) return;
      seenTweetIds.add(tweet.id);
      if (tweet.isRetweet) { stats.unresolvedReposts++; onUnresolvedRepost?.(unwrapped); return; }
      if (seen.has(tweet.id)) { stats.duplicates++; return; }
      seen.add(tweet.id); tweets.push(tweet); stats.normalized++;
    };
    const item = (content) => {
      if (!content) return;
      if (content.promotedMetadata || content.promoted_metadata) { stats.promoted++; return; }
      if (content.tweet_results) add(content.tweet_results.result);
      else if (content.tweet?.id) add(restResult(content.tweet.id));
      else if (content.__typename === 'TimelineTweet') stats.unsupportedItems++;
    };
    const moduleItem = (entry) => item(entry?.item?.itemContent || entry?.item?.content || entry?.itemContent || entry?.content);
    const visit = (entry) => {
      const content = entry?.content;
      if (!content) return;
      if (content.promotedMetadata || content.promoted_metadata || /^promoted-/.test(entry.entryId || entry.entry_id || '')) { stats.promoted++; return; }
      const c = content.operation?.cursor || content;
      if (String(c.cursorType || c.cursor_type).toLowerCase() === 'bottom') { cursor = c.value || null; return; }
      const body = content.itemContent || content.item?.content || content.content;
      if (content.__typename === 'TimelineTimelineItem' && !body) stats.unsupportedItems++;
      item(body);
      for (const child of content.items || content.timelineModule?.items || content.timeline_module?.items || []) moduleItem(child);
    };
    for (const instruction of timeline.instructions) {
      const entries = instruction.entries || instruction.addEntries?.entries || instruction.add_entries?.entries;
      if (Array.isArray(entries)) entries.forEach(visit);
      const replacement = instruction.entry || instruction.replaceEntry?.entry || instruction.pinEntry?.entry || instruction.replace_entry?.entry || instruction.pin_entry?.entry;
      if (replacement) visit(replacement);
      for (const entry of instruction.moduleItems || instruction.module_items || instruction.addToModule?.moduleItems || instruction.add_to_module?.module_items || []) moduleItem(entry);
    }
    if (!tweets.length && stats.unsupportedItems) throw new ApiError(T.homePayloadUnsupported);
    return { tweets, cursor, stats, seenTweetIds: [...seenTweetIds] };
  }

  const HomeFeed = {
    templates: new Map(), cooldowns: new Map(), failures: new Map(), account: null, nativeFetch: null,
    homeDiscovery: null,
    resourceAfter: -Infinity, reportedResources: new Set(), rejectedResources: new Set(), missingResourceParameters: new Set(),
    syncAccount() {
      const key = ViewerSession.current();
      if (this.account !== key) {
        // Resource Timing survives account switches. Do not resurrect the previous account's options.
        if (this.account !== null) this.resourceAfter = typeof performance !== 'undefined' && typeof performance.now === 'function' ? performance.now() : Infinity;
        this.account = key; this.templates.clear(); this.cooldowns.clear(); this.failures.clear();
        this.reportedResources.clear(); this.rejectedResources.clear(); this.missingResourceParameters.clear();
      }
      return key;
    },
    recoverTemplate(feed, userId = null, screenName = null) {
      // A late-injected script (or a cached native fetch reference) can miss the initial request.
      // Resource Timing retains GET query parameters, but cannot recover a POST body or response.
      this.syncAccount();
      let resources;
      try { resources = performance.getEntriesByType('resource'); }
      catch { return null; }
      const candidates = resources.filter(entry => {
        const url = homeReadUrl(entry.name);
        return url && FeedDiagnostics.apiUrl(url) && namedHomeFeed(url) === feed
          && ['fetch', 'xmlhttprequest'].includes(entry.initiatorType) && entry.startTime > this.resourceAfter;
      }).slice(-20).reverse();
      for (const entry of candidates) {
        if (entry.responseStatus === 429) {
          const age = typeof performance.now === 'function' && entry.responseEnd > 0 ? Math.max(0, performance.now() - entry.responseEnd) : 0;
          if (age < 60_000) {
            this.cooldowns.set(feed, Date.now() + 60_000 - age);
            FeedDiagnostics.record('resource-rate-limit', { feed, endpoint: FeedDiagnostics.endpoint(entry.name), status: 429 });
            this.checkCooldown(feed);
          }
        }
        if (this.rejectedResources.has(entry.name)) continue;
        const url = new URL(entry.name);
        let reason = null, template = null;
        const parameters = {};
        if (entry.responseStatus >= 400) reason = 'http-error';
        else if (!url.searchParams.has('variables')) reason = 'missing-parameters';
        else {
          try {
            for (const key of ['variables', 'features', 'fieldToggles']) if (url.searchParams.has(key)) {
              const value = JSON.parse(url.searchParams.get(key));
              if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid request parameters');
              parameters[key] = value;
            }
            if (!Object.keys(parameters.variables).length) throw new Error('Empty variables');
            template = homeRequestTemplate(url, 'GET');
          } catch { reason = 'invalid-parameters'; }
        }
        const key = `${entry.startTime}|${entry.name}`;
        if (template && feed === 'artist' && !matchesArtistTemplate(template, userId, screenName)) { template = null; reason = 'other-profile'; }
        if (!this.reportedResources.has(key)) {
          this.reportedResources.add(key);
          if (this.reportedResources.size > 60) this.reportedResources.delete(this.reportedResources.values().next().value);
          FeedDiagnostics.record('resource-home-request', { feed, endpoint: FeedDiagnostics.endpoint(url),
            transport: entry.initiatorType, status: entry.responseStatus || null,
            hasVariables: url.searchParams.has('variables'), hasFeatures: url.searchParams.has('features'),
            recovered: Boolean(template), reason, schema: FeedDiagnostics.shape(parameters, 4, 130) });
        }
        if (reason === 'missing-parameters') this.missingResourceParameters.add(feed);
        if (!template) continue;
        template.recovered = true;
        this.templates.set(feed, template); this.missingResourceParameters.delete(feed);
        FeedDiagnostics.record('template-recovered', { feed, endpoint: FeedDiagnostics.endpoint(url), source: 'resource-timing' });
        return template;
      }
      return null;
    },
    discardTemplate(feed, template) {
      if (this.templates.get(feed) === template) this.templates.delete(feed);
      this.rejectedResources.add(template.url);
      if (this.rejectedResources.size > 40) this.rejectedResources.delete(this.rejectedResources.values().next().value);
    },
    observe(template, feed, account, json, requestId = null) {
      if (account !== this.syncAccount()) return;
      if (!template) {
        this.failures.set(feed, T.homeRequestUnreadable);
        FeedDiagnostics.record('template-rejected', { id: requestId, feed, reason: 'unreadable-request' }); return;
      }
      try {
        const page = parseHomeTimeline(json);
        this.templates.set(feed, template); this.failures.delete(feed);
        FeedDiagnostics.record('template-accepted', { id: requestId, feed, posts: page.tweets.length, hasCursor: Boolean(page.cursor), stats: page.stats });
      } catch (error) {
        this.failures.set(feed, T.homePayloadUnsupported);
        FeedDiagnostics.record('template-rejected', { id: requestId, feed, reason: 'unsupported-response', ...FeedDiagnostics.error(error) });
      }
    },
    install() {
      if (this.nativeFetch) return;
      const owner = this;
      // Userscript managers can proxy window even with raw injection. Hook the page's
      // actual transport so native POST bodies are captured when switching feeds.
      const pageWindow = this.pageWindow = typeof unsafeWindow === 'object' && unsafeWindow ? unsafeWindow : window;
      this.nativeFetch = pageWindow.fetch.bind(pageWindow);
      // Firefox may fall back to a separate compartment when page injection is blocked.
      const pageFunction = fn => typeof exportFunction === 'function' ? exportFunction(fn, pageWindow) : fn;
      const diagnostics = { export: () => FeedDiagnostics.report() };
      pageWindow.XGalleryDiagnostics = Object.freeze(typeof cloneInto === 'function'
        ? cloneInto(diagnostics, pageWindow, { cloneFunctions: true }) : diagnostics);
      const context = (value, method, transport) => {
        const url = FeedDiagnostics.apiUrl(value);
        if (!url || (!/^\/home\/?$/.test(location.pathname) && !/\/UserTweets$/i.test(url.pathname))) return null;
        const native = nativeHomeTabs(), known = Boolean(homeReadUrl(url));
        // Named operations can be associated even before the tab DOM has mounted.
        const namedFeed = namedHomeFeed(url);
        const info = { id: ++FeedDiagnostics.sequence, endpoint: FeedDiagnostics.endpoint(url), method: method.toUpperCase(),
          transport, matchedHome: known, feed: namedFeed || native?.feed || null, nativeTabs: Boolean(native) };
        FeedDiagnostics.record('native-request', { ...info, queryKeys: [...url.searchParams.keys()].filter(k => !/token|auth|cookie|secret/i.test(k)).slice(0, 30) });
        return { url, info, account: owner.syncAccount() };
      };
      const requestTemplate = (capture, method, body) => {
        const shape = {};
        if (body != null) {
          try { shape.body = JSON.parse(String(body)); }
          catch { shape.bodyEncoding = '[non-JSON body]'; }
        }
        for (const key of ['variables', 'features', 'fieldToggles']) if (capture.url.searchParams.has(key)) {
          try { shape[key] = JSON.parse(capture.url.searchParams.get(key)); }
          catch { shape[key] = '[invalid JSON]'; }
        }
        FeedDiagnostics.record('request-schema', { id: capture.info.id, schema: FeedDiagnostics.shape(shape, 5, 180) });
        return capture.info.matchedHome ? homeRequestTemplate(capture.url, method, body) : null;
      };
      const receive = async (capture, template, response, readJson) => {
        const { info, account } = capture;
        const current = account === owner.syncAccount();
        FeedDiagnostics.record('native-response', { id: info.id, status: response.status, currentAccount: current });
        if (info.matchedHome && info.feed && current && response.status === 429) {
          const status = ApiStatus.record(info.feed === 'artist' ? T.artistFeed : `${T.home} · ${info.feed === 'following' ? T.following : T.forYou}`, response);
          owner.cooldowns.set(info.feed, status.retryAt);
        }
        if (info.matchedHome && info.feed && current && response.status >= 400 && response.status !== 429) {
          owner.failures.set(info.feed, [401, 403].includes(response.status) ? T.loginRequired : `${T.error} (HTTP ${response.status})`);
        }
        let json;
        try { json = await readJson(); }
        catch { FeedDiagnostics.record('response-not-json', { id: info.id, status: response.status }); return; }
        if (account !== owner.syncAccount()) return;
        FeedDiagnostics.record('response-schema', { id: info.id, ...FeedDiagnostics.responseShape(json) });
        if (info.matchedHome && info.feed && current && json?.errors?.some(error => error.code === 88)) {
          owner.cooldowns.set(info.feed, Date.now() + 60_000);
          FeedDiagnostics.record('native-rate-limit', { id: info.id, code: 88 }); return;
        }
        if (!current || response.status < 200 || response.status >= 300) return;
        if (!info.matchedHome) { FeedDiagnostics.record('request-not-recognized-as-home', { id: info.id }); return; }
        if (!info.feed) { FeedDiagnostics.record('feed-not-associated', { id: info.id }); return; }
        const t = await template;
        FeedDiagnostics.record('request-template', { id: info.id, readable: Boolean(t),
          ...(t ? { payload: FeedDiagnostics.shape(t.payload, 4, 130) } : {}) });
        owner.observe(t, info.feed, account, json, info.id);
      };
      this.fetchWrapper = pageFunction(function(input, init) {
        let capture = null, template = Promise.resolve(null);
        // Diagnostics must never change how the page sends its own requests.
        try {
          ViewerSession.current();
          const value = typeof input === 'string' ? input : input?.url || input?.href;
          const method = init?.method || input?.method || 'GET';
          capture = context(value, method, 'fetch');
          if (capture) {
            if (init?.body != null || method.toUpperCase() === 'GET') template = Promise.resolve(requestTemplate(capture, method, init?.body));
            else if (typeof input?.clone === 'function') template = input.clone().text().then(body => requestTemplate(capture, method, body)).catch(() => null);
          }
        } catch { /* Observation cannot block fetch. */ }
        const request = owner.nativeFetch(input, init);
        if (capture) request.then(response => receive(capture, template, response, () => response.clone().json()))
          .catch(error => FeedDiagnostics.record('native-observer-or-network-error', { id: capture.info.id, ...FeedDiagnostics.error(error) }));
        return request;
      });
      pageWindow.fetch = this.fetchWrapper;
      this.fetchWrapper = pageWindow.fetch;
      const XHR = pageWindow.XMLHttpRequest || (typeof XMLHttpRequest === 'undefined' ? null : XMLHttpRequest);
      if (XHR) {
        const open = XHR.prototype.open, send = XHR.prototype.send;
        const requests = new WeakMap();
        XHR.prototype.open = pageFunction(function(method, url, ...rest) {
          requests.delete(this);
          if (FeedDiagnostics.apiUrl(url)) requests.set(this, { method, url });
          return open.call(this, method, url, ...rest);
        });
        XHR.prototype.send = pageFunction(function(body) {
          try {
            const request = requests.get(this);
            const capture = request ? context(request.url, request.method, 'xhr') : null;
            if (capture) {
              const template = Promise.resolve(requestTemplate(capture, request.method, body));
              this.addEventListener('load', () => {
                const response = { status: this.status, headers: { get: name => this.getResponseHeader(name) } };
                void receive(capture, template, response, () => this.responseType === 'json' ? this.response : JSON.parse(this.responseText))
                  .catch(() => FeedDiagnostics.record('xhr-observer-error', { id: capture.info.id }));
              }, { once: true });
              this.addEventListener('error', () => FeedDiagnostics.record('native-network-error', { id: capture.info.id }), { once: true });
            }
          } catch { /* Observation cannot block send. */ }
          return send.call(this, body);
        });
      }
      FeedDiagnostics.record('observer-installed', { beforeDocumentReady: document.readyState === 'loading' });
    },
    checkCooldown(feed) {
      const retryAt = this.cooldowns.get(feed) || 0;
      if (retryAt > Date.now()) throw new ApiError('rate-limited', { status: 429, retryAt });
    },
    async template(feed, signal, userId = null, screenName = null) {
      signal.throwIfAborted();
      const account = this.syncAccount();
      const discovery = {};
      if (feed !== 'artist') this.homeDiscovery = discovery;
      this.checkCooldown(feed);
      const matches = template => template && (feed !== 'artist' || matchesArtistTemplate(template, userId, screenName));
      if (matches(this.templates.get(feed))) { FeedDiagnostics.record('template-cache-hit', { feed }); return this.templates.get(feed); }
      const recovered = this.recoverTemplate(feed, userId, screenName);
      if (recovered) return recovered;
      this.failures.delete(feed);
      const nativeTabs = () => feed === 'artist' ? nativeArtistTabs() : nativeHomeTabs();
      FeedDiagnostics.record('discovery-start', { feed, nativeTabs: Boolean(nativeTabs()) });
      const profile = location.pathname.split('/')[1]?.toLowerCase();
      let menuTrigger = null, activated = false, activationAttempts = 0, nextActivationAttempt = 0, lastControls = null;
      let homeRefresh = null, tabAttempts = 0, homeRefreshAfter = 18;
      const scrollPositions = new Map();
      let scrollAttempts = 0, nextScrollAttempt = 3;
      try {
        for (let attempt = 0; attempt < 40; attempt++) {
          signal.throwIfAborted();
          if (account !== this.syncAccount()) throw new ApiError(T.requestCancelled);
          this.checkCooldown(feed);
          if (this.failures.has(feed)) throw new ApiError(this.failures.get(feed));
          if (feed !== 'artist' && !/^\/home\/?$/.test(location.pathname)) throw new ApiError(T.homeUnavailable);
          if (feed === 'artist' && location.pathname.split('/')[1]?.toLowerCase() !== profile) throw new ApiError(T.requestCancelled);
          const current = nativeTabs();
          if (matches(this.templates.get(feed))) return this.templates.get(feed);
          // Let native controls mount, then use X's own navigation and request options.
          if (current && (!activated || feed !== 'artist')) {
            const target = current.tabs[feed === 'following' ? 1 : 0];
            if (current.menuPath) {
              const menuId = target.getAttribute('aria-controls');
              // The combined tab/trigger can overwrite aria-controls; the popup still names its trigger.
              const menu = (menuId ? document.getElementById(menuId) : null) || (target.id
                ? [...document.querySelectorAll('[role="menu"][aria-labelledby]')].find(menu =>
                  (menu.getAttribute('aria-labelledby') || '').split(/\s+/).includes(target.id)) : null);
              // Signed-in Relay menus use radio items without hrefs, ordered All / Posts / Highlights.
              // Scope positional selection to this Posts button's own menu, independent of language.
              const all = menu?.querySelector('[role="menuitemradio"]')
                || [...document.querySelectorAll('[role="menu"] a[href]')].find(link => profileLinkPath(link) === current.menuPath);
              const selected = target.getAttribute('aria-selected') === 'true';
              const expanded = target.getAttribute('aria-expanded') === 'true';
              const controls = { feed, control: 'menu', selected, expanded, menuFound: Boolean(menu), menuItemFound: Boolean(all), activationAttempts };
              const controlsKey = JSON.stringify(controls);
              if (controlsKey !== lastControls) {
                FeedDiagnostics.record('discovery-controls', { ...controls, attempt }); lastControls = controlsKey;
              }
              if (current.feed === feed) activated = true;
              else if (activationAttempts < 6 && attempt >= nextActivationAttempt && (all || (!menu && !expanded))) {
                // A click can precede hydration or be consumed by the native menu's pointer state.
                // Wait for observed menu/route state instead of treating dispatch as success.
                activationAttempts++; nextActivationAttempt = attempt + 3;
                FeedDiagnostics.record('discovery-action', { feed, action: all ? 'select-all' : selected ? 'open-menu' : 'select-tab', activationAttempts, attempt });
                if (all) all.click();
                else { menuTrigger = target; target.click(); }
              }
            } else if (feed === 'artist') {
              FeedDiagnostics.record('discovery-controls', { feed, control: 'tab', selected: current.feed === feed, attempt });
              target.click(); activated = true;
            } else {
              const selected = current.feed === feed;
              const controls = { feed, control: 'tab', selected, activationAttempts };
              const controlsKey = JSON.stringify(controls);
              if (controlsKey !== lastControls) {
                FeedDiagnostics.record('discovery-controls', { ...controls, attempt }); lastControls = controlsKey;
              }
              // A selected tab can serve only cached posts. After scrolling has had time to
              // request another page, make one native round trip to trigger a fresh feed read.
              if (!homeRefresh && selected && scrollAttempts !== 1 && attempt >= homeRefreshAfter) {
                homeRefresh = 'away'; nextActivationAttempt = attempt + 3;
                activationAttempts++;
                FeedDiagnostics.record('discovery-action', { feed, action: 'switch-away', activationAttempts, attempt });
                current.tabs[feed === 'following' ? 0 : 1].click();
              } else if (homeRefresh === 'away' && (!selected || attempt >= nextActivationAttempt)) {
                // Observe the other tab before returning, but do not get stuck if its click was ignored.
                homeRefresh = 'return'; tabAttempts = 0; nextActivationAttempt = attempt;
              }
              if (homeRefresh !== 'away' && (tabAttempts === 0 || !selected)
                  && tabAttempts < 6 && attempt >= nextActivationAttempt) {
                tabAttempts++; activationAttempts++; nextActivationAttempt = attempt + 3;
                FeedDiagnostics.record('discovery-action', { feed, action: homeRefresh ? 'return-tab' : 'select-tab', activationAttempts, attempt });
                target.click();
              }
            }
          }
          // Some X clients keep their own fetch reference, so also notice newly completed GETs.
          if (attempt % 4 === 0 || attempt === 39) {
            const recovered = this.recoverTemplate(feed, userId, screenName);
            if (recovered) return recovered;
          }
          // A selected/cached native tab may not refetch until it reaches the next page.
          if (scrollAttempts < 2 && attempt >= nextScrollAttempt && current?.feed === feed) {
            // Navigation or delayed mounting can replace the native scroll container.
            let scroller = document.scrollingElement;
            const firstPost = document.querySelector('main article, [data-testid="primaryColumn"] article');
            for (let parent = firstPost?.parentElement; parent && parent !== document.body; parent = parent.parentElement) {
              if (parent.scrollHeight > parent.clientHeight + 100 && /auto|scroll/.test(getComputedStyle(parent).overflowY)) {
                scroller = parent; break;
              }
            }
            if (scroller) {
              if (!scrollPositions.has(scroller)) scrollPositions.set(scroller, scroller.scrollTop || 0);
              FeedDiagnostics.record('discovery-scroll', { feed, attempt });
              scroller.scrollTop = scroller.scrollHeight;
              scrollAttempts++; nextScrollAttempt = attempt + 12;
              if (scrollAttempts === 2) homeRefreshAfter = attempt + 3;
            }
          }
          await new Promise((resolve, reject) => {
            const abort = () => { clearTimeout(timer); reject(signal.reason || new Error('Aborted')); };
            const timer = setTimeout(() => { signal.removeEventListener('abort', abort); resolve(); }, 300);
            signal.addEventListener('abort', abort, { once: true });
          });
        }
        FeedDiagnostics.record('discovery-timeout', { feed, activeFeed: nativeTabs()?.feed || null, activationAttempts });
        throw new ApiError(this.missingResourceParameters.has(feed) ? T.homeRequestMissing : T.homeUnavailable);
      } finally {
        // Cancellation or a late response can finish discovery between the two tab clicks.
        // Never navigate a different page or a newly signed-in viewer during cleanup.
        if (homeRefresh && this.homeDiscovery === discovery && account === this.syncAccount() && /^\/home\/?$/.test(location.pathname)) {
          const current = nativeHomeTabs();
          if (current && current.feed !== feed) current.tabs[feed === 'following' ? 1 : 0].click();
        }
        for (const [scroller, previous] of scrollPositions) if (scroller.isConnected) scroller.scrollTop = previous;
        if (menuTrigger?.isConnected && menuTrigger.getAttribute('aria-expanded') === 'true') menuTrigger.click();
      }
    },
    async page(feed, cursor, signal, userId = null, seenTweetIds = [], screenName = null) {
      const account = this.syncAccount();
      const checkSession = () => {
        signal.throwIfAborted();
        if (account !== this.syncAccount()) throw new ApiError(T.requestCancelled);
      };
      const template = await this.template(feed, signal, userId, screenName);
      checkSession();
      const request = homePageRequest(template, cursor, seenTweetIds);
      const requestId = ++FeedDiagnostics.sequence;
      FeedDiagnostics.record('gallery-request', { id: requestId, feed, endpoint: FeedDiagnostics.endpoint(request.url), method: request.method,
        hasCursor: Boolean(cursor), seenTweetIdsCount: request.seenTweetIdsCount });
      let transaction = null;
      if (new URL(request.url).origin === 'https://api.x.com') {
        // Signing is optional, as it is for likes. A failed module discovery must not block the read.
        let timer;
        try {
          transaction = await Promise.race([
            XWebApi.get().then(config => XWebApi.transaction(request.url, request.method, config)).catch(() => null),
            new Promise(resolve => { timer = setTimeout(() => resolve(null), 1500); }),
          ]);
        } finally { clearTimeout(timer); }
      }
      checkSession();
      const options = {
        method: request.method, ...(request.body ? { body: request.body } : {}),
        credentials: 'include', mode: 'cors', signal: AbortSignal.any([signal, AbortSignal.timeout(25_000)]),
        headers: { authorization: `Bearer ${BEARER}`, 'x-csrf-token': csrfToken(),
          'x-twitter-auth-type': 'OAuth2Session', 'x-twitter-active-user': 'yes', 'x-twitter-client-language': LANG,
          ...(request.body ? { 'content-type': 'application/json' } : {}),
          ...(transaction ? { 'x-client-transaction-id': transaction } : {}) },
      };
      const response = await this.nativeFetch(request.url, typeof cloneInto === 'function'
        ? cloneInto(options, this.pageWindow, { wrapReflectors: true }) : options);
      checkSession();
      FeedDiagnostics.record('gallery-response', { id: requestId, status: response.status });
      const status = ApiStatus.record(feed === 'artist' ? T.artistFeed : `${T.home} · ${feed === 'following' ? T.following : T.forYou}`, response);
      if (response.status === 429) {
        this.cooldowns.set(feed, status.retryAt);
        throw new ApiError('rate-limited', { status: 429, retryAt: status.retryAt });
      }
      if (response.status === 401 || response.status === 403) throw new ApiError(T.loginRequired, { status: response.status });
      if (!response.ok) {
        if ([400, 404, 422].includes(response.status)) this.discardTemplate(feed, template);
        throw new ApiError(`${T.error} (HTTP ${response.status})`, { status: response.status });
      }
      let json;
      try { json = await response.json(); }
      catch (error) {
        checkSession();
        FeedDiagnostics.record('response-not-json', { id: requestId, status: response.status });
        if (template.recovered) this.discardTemplate(feed, template);
        throw error;
      }
      checkSession();
      FeedDiagnostics.record('response-schema', { id: requestId, ...FeedDiagnostics.responseShape(json) });
      if (json.errors?.some(error => error.code === 88)) {
        const retryAt = Math.max(status.resetAt || 0, Date.now() + 60_000);
        this.cooldowns.set(feed, retryAt);
        throw new ApiError('rate-limited', { status: 429, retryAt });
      }
      let page, unresolvedRepostSchema = null;
      try { page = parseHomeTimeline(json, { onUnresolvedRepost: result => {
        unresolvedRepostSchema ||= FeedDiagnostics.shape(result, 6, 280);
      } }); }
      catch (error) {
        FeedDiagnostics.record('page-parse-failed', { id: requestId, feed, ...FeedDiagnostics.error(error) });
        if (template.recovered) this.discardTemplate(feed, template);
        throw error;
      }
      if (unresolvedRepostSchema) FeedDiagnostics.record('unresolved-repost-schema', { id: requestId, feed, schema: unresolvedRepostSchema });
      FeedDiagnostics.record('page-parsed', { id: requestId, feed, posts: page.tweets.length, mediaPosts: page.tweets.filter(tweet => tweet.media.length).length, hasCursor: Boolean(page.cursor), stats: page.stats });
      return page;
    },
  };

  function parseConversation(json, postId) {
    if (json?.errors?.length) throw new ApiError(json.errors.map(error => error.message).join('; ') || T.commentsUnavailable, { external: true });
    const timeline = json?.data?.threaded_conversation_with_injections_v2;
    if (!Array.isArray(timeline?.instructions) && !Array.isArray(timeline?.entries)) throw new ApiError(T.commentsUnavailable);
    const posts = new Map(), continuations = [], seenCursors = new Set();
    let cursor = null, cursorStopsOnEmpty = false, unavailable = 0;
    const add = result => {
      const tweet = normalizeTweet(result?.__typename === 'TweetPreviewDisplay' ? result.tweet : result);
      if (tweet?.id) { posts.set(tweet.id, tweet); return tweet.id; }
      if (result) unavailable++;
      return null;
    };
    const readCursor = (content, afterId, inModule) => {
      const c = content?.operation?.cursor || content;
      const kind = String(c?.cursorType || c?.cursor_type || '').toLowerCase();
      if (!kind) return false;
      const stopOnEmpty = c.stop_on_empty_response === true || c.stopOnEmptyResponse === true;
      if (kind === 'bottom' && !inModule) { cursor = c.value || null; cursorStopsOnEmpty = stopOnEmpty; }
      else if (c.value && /^(bottom|showmore|showmorethreads|gap)$/.test(kind) && !seenCursors.has(c.value)) {
        seenCursors.add(c.value); continuations.push({ cursor: c.value, kind, afterId: afterId || null, stopOnEmpty });
      }
      return true;
    };
    const visit = (entry, afterId = null, inModule = false) => {
      const content = entry?.content || entry;
      if (!content || content.promotedMetadata || content.promoted_metadata || /^promoted-/.test(entry?.entryId || '')) return afterId;
      if (readCursor(content, afterId, inModule)) return afterId;
      const body = content.itemContent || content.item?.itemContent || content.item?.content || content.content || content;
      if (body.promotedMetadata || body.promoted_metadata) return afterId;
      if (readCursor(body, afterId, inModule)) return afterId;
      const result = body.tweet_results?.result || body.post?.tweet_results?.result;
      if (result) afterId = add(result) || afterId;
      else if (/tombstone/i.test(body.__typename || body.itemType || '')) unavailable++;
      for (const child of content.items || content.timelineModule?.items || content.timeline_module?.items || []) afterId = visit(child.item || child, afterId, true);
      return afterId;
    };
    const focalResult = json.data.tweet_result_by_rest_id?.result;
    if (focalResult) add(focalResult);
    for (const entry of timeline.entries || []) visit(entry);
    for (const instruction of timeline.instructions || []) {
      for (const entry of instruction.entries || instruction.addEntries?.entries || instruction.add_entries?.entries || []) visit(entry);
      const replacement = instruction.entry || instruction.replaceEntry?.entry || instruction.pinEntry?.entry || instruction.replace_entry?.entry;
      if (replacement) visit(replacement);
      let afterId = null;
      for (const child of instruction.moduleItems || instruction.module_items || instruction.addToModule?.moduleItems || instruction.add_to_module?.module_items || []) afterId = visit(child.item || child, afterId, true);
      if (instruction.conversation_thread) visit(instruction.conversation_thread);
    }
    const focal = posts.get(postId) || null, ancestors = [], ancestorIds = new Set([postId]);
    let parentId = focal?.replyToId;
    while (parentId && posts.has(parentId) && !ancestorIds.has(parentId)) {
      ancestorIds.add(parentId); const parent = posts.get(parentId); ancestors.unshift(parent); parentId = parent.replyToId;
    }
    return { focal, ancestors, tweets: [...posts.values()].filter(tweet => !ancestorIds.has(tweet.id)), cursor, cursorStopsOnEmpty, continuations, unavailable };
  }

  async function fetchConversationPage(postId, cursor = null, rankingMode = 'Relevance', { signal, viewerSession = ViewerSession.current() } = {}) {
    const id = ++FeedDiagnostics.sequence;
    FeedDiagnostics.record('comments-request', { id, endpoint: 'TweetDetail', rankingMode, hasCursor: Boolean(cursor) });
    try {
      const json = await gql('TweetDetail', { focalTweetId: postId, cursor, rankingMode, referrer: 'tweet', withFocalTweet: !cursor },
        null, null, { xweb: true, strict: true, timeoutMs: 20_000, signal, viewerSession });
      const page = parseConversation(json, postId);
      FeedDiagnostics.record('comments-page', { id, posts: page.tweets.length, hasNextCursor: Boolean(page.cursor),
        continuations: page.continuations.length, unavailable: page.unavailable });
      return page;
    } catch (error) {
      FeedDiagnostics.record('comments-request-error', { id, ...FeedDiagnostics.error(error) });
      throw error;
    }
  }

  // Splits a pbs.twimg.com URL (photo or video poster) into base + extension so size variants can be requested.
  function parseMediaUrl(url) {
    const m = String(url).match(/^(https:\/\/pbs\.twimg\.com\/[^?#]+?)(?:\.(\w+))?(?:[?#].*)?$/);
    return { base: m ? m[1] : url, ext: m?.[2] || 'jpg' };
  }

  // kind: 'photo' | 'video' | 'gif'. For videos/gifs `base`/`ext` describe the poster image and
  // `videoUrl` is the best-bitrate mp4.
  function normalizeMedia(m, index) {
    if (!m?.media_url_https) return null;
    const kind = m.type === 'photo' ? 'photo' : m.type === 'video' ? 'video' : m.type === 'animated_gif' ? 'gif' : null;
    if (!kind) return null;
    const media = {
      key: m.media_key || m.id_str,
      index,
      kind,
      w: m.original_info?.width || m.sizes?.large?.w || 1,
      h: m.original_info?.height || m.sizes?.large?.h || 1,
      ...parseMediaUrl(m.media_url_https),
    };
    if (kind !== 'photo') {
      const mp4 = (m.video_info?.variants || [])
        .filter((v) => v.content_type === 'video/mp4' && v.url)
        .sort((a, b) => (b.bitrate || 0) - (a.bitrate || 0))[0];
      if (!mp4) return null;
      media.videoUrl = mp4.url;
      media.duration = m.video_info?.duration_millis || 0;
      const ar = m.video_info?.aspect_ratio;
      if (Array.isArray(ar) && ar[0] > 0 && ar[1] > 0) { media.w = ar[0]; media.h = ar[1]; }
    }
    return media;
  }

  function normalizeFeedTweet(result) {
    if (result?.__typename === 'TweetWithVisibilityResults') result = result.tweet;
    const original = result?.legacy?.retweeted_status_result?.result || result?.retweeted_status_result?.result || result?.retweeted_tweet_results?.result;
    const tweet = normalizeTweet(original || result);
    if (tweet && original) {
      const user = result.core?.user_results?.result;
      tweet.repostedBy = { id: result.legacy?.user_id_str || user?.rest_id || '',
        screenName: user?.core?.screen_name || user?.legacy?.screen_name || '',
        name: user?.core?.name || user?.legacy?.name || '',
        avatar: user?.avatar?.image_url || user?.legacy?.profile_image_url_https || '' };
      tweet.repostId = result.rest_id || result.legacy?.id_str || '';
    }
    return tweet;
  }

  function normalizeTweet(result, depth = 0) {
    let tr = result;
    if (tr?.__typename === 'TweetWithVisibilityResults') tr = tr.tweet;
    if (!tr?.legacy && !tr?.details) return null;
    const legacy = tr.legacy || {}, details = tr.details || {};
    const user = tr.core?.user_results?.result;
    const attachments = tr.media_entities2 || legacy.extended_entities?.media || legacy.entities?.media || [];
    const media = attachments
      .map((m, i) => normalizeMedia(m, i + 1))
      .filter(Boolean);
    const screenName = user?.core?.screen_name || user?.legacy?.screen_name || '';
    const id = tr.rest_id || legacy.id_str;
    const replyCount = tr.counts?.reply_count ?? legacy.reply_count;
    const note = tr.note_tweet?.note_tweet_results?.result;
    const quoteResult = tr.quoted_tweet_results?.result || tr.quoted_status_result?.result || legacy.quoted_status_result?.result;
    const hasQuote = Boolean(quoteResult || legacy.is_quote_status || legacy.quoted_status_id_str);
    const quote = depth < 2 && quoteResult ? normalizeTweet(quoteResult, depth + 1) : null;
    const quoteUrl = quote?.url || (legacy.quoted_status_id_str ? `https://x.com/i/status/${legacy.quoted_status_id_str}` : '');
    const entities = note?.entity_set || { ...legacy.entities, ...(tr.url_entities ? { urls: tr.url_entities } : {}),
      ...(tr.media_entities2 ? { media: tr.media_entities2 } : {}) };
    let text = cleanText(note?.text ?? details.full_text ?? legacy.full_text ?? legacy.text, entities);
    if (hasQuote) {
      const permalink = legacy.quoted_status_permalink;
      for (const url of [permalink?.url, permalink?.expanded]) if (url) text = text.split(url).join('').trim();
    }
    return {
      id,
      userId: legacy.user_id_str || user?.rest_id,
      screenName,
      authorName: user?.core?.name || user?.legacy?.name || screenName,
      avatar: user?.avatar?.image_url || user?.legacy?.profile_image_url_https || '',
      hasQuote, quote, quoteUrl, quoteLimited: depth >= 2 && Boolean(quoteResult),
      mediaComplete: media.length === attachments.length,
      url: `https://x.com/${screenName || 'i'}/status/${id}`,
      isRetweet: Boolean(legacy.retweeted_status_result || tr.retweeted_status_result || tr.retweeted_tweet_results) || /^RT @/.test(details.full_text || legacy.full_text || ''),
      // X sends in_reply_to_* only on replies; conversation_id_str is the fallback should it stop doing so
      // (verified 2026-09 on a media timeline: the two mark exactly the same posts).
      isReply: Boolean(legacy.in_reply_to_status_id_str) || Boolean(legacy.conversation_id_str && legacy.conversation_id_str !== id),
      replyToUserId: legacy.in_reply_to_user_id_str || null,
      replyToId: tr.reply_to_results?.rest_id || legacy.in_reply_to_status_id_str || null,
      createdAt: new Date(details.created_at_ms ?? legacy.created_at),
      favs: tr.counts?.favorite_count ?? legacy.favorite_count ?? 0,
      replyCount: Number.isFinite(replyCount) && replyCount >= 0 ? replyCount : null,
      liked: typeof tr.perspective?.favorited === 'boolean' ? tr.perspective.favorited
        : typeof legacy.favorited === 'boolean' ? legacy.favorited : null,
      retweets: tr.counts?.retweet_count ?? legacy.retweet_count ?? 0,
      views: Number(tr.views?.count || 0),
      text,
      media,
    };
  }

  function cleanText(text, entities) {
    let t = text || '';
    for (const m of entities?.media || []) if (m.url) t = t.split(m.url).join('');
    for (const u of entities?.urls || []) if (u.url && u.expanded_url) t = t.split(u.url).join(u.expanded_url);
    return decodeEntities(t).replace(/[ \t]+\n/g, '\n').trim();
  }

  // These render only data already included in the timeline; quotes never trigger extra API reads.
  function postLink(value) {
    try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : ''; }
    catch { return ''; }
  }

  function copiedPostUrl(tweet, domain = settings.copyPostDomain) {
    const host = normalizePostLinkDomain(domain);
    const url = new URL(tweet.url);
    const post = url.pathname.match(/^(\/(?:[a-z\d_]{1,15}|i\/web)\/status\/\d+)(?:\/(?:photo|video)\/\d+)?\/?$/i);
    if (!host || !post || !['https:', 'http:'].includes(url.protocol)) throw new Error('Invalid post URL');
    return `https://${host}${post[1]}`;
  }

  function postTextMarkup(value) {
    const text = String(value || '');
    let html = '', from = 0;
    for (const match of text.matchAll(/https?:\/\/[^\s<>]+/g)) {
      html += escapeHtml(text.slice(from, match.index));
      const url = postLink(match[0]);
      html += url ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(match[0])}</a>` : escapeHtml(match[0]);
      from = match.index + match[0].length;
    }
    return html + escapeHtml(text.slice(from));
  }

  function postBodyMarkup(text, { collapse = true } = {}) {
    if (!text) return '';
    return `<div class="xg-post-body"${collapse ? ' data-collapsed="true"' : ''}>
      <div class="xg-post-copy" dir="auto">${postTextMarkup(text)}</div>
      ${collapse ? `<button type="button" class="xg-expand" aria-expanded="false" hidden>${escapeHtml(T.showMore)}</button>` : ''}</div>`;
  }

  function feedAuthorsMarkup(tweet) {
    const authors = [{ screenName: tweet.screenName, name: tweet.authorName, avatar: tweet.avatar },
      ...(tweet.repostedBy ? [{ ...tweet.repostedBy, repost: true }] : [])];
    return `<span class="xg-feed-authors">${authors.map(author => {
      const handle = author.screenName || '';
      const href = /^[A-Za-z0-9_]{1,15}$/.test(handle) ? `https://x.com/${handle}` : '';
      const title = `${author.repost ? `${T.reposted} · ` : ''}${handle ? `@${handle}` : author.name || 'X'}`;
      const avatar = postLink(author.avatar);
      const face = avatar ? `<img src="${escapeHtml(avatar)}" alt="" loading="lazy" draggable="false" referrerpolicy="no-referrer">`
        : `<span class="xg-feed-avatar-fallback">${escapeHtml(Array.from(author.name || handle || '?')[0])}</span>`;
      return `<${href ? 'a' : 'span'} class="xg-feed-avatar" title="${escapeHtml(title)}" aria-label="${escapeHtml(title)}"${href ? ` href="${href}" target="_blank" rel="noopener noreferrer"` : ''}>${face}${author.repost ? `<span class="xg-feed-repost" aria-hidden="true">${ICONS.repost}</span>` : ''}</${href ? 'a' : 'span'}>`;
    }).join('')}</span>`;
  }

  function postMarkup(tweet, { collapse = true, quote = false, depth = 0, feedAvatars = false } = {}) {
    const href = postLink(tweet.url), avatar = postLink(tweet.avatar);
    const handle = tweet.screenName ? `@${tweet.screenName}` : '';
    const date = new Date(tweet.createdAt);
    const timestamp = Number.isFinite(date.getTime()) ? date.toLocaleString(dateLocale) : '';
    const author = `<span class="xg-author-name">${escapeHtml(tweet.authorName || handle || 'X')}</span><span class="xg-author-handle">${escapeHtml(handle)}</span>`;
    const authorHref = /^[A-Za-z0-9_]{1,15}$/.test(tweet.screenName || '') ? `https://x.com/${tweet.screenName}` : href;
    const header = `<div class="xg-post-author">${feedAvatars ? feedAuthorsMarkup(tweet) : avatar ? `<img class="xg-author-avatar" src="${escapeHtml(avatar)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : '<span class="xg-author-avatar xg-avatar-empty" aria-hidden="true"></span>'}
      <div class="xg-author-info">${authorHref ? `<a class="xg-author-link" href="${escapeHtml(authorHref)}" target="_blank" rel="noopener noreferrer">${author}</a>` : author}
      ${href ? `<a class="xg-post-date" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(timestamp)}</a>` : ''}</div></div>`;
    let quoted = '';
    if (tweet.hasQuote || tweet.quote) {
      if (tweet.quote && depth < 2) quoted = postMarkup(tweet.quote, { collapse, quote: true, depth: depth + 1 });
      else {
        const url = postLink(tweet.quoteUrl);
        quoted = `<div class="xg-quote-unavailable">${escapeHtml(tweet.quoteLimited ? T.quote : T.quoteUnavailable)}${url ? ` · <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(T.open)}</a>` : ''}</div>`;
      }
      quoted = `<section class="xg-quoted-post" aria-label="${escapeHtml(T.quote)}">${quoted}</section>`;
    }
    const media = quote ? (tweet.media || []).slice(0, 4) : [];
    const thumbnails = media.length ? `<div class="xg-quote-media">${media.map((m, index) => {
      const image = postLink(mediaUrl(m, 'large'));
      const ratio = Number.isFinite(m.w) && m.w > 0 && Number.isFinite(m.h) && m.h > 0 ? `${m.w}/${m.h}` : '1/1';
      return image ? `<a style="aspect-ratio:${ratio}" data-xg-quote-depth="${depth}" data-xg-quote-index="${index}" href="${escapeHtml(href || image)}" target="_blank" rel="noopener noreferrer"><img src="${escapeHtml(image)}" alt="${escapeHtml(m.kind === 'photo' ? T.photos : T.videos)}" loading="lazy">${m.kind !== 'photo' ? `<span class="xg-play-center" aria-hidden="true">${ICONS.play}</span><span class="xg-play">${ICONS.play}${m.kind === 'gif' ? 'GIF' : formatDuration(m.duration)}</span>` : ''}</a>` : '';
    }).join('')}</div>` : '';
    const repost = tweet.repostedBy ? `<div class="xg-repost-label">${ICONS.repost}<span>${escapeHtml(T.reposted)}${tweet.repostedBy.screenName ? ` · @${escapeHtml(tweet.repostedBy.screenName)}` : ''}</span></div>` : '';
    return `<div class="xg-post${quote ? ' xg-post-quote' : ''}">${repost}${header}${translationMarkup(tweet, { collapse })}${thumbnails}${quoted}</div>`;
  }

  function refreshPostExpansion(host) {
    if (!host) return;
    const viewportHeight = window.visualViewport?.height || window.innerHeight || document.documentElement?.clientHeight || 0;
    const limit = Math.floor(viewportHeight * .75);
    if (limit > 0) host.style?.setProperty('--xg-text-max-height', `${limit}px`);
    for (const body of host.querySelectorAll('.xg-post-body[data-collapsed]')) {
      const copy = body.querySelector('.xg-post-copy'), button = body.querySelector('.xg-expand');
      if (copy?.clientHeight > 0 && button) {
        button.hidden = copy.scrollHeight <= (limit || copy.clientHeight) + 1;
        const expanded = body.dataset.collapsed === 'false';
        button.setAttribute('aria-expanded', String(expanded));
        button.textContent = expanded ? T.showLess : T.showMore;
      }
    }
  }

  function togglePostExpansion(event) {
    const button = event.target.closest?.('.xg-expand');
    if (!button) return;
    event.preventDefault(); event.stopPropagation();
    const body = button.closest('.xg-post-body');
    const expand = body.dataset.collapsed === 'true';
    body.dataset.collapsed = String(!expand);
    button.setAttribute('aria-expanded', String(expand));
    button.textContent = expand ? T.showLess : T.showMore;
  }

  /* ═══════════════════════════════════════════════════════════════════════
     Post translation: shared text state, with originals preserved
     ═══════════════════════════════════════════════════════════════════════ */

  function translationLanguage() {
    const cookie = (document.cookie.match(/(?:^|;\s*)lang=([^;]+)/) || [])[1];
    return [document.documentElement?.lang, cookie, navigator.language, 'en']
      .find(value => typeof value === 'string' && /^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$/i.test(value));
  }

  async function readPostTranslation(response, signal) {
    if (!response.body) throw new ApiError(T.translationFailed);
    const reader = response.body.getReader(), decoder = new TextDecoder();
    let pending = '', text = '', bytes = 0, finished = false;
    const consume = line => {
      if (!line.trim()) return;
      let chunk;
      try { chunk = JSON.parse(line); } catch { throw new ApiError(T.translationFailed); }
      if (chunk.error) throw new ApiError(T.translationFailed);
      if (chunk.result?.content_type === 'POST' && typeof chunk.result.text === 'string') text += chunk.result.text;
    };
    const abort = () => { void reader.cancel().catch(() => {}); };
    signal?.addEventListener('abort', abort, { once: true });
    try {
      while (true) {
        signal?.throwIfAborted();
        const { value, done } = await reader.read();
        signal?.throwIfAborted();
        bytes += value?.byteLength || 0;
        if (bytes > 2 * 1024 * 1024) throw new ApiError(T.translationFailed);
        pending += decoder.decode(value, { stream: !done });
        let newline;
        while ((newline = pending.indexOf('\n')) >= 0) {
          if (newline > 1024 * 1024) throw new ApiError(T.translationFailed);
          consume(pending.slice(0, newline)); pending = pending.slice(newline + 1);
        }
        if (pending.length > 1024 * 1024) throw new ApiError(T.translationFailed);
        if (done) { consume(pending); finished = true; break; }
      }
      if (!text.trim()) throw new ApiError(T.translationFailed);
      return text.trim();
    } finally {
      signal?.removeEventListener('abort', abort);
      if (!finished) void reader.cancel().catch(() => {});
      reader.releaseLock();
    }
  }

  async function fetchPostTranslation(id, language, { signal, viewerSession = ViewerSession.current() } = {}) {
    if (!/^\d+$/.test(id) || !viewerSession.viewer || !csrfToken()) throw new ApiError(T.loginRequired);
    const deadline = AbortSignal.timeout(30_000);
    signal = signal ? AbortSignal.any([signal, deadline]) : deadline;
    const url = 'https://api.x.com/2/grok/translation.json';
    const config = await XWebApi.get();
    const transaction = await XWebApi.transaction(url, 'POST', config);
    signal.throwIfAborted();
    if (viewerSession !== ViewerSession.current()) throw new ApiError(T.requestCancelled);
    const response = await fetch(url, {
      method: 'POST', mode: 'cors', credentials: 'include', signal,
      headers: { 'content-type': 'application/json', authorization: `Bearer ${BEARER}`,
        'x-csrf-token': csrfToken(), 'x-twitter-auth-type': 'OAuth2Session',
        'x-twitter-active-user': 'yes', 'x-twitter-client-language': LANG,
        ...(transaction ? { 'x-client-transaction-id': transaction } : {}) },
      body: JSON.stringify({ content_type: 'POST', id, dst_lang: language }),
    });
    const status = ApiStatus.record('PostTranslation', response);
    if (!response.ok) {
      void response.body?.cancel().catch(() => {});
      throw new ApiError(T.translationFailed, { status: response.status, retryAt: status.retryAt });
    }
    const text = await readPostTranslation(response, signal);
    if (viewerSession !== ViewerSession.current()) throw new ApiError(T.requestCancelled);
    return text;
  }

  const PostTranslations = {
    states: new Map(), session: null, pausedUntil: 0,
    syncSession() {
      const session = ViewerSession.current();
      if (session !== this.session) {
        this.cancel(); this.states.clear(); this.pausedUntil = 0; this.session = session;
      }
      return session;
    },
    cancel() { for (const state of this.states.values()) state.controller?.abort(); },
    get(tweet) {
      const session = this.syncSession(), language = translationLanguage();
      const key = `${language}:${tweet.id}`;
      if (!this.states.has(key)) this.states.set(key, { key, id: String(tweet.id), language, session,
        original: tweet.text || '', translated: '', show: false, busy: false, error: '' });
      const state = this.states.get(key);
      if (tweet.text?.length > state.original.length) state.original = tweet.text;
      return state;
    },
    current(state) { return state.session === this.syncSession() && this.states.get(state.key) === state; },
    async toggle(state) {
      if (!state?.original || !this.current(state) || state.busy) return;
      if (state.translated) { state.show = !state.show; this.render(state); return; }
      if (this.pausedUntil > Date.now()) {
        showLikeNotice(`${T.translationWait} ${Math.ceil((this.pausedUntil - Date.now()) / 1000)} ${T.seconds}.`); return;
      }
      state.busy = true; state.error = ''; state.controller = new AbortController(); this.render(state);
      try {
        const translated = await fetchPostTranslation(state.id, state.language, { signal: state.controller.signal, viewerSession: state.session });
        if (!this.current(state) || state.controller.signal.aborted) return;
        state.translated = translated; state.show = true;
      } catch (error) {
        if (!this.current(state) || state.controller.signal.aborted) return;
        state.error = `${T.translationFailed} ${userErrorMessage(error)}`;
        if (error.status === 429) this.pausedUntil = error.retryAt || Date.now() + 60_000;
        showLikeNotice(state.error);
      } finally {
        state.busy = false; state.controller = null;
        if (this.current(state)) this.render(state);
      }
    },
    render(state) {
      const text = state.show ? state.translated : state.original;
      const cards = new Set();
      for (const host of document.querySelectorAll('.xg-translation')) {
        if (host.dataset.translationKey !== state.key) continue;
        const copy = host.querySelector('.xg-post-copy');
        if (copy && copy.textContent !== text) copy.innerHTML = postTextMarkup(text);
        const caption = host.querySelector('.xg-card-text-copy');
        if (caption) caption.textContent = text;
        const line = host.querySelector('.xg-card-text-line');
        if (line) line.textContent = text.split(/\r?\n/).find(value => value.trim()) || '';
        const button = host.querySelector('.xg-translate');
        button.textContent = this.label(state); button.disabled = state.busy;
        button.setAttribute('aria-pressed', String(state.show)); button.setAttribute('aria-busy', String(state.busy));
        const status = host.querySelector('.xg-translation-status');
        status.textContent = state.error || (state.show ? T.translatedByX : '');
        status.hidden = !status.textContent;
        refreshPostExpansion(host);
        const card = host.closest('.xg-card');
        if (card) cards.add(card);
      }
      if (cards.size) document.getElementById('xg-root')?.dispatchEvent(new CustomEvent('xg-translation-change', { detail: { cards } }));
    },
    label(state) { return state.busy ? T.translating : state.show ? T.showOriginal : state.error ? T.translationRetry : T.translate; },
  };

  function translationActions(state) {
    return `<div class="xg-translation-actions"><button type="button" class="xg-translate" aria-keyshortcuts="Shift+T" aria-pressed="${state.show}" aria-busy="${state.busy}"${state.busy ? ' disabled' : ''} title="${escapeHtml(T.shortcutTranslate)} (${escapeHtml(state.language)}) · Shift+T">${escapeHtml(PostTranslations.label(state))}</button><span class="xg-translation-status" role="status"${state.error || state.show ? '' : ' hidden'}>${escapeHtml(state.error || (state.show ? T.translatedByX : ''))}</span></div>`;
  }

  function translationMarkup(tweet, options) {
    if (!tweet.text) return '';
    const state = PostTranslations.get(tweet);
    return `<div class="xg-translation" data-translation-key="${escapeHtml(state.key)}">${translationActions(state)}${postBodyMarkup(state.show ? state.translated : tweet.text, options)}</div>`;
  }

  function translatePostAction(event, tweet = null) {
    const button = event.target?.closest?.('.xg-translate');
    const host = event.target?.closest?.('.xg-translation')
      || event.target?.closest?.('.xg-post')?.querySelector(':scope > .xg-translation');
    let state = host ? PostTranslations.states.get(host.dataset.translationKey) : null;
    if (event.type !== 'click' && tweet) {
      let selected = tweet;
      while (selected && selected.id !== state?.id) selected = selected.quote;
      if (!selected) state = tweet.text ? PostTranslations.get(tweet) : null;
    }
    if (event.type === 'click' && !button) return;
    if (state) { event.preventDefault(); event.stopPropagation(); void PostTranslations.toggle(state); }
  }

  /* ═══════════════════════════════════════════════════════════════════════
     Post likes: one state per post, shared by every card and the lightbox
     ═══════════════════════════════════════════════════════════════════════ */

  const LIKE_CACHE_MS = 120_000;
  const LIKE_READ_INTERVAL_MS = 1500;
  const LIKE_HOVER_MS = 350;

  async function fetchLikeState(id, viewerSession = ViewerSession.current()) {
    const modern = XWebApi.active();
    const variables = modern ? { restId: id, withFocalTweet: true } : {
      tweetId: id, withCommunity: false, includePromotedContent: false, withVoice: false,
    };
    const json = await gql('TweetResultByRestId', variables, modern ? null : TIMELINE_FEATURES,
      modern ? null : { withArticleRichContentState: false, withArticlePlainText: false, withGrokAnalyze: false },
      { strict: true, timeoutMs: 20_000, xweb: modern, viewerSession });
    const results = json.data?.tweet_result_by_rest_id || json.data?.tweetResult;
    let tweet = results?.result;
    if (tweet?.__typename === 'TweetWithVisibilityResults') tweet = tweet.tweet;
    const liked = tweet?.perspective?.favorited ?? tweet?.legacy?.favorited;
    const resultId = String(tweet?.rest_id || tweet?.legacy?.id_str || results?.rest_id || '');
    if (resultId !== String(id) || typeof liked !== 'boolean') {
      // An absent field means unknown, never "not liked". Do not inspect quoted posts.
      const detail = !tweet ? T.likeMissingResult : resultId !== String(id) ? T.likeWrongPost : T.likeMissingFlag;
      throw new ApiError(`${T.likeStateFailed} (TweetResultByRestId: ${detail})`);
    }
    const count = tweet.counts?.favorite_count ?? tweet.legacy?.favorite_count;
    return { liked, count: Number.isFinite(count) && count >= 0 ? count : null };
  }

  async function setLikeState(id, liked, viewerSession = ViewerSession.current()) {
    const operation = liked ? 'FavoriteTweet' : 'likeButtonControlUnfavoriteMutation';
    const json = await gql(operation, { tweetId: id, engagementRequest: null }, null, null,
      { method: 'POST', strict: true, timeoutMs: 20_000, xweb: true, viewerSession });
    const result = json.data?.[liked ? 'favorite_tweet' : 'unfavorite_tweet'];
    if (result !== 'Done') throw new ApiError(T.likeFailed);
  }

  const PostLikes = {
    states: new Map(),
    session: null,
    readQueue: Promise.resolve(),
    nextReadAt: 0,
    readPausedUntil: 0,
    writePausedUntil: 0,

    syncSession() {
      const session = ViewerSession.current();
      if (session !== this.session) {
        this.session = session;
        this.states.clear();
        this.readQueue = Promise.resolve();
        this.nextReadAt = this.readPausedUntil = this.writePausedUntil = 0;
      }
      return session;
    },

    current(state) { return state.session === this.syncSession() && this.states.get(state.id) === state; },

    get(tweet) {
      const session = this.syncSession();
      const id = String(tweet.id);
      let state = this.states.get(id);
      if (!state) {
        state = { id, session, liked: typeof tweet.liked === 'boolean' ? tweet.liked : null,
          count: tweet.favs || 0, checkedAt: 0, retryAt: 0, error: '', busy: false, readPromise: null,
          revision: 0, needsVerification: false };
        this.states.set(id, state);
      }
      return state;
    },

    fresh(state) { return !state.needsVerification && state.liked !== null && state.checkedAt > 0 && Date.now() - state.checkedAt < LIKE_CACHE_MS; },

    refresh(state, { required = false, interested = () => true } = {}) {
      if (!this.current(state)) return Promise.resolve(state);
      if (this.fresh(state)) return Promise.resolve(state);
      if (state.readPromise) {
        // A click can join a queued hover; if the hover is cancelled, the click still gets a lookup.
        return state.readPromise.then(() => required && !this.fresh(state) ? this.refresh(state, { required }) : state);
      }
      const revision = state.revision;
      const obsolete = () => !this.current(state) || revision !== state.revision;
      const cancelled = () => obsolete() || (!required && (state.busy || !interested()));
      const run = async () => {
        if (this.fresh(state) || cancelled()) return state;
        const checkCooldown = () => {
          const until = Math.max(this.readPausedUntil, state.retryAt);
          if (until > Date.now()) throw new ApiError(state.error || T.likeStateFailed, { retryAt: until,
            status: this.readPausedUntil > Date.now() ? 429 : undefined });
        };
        checkCooldown();
        const wait = this.nextReadAt - Date.now();
        if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
        if (cancelled()) return state;
        checkCooldown();
        this.nextReadAt = Date.now() + LIKE_READ_INTERVAL_MS;
        try {
          const result = await fetchLikeState(state.id, state.session);
          if (obsolete()) return state;
          state.liked = result.liked;
          if (result.count !== null) state.count = result.count;
          state.checkedAt = Date.now();
          state.retryAt = 0;
          state.error = '';
          state.needsVerification = false;
          return state;
        } catch (error) {
          if (obsolete()) return state;
          state.retryAt = error.retryAt || Date.now() + 30_000;
          if (error.status === 429) this.readPausedUntil = state.retryAt;
          state.error = this.errorText(error, T.likeStateFailed);
          throw error;
        }
      };
      const request = this.readQueue.then(run);
      this.readQueue = request.catch(() => {});
      state.readPromise = request.finally(() => { state.readPromise = null; this.render(state); });
      this.render(state);
      return state.readPromise;
    },

    async toggle(state) {
      if (!this.current(state) || state.busy) return;
      state.busy = true;
      state.error = '';
      this.render(state);
      let previous = null;
      try {
        if (!state.session.viewer || !csrfToken()) throw new ApiError(T.loginRequired);
        if (this.writePausedUntil > Date.now()) throw new ApiError('rate-limited', { status: 429, retryAt: this.writePausedUntil });
        // Timeline/previous write state is sufficient for a click. A best-effort hover lookup
        // must not prevent a known action, even if that lookup is failing or still in flight.
        if (state.liked === null || state.needsVerification) await this.refresh(state, { required: true });
        if (!this.current(state)) return;
        previous = { liked: state.liked, count: state.count };
        state.revision++;
        state.error = '';
        state.retryAt = 0;
        state.liked = !state.liked;
        state.count = Math.max(0, state.count + (state.liked ? 1 : -1));
        this.render(state);
        await setLikeState(state.id, state.liked, state.session);
        if (!this.current(state)) return;
        state.checkedAt = Date.now();
        state.retryAt = 0;
        state.needsVerification = false;
        showLikeNotice(state.liked ? T.likedSuccess : T.unlikedSuccess, { success: true });
      } catch (error) {
        if (!this.current(state)) return;
        if (previous) {
          Object.assign(state, previous);
          // A network error may hide a successful write. Recheck before the next attempt.
          state.checkedAt = 0;
          state.needsVerification = true;
          if (error.status === 429) this.writePausedUntil = error.retryAt || Date.now() + 60_000;
        }
        state.error = this.errorText(error, T.likeFailed);
        showLikeNotice(state.error);
      } finally {
        state.busy = false;
        this.render(state);
      }
    },

    errorText(error, fallback) {
      if (error.status === 429) return `${T.likeWait} ${Math.max(1, Math.ceil(((error.retryAt || Date.now() + 60_000) - Date.now()) / 1000))} ${T.seconds}.`;
      const detail = userErrorMessage(error);
      return detail === fallback ? fallback : `${fallback}: ${detail}`;
    },

    render(state) {
      if (!this.current(state)) return;
      // Query only live controls, so rebuilding or closing the gallery retains no detached DOM nodes.
      for (const button of document.querySelectorAll(`.xg-like-button[data-tweet-id="${state.id}"]`)) renderLikeButton(button, state);
    },
  };

  function renderLikeButton(button, state) {
    const busy = state.busy || Boolean(state.readPromise);
    const action = state.liked === null ? T.likeUnknown : state.liked ? T.unlike : T.like;
    const title = state.error || (state.busy ? T.savingLike : state.readPromise ? T.checkingLike : action);
    const html = `${state.liked === true ? ICONS.heartFilled : ICONS.heart}<span>${formatCount(state.count)}</span>`;
    // Companions watch document mutations; do not write unchanged content on every render.
    if (button.innerHTML !== html) button.innerHTML = html;
    if (button.title !== title) button.title = title;
    if (button.disabled !== state.busy) button.disabled = state.busy;
    for (const [name, enabled] of [['xg-liked', state.liked === true], ['xg-like-unknown', state.liked === null], ['xg-like-error', Boolean(state.error)]]) {
      if (button.classList.contains(name) !== enabled) button.classList.toggle(name, enabled);
    }
    const attributes = { 'aria-label': `${action} (${T.likes}: ${state.count})`, 'aria-busy': String(busy),
      'aria-pressed': state.liked === null ? null : String(state.liked) };
    for (const [name, value] of Object.entries(attributes)) {
      if (button.getAttribute(name) === value) continue;
      if (value === null) button.removeAttribute(name); else button.setAttribute(name, value);
    }
  }

  function createLikeButton(tweet) {
    const state = PostLikes.get(tweet);
    const button = el('button', 'xg-likes xg-like-button');
    button.type = 'button';
    button.setAttribute('aria-keyshortcuts', 'L');
    button.dataset.tweetId = state.id;
    renderLikeButton(button, state);
    let timer;
    let hovered = false;
    const interested = () => button.isConnected && (hovered || document.activeElement === button);
    const schedule = () => {
      clearTimeout(timer);
      if (state.busy) return;
      timer = setTimeout(() => {
        if (!state.busy && interested()) PostLikes.refresh(state, { interested }).catch(() => {});
      }, LIKE_HOVER_MS);
    };
    button.addEventListener('mouseenter', () => { hovered = true; schedule(); });
    button.addEventListener('mouseleave', () => { hovered = false; if (document.activeElement !== button) clearTimeout(timer); });
    button.addEventListener('focus', schedule);
    button.addEventListener('blur', () => { if (!hovered) clearTimeout(timer); });
    // The gallery lets Enter/Space through; keep the control's key events local.
    button.addEventListener('keydown', (event) => event.stopPropagation());
    button.addEventListener('click', (event) => {
      event.preventDefault(); event.stopPropagation(); clearTimeout(timer);
      void PostLikes.toggle(state);
    });
    return button;
  }

  let likeNoticeTimer;
  function showLikeNotice(message, { success = false } = {}) {
    const root = document.getElementById('xg-root');
    if (!root) return;
    let notice = root.querySelector('.xg-like-notice');
    if (!notice) {
      notice = el('div', 'xg-like-notice');
      notice.setAttribute('role', 'status');
      notice.setAttribute('aria-live', 'polite');
      notice.setAttribute('aria-atomic', 'true');
      root.append(notice);
    }
    notice.classList.toggle('xg-like-success', success);
    notice.textContent = `${success ? '✓ ' : ''}${message}`;
    clearTimeout(likeNoticeTimer);
    likeNoticeTimer = setTimeout(() => notice.remove(), success ? 2400 : 6000);
  }

  /* ═══════════════════════════════════════════════════════════════════════
     Lightbox zoom and pan (all transforms stay inside the media viewport)
     ═══════════════════════════════════════════════════════════════════════ */

  class LightboxZoom {
    constructor(lightbox, onZoom) {
      this.lb = lightbox;
      this.viewport = lightbox.querySelector('.xg-lb-viewport');
      this.image = lightbox.querySelector('.xg-lb-img');
      this.video = lightbox.querySelector('.xg-lb-video');
      this.minus = lightbox.querySelector('.xg-zoom-out');
      this.plus = lightbox.querySelector('.xg-zoom-in');
      this.fit = lightbox.querySelector('.xg-zoom-fit');
      this.onZoom = onZoom;
      this.pointers = new Map();
      this.scale = 1; this.x = 0; this.y = 0;
      this.width = 1; this.height = 1;
      this.geometry = null;
      this.frame = null;
      this.suppressClickUntil = 0;
      this.image.draggable = false;
      this.minus.addEventListener('click', () => this.zoomTo(this.scale / 1.4));
      this.plus.addEventListener('click', () => this.zoomTo(this.scale * 1.4));
      this.fit.addEventListener('click', () => this.reset());
      this.viewport.addEventListener('dblclick', (e) => {
        if (this.overVideoControls(e)) return;
        e.preventDefault(); e.stopPropagation();
        if (this.scale > 1) this.reset(); else this.zoomTo(2.5, e.clientX, e.clientY);
      });
      this.viewport.addEventListener('dragstart', (e) => e.preventDefault());
      this.viewport.addEventListener('pointerdown', (e) => this.pointerDown(e));
      this.viewport.addEventListener('pointermove', (e) => this.pointerMove(e));
      for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
        this.viewport.addEventListener(name, (e) => this.pointerEnd(e));
      }
      // Capturing the synthetic click prevents a pan from pausing a video or closing the viewer.
      this.viewport.addEventListener('click', (e) => {
        if (Date.now() < this.suppressClickUntil) { e.preventDefault(); e.stopImmediatePropagation(); }
      }, true);
      this.observer = new ResizeObserver(() => this.render());
      this.observer.observe(this.viewport);
    }

    get media() { return this.image.hidden ? this.video : this.image; }

    setMedia(width, height) {
      this.width = Math.max(1, width || 1); this.height = Math.max(1, height || 1);
      this.reset();
    }

    reset() {
      if (this.frame !== null) cancelAnimationFrame(this.frame);
      this.frame = null;
      const captured = [...this.pointers.keys()];
      this.pointers.clear();
      for (const id of captured) {
        if (this.viewport.hasPointerCapture?.(id)) this.viewport.releasePointerCapture(id);
      }
      this.scale = 1; this.x = 0; this.y = 0;
      for (const media of [this.image, this.video]) media.style.transform = '';
      this.render();
    }

    render() {
      // Measure only when media/viewport changes, never on pointermove.
      const vw = this.viewport.clientWidth, vh = this.viewport.clientHeight;
      if (!vw || !vh) { this.geometry = null; return; }
      const rect = this.viewport.getBoundingClientRect();
      // Use metadata, not the loaded thumbnail's dimensions, so loading the original never jumps.
      const fit = Math.min((vw - Math.min(32, vw / 4)) / this.width, vh / this.height,
        this.media === this.image ? 1 : Infinity);
      const w = this.width * fit, h = this.height * fit;
      this.geometry = { vw, vh, w, h, left: rect.left, top: rect.top };
      if (this.media.style.width !== `${w}px`) this.media.style.width = `${w}px`;
      if (this.media.style.height !== `${h}px`) this.media.style.height = `${h}px`;
      this.clampPan();
      this.paint();
    }

    clampPan() {
      if (!this.geometry) return;
      const { vw, vh, w, h } = this.geometry;
      const maxX = Math.max(0, (w * this.scale - vw) / 2);
      const maxY = Math.max(0, (h * this.scale - vh) / 2);
      this.x = clamp(this.x, -maxX, maxX); this.y = clamp(this.y, -maxY, maxY);
    }

    paint() {
      if (!this.geometry) return;
      const transform = `translate3d(${this.x}px, ${this.y}px, 0) scale(${this.scale})`;
      if (this.media.style.transform !== transform) this.media.style.transform = transform;
      for (const [name, enabled] of [['xg-zoomed', this.scale > 1], ['xg-panning', this.pointers.size > 0 && this.scale > 1]]) {
        if (this.viewport.classList.contains(name) !== enabled) this.viewport.classList.toggle(name, enabled);
      }
      const percent = `${Math.round(this.scale * 100)}%`;
      // Changing text wakes up document-wide observers (including gallery companions).
      if (this.fit.textContent !== percent) this.fit.textContent = percent;
      if (this.minus.disabled !== (this.scale <= 1)) this.minus.disabled = this.scale <= 1;
      if (this.plus.disabled !== (this.scale >= 10)) this.plus.disabled = this.scale >= 10;
    }

    schedulePaint() {
      if (this.frame !== null) return;
      this.frame = requestAnimationFrame(() => { this.frame = null; this.paint(); });
    }

    zoomTo(scale, clientX, clientY, deferred = false) {
      if (!this.geometry) this.render();
      if (!this.geometry) return;
      const next = clamp(scale, 1, 10);
      const { left, top, vw, vh } = this.geometry;
      const ax = (clientX ?? left + vw / 2) - left - vw / 2;
      const ay = (clientY ?? top + vh / 2) - top - vh / 2;
      const ratio = next / this.scale;
      this.x = ax - (ax - this.x) * ratio;
      this.y = ay - (ay - this.y) * ratio;
      this.scale = next;
      if (next === 1) { this.x = 0; this.y = 0; }
      this.clampPan();
      if (deferred) this.schedulePaint(); else this.paint();
      this.onZoom?.(next);
    }

    wheel(e) {
      const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? this.geometry?.vh || 800 : 1;
      const delta = e.deltaY || e.deltaX;
      this.zoomTo(this.scale * Math.exp(clamp(-delta * unit * 0.002, -1.2, 1.2)), e.clientX, e.clientY, true);
    }

    overVideoControls(e) {
      if (e.target !== this.video || !this.video.controls) return false;
      const rect = this.video.getBoundingClientRect();
      // Native control events are retargeted to <video>; keep the bottom control strip interactive.
      return e.clientY >= Math.min(rect.bottom, this.viewport.getBoundingClientRect().bottom) - 56;
    }

    pointerDown(e) {
      if (this.overVideoControls(e) || (e.pointerType === 'mouse' && e.button !== 0)) return;
      if (this.scale === 1 && e.pointerType !== 'touch') return;
      if (this.pointers.size >= 2) return;
      // Refresh the origin once at gesture start in case surrounding controls changed size.
      if (this.pointers.size === 0) this.render();
      e.preventDefault();
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      this.viewport.setPointerCapture(e.pointerId);
      if (this.pointers.size === 2) this.suppressClickUntil = Date.now() + 500;
      this.paint();
    }

    pointerMove(e) {
      const previous = this.pointers.get(e.pointerId);
      if (!previous) return;
      e.preventDefault();
      const before = [...this.pointers.values()];
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const after = [...this.pointers.values()];
      if (after.length === 2) {
        const distance = (p) => Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
        const midpoint = (p) => ({ x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 });
        const a = midpoint(before), b = midpoint(after);
        this.zoomTo(this.scale * distance(after) / Math.max(1, distance(before)), a.x, a.y, true);
        this.x += b.x - a.x; this.y += b.y - a.y;
        this.suppressClickUntil = Date.now() + 500;
      } else if (this.scale > 1) {
        this.x += e.clientX - previous.x; this.y += e.clientY - previous.y;
        if (Math.hypot(e.clientX - previous.x, e.clientY - previous.y) > 0) this.suppressClickUntil = Date.now() + 500;
      }
      this.clampPan();
      this.schedulePaint();
    }

    pointerEnd(e) {
      if (!this.pointers.has(e.pointerId)) return;
      this.pointers.delete(e.pointerId);
      if (this.viewport.hasPointerCapture?.(e.pointerId)) this.viewport.releasePointerCapture(e.pointerId);
      this.schedulePaint();
    }
  }

  /* ═══════════════════════════════════════════════════════════════════════
     Image URLs
     ═══════════════════════════════════════════════════════════════════════ */

  const VARIANTS = [['small', 680], ['medium', 1200], ['large', 2048], ['orig', Infinity]];
  const VARIANT_RANK = Object.fromEntries(VARIANTS.map(([name], i) => [name, i]));
  // Image (or video poster) URL at a given size variant.
  const mediaUrl = (media, variant) => media.objectUrl || `${media.base}?format=${media.ext}&name=${variant}`;

  function pickVariant(media, cssWidth) {
    const dpr = window.devicePixelRatio || 1;
    const longestNeeded = cssWidth * dpr * Math.max(1, media.h / media.w);
    const longestAvailable = Math.max(media.w, media.h);
    const target = Math.min(longestNeeded, longestAvailable);
    for (const [name, size] of VARIANTS) if (size >= target) return name;
    return 'orig';
  }

  /* ═══════════════════════════════════════════════════════════════════════
     Perceptual signature for duplicate detection:
     dHash (64 bit) + 16x16 grayscale thumbnail for normalized cross-correlation.
     ═══════════════════════════════════════════════════════════════════════ */

  const Signature = (() => {
    const c16 = document.createElement('canvas'); c16.width = 16; c16.height = 16;
    const c9 = document.createElement('canvas'); c9.width = 9; c9.height = 8;
    const ctx16 = c16.getContext('2d', { willReadFrequently: true });
    const ctx9 = c9.getContext('2d', { willReadFrequently: true });
    const gray = (d, i) => d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114;

    function compute(img) {
      ctx16.drawImage(img, 0, 0, 16, 16);
      ctx9.drawImage(img, 0, 0, 9, 8);
      const d16 = ctx16.getImageData(0, 0, 16, 16).data;
      const d9 = ctx9.getImageData(0, 0, 9, 8).data;

      const thumb = new Float32Array(256);
      let mean = 0;
      for (let i = 0; i < 256; i++) { thumb[i] = gray(d16, i); mean += thumb[i]; }
      mean /= 256;
      let norm = 0;
      for (let i = 0; i < 256; i++) { thumb[i] -= mean; norm += thumb[i] * thumb[i]; }
      norm = Math.sqrt(norm) || 1e-6;

      let hi = 0, lo = 0;
      for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
        const bit = gray(d9, y * 9 + x) > gray(d9, y * 9 + x + 1) ? 1 : 0;
        if (y < 4) hi = (hi << 1) | bit; else lo = (lo << 1) | bit;
      }
      return { thumb, norm, hi: hi >>> 0, lo: lo >>> 0 };
    }

    function popcount(n) { n -= (n >>> 1) & 0x55555555; n = (n & 0x33333333) + ((n >>> 2) & 0x33333333); return (((n + (n >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; }

    function similar(a, b) {
      const dist = popcount(a.hi ^ b.hi) + popcount(a.lo ^ b.lo);
      if (dist > DUP_MAX_DHASH) return false;
      let dot = 0;
      for (let i = 0; i < 256; i++) dot += a.thumb[i] * b.thumb[i];
      return dot / (a.norm * b.norm) >= DUP_MIN_NCC;
    }

    return { compute, similar };
  })();

  /* ═══════════════════════════════════════════════════════════════════════
     Downloads and clipboard
     ═══════════════════════════════════════════════════════════════════════ */

  // What a download fetches: always the original. Photos use name=orig in the format X stored them in
  // (never a resized small/medium/large variant); videos and GIFs use the highest-bitrate mp4 that X offers.
  function downloadTarget(item) {
    if (item.media.kind === 'text') return null;
    const { tweet, media } = item;
    const isVideo = media.kind !== 'photo';
    const url = isVideo ? media.videoUrl : mediaUrl(media, 'orig');
    const ext = isVideo ? (media.videoUrl.match(/\.(\w+)(?:[?#]|$)/)?.[1] || 'mp4') : media.ext;
    return { url, name: `${tweet.screenName || 'x'}_${fileDate(tweet.createdAt)}_${tweet.id}_${media.index}.${ext}` };
  }

  async function downloadItem(item, button) {
    const target = downloadTarget(item);
    if (!target) return;
    const { url, name } = target;
    button?.classList.add('xg-busy');

    const viaBlob = async () => {
      const blob = item.media.blob || await (await fetch(url)).blob();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60_000);
    };

    try {
      if (GM.download && !item.media.blob) {
        await new Promise((resolve, reject) => GM.download({ url, name, saveAs: false, onload: resolve, onerror: reject, ontimeout: reject }))
          .catch(viaBlob);
      } else {
        await viaBlob();
      }
    } catch (e) {
      console.warn('[X Gallery] download failed', e);
      window.open(url, '_blank', 'noopener');
    } finally { button?.classList.remove('xg-busy'); }
  }

  async function stitchPhotos(media, isCurrent = () => true) {
    if (media.length < 2 || !media.every(attachment => attachment.kind === 'photo')) throw new Error('Not a photo group');
    const images = [];
    let canvas;
    try {
      for (const attachment of media) {
        if (!isCurrent()) return null;
        const image = new Image();
        images.push(image);
        image.crossOrigin = 'anonymous';
        image.src = mediaUrl(attachment, 'orig');
        await image.decode();
        if (!isCurrent()) return null;
        if (!(image.naturalWidth > 0 && image.naturalHeight > 0)) throw new Error('Invalid photo dimensions');
      }
      const height = Math.max(...images.map(image => image.naturalHeight));
      const widths = images.map(image => image.naturalWidth * height / image.naturalHeight);
      const width = widths.reduce((sum, value) => sum + value, 0);
      // Bound both the longest edge and the pixel allocation for unusually large originals.
      const scale = Math.min(1, 16384 / width, 16384 / height, Math.sqrt(32_000_000 / (width * height)));
      const w = Math.max(1, Math.floor(width * scale)), h = Math.max(1, Math.floor(height * scale));
      canvas = el('canvas'); canvas.width = w; canvas.height = h;
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Canvas unavailable');
      context.imageSmoothingQuality = 'high';
      let offset = 0, x = 0;
      for (let i = 0; i < images.length; i++) {
        offset += widths[i];
        const right = Math.round(offset / width * w);
        context.drawImage(images[i], x, 0, right - x, h);
        x = right;
      }
      const blob = await new Promise((resolve, reject) => canvas.toBlob(result => {
        if (result) resolve(result); else reject(new Error('Could not encode stitched PNG'));
      }, 'image/png'));
      return isCurrent() ? { blob, w, h } : null;
    } finally {
      for (const image of images) image.removeAttribute('src');
      if (canvas) { canvas.width = 0; canvas.height = 0; }
    }
  }

  async function photoPng(media) {
    if (media.blob) return media.blob;
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.src = mediaUrl(media, 'orig');
    await image.decode();
    const canvas = el('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    canvas.getContext('2d').drawImage(image, 0, 0);
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Could not encode photo as PNG'));
      }, 'image/png');
    });
  }

  /* ═══════════════════════════════════════════════════════════════════════
     Reverse image search
     ═══════════════════════════════════════════════════════════════════════ */

  const SEARCH_URL = 'https://iqdb.org/?url=';
  // IQDB gets the "large" variant of the photo (or of the video poster).
  const searchUrl = (media) => SEARCH_URL + encodeURIComponent(mediaUrl(media, 'large'));

  // Opens a URL in a background tab so the gallery keeps focus. Needs GM_openInTab; window.open is the
  // fallback (a regular new tab) when the script runs without the userscript manager.
  function openInBackground(url) {
    if (GM.openInTab) {
      try { GM.openInTab(url, { active: false, insert: true, setParent: true }); return; } catch { /* fall back */ }
    }
    window.open(url, '_blank', 'noopener');
  }

  function openInForeground(url) {
    if (GM.openInTab) {
      try { GM.openInTab(url, { active: true, insert: true, setParent: true }); return; } catch { /* fall back */ }
    }
    window.open(url, '_blank', 'noopener')?.focus?.();
  }

  function openComments(event, onOpen) {
    const link = event.target.closest?.('a.xg-comments');
    if (!link || event.defaultPrevented || event.altKey || ![0, 1].includes(event.button)) return;
    if (event.type === 'auxclick' && event.button !== 1) return;
    event.preventDefault(); event.stopPropagation();
    if (event.button === 1 || event.ctrlKey || event.metaKey || event.shiftKey) openInForeground(link.href);
    else onOpen?.(link.dataset.xgCommentId);
  }

  function positionCount(index, total) {
    return `${Number.isInteger(index) && index >= 0 && index < total ? index + 1 : '—'} / ${total}`;
  }

  class CommentsViewer {
    constructor(owner, tweet) {
      this.owner = owner;
      this.rootTweet = tweet;
      this.viewerSession = owner.viewerSession;
      this.history = [];
      this.request = 0;
      this.isOpen = false;
      this.state = this.newState(tweet);
    }

    newState(focal, rankingMode = 'Relevance') {
      return { focal, rankingMode, posts: [], cursor: null, continuations: [], consumed: new Set(),
        pages: 0, pageById: new Map(), selectionRevision: 0,
        selected: -1, scrollTop: 0, ended: false, loading: false, loaded: false, autoPaused: false, error: null, unavailable: 0 };
    }

    valid() {
      return this.isOpen && this.owner.isOpen && this.owner.checkViewer()
        && this.viewerSession === this.owner.viewerSession && this.viewerSession === ViewerSession.current();
    }

    cancel() {
      this.request++;
      this.controller?.abort();
      this.controller = null;
      this.state.loading = false;
      clearTimeout(this.retryTimer);
    }

    navigate(tweet, push = true) {
      if (!tweet || !this.valid()) return;
      if (push && tweet.id === this.state.focal.id) return;
      this.state.scrollTop = this.list?.scrollTop || 0;
      this.sort?.toggle(false);
      this.cancel(); this.closeMedia(); this.pauseMedia();
      if (push) this.history.push(this.state);
      this.state = this.newState(tweet, this.state.rankingMode);
      this.render();
      void this.load();
    }

    back() {
      if (this.media) { this.closeMedia(); return; }
      if (!this.history.length) { this.close(); return; }
      this.backTo(this.history.length - 1);
    }

    backTo(index) {
      if (!Number.isInteger(index) || index < 0 || index >= this.history.length || !this.valid()) return;
      this.sort?.toggle(false);
      this.cancel(); this.closeMedia(); this.pauseMedia();
      this.state = this.history[index];
      this.history.length = index;
      this.render();
      this.select(this.state.selected, { focus: true, scroll: false });
    }

    async load(continuation = null) {
      const state = this.state;
      if (!this.valid() || state.loading || (!continuation && state.ended)) return;
      const selectionRevision = state.selectionRevision;
      if (state.error?.retryAt > Date.now()) { this.renderStatus(); return; }
      const cursor = continuation?.cursor || state.cursor;
      this.controller = new AbortController();
      const request = ++this.request;
      state.loading = true; state.error = null;
      this.renderStatus();
      try {
        const page = await fetchConversationPage(state.focal.id, cursor, state.rankingMode,
          { signal: this.controller.signal, viewerSession: this.viewerSession });
        if (!this.valid() || request !== this.request || state !== this.state) return;
        if (page.focal) {
          state.focal = page.focal;
          if (page.focal.id === this.rootTweet.id) this.rootTweet = page.focal;
        }
        const selectedId = state.posts[state.selected]?.id;
        const known = new Set(state.posts.map(post => post.id));
        const added = page.tweets.filter(post => !known.has(post.id) && (known.add(post.id), true));
        const pageNumber = continuation ? state.pageById.get(continuation.afterId) || state.pages : ++state.pages;
        for (const post of added) state.pageById.set(post.id, pageNumber);
        const after = continuation?.afterId ? state.posts.findIndex(post => post.id === continuation.afterId) : -1;
        state.posts.splice(after >= 0 ? after + 1 : state.posts.length, 0, ...added);
        if (cursor) state.consumed.add(cursor);
        const stopOnEmpty = !page.tweets.length && (continuation ? continuation.stopOnEmpty : state.cursorStopsOnEmpty);
        const next = !stopOnEmpty && page.cursor && !state.consumed.has(page.cursor) ? page.cursor : null;
        state.continuations = state.continuations.filter(item => item.cursor !== cursor);
        const extra = [...page.continuations];
        if (continuation) {
          if (next && next !== state.cursor) extra.push({ cursor: next, kind: 'showmore', afterId: added.at(-1)?.id || continuation.afterId, stopOnEmpty: page.cursorStopsOnEmpty });
        } else { state.cursor = next; state.cursorStopsOnEmpty = page.cursorStopsOnEmpty; state.ended = !next; }
        for (const item of extra) if (!state.consumed.has(item.cursor) && item.cursor !== state.cursor
          && !state.continuations.some(other => other.cursor === item.cursor)) state.continuations.push(item);
        state.unavailable += page.unavailable;
        state.autoPaused = !added.length;
        state.selected = selectedId ? state.posts.findIndex(post => post.id === selectedId)
          : !state.loaded && selectionRevision === state.selectionRevision && state.posts.length ? 0 : -1;
        state.loading = false; state.loaded = true;
        this.render();
      } catch (error) {
        if (!this.valid() || request !== this.request || state !== this.state) return;
        state.loading = false;
        state.error = error;
        state.failedContinuation = continuation;
        this.renderStatus();
      }
    }

    button(label, icon, action, className = 'xg-pill') {
      const button = el('button', className, `${icon || ''}<span>${escapeHtml(label)}</span>`);
      button.type = 'button'; button.title = label; button.setAttribute('aria-label', label);
      button.addEventListener('click', action);
      return button;
    }

    open() {
      this.isOpen = true;
      this.previousFocus = document.activeElement;
      this.owner.stopPreview();
      for (const video of this.owner.root.querySelectorAll('video')) video.pause();
      const root = this.root = el('section', 'xg-comments-viewer');
      root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', T.comments);
      root.tabIndex = -1;
      const header = el('header', 'xg-comments-header'), toolbar = el('div', 'xg-comments-toolbar');
      this.backButton = this.button(T.back, ICONS.chevronLeft, () => this.back());
      const close = this.button(T.close, ICONS.close, () => this.close());
      this.heading = el('strong');
      this.sort = new ChoiceMenu(T.commentSort,
        [['Relevance', T.commentRelevant, ICONS.comment], ['Recency', T.recent, ICONS.clock], ['Likes', T.popular, ICONS.heart]],
        value => { this.state.rankingMode = value; this.navigate(this.state.focal, false); });
      toolbar.append(this.backButton, this.heading, this.sort.root,
        this.button(T.commentRefresh, null, () => this.navigate(this.state.focal, false)), close);
      this.preview = el('div', 'xg-comments-preview');
      this.breadcrumbs = el('nav', 'xg-comments-path');
      this.breadcrumbs.setAttribute('aria-label', T.conversationPath);
      this.threadTitle = el('div', 'xg-comments-thread-title');
      header.append(toolbar, this.breadcrumbs, this.preview, this.threadTitle);
      this.body = el('div', 'xg-comments-body');
      this.list = el('div', 'xg-comments-list'); this.list.tabIndex = -1;
      this.list.setAttribute('aria-label', T.comments);
      this.rows = el('div', 'xg-comments-rows');
      this.status = el('div', 'xg-status'); this.status.setAttribute('role', 'status');
      this.list.append(this.rows, this.status); this.body.append(this.list); root.append(header, this.body);
      this.list.addEventListener('scroll', () => {
        this.state.scrollTop = this.list.scrollTop;
        if (this.state.loaded && !this.state.error && !this.state.autoPaused && !this.media
          && this.list.scrollHeight - this.list.scrollTop - this.list.clientHeight < 250) void this.load();
      }, { passive: true });
      root.addEventListener('click', togglePostExpansion);
      root.addEventListener('click', () => this.sort.toggle(false));
      const comments = event => {
        openPostAction(event);
        openComments(event, id => { const post = this.lookup(id); if (post) this.navigate(post); });
      };
      root.addEventListener('click', comments); root.addEventListener('auxclick', comments);
      this.inertNodes = [...this.owner.root.children].map(node => [node, node.inert]);
      for (const [node] of this.inertNodes) node.inert = true;
      this.owner.root.append(root);
      this.renderRoot(); this.render(); root.focus();
      void this.load();
    }

    lookup(id) {
      return [this.rootTweet, this.state.focal, ...this.state.posts].find(post => post.id === id);
    }

    renderRoot() {
      if (!this.preview) return;
      if (this.previewTweet === this.state.focal) return;
      this.previewTweet = this.state.focal;
      this.preview.classList.remove('xg-comments-preview-expanded');
      this.preview.replaceChildren(this.postCard(this.state.focal, true));
    }

    postCard(tweet, preview = false) {
      const card = el('article', preview ? 'xg-comment-original' : 'xg-comment');
      card.dataset.commentId = tweet.id;
      if (!preview) {
        card.tabIndex = -1;
        card.addEventListener('click', () => this.select(this.state.posts.findIndex(post => post.id === tweet.id)), true);
        card.addEventListener('focusin', () => this.select(this.state.posts.findIndex(post => post.id === tweet.id)));
      } else {
        card.addEventListener('click', () => this.select(-1), true);
        card.addEventListener('focusin', () => this.select(-1));
      }
      card.innerHTML = postMarkup(tweet, { collapse: false });
      if (!preview) {
        card.pageLabel = el('div', 'xg-comment-page'); card.pageLabel.hidden = true;
        card.prepend(card.pageLabel);
      }
      for (const link of card.querySelectorAll('[data-xg-quote-depth]')) link.addEventListener('click', event => {
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        let quoted = tweet;
        for (let depth = 0; depth < Number(link.dataset.xgQuoteDepth); depth++) quoted = quoted?.quote;
        const index = Number(link.dataset.xgQuoteIndex);
        if (quoted?.media?.[index]) { event.preventDefault(); this.openMedia(quoted, index); }
      });
      const attachments = el('div', 'xg-comment-attachments');
      for (const [index, media] of (tweet.media || []).entries()) {
        const button = el('button', 'xg-comment-thumbnail'); button.type = 'button';
        button.setAttribute('aria-label', `${media.kind === 'photo' ? T.photos : T.videos} ${index + 1}`);
        const img = el('img'); img.src = mediaUrl(media, 'small'); img.alt = ''; img.loading = 'lazy';
        button.append(img);
        if (media.kind !== 'photo') button.append(el('span', 'xg-comment-play', ICONS.play));
        button.addEventListener('click', () => this.openMedia(tweet, index));
        attachments.append(button);
      }
      if (attachments.children.length) card.append(attachments);
      const actions = el('div', 'xg-comment-actions');
      actions.append(createLikeButton(tweet));
      const replies = el('span', 'xg-comment-replies', commentCountMarkup(tweet, { always: true }));
      actions.append(replies, createPostLink(tweet),
        this.button(T.copyPostUrl, ICONS.link, () => this.owner.copyPostUrl({ tweet })));
      if (preview) {
        const expanded = this.preview.classList.contains('xg-comments-preview-expanded');
        const toggle = this.button(expanded ? T.showLess : T.showMore, null, event => {
          const expanded = this.preview.classList.toggle('xg-comments-preview-expanded');
          const label = expanded ? T.showLess : T.showMore;
          event.currentTarget.querySelector('span').textContent = label;
          event.currentTarget.title = label; event.currentTarget.setAttribute('aria-label', label);
          event.currentTarget.setAttribute('aria-expanded', String(expanded));
        });
        toggle.setAttribute('aria-expanded', String(expanded)); actions.append(toggle);
      }
      card.append(actions);
      if (preview && attachments.children.length) card.prepend(attachments);
      return card;
    }

    render() {
      if (!this.root) return;
      const state = this.state, changed = this.renderedState !== state;
      this.renderRoot();
      this.sort.setValue(state.rankingMode);
      this.backButton.disabled = !this.history.length && !this.media;
      this.backButton.title = this.history.length ? `${T.back} · ${T.threadDepth} ${this.history.length - 1}` : T.back;
      this.threadTitle.textContent = this.history.length
        ? `${T.commentRepliesTo} ${state.focal.screenName ? `@${state.focal.screenName}` : state.focal.authorName || 'X'} · ${T.threadDepth} ${this.history.length}`
        : T.commentNavigation;
      this.root.classList.toggle('xg-comments-in-thread', this.history.length > 0);
      if (changed) {
        this.breadcrumbs.replaceChildren();
        [...this.history, state].forEach((entry, index) => {
          if (index) this.breadcrumbs.append(el('span', 'xg-path-separator', ICONS.chevronRight));
          const label = index ? `${index}. ${entry.focal.screenName ? `@${entry.focal.screenName}` : entry.focal.authorName || T.comments}` : T.originalPost;
          const button = this.button(label, null, () => this.backTo(index), 'xg-path-step');
          button.title = `${label}${entry.focal.text ? ` · ${entry.focal.text}` : ''}`;
          if (entry === state) { button.setAttribute('aria-current', 'page'); button.disabled = true; }
          this.breadcrumbs.append(button);
        });
      }
      if (changed) { this.pauseMedia(); this.rows.replaceChildren(); this.rowNodes = new Map(); this.renderedState = state; }
      let before = this.rows.firstChild;
      const seenPages = new Set();
      for (const tweet of state.posts) {
        let row = this.rowNodes.get(tweet.id);
        if (!row) { row = this.postCard(tweet); this.rowNodes.set(tweet.id, row); }
        const page = state.pageById.get(tweet.id);
        row.pageLabel.hidden = !page || seenPages.has(page);
        if (!row.pageLabel.hidden) { row.pageLabel.textContent = `${T.page} ${page}`; seenPages.add(page); }
        row.classList.toggle('xg-comment-nested', Boolean(tweet.replyToId && tweet.replyToId !== state.focal.id));
        if (row !== before) this.rows.insertBefore(row, before);
        before = row.nextSibling;
      }
      this.select(state.selected);
      this.renderStatus();
      if (changed) this.list.scrollTop = state.scrollTop;
    }

    renderStatus() {
      if (!this.status) return;
      const state = this.state, status = this.status;
      clearTimeout(this.retryTimer); status.replaceChildren(); status.dataset.state = 'more';
      if (state.loading) { status.append(el('div', 'xg-spinner'), el('span', null, T.loading)); return; }
      if (state.error) {
        if (state.error.retryAt > Date.now()) {
          const seconds = Math.ceil((state.error.retryAt - Date.now()) / 1000);
          status.append(el('span', null, `${escapeHtml(T.commentWait)} ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`));
          this.retryTimer = setTimeout(() => { if (this.valid()) this.renderStatus(); }, 1000);
        } else status.append(el('span', null, escapeHtml(state.error.status === 429 ? T.commentRateLimited : userErrorMessage(state.error))), this.button(T.retry, null, () => this.load(state.failedContinuation)));
        return;
      }
      if (state.unavailable) status.append(el('span', null, T.commentSomeUnavailable));
      if (state.loaded && !state.posts.length) status.append(el('span', null, T.commentsEmpty));
      if (state.autoPaused && !state.ended) status.append(el('span', null, T.commentSparse));
      for (const continuation of state.continuations) status.append(this.button(T.commentMoreReplies, ICONS.comment, () => this.load(continuation)));
      if (!state.ended) status.append(this.button(T.loadMore, null, () => this.load()));
      else if (state.posts.length && !state.continuations.length) status.append(el('span', null, T.end));
    }

    select(index, { focus = false, scroll = false } = {}) {
      index = index < 0 || !this.state.posts.length ? -1 : clamp(index, 0, this.state.posts.length - 1);
      this.state.selected = index;
      this.state.selectionRevision++;
      if (this.heading) {
        this.heading.textContent = `${T.comments} · ${positionCount(index, this.state.posts.length)}`;
        this.heading.title = T.selectedPosition;
      }
      for (const [id, row] of this.rowNodes || []) {
        const selected = id === this.state.posts[index]?.id;
        row.classList.toggle('xg-comment-selected', selected); row.tabIndex = selected ? 0 : -1;
      }
      const row = this.rowNodes?.get(this.state.posts[index]?.id);
      if (focus) row?.focus({ preventScroll: true });
      if (scroll) row?.scrollIntoView({ block: 'nearest' });
    }

    selectedTweet() { return this.media?.tweet || this.state.posts[this.state.selected] || this.state.focal; }

    onKeyDown(event) {
      const consume = () => { event.preventDefault(); event.stopPropagation(); event.stopImmediatePropagation?.(); };
      const key = /^Key[A-Z]$/.test(event.code || '') ? event.code.slice(3).toLowerCase() : event.key.toLowerCase();
      const item = { tweet: this.selectedTweet(), media: this.media?.tweet.media[this.media.index] || this.selectedTweet()?.media?.[0] };
      const choice = event.target?.closest?.('.xg-menu-wrap')?.choiceMenu;
      if (choice?.onKeyDown(event) && event.key !== 'Tab') return;
      if (event.key === 'Escape') { consume(); this.back(); return; }
      if (event.key === 'Tab') {
        const elements = [...this.root.querySelectorAll('button, a[href], select, [tabindex="0"], video[controls]')]
          .filter(node => !node.disabled && !node.closest('[inert]') && node.getClientRects().length);
        const index = elements.indexOf(document.activeElement);
        if (index < 0 || (event.shiftKey ? index === 0 : index === elements.length - 1)) { consume(); elements[event.shiftKey ? elements.length - 1 : 0]?.focus(); }
        return;
      }
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(event.target?.tagName || '') || event.target?.isContentEditable || event.target?.closest?.('[role="textbox"]');
      if (typing) return;
      if ((event.ctrlKey || event.metaKey) && key === 'c' && !event.altKey && !event.shiftKey && !window.getSelection()?.toString()) {
        if (item.media?.kind === 'photo') { consume(); if (!event.repeat) this.owner.copySelectedPhoto(item); }
        return;
      }
      if (event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
        const video = this.media?.video;
        if (video && !video.hidden && Number.isFinite(video.duration)) { consume(); video.currentTime = clamp(video.currentTime + (event.key === 'ArrowLeft' ? -10 : 10), 0, video.duration); }
        return;
      }
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (key === 't' && event.shiftKey) { consume(); if (!event.repeat) translatePostAction(event, item.tweet); return; }
      if ((event.key === 'Enter' || event.key === ' ') && event.target?.closest?.('button, a, [role="button"]')) {
        if (event.repeat && event.target.closest('.xg-like-button')) consume();
        return;
      }
      if (event.target?.tagName === 'VIDEO' && /^(Arrow|Home|End| )/.test(event.key)) { event.stopPropagation(); return; }
      if (event.key === '?') { consume(); if (!event.repeat) this.owner.openShortcutHelp(); return; }
      if (this.media && ['+', '=', '-', '0'].includes(event.key)) {
        consume(); if (event.key === '0') this.media.zoom.reset(); else this.media.zoom.zoomTo(this.media.zoom.scale * (event.key === '-' ? 1 / 1.4 : 1.4)); return;
      }
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key) || ['j', 'k'].includes(key)) {
        consume();
        const previous = ['ArrowUp', 'ArrowLeft'].includes(event.key) || key === 'k';
        if (this.media) this.showMedia(event.key === 'Home' ? 0 : event.key === 'End' ? this.media.tweet.media.length - 1 : this.media.index + (previous ? -1 : 1));
        else this.select(event.key === 'Home' ? 0 : event.key === 'End' ? this.state.posts.length - 1 : this.state.selected + (previous ? -1 : 1), { focus: true, scroll: true });
        return;
      }
      if (event.key === 'Enter' || ['p', 'o', 'l', 'd', 'r'].includes(key) || (key === 'c' && event.shiftKey)) {
        consume(); if (event.repeat) return;
        if (key === 'p') openInForeground(item.tweet.url);
        else if (key === 'o') openInBackground(item.tweet.url);
        else if (key === 'l') void PostLikes.toggle(PostLikes.get(item.tweet));
        else if (key === 'c') void this.owner.copyPostUrl(item);
        else if (key === 'd' && item.media) void downloadItem(item);
        else if (event.key === 'Enter' || key === 'r') this.navigate(item.tweet);
      }
    }

    openMedia(tweet, index) {
      if (!tweet.media?.length || !this.valid()) return;
      this.closeMedia(); this.pauseMedia();
      const root = el('section', 'xg-lb xg-comment-media'); root.tabIndex = -1;
      root.setAttribute('role', 'group'); root.setAttribute('aria-label', T.tab);
      root.innerHTML = mediaFrameMarkup() + '<div class="xg-comment-media-actions"></div>';
      this.media = { root, tweet, index, previousFocus: document.activeElement, wheelAcc: 0, wheelAt: 0,
        video: root.querySelector('.xg-lb-video'), image: root.querySelector('.xg-lb-img') };
      this.media.zoom = new LightboxZoom(root, () => {});
      root.querySelector('.xg-lb-close').addEventListener('click', () => this.closeMedia());
      root.querySelector('.xg-lb-shortcuts').addEventListener('click', () => this.owner.openShortcutHelp());
      root.querySelector('.xg-lb-prev').addEventListener('click', () => this.showMedia(this.media.index - 1));
      root.querySelector('.xg-lb-next').addEventListener('click', () => this.showMedia(this.media.index + 1));
      this.media.copy = this.button(T.copy, ICONS.copies, event => {
        const media = tweet.media[this.media.index];
        if (media.kind === 'photo') this.owner.copySelectedPhoto({ tweet, media }, event.currentTarget);
      });
      this.media.copy.title = T.copyFull; this.media.copy.setAttribute('aria-label', T.copyFull);
      this.media.error = el('div', 'xg-comment-media-error'); this.media.error.hidden = true;
      root.append(this.media.error);
      for (const element of [this.media.image, this.media.video]) element.addEventListener('error', () => {
        if (this.media?.root !== root || element.hidden || !element.getAttribute('src')) return;
        this.media.error.textContent = T.mediaUnavailable; this.media.error.hidden = false;
      });
      root.querySelector('.xg-comment-media-actions').append(
        this.button(T.download, ICONS.download, event => downloadItem({ tweet, media: tweet.media[this.media.index] }, event.currentTarget)),
        this.media.copy,
        createPostLink(tweet));
      const view = this.media;
      for (const type of ['timeupdate', 'loadedmetadata', 'durationchange', 'seeking', 'seeked', 'emptied', 'ended']) {
        view.video.addEventListener(type, () => renderMediaProgress(root, this.media === view));
      }
      view.video.addEventListener('volumechange', () => {
        if (this.media === view) this.owner.syncPlayerVolume(view.video, view.tweet.media[view.index]);
      });
      root.addEventListener('wheel', event => {
        if (!this.media || !root.querySelector('.xg-lb-stage').contains(event.target)) return;
        event.preventDefault();
        if (event.shiftKey) navigateMediaWheel(view, event, delta => this.showMedia(view.index + delta));
        else view.zoom.wheel(event);
      }, { passive: false });
      const viewport = root.querySelector('.xg-lb-viewport');
      let pointerOnBackdrop = false;
      viewport.addEventListener('pointerdown', event => { pointerOnBackdrop = event.target === viewport; }, true);
      viewport.addEventListener('click', event => {
        if (event.target === viewport && pointerOnBackdrop && Date.now() >= view.zoom.suppressClickUntil) this.closeMedia();
      });
      this.list.inert = true; this.body.append(root); this.showMedia(index); root.focus(); this.backButton.disabled = false;
    }

    showMedia(index) {
      const view = this.media;
      if (!view) return;
      view.index = clamp(index, 0, view.tweet.media.length - 1);
      const media = view.tweet.media[view.index];
      view.error.hidden = true; view.copy.hidden = media.kind !== 'photo';
      view.copy.querySelector('span').textContent = T.copy;
      view.video.pause(); view.video.removeAttribute('src'); view.video.load();
      view.image.hidden = media.kind !== 'photo'; view.video.hidden = media.kind === 'photo';
      if (media.kind === 'photo') view.image.src = mediaUrl(media, 'orig');
      else {
        view.image.removeAttribute('src');
        view.video.src = media.videoUrl; view.video.loop = media.kind === 'gif';
        view.video.controls = media.kind !== 'gif'; view.video.poster = mediaUrl(media, 'large');
        this.owner.applyVolume(view.video, media); void view.video.play().catch(() => {});
      }
      view.root.querySelector('.xg-lb-counter').textContent = `${T.photos} · ${positionCount(view.index, view.tweet.media.length)}`;
      view.root.querySelector('.xg-lb-prev').disabled = view.index === 0;
      view.root.querySelector('.xg-lb-next').disabled = view.index === view.tweet.media.length - 1;
      view.zoom.setMedia(media.w, media.h);
      renderMediaProgress(view.root, true);
    }

    closeMedia() {
      if (!this.media) return;
      const previousFocus = this.media.previousFocus;
      this.media.video.pause(); this.media.video.removeAttribute('src'); this.media.video.load();
      this.media.zoom.reset(); this.media.zoom.observer.disconnect(); this.media.root.remove(); this.media = null;
      this.list.inert = false; this.backButton.disabled = !this.history.length;
      if (previousFocus?.isConnected && !previousFocus.closest('[inert]')) previousFocus.focus({ preventScroll: true });
      else {
        this.select(this.state.selected, { focus: true });
        if (this.state.selected < 0) this.root?.focus({ preventScroll: true });
      }
    }

    pauseMedia() { for (const video of this.root?.querySelectorAll('video') || []) video.pause(); }

    close({ restoreFocus = true } = {}) {
      this.isOpen = false; this.cancel(); this.closeMedia(); this.pauseMedia(); this.root?.remove();
      for (const [node, inert] of this.inertNodes || []) node.inert = inert;
      if (this.owner.comments === this) this.owner.comments = null;
      if (restoreFocus && this.previousFocus?.isConnected) this.previousFocus.focus({ preventScroll: true });
    }
  }

  /* ═══════════════════════════════════════════════════════════════════════
     Styles
     ═══════════════════════════════════════════════════════════════════════ */

  const CSS = `
html.xg-lock { overflow: hidden !important; }
#xg-root { position: fixed; inset: 0; z-index: 2147483000; overflow-y: auto; overflow-x: hidden; background: var(--xg-bg); color: var(--xg-text);
  --xg-bottom-clearance: calc(80px + env(safe-area-inset-bottom, 0px));
  scroll-padding-bottom: var(--xg-bottom-clearance); padding-bottom: var(--xg-bottom-clearance);
  font-family: TwitterChirp, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; font-size: 15px; line-height: 20px;
  -webkit-font-smoothing: antialiased; overscroll-behavior: contain; }
#xg-root *, #xg-root *::before, #xg-root *::after { box-sizing: border-box; }
#xg-root [hidden] { display: none !important; }
#xg-root button { font: inherit; }
#xg-root svg { fill: currentColor; flex: none; }

.xg-header { position: sticky; top: 0; z-index: 3; display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 6px 8px; min-height: 53px; padding: 6px 12px 6px 8px;
  background: var(--xg-bg-a); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border-bottom: 1px solid var(--xg-border); }
.xg-round { display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 9999px; border: 0;
  background: transparent; color: var(--xg-text); cursor: pointer; transition: background-color .2s; }
.xg-round:hover { background: var(--xg-hover); }
.xg-round svg { width: 20px; height: 20px; }
.xg-heading { display: flex; align-items: center; gap: 12px; min-width: 0; flex: 1 1 auto; margin: 0 4px; }
.xg-avatar { width: 34px; height: 34px; border-radius: 9999px; object-fit: cover; background: var(--xg-surface2); flex: none; display: inline-block; }
.xg-heading-text { min-width: 0; max-width: 380px; }
.xg-name { font-weight: 700; font-size: 17px; line-height: 20px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.xg-heading-handle { color: var(--xg-text2); font-weight: 400; font-size: 13px; }
.xg-sub { color: var(--xg-text2); font-size: 13px; line-height: 16px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.xg-tools { display: contents; }
.xg-pill { position: relative; display: inline-flex; align-items: center; gap: 6px; height: 34px; padding: 0 14px; border-radius: 9999px;
  border: 1px solid var(--xg-border); background: transparent; color: var(--xg-text); font-weight: 700; font-size: 14px; line-height: 16px;
  cursor: pointer; white-space: nowrap; text-decoration: none; transition: background-color .2s, border-color .2s; }
.xg-pill:hover { background: var(--xg-hover); }
.xg-pill:disabled { opacity: .5; cursor: default; }
.xg-pill svg { width: 18px; height: 18px; }
.xg-pill.xg-active { background: var(--xg-accent); border-color: var(--xg-accent); color: #fff; }
.xg-pill.xg-active:hover { filter: brightness(0.92); }
.xg-badge { display: inline-flex; align-items: center; justify-content: center; min-width: 20px; height: 20px; padding: 0 6px; border-radius: 9999px;
  background: var(--xg-surface2); color: var(--xg-text); font-size: 12px; line-height: 12px; font-weight: 700; }
.xg-pill.xg-active .xg-badge { background: rgba(255,255,255,0.25); color: #fff; }
.xg-cols { display: inline-flex; align-items: center; height: 34px; border: 1px solid var(--xg-border); border-radius: 9999px; padding: 0 3px; color: var(--xg-text2); }
.xg-cols > svg { width: 18px; height: 18px; margin: 0 4px 0 9px; }
.xg-cols .xg-round { width: 28px; height: 28px; }
.xg-cols .xg-round svg { width: 18px; height: 18px; }
.xg-cols input { width: 36px; height: 28px; text-align: center; background: transparent; border: 0; outline: 0; color: var(--xg-text); font-weight: 700; font-size: 14px;
  -moz-appearance: textfield; appearance: textfield; }
.xg-cols input::-webkit-inner-spin-button, .xg-cols input::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
.xg-seg { display: inline-flex; align-items: center; gap: 2px; height: 34px; padding: 0 3px; border: 1px solid var(--xg-border); border-radius: 9999px; }
.xg-seg .xg-round { width: 28px; height: 28px; color: var(--xg-text2); }
.xg-seg .xg-round svg { width: 18px; height: 18px; }
.xg-seg .xg-round[aria-pressed="true"] { background: var(--xg-accent); color: #fff; }
.xg-seg .xg-round[aria-pressed="true"]:hover { filter: brightness(0.92); }
@media (max-width: 1280px) { .xg-pill .xg-label, .xg-compact-choice > span { display: none; } .xg-pill { padding: 0 10px; } }
.xg-menu-wrap { position: relative; }
.xg-menu { position: absolute; top: 40px; right: 0; z-index: 5; width: max-content; min-width: min(230px, calc(100vw - 16px)); max-width: calc(100vw - 16px); padding: 4px 0; border-radius: 16px; background: var(--xg-bg); box-shadow: var(--xg-shadow); overflow: auto; overscroll-behavior: contain; }
.xg-menu-title { padding: 10px 16px 6px; font-size: 13px; color: var(--xg-text2); }
.xg-menu-item { display: flex; align-items: center; gap: 12px; width: 100%; padding: 12px 16px; border: 0; background: transparent; color: var(--xg-text);
  font-weight: 700; font-size: 15px; cursor: pointer; text-align: left; }
.xg-menu-item:hover { background: var(--xg-hover); }
.xg-menu-item:focus-visible { background: var(--xg-hover); outline: 2px solid var(--xg-accent); outline-offset: -2px; }
.xg-round:disabled, .xg-lb-nav:disabled { opacity: .4; cursor: default; }
#xg-root :is(.xg-pill, .xg-round, .xg-lb-nav, .xg-zoom-fit):focus-visible { outline: 2px solid var(--xg-accent); outline-offset: 2px; }
.xg-menu-item svg { width: 18px; height: 18px; }
.xg-menu-item .xg-check { margin-left: auto; color: var(--xg-accent); visibility: hidden; }
.xg-menu-item[aria-checked="true"] .xg-check { visibility: visible; }
.xg-volume { min-width: 270px; padding-bottom: 8px; }
.xg-volume-row { display: flex; align-items: center; gap: 10px; padding: 2px 16px 4px 8px; }
.xg-volume-row .xg-round { width: 32px; height: 32px; }
.xg-volume-slider { flex: 1; height: 4px; margin: 0; border-radius: 2px; outline: 0; cursor: pointer; -webkit-appearance: none; appearance: none;
  background: linear-gradient(to right, var(--xg-accent) var(--xg-vol, 0%), var(--xg-border) var(--xg-vol, 0%)); }
.xg-volume-slider::-webkit-slider-thumb { -webkit-appearance: none; width: 14px; height: 14px; border-radius: 50%; border: 0; background: var(--xg-accent); box-shadow: 0 1px 3px rgba(0,0,0,.3); }
.xg-volume-slider::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; border: 0; background: var(--xg-accent); box-shadow: 0 1px 3px rgba(0,0,0,.3); }
.xg-volume-slider::-moz-range-track { height: 4px; border-radius: 2px; background: var(--xg-border); }
.xg-volume-slider::-moz-range-progress { height: 4px; border-radius: 2px; background: var(--xg-accent); }
.xg-volume-slider:focus-visible { box-shadow: 0 0 0 2px var(--xg-bg), 0 0 0 4px var(--xg-accent); }
.xg-volume-value { min-width: 42px; text-align: right; color: var(--xg-text2); font-size: 14px; font-variant-numeric: tabular-nums; }

.xg-grid { position: relative; isolation: isolate; margin: ${GRID_GAP}px; }
.xg-card { position: absolute; top: 0; left: 0; display: flex; flex-direction: column; border-radius: 12px; overflow: hidden; background: var(--xg-surface);
  contain: layout paint; content-visibility: auto; outline: 1px solid transparent; transition: outline-color .2s; }
.xg-card:hover { outline-color: var(--xg-border); }
.xg-card.xg-key-selected { z-index: 3; outline-color: transparent; }
/* A foreground ring stays visible over positioned/filtered media and video previews. */
.xg-card.xg-key-selected::after { content: ''; position: absolute; inset: 0; z-index: 4; box-sizing: border-box;
  border: 4px solid var(--xg-accent); border-radius: inherit; pointer-events: none;
  box-shadow: inset 0 0 0 1px rgba(0,0,0,.85), inset 0 0 0 2px rgba(255,255,255,.8); }
.xg-post-outline { position: absolute; z-index: 2; overflow: visible; pointer-events: none; }
#xg-root .xg-post-outline path { fill: none; stroke: currentColor; stroke-width: 3; stroke-opacity: .7;
  stroke-linejoin: round; stroke-linecap: round; transition: stroke-opacity .15s, stroke-width .15s; }
#xg-root .xg-post-outline.xg-post-outline-active path { stroke-opacity: .95; stroke-width: 4; }
@media (prefers-reduced-motion: reduce) { #xg-root .xg-post-outline path { transition: none; } }
.xg-media { display: block; position: relative; height: var(--xg-img-h); background: var(--xg-surface2); overflow: hidden; }
.xg-img { display: block; width: 100%; height: 100%; object-fit: cover; cursor: zoom-in; opacity: 0; transition: opacity .25s, filter .2s; }
#xg-root.xg-rows .xg-img { object-fit: contain; }
.xg-preview { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none; }
#xg-root.xg-rows .xg-preview { object-fit: contain; }
.xg-seek { position: absolute; left: 0; right: 0; bottom: 0; height: 16px; display: flex; align-items: flex-end; cursor: pointer; touch-action: none; }
.xg-seek-track { position: relative; width: 100%; height: 3px; background: rgba(255,255,255,.35); transition: height .12s; }
.xg-seek:hover .xg-seek-track, .xg-seek.xg-seeking .xg-seek-track { height: 5px; }
.xg-seek-fill { position: absolute; inset: 0; background: var(--xg-accent); transform-origin: 0 50%; transform: scaleX(0); }
.xg-img.xg-loaded { opacity: 1; }
.xg-group { position: absolute; left: 0; right: 0; display: flex; align-items: baseline; gap: 10px; height: ${GROUP_HEADER_H}px; padding: 22px 12px 0; }
.xg-group-title { font-size: 20px; line-height: 24px; font-weight: 800; }
.xg-group-count { color: var(--xg-text2); font-size: 15px; }
.xg-card:hover .xg-img { filter: brightness(1.06); }
.xg-count, .xg-play { position: absolute; display: inline-flex; align-items: center; gap: 4px; padding: 2px 7px; border-radius: 9999px;
  background: rgba(0,0,0,0.6); color: #fff; font-size: 12px; line-height: 16px; font-weight: 700; pointer-events: none; }
.xg-count { top: 8px; right: 8px; padding: 0; gap: 0; border: 1px solid rgba(255,255,255,.3); z-index: 2; }
.xg-play { left: 8px; bottom: 8px; padding-left: 5px; }
.xg-count svg, .xg-play svg { width: 14px; height: 14px; }
.xg-play-center { position: absolute; right: 8px; top: 8px;
  display: flex; align-items: center; justify-content: center; width: clamp(24px, 28%, 64px); aspect-ratio: 1;
  border: 1px solid rgba(255,255,255,.25); border-radius: 9999px; color: rgba(255,255,255,.7);
  background: rgba(15,20,25,.22); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  box-shadow: 0 4px 20px rgba(0,0,0,.12), inset 0 1px 0 rgba(255,255,255,.06);
  pointer-events: none; transition: opacity .18s, transform .18s, background-color .18s; }
.xg-play-center svg { width: 46%; height: 46%; margin-left: 5%; }
.xg-card:hover .xg-play-center { background: rgba(15,20,25,.32); }
.xg-play-center.xg-playing { opacity: 0; transform: scale(.9); }
.xg-card[data-kind="video"] .xg-count, .xg-card[data-kind="gif"] .xg-count { left: 8px; right: auto; }
@media (prefers-reduced-motion: reduce) { .xg-play-center { transition: none; } }
.xg-stacked .xg-img, .xg-stacked .xg-preview { object-fit: contain; }
.xg-card-nav { position: absolute; top: calc(var(--xg-img-h) / 2); transform: translateY(-50%); width: 26px; height: 26px;
  padding: 0; border: 0; border-radius: 9999px; display: flex; align-items: center; justify-content: center;
  background: rgba(0,0,0,.65); color: #fff; cursor: pointer; }
.xg-card-nav:hover { background: rgba(0,0,0,.85); }
.xg-card-nav svg { width: 18px; height: 18px; }
.xg-card-prev { left: 4px; } .xg-card-next { right: 4px; }
.xg-meta { display: flex; align-items: center; gap: 8px; height: ${META_HEIGHT}px; padding: 0 6px 0 10px; color: var(--xg-text2); font-size: 13px; line-height: 16px; }
.xg-likes { display: inline-flex; align-items: center; gap: 4px; }
.xg-comments { display: inline-flex; align-items: center; gap: 4px; flex-shrink: 0; white-space: nowrap; color: inherit; text-decoration: none; padding: 4px; margin: -4px; border-radius: 6px; }
.xg-comments:hover { color: var(--xg-accent); background: var(--xg-hover); }
.xg-comments:focus-visible { outline: 2px solid var(--xg-accent); outline-offset: 2px; }
.xg-like-button { border: 0; background: transparent; color: inherit; font: inherit; padding: 4px;
  margin-left: -4px; border-radius: 9999px; cursor: pointer; white-space: nowrap; }
.xg-like-button:hover, .xg-like-button.xg-liked { color: #f91880; }
.xg-like-button:hover { background: rgba(249,24,128,.12); }
.xg-like-button:focus-visible { outline: 2px solid #f91880; outline-offset: 2px; }
.xg-like-button[aria-busy="true"] svg { animation: xg-pulse .8s ease-in-out infinite; }
.xg-like-button:disabled { cursor: progress; }
.xg-like-button.xg-like-unknown svg { opacity: .55; }
.xg-like-error { text-decoration: underline dotted; }
.xg-like-notice { position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); z-index: 2147483200;
  max-width: min(560px, 90vw); padding: 12px 18px; border-radius: 12px; background: var(--xg-bg);
  color: var(--xg-text); border: 1px solid var(--xg-border); box-shadow: var(--xg-shadow); font-size: 14px; pointer-events: none; }
.xg-like-notice.xg-like-success { border-color: #00ba7c; }
@media (prefers-reduced-motion: reduce) { .xg-like-button[aria-busy="true"] svg { animation: none; } }
.xg-likes svg, .xg-comments svg { width: 16px; height: 16px; }
.xg-date { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.xg-spacer { flex: 1; }
.xg-icon-btn { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; border-radius: 9999px; border: 0; background: transparent;
  color: var(--xg-text2); cursor: pointer; transition: background-color .2s, color .2s; }
.xg-icon-btn svg { width: 17px; height: 17px; }
.xg-icon-btn:hover { background: var(--xg-hover); color: var(--xg-text); }
.xg-busy svg { animation: xg-pulse .8s ease-in-out infinite; }
#xg-root.xg-narrow .xg-date { display: none; }
#xg-root.xg-narrow .xg-meta .xg-comments { position: absolute; right: 8px; bottom: ${META_HEIGHT + 20}px; z-index: 1;
  padding: 2px 6px; border-radius: 9999px; background: rgba(0,0,0,.65); color: #fff; pointer-events: none; }
#xg-root.xg-compact .xg-meta { height: ${META_HEIGHT_COMPACT}px; font-size: 12px; padding: 0 4px 0 6px; gap: 4px; }
#xg-root.xg-compact .xg-meta .xg-comments { bottom: ${META_HEIGHT_COMPACT + 20}px; }
#xg-root.xg-compact .xg-likes svg { width: 14px; height: 14px; }
#xg-root.xg-compact .xg-icon-btn { width: 24px; height: 24px; }
#xg-root.xg-compact .xg-icon-btn svg { width: 15px; height: 15px; }
#xg-root.xg-tiny .xg-icon-btn { display: none; }

.xg-status { display: flex; align-items: center; justify-content: center; gap: 12px; min-height: 96px; padding: 24px 16px 40px; color: var(--xg-text2); text-align: center; }
.xg-status:is([data-state="feed-paused"], [data-state="more"], [data-state="end"]) { flex-wrap: wrap; }
.xg-status:is([data-state="feed-paused"], [data-state="more"], [data-state="end"]) > span { flex-basis: 100%; }
.xg-api { position: fixed; right: 74px; bottom: 12px; z-index: 4; width: max-content; max-width: calc(100vw - 86px);
  border: 1px solid var(--xg-border); border-radius: 18px; background: var(--xg-bg); box-shadow: var(--xg-shadow);
  font-size: 13px; line-height: 18px; }
.xg-api[open] { width: 310px; border-radius: 16px; }
.xg-api summary.xg-pill { display: flex; width: 100%; height: 36px; border: 0; list-style: none; gap: 8px; }
.xg-api summary::-webkit-details-marker { display: none; }
.xg-api summary::marker { content: ''; }
.xg-api summary .xg-badge { margin-left: auto; font-variant-numeric: tabular-nums; }
.xg-api-caret { display: flex; transition: transform .15s; }
.xg-api[open] .xg-api-caret { transform: rotate(180deg); }
.xg-api[data-error="true"] summary .xg-badge { color: #f4212e; }
.xg-api-body { padding: 12px 16px 16px; border-top: 1px solid var(--xg-border); max-height: 50vh; overflow: auto; }
.xg-api-operation { overflow-wrap: anywhere; font-weight: 700; }
.xg-api dl { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 4px 12px; margin: 8px 0 0; }
.xg-api dt { color: var(--xg-text2); }
.xg-api dd { margin: 0; text-align: right; overflow-wrap: anywhere; font-variant-numeric: tabular-nums; }
.xg-about-btn { position: fixed; right: 12px; bottom: 12px; z-index: 4; width: 54px; height: 54px; padding: 0; border-radius: 9999px; border: 1px solid var(--xg-border);
  background: #fff; box-shadow: var(--xg-shadow); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: filter .15s; }
.xg-about-btn img { display: block; width: 36px; height: 36px; margin-top: 4px; }
.xg-about-btn:hover { filter: brightness(0.92); }
.xg-about-btn::after { content: attr(data-tip); position: absolute; right: 0; bottom: 62px; padding: 3px 8px; border-radius: 4px; background: rgba(91,112,131,.95); color: #fff;
  font-size: 11px; line-height: 14px; font-weight: 400; white-space: nowrap; pointer-events: none; opacity: 0; transition: opacity .15s .35s; }
.xg-about-btn:hover::after, .xg-about-btn:focus-visible::after { opacity: 1; }
.xg-about { position: fixed; inset: 0; z-index: 2147483090; display: flex; align-items: center; justify-content: center; padding: 16px; background: rgba(0,0,0,.45); }
.xg-about-card { position: relative; width: min(440px, 100%); padding: 32px 28px 28px; border-radius: 16px; background: var(--xg-bg); color: var(--xg-text); box-shadow: var(--xg-shadow); text-align: center; }
.xg-about-close { position: absolute; top: 8px; right: 8px; }
.xg-about-logo { display: block; box-sizing: content-box; width: 96px; height: 96px; margin: 0 auto 14px; padding: 14px; border-radius: 28px; background: #fff; border: 1px solid var(--xg-border); }
.xg-about-title { margin: 0; font-size: 23px; line-height: 28px; font-weight: 800; }
.xg-about-tagline { margin: 6px 0 18px; color: var(--xg-text2); font-size: 15px; line-height: 20px; }
.xg-about-meta { display: grid; grid-template-columns: auto auto; justify-content: center; gap: 6px 16px; margin: 0 0 22px; font-size: 15px; line-height: 20px; }
.xg-about-meta dt { color: var(--xg-text2); text-align: right; }
.xg-about-meta dd { margin: 0; text-align: left; font-weight: 700; font-variant-numeric: tabular-nums; }
.xg-about-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
.xg-shortcuts { z-index: 2147483150; }
.xg-shortcuts .xg-about-card { max-height: calc(100vh - 32px); overflow: auto; text-align: left; }
.xg-shortcuts dl { display: grid; grid-template-columns: auto 1fr; gap: 10px 18px; font-size: 14px; }
.xg-shortcuts dt { font-family: monospace; white-space: nowrap; }
.xg-shortcuts dd { margin: 0; }
.xg-shortcuts p { color: var(--xg-text2); font-size: 14px; line-height: 1.4; }
.xg-link-settings { z-index: 2147483160; }
.xg-link-settings .xg-about-card { max-height: calc(100vh - 32px); overflow: auto; text-align: left; }
.xg-link-settings label { display: block; margin-top: 20px; font-size: 14px; font-weight: 700; }
.xg-link-domain { display: block; width: 100%; margin-top: 8px; padding: 10px 12px; border: 1px solid var(--xg-border); border-radius: 9px; background: var(--xg-surface); color: var(--xg-text); font: inherit; }
.xg-link-domain:focus-visible { outline: 2px solid var(--xg-accent); outline-offset: 2px; }
.xg-link-domain[aria-invalid="true"] { border-color: #f4212e; }
.xg-link-hint, .xg-link-preview { margin: 12px 0; color: var(--xg-text2); font-size: 13px; line-height: 1.5; }
.xg-link-preview { display: block; overflow-wrap: anywhere; user-select: text; }
.xg-link-settings .xg-about-links { justify-content: flex-end; margin-top: 20px; }
.xg-status .xg-pill { color: var(--xg-text); }
.xg-spinner { width: 26px; height: 26px; border-radius: 50%; border: 3px solid var(--xg-border); border-top-color: var(--xg-accent); animation: xg-spin .8s linear infinite; }
@keyframes xg-spin { to { transform: rotate(360deg); } }
@keyframes xg-pulse { 50% { opacity: .3; } }

.xg-lb { position: fixed; inset: 0; z-index: 2147483100; display: flex; flex-direction: column; contain: layout style; background: rgba(0,0,0,0.93); color: #e7e9ea; -webkit-user-select: none; user-select: none; touch-action: none; }
.xg-comments-viewer { position: fixed; inset: 0; z-index: 2147483120; display: flex; flex-direction: column; min-height: 0; background: var(--xg-bg); color: var(--xg-text); }
.xg-comments-header { flex: none; border-bottom: 1px solid var(--xg-border); background: var(--xg-bg); }
.xg-comments-toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 8px 12px; max-width: 980px; margin: auto; }
.xg-comments-toolbar strong { flex: 1 0 auto; min-width: max-content; white-space: nowrap; }
.xg-comments-preview { max-width: 960px; margin: auto; padding: 0 12px 8px; max-height: 35vh; overflow: auto; overscroll-behavior: contain; }
.xg-comments-preview-expanded { max-height: 45vh; }
.xg-comments-preview:not(.xg-comments-preview-expanded) .xg-post-copy { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.xg-comments-preview:not(.xg-comments-preview-expanded) .xg-quoted-post { display: none; }
.xg-comments-preview .xg-comment-attachments { float: right; margin: 0 0 4px 8px; }
.xg-comments-preview .xg-comment-thumbnail { width: 48px; height: 48px; }
.xg-comments-thread-title { max-width: 960px; margin: auto; padding: 4px 12px; color: var(--xg-text2); font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.xg-comments-path { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; max-width: 960px; max-height: 76px; overflow: auto; margin: auto; padding: 4px 12px 8px; }
.xg-path-step { max-width: 180px; padding: 4px 8px; border: 0; border-radius: 9999px; color: var(--xg-accent); background: transparent; cursor: pointer; }
.xg-path-step span { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.xg-path-step:hover { background: var(--xg-hover); }
.xg-path-step[aria-current] { color: var(--xg-text); background: var(--xg-surface2); font-weight: 700; cursor: default; }
.xg-path-step:focus-visible { outline: 2px solid var(--xg-accent); outline-offset: -2px; }
.xg-path-separator { display: inline-flex; color: var(--xg-text2); }
.xg-path-separator svg { width: 14px; height: 14px; }
.xg-comments-in-thread .xg-comments-thread-title { color: var(--xg-accent); font-weight: 700; }
.xg-comments-in-thread .xg-comments-preview { border-inline-start: 3px solid var(--xg-accent); }
.xg-comments-body { position: relative; flex: 1; min-height: 0; }
.xg-comments-list { height: 100%; overflow: auto; overscroll-behavior: contain; scroll-padding: 12px; }
.xg-comments-rows, .xg-comments-list > .xg-status { max-width: 820px; margin: auto; }
.xg-comment { padding: 16px; border-bottom: 1px solid var(--xg-border); border-left: 3px solid transparent; overflow-wrap: anywhere; }
.xg-comment-nested { margin-left: 24px; }
.xg-comment-selected { border-left-color: var(--xg-accent); background: var(--xg-surface); }
.xg-comment:focus-visible { outline: 2px solid var(--xg-accent); outline-offset: -2px; }
.xg-comment-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 8px; clear: both; }
.xg-comment-actions .xg-comments { display: inline-flex; gap: 5px; align-items: center; padding: 6px 10px; }
.xg-comment-actions svg { width: 18px; height: 18px; }
.xg-comment-actions .xg-like-button { position: static; }
.xg-comment-attachments { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.xg-comment-thumbnail { position: relative; width: 112px; height: 112px; padding: 0; border: 1px solid var(--xg-border); border-radius: 12px; background: var(--xg-surface2); color: var(--xg-text); overflow: hidden; cursor: pointer; }
.xg-comment-thumbnail img { width: 100%; height: 100%; object-fit: contain; }
.xg-comment-play { position: absolute; inset: 0; display: grid; place-items: center; background: rgba(0,0,0,.25); color: #fff; }
.xg-comment-play svg { width: 24px; height: 24px; }
.xg-lb.xg-comment-media { position: absolute; z-index: 2; grid-template-columns: minmax(0,1fr); grid-template-rows: 53px minmax(0,1fr) auto; background: #000; }
.xg-comment-media-actions { grid-column: 1; grid-row: 3; display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; padding: 8px; }
.xg-comment-media-actions .xg-pill { color: inherit; }
.xg-comment-media-error { position: absolute; inset: 40% 12px auto; text-align: center; pointer-events: none; }
@media (max-width: 600px) {
  .xg-comments-toolbar { gap: 4px; padding: 4px; }
  .xg-comments-toolbar .xg-pill { padding: 0 8px; font-size: 12px; }
  .xg-comments-toolbar strong { min-width: max-content; }
  .xg-comment-actions .xg-pill { padding: 0 8px; font-size: 12px; }
  .xg-comment-nested { margin-left: 12px; }
}
.xg-lb-top { display: flex; align-items: center; gap: 8px; height: 53px; padding: 0 8px; flex: none; }
.xg-lb-top .xg-round, .xg-lb-nav { color: #e7e9ea; }
.xg-lb-top .xg-round:hover, .xg-lb-nav:hover { background: rgba(255,255,255,0.15); }
.xg-lb-counter { color: #71767b; font-size: 14px; margin-left: 4px; }
.xg-lb-group-counter { display: inline-flex; align-items: center; gap: 5px; flex-shrink: 0; padding: 3px 7px; border: 1px solid rgba(255,255,255,.2); border-radius: 8px; color: #c1c7cb; font-size: 13px; white-space: nowrap; }
.xg-lb-group-counter svg { width: 14px; height: 14px; fill: currentColor; }
.xg-lb-stage { position: relative; flex: 1; display: flex; align-items: center; justify-content: center; min-height: 0; }
.xg-lb-quick-like { position: absolute; top: 8px; right: 46px; z-index: 6; display: inline-flex; align-items: center; height: 32px; box-sizing: border-box; padding: 3px 9px; border: 1px solid rgba(255,255,255,.25); border-radius: 9999px; background: rgba(0,0,0,.75); color: #e7e9ea; font-size: 14px; white-space: nowrap; }
.xg-lb-quick-like .xg-like-button { margin: 0; }
.xg-lb-quick-like svg { width: 19px; height: 19px; }
.xg-lb-viewport { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  overflow: hidden; touch-action: none; }
.xg-lb-img { max-width: calc(100vw - 32px); max-height: 100%; object-fit: contain; cursor: zoom-in; }
.xg-lb-img.xg-lb-placeholder, .xg-lb-video.xg-lb-placeholder { filter: blur(2px); }
.xg-lb-img, .xg-lb-video { flex: none; transform-origin: center; }
.xg-lb-viewport.xg-zoomed .xg-lb-img, .xg-lb-viewport.xg-zoomed .xg-lb-video { will-change: transform; }
.xg-lb-viewport.xg-zoomed, .xg-lb-viewport.xg-zoomed .xg-lb-img, .xg-lb-viewport.xg-zoomed .xg-lb-video { cursor: grab; }
.xg-lb-viewport.xg-panning, .xg-lb-viewport.xg-panning .xg-lb-img, .xg-lb-viewport.xg-panning .xg-lb-video { cursor: grabbing; }
.xg-zoom-controls { margin-left: auto; display: flex; align-items: center; gap: 4px; }
.xg-zoom-fit { min-width: 66px; border: 0; border-radius: 9999px; padding: 8px; color: inherit; background: transparent;
  cursor: pointer; font-variant-numeric: tabular-nums; }
.xg-zoom-fit:hover { background: rgba(255,255,255,.15); }
.xg-zoom-controls button:disabled { opacity: .4; cursor: default; }
.xg-lb-video { max-width: calc(100vw - 32px); max-height: 100%; outline: 0; background: #000; }
.xg-lb-progress { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; z-index: 7; background: var(--xg-border); pointer-events: none; }
.xg-lb-progress-fill { width: 100%; height: 100%; background: var(--xg-accent); transform: scaleX(0); transform-origin: left; }
.xg-lb-nav { z-index: 2; position: absolute; top: 50%; transform: translateY(-50%); width: 44px; height: 44px; border-radius: 9999px; border: 0; background: rgba(0,0,0,0.5); cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center; }
.xg-lb-nav svg { width: 22px; height: 22px; }
.xg-lb-loader { z-index: 3; position: absolute; top: 12px; right: 12px; width: 22px; height: 22px; border-width: 3px; border-color: rgba(255,255,255,.2); border-top-color: var(--xg-accent);
  pointer-events: none; animation: xg-spin .8s linear infinite, xg-appear .2s ease-out .15s both; }
@keyframes xg-appear { from { opacity: 0; } to { opacity: 1; } }
.xg-lb-prev { left: 12px; } .xg-lb-next { right: 12px; }
.xg-lb-bottom { display: flex; align-items: center; gap: 16px; padding: 12px 20px 16px; flex: none; }
.xg-lb-text { flex: 1; min-width: 0; font-size: 15px; line-height: 20px; white-space: pre-wrap; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; -webkit-user-select: text; user-select: text; }
.xg-lb-stats { display: flex; align-items: center; gap: 16px; color: #71767b; font-size: 14px; white-space: nowrap; }
.xg-lb-stats span { display: inline-flex; align-items: center; gap: 5px; }
.xg-lb-stats svg { width: 18px; height: 18px; }
.xg-lb-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.xg-lb-actions .xg-pill { color: #e7e9ea; border-color: #536471; }
.xg-lb-actions .xg-pill:hover { background: rgba(255,255,255,0.1); }
@media (max-width: 900px) { .xg-lb-stats > span:not(.xg-comments) { display: none; } .xg-lb-stats { gap: 10px; } .xg-heading-text { display: none; } }
@media (max-width: 640px) { .xg-lb-text { display: none; } }
/* Post content is selectable and can scroll independently of zoom/pan. */
.xg-post { min-width: 0; color: inherit; font-size: 15px; line-height: 21px; overflow-wrap: anywhere; }
.xg-post a { color: var(--xg-accent); text-decoration: none; }
.xg-post a:hover { text-decoration: underline; }
.xg-post-author { display: flex; gap: 9px; align-items: flex-start; margin-bottom: 10px; }
.xg-author-avatar { width: 36px; height: 36px; object-fit: cover; flex: none; border-radius: 50%; }
.xg-avatar-empty { background: var(--xg-border); }
.xg-author-info { min-width: 0; flex: 1; }
.xg-post .xg-author-link { display: flex; flex-wrap: wrap; gap: 2px 6px; color: inherit; }
.xg-author-name { font-weight: 700; }
.xg-author-handle, .xg-post .xg-post-date { color: var(--xg-text2); font-size: 12px; line-height: 17px; }
.xg-post-copy { white-space: pre-wrap; overflow-wrap: anywhere; }
.xg-post-body[data-collapsed="true"] > .xg-post-copy { max-height: var(--xg-text-max-height, 75vh); max-height: var(--xg-text-max-height, 75dvh); overflow: hidden; }
.xg-expand { border: 0; padding: 5px 0; color: var(--xg-accent); background: none; font: inherit; cursor: pointer; text-align: start; }
.xg-expand:hover { text-decoration: underline; }
.xg-quoted-post { border: 1px solid var(--xg-border); border-radius: 14px; padding: 12px; margin-top: 12px; overflow: hidden; }
.xg-post-quote { font-size: 14px; line-height: 20px; }
.xg-post-quote .xg-author-avatar { width: 26px; height: 26px; }
.xg-quote-unavailable { color: var(--xg-text2); font-size: 14px; }
.xg-quote-media { display: grid; grid-template-columns: minmax(0,1fr); gap: 8px; margin-top: 10px; border-radius: 9px; overflow: hidden; }
.xg-quote-media > a { position: relative; display: block; width: 100%; aspect-ratio: 1; overflow: hidden; background: var(--xg-surface2); }
.xg-quote-media img { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: contain; }
.xg-quote-media .xg-preview { object-fit: contain; }
.xg-quote-media > a:focus-visible { outline: 2px solid var(--xg-accent); outline-offset: -2px; }
.xg-card-text { display: none; flex: none; position: relative; height: ${CARD_TEXT_HEIGHT}px; padding: 3px 10px; font-size: 13px; line-height: 18px; color: var(--xg-text); z-index: 3; }
.xg-card-text-line { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.xg-page-start { position: absolute; top: 8px; left: 8px; z-index: 2; padding: 2px 8px; border-radius: 9999px; background: var(--xg-bg-a); color: var(--xg-text); border: 1px solid var(--xg-border); font-size: 12px; line-height: 18px; pointer-events: none; }
.xg-starts-page[data-kind="text"] .xg-text-content { padding-top: 36px; }
.xg-starts-page .xg-count ~ .xg-page-start { top: 36px; }
.xg-comment-page { color: var(--xg-text2); font-size: 12px; line-height: 20px; margin-bottom: 8px; border-bottom: 1px solid var(--xg-border); padding-bottom: 4px; }
.xg-translation-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 10px; margin-top: 4px; font-size: 13px; line-height: 20px; white-space: normal; }
.xg-translate { padding: 2px 0; border: 0; background: transparent; color: var(--xg-accent); font: inherit; cursor: pointer; }
.xg-translate:hover { text-decoration: underline; }
.xg-translate:focus-visible { outline: 2px solid var(--xg-accent); outline-offset: 1px; border-radius: 3px; }
.xg-translate:disabled { opacity: .7; cursor: progress; }
.xg-translation-status { color: var(--xg-text2); font-size: 12px; }
.xg-card-text[data-translation-key] .xg-card-text-line { padding-right: 45%; }
.xg-card-text > .xg-translation-actions { position: absolute; bottom: 1px; right: 10px; max-width: 45%; margin: 0; background: var(--xg-surface); z-index: 1; }
.xg-card-text > .xg-translation-actions .xg-translate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%; padding: 0; }
.xg-card-text .xg-translation-status { display: none; }
.xg-card-text[data-translation-key] .xg-card-text-panel { padding-bottom: 27px; }
@media (max-width: 900px) {
  .xg-heading .xg-heading-text { display: block; }
  .xg-heading { min-width: min(220px, calc(100vw - 64px)); }
  .xg-heading .xg-sub { font-variant-numeric: tabular-nums; }
}
.xg-card-text-panel { position: absolute; bottom: 0; left: 0; right: 0; height: var(--xg-caption-height, ${CARD_TEXT_HEIGHT}px); box-sizing: border-box; padding: 3px 10px; background: var(--xg-surface); opacity: 0; overflow: hidden; pointer-events: none; transition: height .18s ease, opacity .14s ease, box-shadow .18s ease; }
.xg-card-text-copy { display: block; white-space: pre-wrap; overflow-wrap: anywhere; user-select: text; }
.xg-caption-expanded .xg-card-text-panel { opacity: 1; pointer-events: auto; overflow-y: auto; overscroll-behavior: contain; box-shadow: 0 -4px 14px rgba(0,0,0,.3); }
.xg-card-text:focus-visible { outline: 2px solid var(--xg-accent); outline-offset: -2px; }
@media (prefers-reduced-motion: reduce) { .xg-card-text-panel { transition: none; } }
.xg-feed-authors { display: inline-flex; align-items: center; flex: none; padding: 0 4px 4px 0; }
.xg-card > .xg-feed-authors { position: absolute; top: 8px; left: 8px; z-index: 2; }
.xg-feed-avatar { position: relative; display: inline-flex; width: 30px; height: 30px; flex: none; border: 2px solid var(--xg-bg); border-radius: 50%; background: var(--xg-surface); color: var(--xg-text); box-shadow: 0 1px 5px rgba(0,0,0,.4); text-decoration: none; }
.xg-feed-avatar + .xg-feed-avatar { margin-left: -5px; }
.xg-feed-avatar img, .xg-feed-avatar-fallback { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; }
.xg-feed-avatar-fallback { display: grid; place-items: center; font-size: 13px; font-weight: 700; }
.xg-feed-repost { position: absolute; right: -4px; bottom: -4px; display: grid; place-items: center; width: 15px; height: 15px; border-radius: 50%; background: #00ba7c; color: #000; border: 1px solid var(--xg-bg); }
.xg-feed-repost svg { width: 11px; height: 11px; }
.xg-show-text .xg-card-text { display: block; }
.xg-media, .xg-meta { flex-shrink: 0; }
.xg-count button { display: inline-flex; align-items: center; gap: 4px; padding: 2px 7px; border: 0; border-radius: inherit; background: transparent; color: inherit; font: inherit; cursor: pointer; pointer-events: auto; }
.xg-count .xg-stitch { border-left: 1px solid rgba(255,255,255,.3); border-top-left-radius: 0; border-bottom-left-radius: 0; }
.xg-count button:hover, .xg-count button:focus-visible { background: rgba(0,0,0,.9); outline: 2px solid var(--xg-accent); outline-offset: 1px; }
.xg-count button:disabled { opacity: .5; cursor: progress; }
.xg-quote-indicator { position: absolute; top: calc(var(--xg-img-h) - 32px); right: 8px; z-index: 1; display: flex; padding: 4px; border-radius: 50%; background: rgba(0,0,0,.7); color: #fff; pointer-events: none; }
.xg-quote-indicator svg { width: 17px; height: 17px; }
.xg-text-surface { flex: 1; height: auto; min-height: 0; overflow: hidden; background: var(--xg-surface); cursor: pointer; -webkit-user-select: text; user-select: text; }
.xg-text-content { padding: 14px; }
.xg-text-content .xg-post-author { padding-right: 18px; }
.xg-text-card .xg-quote-indicator { top: 10px; right: 8px; }
.xg-text-clipped .xg-text-surface::after { content: ''; position: absolute; inset: auto 0 0; height: 48px; background: linear-gradient(transparent, var(--xg-surface)); pointer-events: none; }
.xg-read-post { display: none; position: absolute; bottom: 5px; left: 50%; transform: translateX(-50%); z-index: 1; max-width: calc(100% - 16px); border: 1px solid var(--xg-border); border-radius: 20px; padding: 4px 10px; background: var(--xg-surface); color: var(--xg-accent); cursor: pointer; font: inherit; font-size: 12px; white-space: nowrap; }
.xg-text-clipped .xg-read-post { display: block; }
.xg-post-measure { position: absolute; top: 0; left: -100000px; visibility: hidden; pointer-events: none; contain: layout style; }
.xg-lb { display: grid; grid-template-columns: minmax(0,1fr) minmax(300px,380px); grid-template-rows: 53px minmax(0,1fr); touch-action: auto; }
.xg-lb-top { grid-column: 1 / -1; }
.xg-lb-stage { grid-column: 1; grid-row: 2; min-width: 0; }
.xg-lb-img, .xg-lb-video { max-width: calc(100% - 24px); }
.xg-lb-drawer { grid-column: 2; grid-row: 2; position: relative; min-height: 0; min-width: 0; z-index: 2; }
.xg-lb-bottom { height: 100%; box-sizing: border-box; display: block; min-height: 0; overflow: auto; overscroll-behavior: contain; touch-action: pan-y; -webkit-user-select: text; user-select: text; padding: 20px 18px 28px; background: var(--xg-bg); color: var(--xg-text); border-left: 1px solid var(--xg-border); }
.xg-lb-drawer-toggle { position: absolute; top: 8px; left: -40px; width: 34px; height: 32px; z-index: 6; padding: 0; border: 1px solid var(--xg-border); border-radius: 9px; background: var(--xg-surface); color: var(--xg-text); font: 700 15px monospace; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,.3); }
.xg-lb-drawer-toggle:hover { background: var(--xg-surface2); }
.xg-lb-drawer-toggle:focus-visible { outline: 2px solid var(--xg-accent); outline-offset: 2px; }
.xg-lb-bottom[hidden], .xg-lb-drawer-toggle[hidden] { display: none; }
.xg-lb-drawer-hidden { grid-template-columns: minmax(0,1fr) 0px; }
.xg-repost-indicator { display: inline-flex; flex-shrink: 0; color: #00ba7c; }
.xg-repost-indicator svg { width: 16px; height: 16px; }
.xg-repost-label { display: flex; align-items: center; gap: 7px; margin-bottom: 10px; color: var(--xg-text2); font-size: 13px; }
.xg-repost-label svg { width: 16px; height: 16px; flex-shrink: 0; }
.xg-lb-text { display: block; white-space: normal; overflow: visible; font-size: 15px; }
.xg-lb-stats { flex-wrap: wrap; gap: 14px; margin-top: 18px; padding: 14px 0; border-top: 1px solid var(--xg-border); color: var(--xg-text2); }
.xg-lb-stats > span { display: inline-flex !important; }
.xg-lb-actions .xg-pill { color: var(--xg-text); border-color: var(--xg-border); }
.xg-lb-actions .xg-pill:hover { background: var(--xg-hover); }
.xg-lb-text-only { grid-template-columns: minmax(0,1fr); }
.xg-lb-text-only .xg-lb-stage { grid-area: 1 / 1 / -1 / -1; position: absolute; inset: 53px 0 0; pointer-events: none; }
.xg-lb-text-only .xg-lb-viewport { display: none; }
.xg-lb-text-only .xg-lb-nav { pointer-events: auto; }
.xg-lb-text-only .xg-lb-drawer { grid-column: 1; grid-row: 2; width: min(720px, calc(100% - 116px)); margin: 0 auto; }
.xg-lb-text-only .xg-lb-bottom { border: 1px solid var(--xg-border); border-radius: 16px 16px 0 0; }
@media (max-width: 900px) {
  .xg-lb { grid-template-columns: minmax(0,1fr); grid-template-rows: 53px minmax(100px,1fr) minmax(0,40vh); }
  .xg-lb-drawer { grid-column: 1; grid-row: 3; }
  .xg-lb-bottom { border-left: 0; border-top: 1px solid var(--xg-border); padding: 14px 16px 24px; }
  .xg-lb-text { display: block; }
  .xg-lb-text-only { grid-template-rows: 53px minmax(0,1fr); }
  .xg-lb-text-only .xg-lb-drawer { width: calc(100% - 96px); }
  .xg-lb-drawer-toggle { left: auto; right: 12px; top: -38px; }
  .xg-lb-quick-like { right: 52px; top: -38px; }
  .xg-lb.xg-lb-drawer-hidden { grid-template-columns: minmax(0,1fr); grid-template-rows: 53px minmax(0,1fr) 0px; }
  .xg-lb-text-only .xg-lb-prev { left: 2px; } .xg-lb-text-only .xg-lb-next { right: 2px; }
}

`;

  function injectStyles() {
    if (document.getElementById('xg-styles')) return;
    if (GM.addStyle) { const s = GM.addStyle(CSS); if (s && s.id !== undefined) s.id = 'xg-styles'; return; }
    const style = el('style'); style.id = 'xg-styles'; style.textContent = CSS; document.head.append(style);
  }

  /* ═══════════════════════════════════════════════════════════════════════
     Gallery overlay
     ═══════════════════════════════════════════════════════════════════════ */

  // Union the cards and their shared gutters, rather than outlining a bounding box
  // that could include another post when a group wraps or masonry leaves a step.
  function postOutlineContours(cards) {
    const snap = (n) => Math.round(n * 100) / 100;
    const rects = cards.map(({ x, y, width, height }) => ({
      x1: snap(x - 1), y1: snap(y - 1), x2: snap(x + width + 1), y2: snap(y + height + 1),
    }));
    const count = rects.length;
    for (let i = 0; i < count; i++) for (let j = i + 1; j < count; j++) {
      const a = rects[i], b = rects[j];
      const x1 = Math.max(a.x1, b.x1), x2 = Math.min(a.x2, b.x2);
      const y1 = Math.max(a.y1, b.y1), y2 = Math.min(a.y2, b.y2);
      const dx = x1 - Math.min(a.x2, b.x2), dy = y1 - Math.min(a.y2, b.y2);
      if (dx > 0 && dx <= GRID_GAP - 1 && y2 > y1) {
        rects.push({ x1: Math.min(a.x2, b.x2), x2: x1, y1, y2 });
      }
      if (dy > 0 && dy <= GRID_GAP - 1 && x2 > x1) {
        rects.push({ x1, x2, y1: Math.min(a.y2, b.y2), y2: y1 });
      }
    }
    const xs = [...new Set(rects.flatMap((r) => [r.x1, r.x2]))].sort((a, b) => a - b);
    const ys = [...new Set(rects.flatMap((r) => [r.y1, r.y2]))].sort((a, b) => a - b);
    const nx = xs.length - 1, ny = ys.length - 1;
    if (nx < 1 || ny < 1) return [];
    const filled = new Uint8Array(nx * ny);
    for (const r of rects) {
      const x1 = xs.indexOf(r.x1), x2 = xs.indexOf(r.x2);
      for (let y = ys.indexOf(r.y1); y < ys.indexOf(r.y2); y++) {
        filled.fill(1, y * nx + x1, y * nx + x2);
      }
    }
    const occupied = (x, y) => x >= 0 && y >= 0 && x < nx && y < ny && filled[y * nx + x];
    const edges = [], outgoing = new Map();
    const edge = (x, y, xx, yy, dir) => {
      const from = y * (nx + 1) + x, to = yy * (nx + 1) + xx;
      const e = { from, to, dir, point: [xs[x], ys[y]], used: false };
      edges.push(e);
      if (!outgoing.has(from)) outgoing.set(from, []);
      outgoing.get(from).push(e);
    };
    // Clockwise edges keep the occupied area on their right.
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) if (occupied(x, y)) {
      if (!occupied(x, y - 1)) edge(x, y, x + 1, y, 0);
      if (!occupied(x + 1, y)) edge(x + 1, y, x + 1, y + 1, 1);
      if (!occupied(x, y + 1)) edge(x + 1, y + 1, x, y + 1, 2);
      if (!occupied(x - 1, y)) edge(x, y + 1, x, y, 3);
    }
    const contours = [], turnPriority = [1, 0, 3, 2];
    for (const start of edges) {
      if (start.used) continue;
      const points = [];
      let e = start;
      do {
        e.used = true;
        points.push(e.point);
        if (e.to === start.from) break;
        // At a diagonal touch, keep separate regions separate by turning right.
        const options = (outgoing.get(e.to) || []).filter((next) => !next.used);
        const dir = e.dir;
        e = options.sort((a, b) => turnPriority[(a.dir - dir + 4) % 4] - turnPriority[(b.dir - dir + 4) % 4])[0];
      } while (e);
      contours.push(points.filter((p, i) => {
        const a = points[(i + points.length - 1) % points.length], b = points[(i + 1) % points.length];
        return (p[0] - a[0]) * (b[1] - p[1]) !== (p[1] - a[1]) * (b[0] - p[0]);
      }));
    }
    return contours;
  }

  function roundedPostOutline(contours, x, y) {
    const point = (p) => `${Math.round((p[0] - x) * 100) / 100} ${Math.round((p[1] - y) * 100) / 100}`;
    return contours.map((points) => points.map((p, i) => {
      const a = points[(i + points.length - 1) % points.length], b = points[(i + 1) % points.length];
      const before = Math.hypot(p[0] - a[0], p[1] - a[1]), after = Math.hypot(b[0] - p[0], b[1] - p[1]);
      const r = Math.min(13, before / 2, after / 2);
      const entry = [p[0] + (a[0] - p[0]) * r / before, p[1] + (a[1] - p[1]) * r / before];
      const leave = [p[0] + (b[0] - p[0]) * r / after, p[1] + (b[1] - p[1]) * r / after];
      return `${i ? 'L' : 'M'}${point(entry)}Q${point(p)} ${point(leave)}`;
    }).join('') + 'Z').join('');
  }

  // Shared controls keep profile, feed and comments interactions in sync.
  class ChoiceMenu {
    constructor(label, options, onSelect, onOpen = () => {}) {
      this.label = label; this.options = options; this.onOpen = onOpen;
      this.root = el('div', 'xg-menu-wrap');
      this.root.choiceMenu = this;
      this.button = el('button', 'xg-pill'); this.button.type = 'button';
      this.button.setAttribute('aria-haspopup', 'menu');
      this.button.setAttribute('aria-expanded', 'false');
      this.menu = el('div', 'xg-menu'); this.menu.hidden = true;
      this.menu.setAttribute('role', 'menu'); this.menu.setAttribute('aria-label', label);
      this.menu.append(el('div', 'xg-menu-title', escapeHtml(label)));
      this.items = options.map(([value, text, icon]) => {
        const item = el('button', 'xg-menu-item', `${icon || ''}<span>${escapeHtml(text)}</span><span class="xg-check">${ICONS.check}</span>`);
        item.type = 'button'; item.tabIndex = -1; item.dataset.value = value;
        item.setAttribute('role', 'menuitemradio');
        item.addEventListener('click', () => { this.toggle(false); this.button.focus(); onSelect(value); });
        this.menu.append(item);
        return item;
      });
      this.root.append(this.button, this.menu);
      this.button.addEventListener('click', event => { event.stopPropagation(); this.toggle(); });
      this.menu.addEventListener('click', event => event.stopPropagation());
      this.root.addEventListener('keydown', event => this.onKeyDown(event));
      this.root.addEventListener('focusout', event => {
        // activeElement can still be the body before a pointer-focused option receives focus.
        if (!this.root.contains(event.relatedTarget)) this.toggle(false);
      });
    }

    setValue(value, { title, label, icon } = {}) {
      const option = this.options.find(option => option[0] === value) || this.options[0];
      this.value = option[0];
      this.button.innerHTML = `${icon ?? option[2] ?? ''}<span>${escapeHtml(label ?? option[1])}</span>${ICONS.chevron}`;
      this.button.title = title || `${this.label}: ${label ?? option[1]}`;
      this.button.setAttribute('aria-label', this.button.title);
      for (const item of this.items) item.setAttribute('aria-checked', String(item.dataset.value === this.value));
    }

    toggle(force) {
      const show = (force ?? this.menu.hidden) && !this.button.disabled;
      if (show) this.onOpen();
      this.menu.hidden = !show;
      this.button.setAttribute('aria-expanded', String(show));
      if (show) {
        // Keep menus inside narrow viewports even when their trigger is at the left edge.
        this.menu.style.left = ''; this.menu.style.right = '0';
        const rect = this.menu.getBoundingClientRect();
        if (rect.left < 8) { this.menu.style.right = 'auto'; this.menu.style.left = `${8 - this.root.getBoundingClientRect().left}px`; }
        this.menu.style.maxHeight = `${Math.max(80, window.innerHeight - rect.top - 8)}px`;
        (this.items.find(item => item.dataset.value === this.value) || this.items[0])?.focus({ preventScroll: true });
      }
    }

    onKeyDown(event) {
      if (this.menu.hidden) {
        if (!['ArrowDown', 'ArrowUp'].includes(event.key) || this.button.disabled) return false;
        event.preventDefault(); event.stopPropagation(); this.toggle(true);
        if (event.key === 'ArrowUp') this.items.at(-1)?.focus();
        return true;
      }
      if (event.key === 'Escape' || event.key === 'Tab') {
        if (event.key === 'Escape') event.preventDefault();
        this.toggle(false); this.button.focus();
      } else if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
        event.preventDefault();
        const index = this.items.indexOf(document.activeElement);
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? this.items.length - 1
          : (index + (event.key === 'ArrowUp' ? -1 : 1) + this.items.length) % this.items.length;
        this.items[next]?.focus();
      } else if (event.repeat && ['Enter', ' '].includes(event.key)) event.preventDefault();
      event.stopPropagation();
      return true;
    }
  }

  function createPostLink(tweet) {
    const link = el('a', 'xg-pill xg-open', `${ICONS.external}<span>${T.open}</span>`);
    link.href = postLink(tweet.url); link.target = '_blank'; link.rel = 'noopener noreferrer';
    link.title = T.openPostHint; link.setAttribute('aria-label', T.open);
    link.setAttribute('aria-keyshortcuts', 'O P');
    return link;
  }

  function openPostAction(event) {
    const link = event.target?.closest?.('.xg-open, .xg-lb-open');
    if (!link || event.defaultPrevented || event.altKey || ![0, 1].includes(event.button)) return;
    event.preventDefault(); event.stopPropagation();
    if (event.button === 1 || event.ctrlKey || event.metaKey || event.shiftKey) openInForeground(link.href);
    else openInBackground(link.href);
  }

  function mediaFrameMarkup() {
    return `<div class="xg-lb-top">
      <button type="button" class="xg-round xg-lb-close" title="${T.close}" aria-label="${T.close}">${ICONS.close}</button>
      <span class="xg-lb-counter"></span><span class="xg-lb-group-counter" hidden></span>
      <button type="button" class="xg-round xg-lb-shortcuts" title="${T.shortcuts} (?)" aria-label="${T.shortcuts}" aria-haspopup="dialog">?</button>
      <div class="xg-zoom-controls" title="${T.zoomHint}">
        <button type="button" class="xg-round xg-zoom-out" title="${T.zoomOut}" aria-label="${T.zoomOut}">${ICONS.minus}</button>
        <button type="button" class="xg-zoom-fit" title="${T.zoomFit}" aria-label="${T.zoomFit}">100%</button>
        <button type="button" class="xg-round xg-zoom-in" title="${T.zoomIn}" aria-label="${T.zoomIn}">${ICONS.plus}</button>
      </div></div>
      <div class="xg-lb-stage">
        <button type="button" class="xg-lb-nav xg-lb-prev" title="${T.prev} (← / K)" aria-label="${T.prev}" aria-keyshortcuts="ArrowLeft K">${ICONS.chevronLeft}</button>
        <div class="xg-lb-viewport"><img class="xg-lb-img" alt=""><video class="xg-lb-video" playsinline preload="metadata" hidden></video></div>
        <div class="xg-lb-loader xg-spinner" role="status" aria-label="${T.loading}" hidden></div>
        <button type="button" class="xg-lb-nav xg-lb-next" title="${T.next} (→ / J)" aria-label="${T.next}" aria-keyshortcuts="ArrowRight J">${ICONS.chevronRight}</button>
      </div>
      <div class="xg-lb-progress" role="progressbar" aria-label="${T.videoProgress}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" hidden><div class="xg-lb-progress-fill"></div></div>`;
  }

  function renderMediaProgress(root, active) {
    const bar = root?.querySelector('.xg-lb-progress'), video = root?.querySelector('.xg-lb-video');
    if (!bar || !video) return;
    const visible = active && !video.hidden && video.readyState >= 1
      && Number.isFinite(video.duration) && video.duration > 0 && Number.isFinite(video.currentTime);
    const progress = visible ? clamp(video.currentTime / video.duration, 0, 1) : 0;
    bar.hidden = !visible;
    bar.querySelector('.xg-lb-progress-fill').style.transform = `scaleX(${progress})`;
    bar.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
  }

  function navigateMediaWheel(state, event, step) {
    const now = performance.now();
    const raw = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
    const delta = raw * (event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? 800 : 1);
    if (!delta || now - state.wheelAt < (Math.abs(delta) >= WHEEL_STEP ? 40 : WHEEL_COOLDOWN)) return;
    if (Math.sign(delta) !== Math.sign(state.wheelAcc)) state.wheelAcc = 0;
    state.wheelAcc += delta;
    if (Math.abs(state.wheelAcc) < WHEEL_STEP) return;
    step(state.wheelAcc > 0 ? 1 : -1);
    state.wheelAcc = 0; state.wheelAt = now;
  }

  class Gallery {
    get isArtistFeed() { return !this.isHome && settings.source === 'feed'; }
    get isFeed() { return this.isHome || this.isArtistFeed; }

    constructor() {
      this.root = null;
      this.isOpen = false;
      this.viewerSession = ViewerSession.current();
      this.session = 0;
      this.retryTimer = null;
      this.resetState();
      this.onKeyDown = this.onKeyDown.bind(this);
      this.onResize = debounce(() => { this.layout(); if (this.lightboxIndex >= 0) refreshPostExpansion(this.lb?.querySelector('.xg-lb-text')); }, 100);
      this.scheduleLayout = debounce(() => this.layout(), 30);
      this.onExternalHide = debounce(() => { this.layout(); this.renderHeading(); }, 30);
      this.onPageHide = () => this.saveReadingProgress();
      this.onVisibilityChange = () => { if (this.checkViewer() && document.visibilityState === 'hidden') this.saveReadingProgress(); };
      this.onViewerFocus = () => this.checkViewer();
      this.onViewerInput = (event) => {
        if (this.isOpen && !this.checkViewer()) { event.preventDefault(); event.stopImmediatePropagation(); }
      };
      this.onNativeVideoPlay = event => this.pauseNativeVideo(event.target);
    }

    resetState() {
      this.comments?.close({ restoreFocus: false });
      this.homeRequest?.abort();
      this.homeRequest = null;
      if (this.progressTimer) clearTimeout(this.progressTimer);
      this.progressTimer = null;
      this.progressEnabled = false;
      this.progressReady = false;
      this.restoringProgress = false;
      this.progressTouchedAt = 0;
      this.progressSignature = '';
      this.progressErrorShown = false;
      this.resumePaused = false;
      this.lastPage = null;
      this.stopPreview();
      this.expandedCaption = null;
      this.items = [];
      this.cardSelections = new Map();
      this.collapseOverrides = new Map();
      this.itemIds = new Set();
      this.keyIndex = new Map();     // media_key -> item (exact duplicates)
      this.signed = [];              // items with computed signatures
      this.postIds = new Set();
      this.groupHeaders = new Map();  // month key -> header element
      for (const outline of this.postOutlines?.values() || []) outline.svg.remove();
      this.postOutlines = new Map();  // post id -> cached decorative outline
      this.ordered = null;            // items in on-screen order (set by layout)
      this.navigationOrder = null;
      this.gridOrder = [];
      this.gridIndex = new Map();
      this.visibleIndex = new Map();
      this.navigationViewport = null;
      this.source = null;             // resolved source for this pagination session
      this.cursor = null;
      this.ended = false;
      this.loading = false;
      this.emptyPages = 0;
      this.emptyMediaPages = 0;
      this.feedSeenTweetIds = [];
      this.feedCursors = new Set();
      this.feedPageYield = [];
      this.feedPauseReason = null;
      this.paused = false;
      this.lightboxIndex = -1;
      this.selectedItem = null;
      this.previewFromNavigation = false;
      if (this.retryTimer) clearInterval(this.retryTimer);
      this.retryTimer = null;
    }

    /* ── lifecycle ─────────────────────────────────────────────────────── */

    pauseNativeVideo(video) {
      if (this.isOpen && video?.tagName === 'VIDEO' && !video.paused
          && !this.root?.contains(video) && !this.lb?.contains(video)) video.pause();
    }

    checkViewer() {
      if (this.viewerSession === ViewerSession.current()) return true;
      if (this.isOpen) {
        this.close({ fromPopState: true });
        if (location.hash === '#gallery') history.replaceState(history.state, '', `${location.pathname}${location.search}`);
      }
      return false;
    }

    async open(screenName, { pushHistory = true, homeFeed = null } = {}) {
      if (this.isOpen) return;
      this.viewerSession = ViewerSession.current();
      injectStyles();
      this.isOpen = true;
      this.screenName = screenName;
      this.isHome = homeFeed !== null;
      this.homeFeed = homeFeed === 'following' ? 'following' : 'for-you';
      this.user = null;
      this.session++;
      const session = this.session;

      this.palette = detectPalette();
      this.buildDom();
      document.addEventListener('play', this.onNativeVideoPlay, true);
      for (const video of document.querySelectorAll('video')) this.pauseNativeVideo(video);
      document.documentElement.classList.add('xg-lock');
      document.addEventListener('keydown', this.onKeyDown, true);
      window.addEventListener('resize', this.onResize);
      window.visualViewport?.addEventListener('resize', this.onResize);
      window.addEventListener('pagehide', this.onPageHide);
      document.addEventListener('visibilitychange', this.onVisibilityChange);
      window.addEventListener('focus', this.onViewerFocus);
      document.addEventListener('click', this.onViewerInput, true);
      document.addEventListener('pointerdown', this.onViewerInput, true);
      this.viewerTimer = setInterval(this.onViewerFocus, 1000);

      if (pushHistory && location.hash !== '#gallery') history.pushState({ xgGallery: true }, '', `${location.pathname}${location.search}#gallery`);
      this.pushedHistory = pushHistory && history.state?.xgGallery === true;

      this.layout();
      this.setStatus('loading');
      if (this.isHome) { this.loadMore(); return; }
      try {
        const user = await fetchUser(screenName);
        if (session !== this.session || !this.checkViewer()) return;
        this.user = user;
        this.progressEnabled = Boolean(this.viewerSession.viewer);
        this.progressTouchedAt = Date.now();
        this.renderHeading();
        if (!this.restoreReadingProgress()) this.loadMore();
      } catch (e) {
        if (session === this.session && this.checkViewer()) this.showError(e);
      }
    }

    close({ fromPopState = false } = {}) {
      if (!this.isOpen) return;
      PostTranslations.cancel();
      this.comments?.close({ restoreFocus: false });
      this.saveReadingProgress();
      this.isOpen = false;
      this.session++;
      this.closeLinkSettings();
      this.closeShortcutHelp();
      this.closeLightbox();
      this.closeAbout();
      this.stopPreview();
      this.observer?.disconnect();
      this.hideObserver?.disconnect();
      this.navigationObserver?.disconnect();
      ApiStatus.onChange = null;
      this.apiPanel = null;
      this.root?.remove();
      this.root = null;
      this.header = null;
      document.documentElement.classList.remove('xg-lock');
      document.removeEventListener('keydown', this.onKeyDown, true);
      window.removeEventListener('resize', this.onResize);
      window.visualViewport?.removeEventListener('resize', this.onResize);
      window.removeEventListener('pagehide', this.onPageHide);
      document.removeEventListener('visibilitychange', this.onVisibilityChange);
      window.removeEventListener('focus', this.onViewerFocus);
      document.removeEventListener('click', this.onViewerInput, true);
      document.removeEventListener('pointerdown', this.onViewerInput, true);
      document.removeEventListener('play', this.onNativeVideoPlay, true);
      clearInterval(this.viewerTimer);
      this.viewerTimer = null;
      this.resetState();
      if (!fromPopState && location.hash === '#gallery') {
        if (this.pushedHistory) history.back();
        else history.replaceState(history.state, '', `${location.pathname}${location.search}`);
      }
    }

    onKeyDown(e) {
      if (!this.checkViewer()) return;
      if (e.defaultPrevented || e.isComposing || e.keyCode === 229) return;
      const consume = () => { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation?.(); };
      const letter = /^Key[A-Z]$/.test(e.code || '') ? e.code.slice(3).toLowerCase() : e.key.toLowerCase();
      const modified = e.ctrlKey || e.metaKey || e.altKey;
      const typing = e.target?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName || '')
        || e.target?.closest?.('[role="textbox"]');
      if (this.linkSettings) {
        if (e.key === 'Escape') { consume(); this.closeLinkSettings(); }
        else if (e.key === 'Tab') {
          const controls = [...this.linkSettings.querySelectorAll('button, input')];
          const index = controls.indexOf(document.activeElement);
          if (index < 0 || (e.shiftKey ? index === 0 : index === controls.length - 1)) {
            consume(); controls[e.shiftKey ? controls.length - 1 : 0]?.focus();
          }
        }
        e.stopPropagation(); e.stopImmediatePropagation?.();
        return;
      }
      if (typing && !this.comments?.isOpen && !(e.key === 'Escape' && this.volumeMenu && !this.volumeMenu.hidden)) return;
      if (this.shortcutHelp) {
        if (e.key === 'Escape' || (!modified && e.key === '?')) { consume(); if (!e.repeat) this.closeShortcutHelp(); }
        else if (e.key === 'Tab') {
          const buttons = [...this.shortcutHelp.querySelectorAll('button')];
          const index = buttons.indexOf(document.activeElement);
          if (index < 0 || (e.shiftKey ? index === 0 : index === buttons.length - 1)) {
            consume(); buttons[e.shiftKey ? buttons.length - 1 : 0]?.focus();
          }
        }
        else e.stopPropagation();
        return;
      }
      if (this.about) {
        if (e.key === 'Escape') { consume(); this.closeAbout(); }
        return;
      }
      if (this.comments?.isOpen) { this.comments.onKeyDown(e); return; }
      if (e.target?.closest?.('.xg-menu-wrap')?.choiceMenu?.onKeyDown(e)) return;
      // Preserve native activation of buttons/links. Holding Enter on a heart must not toggle repeatedly.
      if ((e.key === 'Enter' || e.key === ' ') && e.target?.closest?.('button, a, [role="button"]')) {
        if (e.repeat && e.target.closest('.xg-like-button')) consume();
        return;
      }
      if (!modified && letter === 't') {
        consume();
        if (!e.repeat) {
          if (e.shiftKey) {
            const tweet = (this.lightboxIndex >= 0 ? this.lightboxItem() : this.selectedGridItem())?.tweet;
            if (tweet) translatePostAction(e, tweet); else showLikeNotice(T.chooseItem);
          } else this.toggleCardText();
        }
        return;
      }
      if (!modified && e.key === '?') { consume(); if (!e.repeat) this.openShortcutHelp(); return; }
      const inViewer = this.lightboxIndex >= 0;
      if (inViewer && !modified && letter === 'i') { consume(); if (!e.repeat) this.togglePostDrawer(); return; }
      if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && letter === 'c' && !window.getSelection()?.toString()) {
        const item = inViewer ? this.visibleItems()[this.lightboxIndex] : this.selectedGridItem();
        if (item?.media.kind === 'photo') {
          consume();
          if (!e.repeat) { if (inViewer) this.copyLightboxPhoto(); else this.copySelectedPhoto(item); }
          return;
        }
      }
      if (e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
        const video = this.preview?.video || (inViewer ? this.lb?.querySelector('.xg-lb-video') : null);
        if (video && !video.hidden && Number.isFinite(video.currentTime) && Number.isFinite(video.duration) && video.duration > 0) {
          consume();
          video.currentTime = clamp(video.currentTime + (e.key === 'ArrowLeft' ? -10 : 10), 0, video.duration);
        }
        return;
      }
      if (modified) return;
      if (inViewer && e.key === 'Escape') { consume(); this.closeLightbox(); return; }
      if (inViewer && ['+', '=', '-', '0'].includes(e.key)) {
        consume();
        if (e.key === '0') this.zoom?.reset();
        else this.zoom?.zoomTo(this.zoom.scale * (e.key === '-' ? 1 / 1.4 : 1.4));
        return;
      }
      // Arrow keys on a focused native player still seek/adjust volume.
      if (e.target?.tagName === 'VIDEO' && /^(Arrow|Home|End| )/.test(e.key)) { e.stopPropagation(); return; }
      const previous = e.key === 'ArrowLeft' || letter === 'k';
      const next = e.key === 'ArrowRight' || letter === 'j';
      const endpoint = e.key === 'Home' ? 'first' : e.key === 'End' ? 'last' : null;
      const inMenu = e.target?.closest?.('[role="menu"], .xg-api');
      if ((previous || next || endpoint) && !inMenu) {
        consume();
        const delta = previous ? -1 : 1;
        if (inViewer) {
          const list = this.visibleItems();
          if (list.length) this.stepLightbox(endpoint ? (endpoint === 'first' ? 0 : list.length - 1) - this.lightboxIndex : delta);
        } else this.moveGridSelection(delta, endpoint);
        return;
      }
      if ((['l', 'd', 'o', 'p', 'r'].includes(letter) || (letter === 'c' && e.shiftKey)) && !inMenu) {
        consume();
        if (e.repeat) return;
        const item = inViewer ? this.visibleItems()[this.lightboxIndex] : this.selectedGridItem();
        if (!item) { showLikeNotice(T.chooseItem); return; }
        if (letter === 'l') void PostLikes.toggle(PostLikes.get(item.tweet));
        else if (letter === 'd' && item.media.kind !== 'text') {
          const button = inViewer ? this.lb?.querySelector('.xg-lb-dl') : item.el?.querySelector('.xg-dl');
          if (button) button.click();
        } else if (letter === 'o') openInBackground(item.tweet.url);
        else if (letter === 'p') openInForeground(item.tweet.url);
        else if (letter === 'r') this.openCommentsFor(item.tweet);
        else if (letter === 'c') void this.copyPostUrl(item);
        return;
      }
      if (inViewer) { e.stopPropagation(); return; }
      if (e.key === 'Enter' && !inMenu) {
        const item = this.selectedGridItem();
        if (item) { consume(); if (!e.repeat) this.openLightbox(item); }
      } else if (e.key === 'Escape' && this.volumeMenu && !this.volumeMenu.hidden) {
        consume(); this.toggleVolumeMenu(false); this.soundBtn.focus();
      }
      else if (e.key === 'Escape') { consume(); this.close(); }
      else if (e.key === '-' || e.key === '[') { consume(); this.setColumns(settings.columns - 1); }
      else if (e.key === '=' || e.key === '+' || e.key === ']') { consume(); this.setColumns(settings.columns + 1); }
    }

    selectedGridItem() {
      const item = this.selectedItem;
      if (!item?.el || item.el.hidden) return null;
      this.indexNavigation();
      return this.visibleIndex.has(item) ? item : null;
    }

    indexNavigation() {
      const list = this.visibleItems();
      if (this.navigationOrder === list) return;
      this.navigationOrder = list;
      this.gridOrder = [];
      this.gridIndex = new Map();
      this.visibleIndex = new Map();
      this.postPositions = new Map();
      list.forEach((item, index) => {
        this.visibleIndex.set(item, index);
        if (!this.postPositions.has(item.tweet.id)) this.postPositions.set(item.tweet.id, this.postPositions.size);
        if (!item.el || item.el.hidden) return;
        this.gridIndex.set(item, this.gridOrder.length);
        this.gridOrder.push(item);
      });
    }

    measureNavigationViewport() {
      if (!this.root || !this.header || !this.grid) return;
      // Read after layout/resize, never once per item while navigating.
      this.navigationViewport = {
        height: this.root.clientHeight, header: this.header.offsetHeight,
        gridTop: this.grid.offsetTop,
        bottom: parseFloat(getComputedStyle(this.root).scrollPaddingBottom) || 80,
      };
    }

    navigationScrollTop(item) {
      const view = this.navigationViewport, rect = item.layoutRect;
      if (!view || !rect || !this.root) return undefined;
      const scroll = this.root.scrollTop;
      const top = view.gridTop + rect.y, bottom = top + rect.height;
      const visibleTop = scroll + view.header + 8, visibleBottom = scroll + view.height - view.bottom;
      // A card taller than the available viewport already covers it; preserve nearest-edge behaviour.
      if (top < visibleTop && bottom > visibleBottom) return null;
      const target = top < visibleTop ? top - view.header - 8
        : bottom > visibleBottom ? bottom - view.height + view.bottom : scroll;
      return target === scroll ? null : Math.max(0, target);
    }

    selectGridItem(item, { focus = false, scroll = false, activate = false } = {}) {
      if (!item?.el || item.el.hidden) return;
      const scrollTop = scroll ? this.navigationScrollTop(item) : undefined;
      const play = activate && this.isOpen && this.lightboxIndex < 0;
      if (play) {
        // Set ownership before focus/scroll can synthesize hover events elsewhere.
        this.previewFromNavigation = true;
        if (this.preview?.item !== item) this.stopPreview();
      }
      if (this.selectedItem !== item) {
        this.selectedItem?.el?.classList.remove('xg-key-selected');
        this.postOutlines?.get(this.selectedItem?.tweet?.id)?.svg.classList.remove('xg-post-outline-active');
        this.selectedItem = item;
        item.el.classList.add('xg-key-selected');
        this.postOutlines?.get(item.tweet?.id)?.svg.classList.add('xg-post-outline-active');
        this.scheduleReadingSave();
        this.renderReadingProgress(item.page);
        this.renderSelectionCounts();
      }
      if (focus) item.el.querySelector('.xg-media')?.focus({ preventScroll: true });
      if (scroll) {
        if (scrollTop !== undefined) {
          if (scrollTop !== null) this.root.scrollTo({ top: scrollTop, behavior: 'instant' });
        } else {
          // Before the first layout/ResizeObserver delivery, keep native scrolling available.
          const headerHeight = this.header?.offsetHeight || 53;
          item.el.style.scrollMarginTop = `${headerHeight + 8}px`;
          item.el.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
        }
      }
      if (play) this.startGridPreview(item);
    }

    pointGridItem(item) {
      this.previewFromNavigation = false;
      this.selectGridItem(item);
      if (this.preview?.item !== item) this.stopPreview();
      this.startGridPreview(item);
    }

    startGridPreview(item) {
      if (this.preview?.item === item) return;
      if (item.media.videoUrl) this.startPreview(item, item.el.querySelector('.xg-media'));
      else if (item.quotePreviews?.length) {
        // A long text card can clip the quote entirely; never play an unseen video on selection.
        const bounds = item.el.querySelector('.xg-text-surface').getBoundingClientRect();
        const visible = item.quotePreviews.find(({ link }) => {
          const rect = link.getBoundingClientRect();
          return rect.bottom > bounds.top && rect.top < bounds.bottom;
        });
        if (visible) this.startPreview(item, visible.link, visible.media);
      }
    }

    moveGridSelection(delta, endpoint = null) {
      this.releaseResumePause();
      this.indexNavigation();
      const list = this.gridOrder;
      if (!list.length) return;
      const current = this.gridIndex.get(this.selectedGridItem()) ?? -1;
      const index = endpoint === 'first' ? 0 : endpoint === 'last' ? list.length - 1
        : current < 0 ? (delta > 0 ? 0 : list.length - 1) : clamp(current + delta, 0, list.length - 1);
      this.selectGridItem(list[index], { focus: true, scroll: true, activate: true });
      if (index >= list.length - 3) this.maybeLoad();
    }

    syncGridToViewer(item) {
      if (!item?.el) return;
      // A collapsed post has only one visible card; reveal the viewed attachment first.
      if (item.el.hidden && item.stack?.includes(item)) {
        this.revealStackItem(item);
      }
      this.selectGridItem(item, { scroll: true });
    }

    revealStackItem(item) {
      if (!item?.el || this.isHidden(item)) return false;
      if (!item.el.hidden) return true;
      this.indexNavigation();
      const previous = item.stack?.find((other) => this.gridIndex.has(other));
      this.cardSelections.set(item.tweet.id, item.id);
      if (!previous?.layoutFrame) {
        this.layout();
        return !item.el.hidden;
      }
      if (this.preview?.item === previous) this.stopPreview();
      previous.el.hidden = true;
      item.el.hidden = false;
      if (item.stitchButton) item.stitchButton.hidden = previous.stitchButton?.hidden ?? false;
      if (previous.stitchButton) previous.stitchButton.hidden = true;
      item.frameRatio = previous.frameRatio;
      this.placeCard(item, ...previous.layoutFrame);
      const slot = this.gridIndex.get(previous);
      this.gridOrder[slot] = item;
      this.gridIndex.delete(previous);
      this.gridIndex.set(item, slot);
      // The slot and post-outline geometry are unchanged; viewer order includes every attachment already.
      return true;
    }

    /* ── per-artist reading checkpoints ────────────────────────────────── */

    readingAnchor() {
      if (!this.progressEnabled || !this.items.length) return null;
      if (this.lightboxIndex >= 0) return this.visibleItems()[this.lightboxIndex] || null;
      this.indexNavigation();
      const list = this.gridOrder;
      if (!list.length) return null;
      const view = this.navigationViewport;
      const line = (this.root?.scrollTop || 0) + (view?.header || 53) + 8 - (view?.gridTop || 0);
      const selected = this.selectedGridItem();
      if (selected?.layoutRect && selected.layoutRect.y + selected.layoutRect.height > line
        && selected.layoutRect.y < line + (view?.height || 800) - (view?.header || 53) - (view?.bottom || 80)) return selected;
      // Layout emits cards in nondecreasing top order, including masonry and month groups.
      let lo = 0, hi = list.length;
      while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        if ((list[mid].layoutRect?.y || 0) <= line) lo = mid + 1; else hi = mid;
      }
      let index = Math.max(0, lo - 1);
      const rect = list[index].layoutRect;
      if (rect && rect.y + rect.height <= line && lo < list.length) index = lo;
      // At a row boundary/gutter, choose the first card of that row, not a card already above view.
      const y = list[index].layoutRect?.y || 0;
      lo = 0; hi = index;
      while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        if ((list[mid].layoutRect?.y || 0) < y) lo = mid + 1; else hi = mid;
      }
      return list[lo];
    }

    scheduleReadingSave({ touch = true } = {}) {
      if (this.isHome || !this.progressEnabled || !this.progressReady || this.restoringProgress || !this.isOpen) return;
      if (touch) this.progressTouchedAt = Date.now();
      if (this.progressTimer) clearTimeout(this.progressTimer);
      this.progressTimer = setTimeout(() => this.saveReadingProgress(), 600);
    }

    saveReadingProgress() {
      if (this.progressTimer) clearTimeout(this.progressTimer);
      this.progressTimer = null;
      if (this.isHome || !this.progressEnabled || !this.progressReady || this.restoringProgress || !this.user?.id
        || !this.viewerSession.viewer || this.viewerSession !== ViewerSession.current()) return;
      const item = this.readingAnchor(), page = item?.page;
      if (!page?.tweets.length) return;
      const view = this.navigationViewport;
      const offset = item.layoutRect ? item.layoutRect.y + (view?.gridTop || 0)
        - (this.root?.scrollTop || 0) - (view?.header || 53) - 8 : 0;
      const position = { itemId: item.id, tweetId: item.tweet.id, mediaKey: item.media.key,
        offset: Math.round(offset), viewer: this.lightboxIndex >= 0 };
      const filters = { showVideos: settings.showVideos, hideDuplicates: settings.hideDuplicates,
        replies: settings.replies, multiMedia: settings.multiMedia, groupByMonth: settings.groupByMonth };
      const signature = JSON.stringify([page.number, page.inputCursor, page.source, page.sort, position, filters]);
      if (signature === this.progressSignature) return;
      const record = { version: 2, userId: String(this.user.id), screenName: this.screenName,
        updatedAt: this.progressTouchedAt || Date.now(), page, position, filters };
      if (ReadingProgress.save(this.user.id, record, this.viewerSession)) {
        this.progressSignature = signature;
        this.progressErrorShown = false;
      } else if (!this.progressErrorShown) {
        this.progressErrorShown = true;
        showLikeNotice(T.progressFailed);
      }
      this.renderReadingProgress(page);
    }

    restoreReadingProgress() {
      if (this.isHome || !this.checkViewer()) return false;
      const saved = ReadingProgress.load(this.user.id, this.isArtistFeed ? 'feed' : '', this.viewerSession);
      if (!saved) { this.renderReadingProgress(); return false; }
      this.restoringProgress = true;
      try {
        settings.sort = saved.page.sort;
        settings.source = saved.page.sourceChoice;
        const filters = saved.filters || {};
        for (const key of ['showVideos', 'hideDuplicates', 'groupByMonth']) {
          if (typeof filters[key] === 'boolean') settings[key] = filters[key];
        }
        if (['all', 'threads', 'none'].includes(filters.replies)) settings.replies = filters.replies;
        if (['all', 'vertical', 'collapse'].includes(filters.multiMedia)) settings.multiMedia = filters.multiMedia;
        saveSettings();
        this.renderSourceButton(); this.renderSortButton(); this.renderVideoButton();
        this.renderMultiButton(); this.renderGroupButton(); this.renderRepliesButton();
        this.source = saved.page.source;
        this.cursor = saved.page.nextCursor;
        this.lastPage = saved.page;
        this.ended = !this.cursor || (!this.isArtistFeed && this.cursor === saved.page.inputCursor);
        this.resumePaused = !this.ended;
        this.paused = this.resumePaused;
        this.addTweets(saved.page.tweets, saved.page);
        const position = saved.position || {};
        let item = this.items.find((it) => it.id === position.itemId)
          || this.items.find((it) => it.tweet.id === position.tweetId && it.media.key === position.mediaKey);
        if (!item || this.isHidden(item)) item = this.visibleItems()[0];
        if (item) {
          this.revealStackItem(item);
          this.selectGridItem(item);
          const view = this.navigationViewport;
          const offset = Number.isFinite(position.offset) ? position.offset : 0;
          if (view && item.layoutRect) this.root.scrollTo({
            top: Math.max(0, item.layoutRect.y + view.gridTop - view.header - 8 - offset), behavior: 'instant',
          });
          else this.selectGridItem(item, { scroll: true });
          if (position.viewer === true) this.openLightbox(item);
        }
        this.progressTouchedAt = saved.updatedAt || Date.now();
        this.progressReady = true;
        this.setStatus(this.ended ? 'end' : 'more');
        this.renderReadingProgress(saved.page);
        showLikeNotice(T.resumed, { success: true });
        return true;
      } finally { this.restoringProgress = false; }
    }

    releaseResumePause() {
      if (!this.resumePaused || this.restoringProgress) return;
      this.resumePaused = false;
      this.paused = false;
      this.setStatus(this.ended ? 'end' : 'idle');
      if (this.sentinelVisible) this.maybeLoad();
    }

    renderReadingProgress(page = null) {
      if (!this.progressLabel || !this.resetProgressBtn) return;
      this.resetProgressBtn.hidden = Boolean(this.isHome);
      if (this.isHome) { this.progressLabel.hidden = true; return; }
      page ||= this.readingAnchor()?.page;
      const text = page ? `${T.page} ${page.number}` : '';
      if (this.progressLabel.textContent !== text) this.progressLabel.textContent = text;
      this.progressLabel.hidden = !page;
      this.resetProgressBtn.disabled = !this.user || !this.viewerSession.viewer;
    }

    startFromBeginning() {
      if (this.isHome || !this.user?.id || !this.checkViewer()) return;
      if (!ReadingProgress.clear(this.user.id, this.isArtistFeed ? 'feed' : '', this.viewerSession)) { showLikeNotice(T.progressFailed); return; }
      this.restartTimeline({ discardProgress: true });
    }

    openCommentsFor(tweet) {
      if (!tweet || !this.isOpen || !this.checkViewer()) return;
      if (this.comments?.isOpen) { this.comments.navigate(tweet); return; }
      this.comments = new CommentsViewer(this, tweet);
      this.comments.open();
    }

    onCommentLink(event) {
      openComments(event, id => {
        const tweet = this.items.find(item => item.tweet.id === id)?.tweet;
        if (tweet) this.openCommentsFor(tweet);
      });
    }

    openShortcutHelp() {
      if (this.shortcutHelp || !this.root) return;
      this.shortcutReturnFocus = document.activeElement;
      const panel = el('div', 'xg-about xg-shortcuts');
      panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-label', T.shortcuts);
      const rows = [['L', T.shortcutLike], ['← / → · K / J', T.shortcutNavigate], ['Enter', T.shortcutOpen],
        ['Ctrl+← / Ctrl+→', T.shortcutSeek],
        ['Home / End', T.shortcutEnds], ['I', T.togglePostDrawer], ['T', T.textToggle], ['Shift+T', T.shortcutTranslate], ['D', T.download], ['O', T.open], ['P', T.openPostForeground], ['R', T.viewComments], ['+ / −', T.shortcutZoom], ['0', T.shortcutFit],
        ['Shift+C', T.copyPostUrl], ['Ctrl/Cmd+C', T.copyFull], ['Esc', T.shortcutClose], ['?', T.shortcuts]];
      panel.innerHTML = `<div class="xg-about-card">
        <button class="xg-round xg-about-close" aria-label="${T.close}">${ICONS.close}</button>
        <h2 class="xg-about-title">${T.shortcuts}</h2><p>${T.shortcutTarget}</p><p>${T.commentNavigation}</p>
        <dl>${rows.map(([key, label]) => `<dt>${key}</dt><dd>${label}</dd>`).join('')}</dl>
        <div class="xg-help-diagnostics"><p>${T.diagnosticsHint}</p></div></div>`;
      panel.querySelector('.xg-help-diagnostics').append(feedDiagnosticButton());
      panel.querySelector('button').addEventListener('click', () => this.closeShortcutHelp());
      panel.addEventListener('click', (e) => { if (e.target === panel) this.closeShortcutHelp(); });
      this.shortcutHelp = panel;
      this.root.append(panel);
      panel.querySelector('button').focus({ preventScroll: true });
    }

    closeShortcutHelp() {
      if (!this.shortcutHelp) return;
      this.shortcutHelp.remove(); this.shortcutHelp = null;
      if (this.isOpen && this.shortcutReturnFocus?.isConnected) this.shortcutReturnFocus.focus({ preventScroll: true });
      this.shortcutReturnFocus = null;
    }

    openLinkSettings() {
      if (this.linkSettings || !this.root) return;
      this.linkSettingsReturnFocus = document.activeElement;
      const panel = el('div', 'xg-about xg-link-settings');
      panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true');
      panel.setAttribute('aria-label', T.copiedLinkSettings);
      panel.innerHTML = `<form class="xg-about-card">
        <button type="button" class="xg-round xg-about-close" aria-label="${T.close}">${ICONS.close}</button>
        <h2 class="xg-about-title">${T.copiedLinkSettings}</h2>
        <label>${T.copiedLinkDomain}<input class="xg-link-domain" type="text" dir="ltr" placeholder="x.com" spellcheck="false" autocomplete="off" autocapitalize="off" aria-describedby="xg-link-hint"></label>
        <p class="xg-link-hint" id="xg-link-hint">${T.copiedLinkHint}</p>
        <output class="xg-link-preview" dir="ltr"></output>
        <div class="xg-about-links"><button type="button" class="xg-pill xg-link-reset">${T.useXDomain}</button>
          <button type="submit" class="xg-pill">${T.save}</button></div>
      </form>`;
      const input = panel.querySelector('input'), preview = panel.querySelector('output');
      const refresh = () => {
        const host = normalizePostLinkDomain(input.value);
        input.setCustomValidity(host ? '' : T.invalidLinkDomain);
        input.setAttribute('aria-invalid', String(!host));
        preview.textContent = host ? `https://${host}/artist/status/1234567890` : '';
      };
      input.value = settings.copyPostDomain;
      input.addEventListener('input', refresh);
      panel.querySelector('.xg-link-reset').addEventListener('click', () => { input.value = 'x.com'; refresh(); input.focus(); });
      panel.querySelector('form').addEventListener('submit', e => {
        e.preventDefault();
        refresh(); if (!input.reportValidity()) return;
        const previous = settings.copyPostDomain;
        settings.copyPostDomain = normalizePostLinkDomain(input.value);
        if (saveSettings() === false) {
          settings.copyPostDomain = previous; showLikeNotice(T.settingsSaveFailed); return;
        }
        this.closeLinkSettings(); showLikeNotice(T.settingsSaved, { success: true });
      });
      panel.querySelector('.xg-about-close').addEventListener('click', () => this.closeLinkSettings());
      panel.addEventListener('click', e => { if (e.target === panel) this.closeLinkSettings(); });
      this.linkSettings = panel; this.root.append(panel); refresh(); input.focus({ preventScroll: true }); input.select();
    }

    closeLinkSettings() {
      if (!this.linkSettings) return;
      this.linkSettings.remove(); this.linkSettings = null;
      if (this.isOpen && this.linkSettingsReturnFocus?.isConnected) this.linkSettingsReturnFocus.focus({ preventScroll: true });
      this.linkSettingsReturnFocus = null;
    }

    /* ── DOM ───────────────────────────────────────────────────────────── */

    buildDom() {
      const p = this.palette;
      const root = el('div');
      root.id = 'xg-root';
      root.dataset.xgGallery = '1';
      root.setAttribute('role', 'dialog');
      root.setAttribute('aria-label', T.tab);
      const vars = { bg: p.bg, 'bg-a': p.bgA, surface: p.surface, surface2: p.surface2, text: p.text, text2: p.text2, border: p.border, hover: p.hover, shadow: p.shadow, accent: p.accent };
      for (const [k, v] of Object.entries(vars)) root.style.setProperty(`--xg-${k}`, v);

      const header = el('header', 'xg-header');
      this.header = header;
      const back = el('button', 'xg-round', ICONS.back);
      back.title = T.back; back.setAttribute('aria-label', T.back);
      back.addEventListener('click', () => this.close());

      this.heading = el('div', 'xg-heading');
      this.renderHeading();

      const tools = el('div', 'xg-tools');
      this.feedBtns = {};
      if (this.isHome) {
        const feeds = el('div', 'xg-seg');
        feeds.setAttribute('role', 'group'); feeds.setAttribute('aria-label', T.home);
        for (const [key, label] of [['for-you', T.forYou], ['following', T.following]]) {
          const button = el('button', 'xg-pill');
          button.textContent = label;
          button.addEventListener('click', () => this.setHomeFeed(key));
          this.feedBtns[key] = button; feeds.append(button);
        }
        this.renderFeedButtons();
        const refresh = el('button', 'xg-pill'); refresh.textContent = T.refresh;
        refresh.addEventListener('click', () => this.restartTimeline({ discardProgress: true }));
        tools.append(feeds, refresh);
      }

      this.choiceMenus = {};
      const choice = (key, label, options, select) => {
        const control = new ChoiceMenu(label, options, select, () => this.closeMenus(key));
        control.button.classList.toggle('xg-compact-choice', ['multi', 'replies'].includes(key));
        this.choiceMenus[key] = control;
        this[`${key}Btn`] = control.button; this[`${key}Menu`] = control.menu;
        return control.root;
      };
      const sourceWrap = choice('source', T.source,
        [['auto', T.sourceAuto, ICONS.copies], ['media', T.sourceMedia, ICONS.grid], ['originals', T.sourcePosts, ICONS.rows], ['feed', T.sourceFeed, ICONS.repost]],
        value => this.setSource(value));
      const sortWrap = choice('sort', T.sortBy,
        [['popular', T.popular, ICONS.heart], ['recent', T.recent, ICONS.clock]], value => this.setSort(value));
      const multiWrap = choice('multi', T.multiMedia,
        [['all', T.multiAll, ICONS.copies], ['vertical', T.multiVertical, ICONS.copies], ['collapse', T.multiCollapse, ICONS.copies]],
        value => this.setMultiMedia(value));
      const repliesWrap = choice('replies', T.replies,
        [['all', T.repliesAll, ICONS.reply], ['threads', T.repliesThreads, ICONS.reply], ['none', T.repliesNone, ICONS.reply]],
        value => this.setReplies(value));
      this.renderSourceButton(); this.renderSortButton(); this.renderMultiButton(); this.renderRepliesButton();

      // Columns
      const cols = el('div', 'xg-cols', ICONS.columns);
      cols.title = T.columns;
      const minus = el('button', 'xg-round', ICONS.minus); minus.title = T.fewer; minus.setAttribute('aria-label', T.fewer);
      const plus = el('button', 'xg-round', ICONS.plus); plus.title = T.more; plus.setAttribute('aria-label', T.more);
      this.colsInput = el('input');
      this.colsInput.type = 'number'; this.colsInput.min = '1'; this.colsInput.max = '200'; this.colsInput.step = '1'; this.colsInput.value = settings.columns;
      this.colsInput.setAttribute('aria-label', T.columns);
      minus.addEventListener('click', () => this.setColumns(settings.columns - 1));
      plus.addEventListener('click', () => this.setColumns(settings.columns + 1));
      this.colsInput.addEventListener('change', () => this.setColumns(parseInt(this.colsInput.value, 10)));
      this.colsInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') this.colsInput.blur(); });
      cols.append(minus, this.colsInput, plus);

      // Layout: masonry / aligned rows
      const seg = el('div', 'xg-seg');
      seg.setAttribute('role', 'group');
      this.layoutBtns = {};
      for (const [key, label, icon] of [['masonry', T.layoutMasonry, ICONS.masonry], ['rows', T.layoutRows, ICONS.rows]]) {
        const b = el('button', 'xg-round', icon);
        b.title = label; b.setAttribute('aria-label', label);
        b.addEventListener('click', () => this.setLayout(key));
        this.layoutBtns[key] = b;
        seg.append(b);
      }
      this.renderLayoutButtons();

      // Videos & GIFs toggle
      this.videoBtn = el('button', 'xg-pill', `${ICONS.play}<span class="xg-label">${T.videos}</span>`);
      this.videoBtn.title = T.videos;
      this.videoBtn.addEventListener('click', () => { settings.showVideos = !settings.showVideos; saveSettings(); this.renderVideoButton(); this.renderHeading(); this.layout(); });
      this.renderVideoButton();

      // Sound: the pill opens a volume popover (slider + mute); previews and the lightbox player follow it.
      const soundWrap = el('div', 'xg-menu-wrap');
      this.soundBtn = el('button', 'xg-pill');
      this.soundBtn.setAttribute('aria-haspopup', 'dialog');
      this.soundBtn.setAttribute('aria-expanded', 'false');
      this.soundBtn.addEventListener('click', (e) => { e.stopPropagation(); this.toggleVolumeMenu(); });
      this.volumeMenu = el('div', 'xg-menu xg-volume');
      this.volumeMenu.setAttribute('role', 'dialog');
      this.volumeMenu.setAttribute('aria-label', T.volume);
      this.volumeMenu.hidden = true;
      this.volumeMenu.addEventListener('click', (e) => e.stopPropagation());
      this.volumeMenu.innerHTML = `<div class="xg-menu-title">${T.volume}</div><div class="xg-volume-row">
        <button class="xg-round xg-volume-mute" type="button"></button>
        <input class="xg-volume-slider" type="range" min="0" max="100" step="1" aria-label="${T.volume}">
        <span class="xg-volume-value"></span></div>`;
      this.volumeMute = this.volumeMenu.querySelector('.xg-volume-mute');
      this.volumeSlider = this.volumeMenu.querySelector('.xg-volume-slider');
      this.volumeValue = this.volumeMenu.querySelector('.xg-volume-value');
      this.volumeMute.addEventListener('click', () => this.setSound(!this.soundOn()));
      this.volumeSlider.addEventListener('input', () => this.setVolume(this.volumeSlider.valueAsNumber / 100));
      soundWrap.append(this.soundBtn, this.volumeMenu);
      this.renderSoundButton();

      // Group by month toggle
      this.groupBtn = el('button', 'xg-pill', `${ICONS.calendar}<span class="xg-label">${T.groupByMonth}</span>`);
      this.groupBtn.title = T.groupByMonth;
      this.groupBtn.addEventListener('click', () => { settings.groupByMonth = !settings.groupByMonth; saveSettings(); this.renderGroupButton(); this.layout(); });
      this.renderGroupButton();

      // Duplicates toggle
      this.dupBtn = el('button', 'xg-pill', `${ICONS.copies}<span class="xg-label">${T.hideDups}</span><span class="xg-badge">0</span>`);
      this.dupBtn.addEventListener('click', () => { settings.hideDuplicates = !settings.hideDuplicates; saveSettings(); this.renderDupButton(); this.renderHeading(); this.layout(); });
      this.renderDupButton();

      const shortcutButton = el('button', 'xg-round', '?');
      shortcutButton.title = `${T.shortcuts} (?)`;
      shortcutButton.setAttribute('aria-label', T.shortcuts);
      shortcutButton.setAttribute('aria-haspopup', 'dialog');
      shortcutButton.addEventListener('click', () => this.openShortcutHelp());
      const linkSettingsButton = el('button', 'xg-round', ICONS.link);
      linkSettingsButton.title = T.copiedLinkSettings;
      linkSettingsButton.setAttribute('aria-label', T.copiedLinkSettings);
      linkSettingsButton.setAttribute('aria-haspopup', 'dialog');
      linkSettingsButton.addEventListener('click', () => this.openLinkSettings());
      if (!this.isHome) tools.append(sourceWrap, sortWrap);
      tools.append(cols, seg, multiWrap, repliesWrap, this.videoBtn, soundWrap);
      if (!this.isHome) tools.append(this.groupBtn);
      this.textBtn = el('button', 'xg-pill');
      this.textBtn.textContent = T.text; this.textBtn.title = T.textToggle;
      this.textBtn.setAttribute('aria-label', T.textToggle); this.textBtn.setAttribute('aria-keyshortcuts', 'T');
      this.textBtn.addEventListener('click', () => this.toggleCardText());
      this.renderTextButton();
      tools.append(this.dupBtn, this.textBtn, linkSettingsButton, shortcutButton);
      this.progressLabel = el('span', 'xg-badge');
      this.progressLabel.title = T.progressHint;
      this.progressLabel.hidden = true;
      this.resetProgressBtn = el('button', 'xg-pill', escapeHtml(T.startOver));
      this.resetProgressBtn.title = T.startOverHint;
      this.resetProgressBtn.disabled = true;
      this.resetProgressBtn.hidden = Boolean(this.isHome);
      this.resetProgressBtn.addEventListener('click', () => this.startFromBeginning());
      tools.append(this.progressLabel, this.resetProgressBtn);
      header.append(back, this.heading, tools);

      this.grid = el('div', 'xg-grid');
      this.status = el('div', 'xg-status');

      root.append(header, this.grid, this.status);
      root.addEventListener('click', event => translatePostAction(event));
      root.addEventListener('xg-translation-change', event => {
        if (!this.isOpen) return;
        let changed = false;
        for (const item of this.items) if (item.media.kind === 'text' && event.detail.cards.has(item.el)) {
          item.postHTML = item.el.querySelector('.xg-text-content').innerHTML;
          item.textMeasureWidth = null;
          changed = true;
        }
        if (changed) this.scheduleLayout();
        if (this.expandedCaption && event.detail.cards.has(this.expandedCaption.el)) this.expandCardCaption(this.expandedCaption, true);
      });
      const postAction = event => { openPostAction(event); this.onCommentLink(event); };
      root.addEventListener('click', postAction);
      root.addEventListener('auxclick', postAction);
      root.addEventListener('click', () => this.closeMenus());
      document.body.append(root);
      this.root = root;
      root.addEventListener('scroll', () => this.scheduleReadingSave(), { passive: true });
      for (const event of ['wheel', 'touchmove']) root.addEventListener(event, (e) => {
        if (!this.lb?.contains(e.target)) this.releaseResumePause();
      }, { passive: true });

      this.apiPanel = el('details', 'xg-api');
      this.apiPanel.append(el('summary', 'xg-pill'), el('div', 'xg-api-body'));
      this.apiPanel.addEventListener('toggle', () => { if (this.apiPanel?.open) this.renderApiStatus(); });
      root.append(this.apiPanel);
      ApiStatus.onChange = () => this.renderApiStatus();
      this.renderApiStatus();

      // Logo button next to the API panel: tooltip on hover, About dialog on click.
      this.aboutBtn = el('button', 'xg-about-btn', `<img src="${LOGO}" alt="">`);
      this.aboutBtn.dataset.tip = T.about;
      this.aboutBtn.setAttribute('aria-label', T.about);
      this.aboutBtn.setAttribute('aria-haspopup', 'dialog');
      this.aboutBtn.addEventListener('click', () => this.openAbout());
      root.append(this.aboutBtn);

      this.sentinelVisible = false;
      this.observer = new IntersectionObserver((entries) => {
        this.sentinelVisible = entries.some((en) => en.isIntersecting);
        if (this.sentinelVisible) this.maybeLoad();
      }, { root, rootMargin: '1200px 0px' });
      this.observer.observe(this.status);

      // Companion scripts exclude cards from the layout by setting data-xg-hide on them.
      this.hideObserver = new MutationObserver(() => this.onExternalHide());
      this.hideObserver.observe(this.grid, { attributes: true, subtree: true, attributeFilter: ['data-xg-hide'] });
      this.navigationObserver = new ResizeObserver(() => this.measureNavigationViewport());
      this.navigationObserver.observe(root);
      this.navigationObserver.observe(header);
    }

    /* ── About dialog ──────────────────────────────────────────────────── */

    // The userscript manager knows the installed version; the constant is the fallback for injected builds.
    installedVersion() {
      try { return (typeof GM_info === 'object' && GM_info?.script?.version) || VERSION; } catch { return VERSION; }
    }

    openAbout() {
      if (this.about || !this.root) return;
      const about = el('div', 'xg-about');
      about.setAttribute('role', 'dialog');
      about.setAttribute('aria-modal', 'true');
      about.setAttribute('aria-label', T.about);
      about.innerHTML = `
        <div class="xg-about-card">
          <button class="xg-round xg-about-close" title="${T.close}" aria-label="${T.close}">${ICONS.close}</button>
          <img class="xg-about-logo" src="${LOGO}" alt="">
          <h2 class="xg-about-title">X Gallery Mode</h2>
          <p class="xg-about-tagline">${T.aboutTagline}</p>
          <dl class="xg-about-meta">
            <dt>${T.version}</dt><dd>${escapeHtml(this.installedVersion())}</dd>
            <dt>${T.updated}</dt><dd>${UPDATED}</dd>
          </dl>
          <div class="xg-about-links">
            <a class="xg-pill" href="${REPO_URL}" target="_blank" rel="noopener">${ICONS.external}<span>${T.github}</span></a>
            <a class="xg-pill" href="${REPO_URL}/issues" target="_blank" rel="noopener">${ICONS.external}<span>${T.issues}</span></a>
          </div>
        </div>`;
      about.addEventListener('click', (e) => { if (e.target === about) this.closeAbout(); });
      about.querySelector('.xg-about-close').addEventListener('click', () => this.closeAbout());
      this.about = about;
      this.root.append(about);
      about.querySelector('.xg-about-close').focus({ preventScroll: true });
    }

    closeAbout() {
      if (!this.about) return;
      this.about.remove();
      this.about = null;
      this.aboutBtn?.focus({ preventScroll: true });
    }

    renderApiStatus() {
      if (!this.apiPanel) return;
      const data = ApiStatus.last;
      const summary = this.apiPanel.querySelector('summary');
      const quota = `${data?.remaining ?? '—'} / ${data?.limit ?? '—'}`;
      summary.innerHTML = `${ICONS.clock}<span>API</span><span class="xg-badge">${escapeHtml(quota)}</span><span class="xg-api-caret">${ICONS.chevron}</span>`;
      summary.title = `${T.apiStatus} · ${T.apiRemaining} / ${T.apiLimit}`;
      summary.setAttribute('aria-label', `${T.apiStatus}: ${T.apiRemaining} / ${T.apiLimit}: ${quota}`);
      this.apiPanel.dataset.error = String(Boolean(data && data.status >= 400));
      if (!this.apiPanel.open) return;
      const body = this.apiPanel.querySelector('.xg-api-body');
      body.replaceChildren();
      if (!data) { body.textContent = T.apiWaiting; return; }
      const time = (value) => {
        const date = new Date(value);
        return value && Number.isFinite(date.getTime()) ? date.toLocaleString(dateLocale) : T.apiMissing;
      };
      const operation = el('div', 'xg-api-operation');
      operation.textContent = data.operation;
      const list = el('dl');
      for (const [label, value, raw] of [
        ['HTTP', String(data.status)],
        [T.apiReceived, time(data.receivedAt)],
        [T.apiLimit, data.limit],
        [T.apiRemaining, data.remaining],
        [T.apiReset, time(data.resetAt), data.reset],
        [T.apiRetryAfter, data.retryAfter],
        ...(data.retryAt ? [[T.apiRetry, time(data.retryAt)]] : []),
      ]) {
        const term = el('dt'); term.textContent = label;
        const detail = el('dd'); detail.textContent = value ?? T.apiMissing;
        if (raw != null) detail.title = raw;
        list.append(term, detail);
      }
      body.append(operation, list);
    }

    renderHeading() {
      if (!this.heading) return;
      const u = this.user;
      if (this.isHome) {
        this.heading.innerHTML = `<div class="xg-heading-text"><div class="xg-name">${T.home} · ${this.homeFeed === 'following' ? T.following : T.forYou}</div><div class="xg-sub" title="${escapeHtml(T.homeHint)}"><span class="xg-position"></span></div></div>`;
      } else {
        this.heading.innerHTML = `${u?.avatar ? `<img class="xg-avatar" src="${escapeHtml(u.avatar)}" alt="">` : '<span class="xg-avatar"></span>'}
          <div class="xg-heading-text"><div class="xg-name" title="@${escapeHtml(u?.screenName || this.screenName)}">${escapeHtml(u?.name || this.screenName)} <span class="xg-heading-handle">@${escapeHtml(u?.screenName || this.screenName)}</span></div><div class="xg-sub" title="${escapeHtml(T.noReposts)}"><span class="xg-position"></span></div></div>`;
      }
      this.selectionCount = this.heading.querySelector('.xg-position');
      this.renderSelectionCounts();
    }

    renderSelectionCounts() {
      if (!this.selectionCount && !this.groupHeaders?.size) return;
      this.indexNavigation();
      const item = this.lightboxIndex >= 0 ? this.navigationOrder[this.lightboxIndex] : this.selectedGridItem();
      const index = this.visibleIndex.get(item);
      const postIndex = index === undefined ? undefined : this.postPositions.get(item.tweet.id);
      if (this.selectionCount) {
        this.selectionCount.textContent = `${positionCount(index, this.navigationOrder.length)} ${this.isFeed ? T.items : T.photos} · ${positionCount(postIndex, this.postPositions.size)} ${T.posts}`;
        this.selectionCount.title = T.selectedPosition;
      }
      for (const header of this.groupHeaders?.values() || []) if (header.counterNode) {
        header.counterNode.textContent = `${positionCount(header.counterPositions.get(item), header.counterPositions.size)} ${T.photos}`;
        header.counterNode.title = T.selectedPosition;
      }
    }

    renderMultiButton() {
      this.choiceMenus.multi.setValue(settings.multiMedia);
    }

    setMultiMedia(mode) {
      if (!['all', 'vertical', 'collapse'].includes(mode) || (settings.multiMedia === mode && !this.collapseOverrides?.size)) return;
      const current = this.visibleItems()[this.lightboxIndex];
      settings.multiMedia = mode;
      this.collapseOverrides?.clear();
      saveSettings();
      this.stopPreview();
      this.renderMultiButton();
      this.layout();
      if (current && this.lightboxIndex >= 0) {
        this.lightboxIndex = this.visibleItems().indexOf(current);
        this.renderLightbox();
      }
    }

    renderRepliesButton() {
      const mode = settings.replies || 'all';
      const label = mode === 'threads' ? T.repliesThreads : mode === 'none' ? T.repliesNone : T.repliesAll;
      const hidden = mode === 'all' ? 0 : this.items.filter((it) => this.isHiddenReply(it.tweet)).length;
      this.choiceMenus.replies.setValue(mode, { title: `${T.replies}: ${label}${mode === 'all' ? '' : ` · ${hidden} ${T.hidden}`}` });
      this.repliesBtn.classList.toggle('xg-active', mode !== 'all');
    }

    setReplies(mode) {
      if (!['all', 'threads', 'none'].includes(mode) || settings.replies === mode) return;
      const current = this.visibleItems()[this.lightboxIndex];
      settings.replies = mode;
      saveSettings();
      this.stopPreview();
      this.renderRepliesButton();
      this.renderHeading();
      this.layout();
      if (current && this.lightboxIndex >= 0) {
        this.lightboxIndex = this.visibleItems().indexOf(current);
        this.renderLightbox();
      }
    }

    renderSourceButton() {
      this.choiceMenus.source.setValue(settings.source);
    }

    renderSortButton() {
      this.sortBtn.disabled = this.isFeed || settings.source === 'media';
      this.choiceMenus.sort.setValue(settings.sort, this.isFeed
        ? { label: T.sourceFeed, title: T.feedOrder, icon: ICONS.repost }
        : { title: settings.source === 'media' ? T.mediaRecentOnly : undefined });
    }

    renderLayoutButtons() {
      for (const [key, b] of Object.entries(this.layoutBtns)) b.setAttribute('aria-pressed', String((settings.layout || 'masonry') === key));
    }

    renderGroupButton() {
      const on = !this.isFeed && Boolean(settings.groupByMonth);
      this.groupBtn.disabled = this.isFeed;
      this.groupBtn.title = this.isFeed ? T.feedOrder : T.groupByMonth;
      this.groupBtn.classList.toggle('xg-active', on);
      this.groupBtn.setAttribute('aria-pressed', String(on));
    }

    renderVideoButton() {
      const on = settings.showVideos !== false;
      this.videoBtn.classList.toggle('xg-active', on);
      this.videoBtn.setAttribute('aria-pressed', String(on));
    }

    renderSoundButton() {
      const on = this.soundOn();
      const pct = Math.round(this.volumeLevel() * 100);
      this.soundBtn.innerHTML = `${on ? ICONS.volume : ICONS.mute}<span class="xg-label">${T.sound}</span>${on ? `<span class="xg-badge">${pct}%</span>` : ''}`;
      this.soundBtn.classList.toggle('xg-active', on);
      this.soundBtn.setAttribute('aria-pressed', String(on));
      this.soundBtn.title = on ? `${T.soundOn} · ${pct}%` : T.soundOff;
      if (!this.volumeSlider) return;
      // The slider sits at 0 while muted (like other players); dragging it up turns the sound on.
      const shown = on ? pct : 0;
      this.volumeSlider.value = String(shown);
      this.volumeSlider.style.setProperty('--xg-vol', `${shown}%`);
      this.volumeValue.textContent = `${shown}%`;
      this.volumeMute.innerHTML = on ? ICONS.volume : ICONS.mute;
      this.volumeMute.title = on ? T.mute : T.unmute;
      this.volumeMute.setAttribute('aria-label', this.volumeMute.title);
    }

    soundOn() { return Boolean(settings.sound) && settings.volume > 0; }

    volumeLevel() { return Number.isFinite(settings.volume) ? clamp(settings.volume, 0, 1) : DEFAULT_SETTINGS.volume; }

    setSound(on) {
      settings.sound = Boolean(on);
      if (settings.sound && !(settings.volume > 0)) settings.volume = DEFAULT_SETTINGS.volume;
      saveSettings();
      this.renderSoundButton();
      this.applySound();
    }

    // Slider semantics: 0 mutes, anything above turns the sound on at that level.
    setVolume(volume) {
      settings.volume = clamp(Number(volume) || 0, 0, 1);
      settings.sound = settings.volume > 0;
      saveSettings();
      this.renderSoundButton();
      this.applySound();
    }

    toggleVolumeMenu(force) {
      const show = force ?? this.volumeMenu.hidden;
      if (show) this.closeMenus('volume');
      this.volumeMenu.hidden = !show;
      this.soundBtn.setAttribute('aria-expanded', String(show));
      if (show) this.volumeSlider.focus({ preventScroll: true });
    }

    // GIFs are always silent; videos follow the sound toggle and the volume level.
    isMuted(media) { return media.kind === 'gif' || !this.soundOn(); }

    applyVolume(video, media) {
      video.muted = this.isMuted(media);
      video.volume = this.volumeLevel();
    }

    applySound() {
      if (this.preview) this.applyVolume(this.preview.video, this.preview.media);
      const video = this.lb?.querySelector('.xg-lb-video');
      const item = this.lightboxIndex >= 0 ? this.visibleItems()[this.lightboxIndex] : null;
      if (video && item) this.applyVolume(video, item.media);
      const commentMedia = this.comments?.media;
      if (commentMedia) this.applyVolume(commentMedia.video, commentMedia.tweet.media[commentMedia.index]);
    }

    syncPlayerVolume(player, media) {
      if (!media || media.kind === 'gif' || !player.getAttribute('src')) return;
      const on = !player.muted && player.volume > 0;
      if (on === this.soundOn() && (!on || Math.abs(player.volume - settings.volume) < 0.005)) return;
      settings.sound = on;
      if (on) settings.volume = player.volume;
      saveSettings(); this.renderSoundButton(); this.applySound();
    }

    setLayout(key) {
      settings.layout = key === 'rows' ? 'rows' : 'masonry';
      saveSettings();
      this.renderLayoutButtons();
      this.layout();
    }

    renderDupButton() {
      const hiddenCount = this.items.filter((it) => it.dupOf).length;
      this.dupBtn.classList.toggle('xg-active', settings.hideDuplicates);
      this.dupBtn.setAttribute('aria-pressed', String(settings.hideDuplicates));
      this.dupBtn.querySelector('.xg-badge').textContent = String(hiddenCount);
      this.dupBtn.title = `${T.hideDups} · ${hiddenCount} ${T.hidden}`;
    }

    closeMenus(except = null) {
      for (const [key, menu] of Object.entries(this.choiceMenus || {})) if (key !== except) menu.toggle(false);
      if (except !== 'volume' && this.volumeMenu) this.toggleVolumeMenu(false);
    }

    setStatus(state, payload) {
      const s = this.status;
      if (!s) return;
      s.innerHTML = '';
      s.dataset.state = state;
      const mediaStopped = !this.isFeed && this.source === 'media' && !this.resumePaused
        && this.emptyMediaPages > 0 && (state === 'end' || this.emptyMediaPages >= MAX_EMPTY_PAGES);
      if (state === 'loading') {
        s.append(el('div', 'xg-spinner'), el('span', null, T.loading));
      } else if (state === 'end') {
        if (mediaStopped) s.append(el('span', null, T.mediaHistoryLimited));
        else s.textContent = this.items.length ? T.end : this.isFeed ? T.emptyFeed : T.empty;
      } else if (state === 'more' || state === 'feed-paused') {
        const btn = el('button', 'xg-pill', T.loadMore);
        btn.addEventListener('click', () => this.continueLoading());
        if (state === 'feed-paused') s.append(el('span', null, this.feedPauseReason === 'cursor' ? T.feedRepeating : T.feedSparse));
        else if (mediaStopped) s.append(el('span', null, T.mediaHistoryLimited));
        else if (this.emptyPages >= MAX_EMPTY_PAGES && !this.resumePaused) s.append(el('span', null, T.profileSparse));
        s.append(btn);
        if (state === 'feed-paused') {
          if (this.isHome) {
            const refresh = el('button', 'xg-pill', T.refresh);
            refresh.addEventListener('click', () => this.restartTimeline({ discardProgress: true }));
            s.append(refresh);
          }
        }
      } else if (state === 'error') {
        const btn = el('button', 'xg-pill', T.retry);
        btn.addEventListener('click', () => { this.ended = false; if (!this.user) this.reopen(); else this.loadMore(); });
        s.append(el('span', null, escapeHtml(payload || T.error)), btn);
      } else if (state === 'rate-limited') {
        const label = el('span');
        const tick = () => {
          const ms = payload - Date.now();
          if (ms <= 0) { clearInterval(this.retryTimer); this.retryTimer = null; if (!this.user) this.reopen(); else this.loadMore(); return; }
          const sec = Math.ceil(ms / 1000);
          label.textContent = `${T.rateLimited} ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
        };
        if (this.retryTimer) clearInterval(this.retryTimer);
        this.retryTimer = setInterval(tick, 1000);
        tick();
        s.append(el('div', 'xg-spinner'), label);
      }
      if (mediaStopped && (state === 'more' || state === 'end')) {
        const restart = el('button', 'xg-pill', T.restartWithPosts);
        restart.addEventListener('click', () => this.setSource('originals'));
        s.append(restart);
      }
    }

    // Retry the initial user lookup after an error.
    async reopen() {
      if (!this.checkViewer()) return;
      if (this.isHome) { this.loadMore(); return; }
      const session = this.session;
      this.setStatus('loading');
      try {
        const user = await fetchUser(this.screenName);
        if (session !== this.session || !this.checkViewer()) return;
        this.user = user;
        this.progressEnabled = Boolean(this.viewerSession.viewer);
        this.progressTouchedAt = Date.now();
        this.renderHeading();
        if (!this.restoreReadingProgress()) this.loadMore();
      } catch (e) { if (session === this.session && this.checkViewer()) this.showError(e); }
    }

    showError(e) {
      if (typeof FeedDiagnostics !== 'undefined') FeedDiagnostics.record('gallery-error', { feed: this.isHome ? this.homeFeed : this.isArtistFeed ? 'artist' : 'profile', ...FeedDiagnostics.error(e), loadedItems: this.items.length });
      console.warn('[X Gallery]', e);
      if (e instanceof ApiError && e.status === 429) this.setStatus('rate-limited', e.retryAt);
      else this.setStatus('error', userErrorMessage(e));
    }

    /* ── settings ──────────────────────────────────────────────────────── */

    setColumns(n) {
      n = clamp(Number.isFinite(n) ? Math.round(n) : DEFAULT_SETTINGS.columns, 1, 200);
      settings.columns = n;
      saveSettings();
      this.colsInput.value = n;
      this.layout();
    }

    setSort(sort) {
      if (this.isHome) return;
      if (['media', 'feed'].includes(settings.source) && sort !== 'recent') return;
      if (settings.sort === sort) return;
      this.saveReadingProgress();
      settings.sort = sort;
      saveSettings();
      this.renderSortButton();
      this.restartTimeline();
    }

    setSource(source) {
      if (this.isHome) return;
      if (!['auto', 'media', 'originals', 'feed'].includes(source) || settings.source === source) return;
      this.saveReadingProgress();
      settings.source = source;
      if (['media', 'feed'].includes(source)) settings.sort = 'recent';
      if (this.groupBtn) this.renderGroupButton();
      saveSettings();
      this.renderSourceButton();
      this.closeMenus();
      this.renderSortButton();
      this.restartTimeline();
    }

    renderFeedButtons() {
      for (const [key, button] of Object.entries(this.feedBtns || {})) {
        button.classList.toggle('xg-active', key === this.homeFeed);
        button.setAttribute('aria-pressed', String(key === this.homeFeed));
      }
    }

    setHomeFeed(feed) {
      if (!this.isHome || !['for-you', 'following'].includes(feed) || feed === this.homeFeed) return;
      this.homeFeed = feed;
      this.renderFeedButtons();
      this.restartTimeline({ discardProgress: true });
    }

    restartTimeline({ discardProgress = false } = {}) {
      if (!discardProgress) this.saveReadingProgress();
      this.restoringProgress = true;
      this.closeLightbox();
      this.session++;
      this.grid.innerHTML = '';
      this.grid.style.height = '0px';
      this.resetState();
      this.progressEnabled = Boolean(!this.isHome && this.isOpen && this.user?.id);
      this.progressTouchedAt = Date.now();
      this.root.scrollTop = 0;
      this.renderHeading();
      this.renderDupButton();
      this.renderReadingProgress();
      this.loadMore();
    }

    /* ── data loading ──────────────────────────────────────────────────── */

    maybeLoad() {
      if (this.comments?.isOpen) return;
      if (!this.isOpen || (!this.isHome && !this.user) || this.loading || this.ended || this.paused || this.retryTimer) return;
      if (this.status.dataset.state === 'error') return;
      this.loadMore();
    }

    continueLoading() {
      this.paused = false;
      this.emptyPages = 0;
      this.emptyMediaPages = 0;
      this.feedPageYield = [];
      this.feedCursors?.clear();
      this.feedPauseReason = null;
      this.loadMore();
    }

    recordFeedProgress(tweets, seenTweetIds, inputCursor, cursor, visibleAdded) {
      const recent = new Set(this.feedSeenTweetIds);
      for (const id of seenTweetIds || tweets.flatMap(tweet => [tweet.repostId, tweet.id])) {
        if (typeof id !== 'string' || !id) continue;
        recent.delete(id); recent.add(id);
      }
      this.feedSeenTweetIds = [...recent].slice(-100);
      if (inputCursor) this.feedCursors.add(inputCursor);
      if (this.feedCursors.size > 100) this.feedCursors.delete(this.feedCursors.values().next().value);
      const repeatedCursor = Boolean(cursor && this.feedCursors.has(cursor));
      this.feedPageYield.push(visibleAdded);
      if (this.feedPageYield.length > MAX_EMPTY_PAGES) this.feedPageYield.shift();
      const sparse = this.feedPageYield.length === MAX_EMPTY_PAGES
        && this.feedPageYield.reduce((sum, count) => sum + count, 0) < Math.max(1, Math.min(3, settings.columns || 4));
      this.feedPauseReason = repeatedCursor ? 'cursor' : sparse ? 'sparse' : null;
      return repeatedCursor;
    }

    async loadMore() {
      if (this.comments?.isOpen) return;
      if (!this.isOpen || (!this.isHome && !this.user) || this.loading || this.ended || !this.checkViewer()) return;
      this.loading = true;
      this.paused = false;
      this.resumePaused = false;
      if (this.retryTimer) clearInterval(this.retryTimer);
      this.retryTimer = null;
      const session = this.session;
      this.setStatus('loading');
      try {
        const source = this.isHome ? this.homeFeed : this.source || (settings.source === 'auto'
          ? (settings.sort === 'recent' ? 'media' : 'originals') : settings.source);
        const inputCursor = this.cursor, sort = settings.sort, sourceChoice = settings.source;
        if (this.isFeed) {
          this.homeRequest = new AbortController();
          FeedDiagnostics.record('gallery-load-start', { feed: this.isArtistFeed ? 'artist' : this.homeFeed, hasCursor: Boolean(inputCursor),
            filters: { replies: settings.replies, videos: settings.showVideos, duplicates: settings.hideDuplicates }, columns: settings.columns });
        }
        const { tweets, cursor, seenTweetIds } = this.isFeed
          ? await HomeFeed.page(this.isArtistFeed ? 'artist' : this.homeFeed, inputCursor, this.homeRequest.signal, this.user?.id, this.feedSeenTweetIds, this.user?.screenName)
          : await fetchTimelinePage(sort, source, this.user.id, inputCursor);
        if (session !== this.session || !this.checkViewer()) return;
        if (!this.isHome && settings.source === 'auto' && source === 'media' && !this.cursor && !tweets.length) {
          // Empty media timeline on the very first page (age-restricted account): use the chronological originals instead.
          this.source = 'originals';
          this.loading = false;
          return this.loadMore();
        }
        this.source = source;
        const page = { number: (this.lastPage?.number || 0) + 1, inputCursor: inputCursor || null,
          nextCursor: cursor || null, sort, source, sourceChoice,
          tweets: this.isFeed ? tweets : tweets.filter((tweet) => !tweet.isRetweet && (!tweet.userId || tweet.userId === this.user.id) && tweet.media?.length) };
        this.lastPage = page;
        const visibleBefore = this.isFeed ? this.visibleItems().length : 0;
        const repeatedPosts = tweets.filter(tweet => this.postIds.has(tweet.id)).length;
        const added = this.addTweets(tweets, page);
        const visibleAdded = this.isFeed ? Math.max(0, this.visibleItems().length - visibleBefore) : added;
        const repeatedCursor = this.isFeed ? this.recordFeedProgress(tweets, seenTweetIds, inputCursor, cursor, visibleAdded) : cursor === inputCursor;
        if (!cursor || (!this.isFeed && repeatedCursor)) this.ended = true;
        this.cursor = cursor;
        this.emptyPages = visibleAdded ? 0 : this.emptyPages + 1;
        this.emptyMediaPages = source === 'media' && !tweets.length ? this.emptyMediaPages + 1 : 0;
        if (this.emptyPages >= MAX_EMPTY_PAGES || (this.isFeed && this.feedPauseReason)) this.paused = true;
        if (this.isFeed) {
          FeedDiagnostics.record('grid-added', { feed: this.isArtistFeed ? 'artist' : this.homeFeed, receivedPosts: tweets.length,
            repeatedPosts, newPosts: tweets.length - repeatedPosts, addedItems: added, visibleAdded,
            totalItems: this.items.length, visibleItems: this.visibleItems().length, hasNextCursor: Boolean(cursor),
            cursorChanged: Boolean(cursor && cursor !== inputCursor), repeatedCursor, emptyPages: this.emptyPages,
            recentVisibleAdded: this.feedPageYield.reduce((sum, count) => sum + count, 0), paused: this.paused, ended: this.ended });
          if (this.paused && !this.ended) FeedDiagnostics.record('pagination-paused', {
            feed: this.isArtistFeed ? 'artist' : this.homeFeed, reason: this.feedPauseReason || 'sparse', pages: this.feedPageYield.length });
        } else if (typeof FeedDiagnostics !== 'undefined') {
          FeedDiagnostics.record('profile-grid-added', { source, sort, pages: page.number, receivedPosts: tweets.length, repeatedPosts,
            addedItems: added, totalItems: this.items.length, hasNextCursor: Boolean(cursor),
            cursorChanged: Boolean(cursor && cursor !== inputCursor), repeatedCursor: Boolean(cursor && repeatedCursor),
            emptyPages: this.emptyPages, paused: this.paused, ended: this.ended });
          if (this.paused && !this.ended) FeedDiagnostics.record('pagination-paused', { feed: 'profile', reason: 'sparse', pages: this.emptyPages });
        }
        this.loading = false;
        if (this.progressEnabled && this.items.length) {
          this.progressReady = true;
          this.scheduleReadingSave({ touch: false });
          this.renderReadingProgress();
        }
        if (this.ended) this.setStatus('end');
        else if (this.paused) this.setStatus(this.isFeed ? 'feed-paused' : 'more');
        else if (this.sentinelVisible) this.loadMore();
        else this.setStatus('idle');
      } catch (e) {
        if (session !== this.session || !this.checkViewer()) return;
        this.loading = false;
        this.showError(e);
      }
    }

    addTweets(tweets, page = null) {
      let added = 0;
      const frag = document.createDocumentFragment();
      for (const tweet of tweets) {
        if (!this.isFeed && (tweet.isRetweet || (tweet.userId && tweet.userId !== this.user.id))) continue;
        if (!tweet.media.length && !this.isFeed) continue;
        this.postIds.add(tweet.id);
        const attachments = tweet.media.length ? tweet.media : [{ kind: 'text', key: 'text', index: 0, w: 1, h: 1 }];
        for (const media of attachments) {
          const id = `${tweet.id}:${media.key}`;
          if (this.itemIds.has(id)) continue;
          this.itemIds.add(id);
          const item = { id, tweet, media, page, order: this.items.length, dupOf: null, el: null, img: null, variant: null, sig: null, noHash: false };
          if (media.kind !== 'text') {
            const exact = this.keyIndex.get(media.key);
            if (exact) item.dupOf = exact.dupOf || exact; else this.keyIndex.set(media.key, item);
          }
          this.items.push(item);
          frag.append(this.renderItem(item));
          added++;
        }
      }
      if (added) {
        this.grid.append(frag);
        this.layout();
        this.renderHeading();
        this.renderDupButton();
        this.renderRepliesButton();
      }
      return added;
    }

    /* ── cards ─────────────────────────────────────────────────────────── */

    renderItem(item) {
      const { tweet, media } = item;
      const textOnly = media.kind === 'text';
      const card = el('article', `xg-card${textOnly ? ' xg-text-card' : ''}`);
      card.dataset.id = item.id; card.dataset.kind = media.kind;
      if (!textOnly) card.dataset.xgDownloadUrl = downloadTarget(item).url;
      card.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse' || e.movementX || e.movementY) this.pointGridItem(item);
      });
      card.addEventListener('pointerdown', () => this.pointGridItem(item));
      card.addEventListener('focusin', () => this.selectGridItem(item, { activate: true }));
      let img = null;
      const link = el(textOnly ? 'div' : 'a', `xg-media${textOnly ? ' xg-text-surface' : ''}`);
      if (textOnly) {
        link.tabIndex = 0; link.setAttribute('aria-label', T.textPost);
        item.postHTML = postMarkup(tweet, { collapse: false, feedAvatars: this.isHome });
        link.append(el('div', 'xg-text-content', item.postHTML));
        const read = el('button', 'xg-read-post', escapeHtml(T.shortcutOpen));
        read.addEventListener('click', e => { e.stopPropagation(); this.openLightbox(item); });
        link.append(read);
      } else {
        link.href = `${tweet.url}/${media.kind === 'photo' ? 'photo' : 'video'}/${media.index}`;
        link.target = '_blank'; link.rel = 'noopener';
        img = el('img', 'xg-img');
        img.loading = 'lazy'; img.decoding = 'async'; img.alt = tweet.text.slice(0, 200); img.crossOrigin = 'anonymous';
        img.addEventListener('load', () => { img.classList.add('xg-loaded'); this.onImageLoad(item); });
        img.addEventListener('error', () => {
          if (img.getAttribute('crossorigin') !== null) { item.noHash = true; img.removeAttribute('crossorigin'); const src = img.src; img.removeAttribute('src'); img.src = src; }
        });
        link.append(img);
        if (media.kind !== 'photo') {
          item.playOverlay = el('span', 'xg-play-center', ICONS.play);
          item.playOverlay.setAttribute('aria-hidden', 'true'); link.append(item.playOverlay);
          link.append(el('span', 'xg-play', `${ICONS.play}${media.kind === 'gif' ? 'GIF' : formatDuration(media.duration)}`));
          card.addEventListener('mouseenter', () => { if (!this.previewFromNavigation) this.startPreview(item, link); });
          card.addEventListener('mouseleave', () => { if (!this.previewFromNavigation && this.preview?.item === item && !this.preview.seeking) this.stopPreview(); });
          link.addEventListener('dragstart', e => { if (this.preview?.seeking) e.preventDefault(); });
        }
      }
      link.addEventListener('click', e => {
        if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        if (textOnly && (e.target.closest('a, button') || window.getSelection()?.toString())) return;
        e.preventDefault(); this.openLightbox(item);
      });
      card.append(link);
      if (!textOnly) {
        const caption = el('div', 'xg-card-text xg-translation');
        const translation = tweet.text ? PostTranslations.get(tweet) : null;
        if (translation) caption.dataset.translationKey = translation.key;
        const captionText = translation?.show ? translation.translated : tweet.text || '';
        const preview = el('span', 'xg-card-text-line');
        preview.textContent = captionText.split(/\r?\n/).find(line => line.trim()) || '';
        const panel = el('div', 'xg-card-text-panel'), copy = el('span', 'xg-card-text-copy');
        copy.textContent = captionText.trim(); panel.append(copy); panel.setAttribute('aria-hidden', 'true');
        caption.tabIndex = 0; caption.dir = 'auto'; caption.append(preview, panel); card.append(caption);
        if (translation) {
          const actions = el('div', null, translationActions(translation));
          caption.append(actions.firstElementChild);
        }
        Object.assign(item, { caption, captionPreview: preview, captionPanel: panel, captionCopy: copy });
        caption.addEventListener('pointerenter', () => { item.captionHovered = true; this.expandCardCaption(item, true); });
        caption.addEventListener('pointerleave', () => {
          item.captionHovered = false;
          if (!caption.contains(document.activeElement)) this.expandCardCaption(item, false);
        });
        caption.addEventListener('focusin', () => this.expandCardCaption(item, true));
        caption.addEventListener('focusout', event => {
          if (!item.captionHovered && !caption.contains(event.relatedTarget)) this.expandCardCaption(item, false);
        });
        if (this.isHome) {
          const authors = el('div'); authors.innerHTML = feedAuthorsMarkup(tweet);
          if (authors.firstElementChild) card.append(authors.firstElementChild);
        }
      }
      if (tweet.media.length > 1) {
        const controls = el('div', 'xg-count');
        const badge = el('button', 'xg-count-toggle', `${ICONS.copies}${media.index}/${tweet.media.length}`);
        badge.type = 'button';
        badge.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); this.togglePostGroup(item); });
        item.countBadge = badge; controls.append(badge);
        if (tweet.mediaComplete === true && tweet.media.every(attachment => attachment.kind === 'photo')) {
          const stitch = el('button', 'xg-stitch', ICONS.stitch);
          stitch.type = 'button'; stitch.hidden = true;
          stitch.title = T.stitch; stitch.setAttribute('aria-label', T.stitch);
          stitch.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); void this.stitchPostGroup(item); });
          item.stitchButton = stitch; controls.append(stitch);
        }
        card.append(controls);
      }
      if (tweet.hasQuote || tweet.quote) {
        const indicator = el('span', 'xg-quote-indicator', ICONS.quote);
        indicator.title = T.quote; indicator.setAttribute('role', 'img'); indicator.setAttribute('aria-label', T.quote); card.append(indicator);
      }
      const meta = el('footer', 'xg-meta');
      const date = new Date(tweet.createdAt);
      const validDate = Number.isFinite(date.getTime());
      meta.innerHTML = `${tweet.repostedBy ? `<span class="xg-repost-indicator" role="img" aria-label="${escapeHtml(T.reposted)}" title="${escapeHtml(T.reposted + (tweet.repostedBy.screenName ? ` · @${tweet.repostedBy.screenName}` : ''))}">${ICONS.repost}</span>` : ''}${commentCountMarkup(tweet)}
        <span class="xg-date" title="${escapeHtml(`${tweet.screenName ? `@${tweet.screenName} · ` : ''}${validDate ? date.toLocaleString(dateLocale) : ''}`)}">${this.isFeed && tweet.screenName ? escapeHtml(`@${tweet.screenName}`) : validDate ? formatDate(date) : ''}</span><span class="xg-spacer"></span>
        ${textOnly ? '' : `<button class="xg-icon-btn xg-search" title="${T.searchHint}" aria-label="${T.search}">${ICONS.search}</button><button class="xg-icon-btn xg-dl" title="${T.download}" aria-label="${T.download}">${ICONS.download}</button>`}
        <a class="xg-icon-btn xg-open" href="${escapeHtml(tweet.url)}" target="_blank" rel="noopener" title="${T.openPostHint}" aria-label="${T.open}">${ICONS.external}</a>`;
      meta.prepend(createLikeButton(tweet));
      if (!textOnly) {
        meta.querySelector('.xg-search').addEventListener('click', () => openInBackground(searchUrl(media)));
        const dl = meta.querySelector('.xg-dl'); dl.addEventListener('click', () => downloadItem(item, dl));
      }
      card.append(meta); item.nav = [];
      if (tweet.media.length > 1) for (const [delta, name, icon, label] of [[-1, 'prev', ICONS.chevronLeft, T.prev], [1, 'next', ICONS.chevronRight, T.next]]) {
        const button = el('button', `xg-card-nav xg-card-${name}`, icon);
        button.hidden = true; button.setAttribute('aria-label', label);
        button.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); this.stepCard(item, delta, name); });
        card.append(button); item.nav.push(button);
      }
      item.pageLabel = el('span', 'xg-page-start'); item.pageLabel.hidden = true; card.append(item.pageLabel);
      item.el = card; item.img = img;
      if (textOnly) {
        item.quotePreviews = this.bindQuoteMedia(card, tweet, item);
        card.addEventListener('mouseenter', () => { if (!this.previewFromNavigation) this.startGridPreview(item); });
        card.addEventListener('mouseleave', () => { if (!this.previewFromNavigation && this.preview?.item === item && !this.preview.seeking) this.stopPreview(); });
      }
      return card;
    }

    stepCard(item, delta, direction) {
      this.releaseResumePause();
      const stack = item.stack;
      if (!stack || stack.length < 2) return;
      const next = stack[(stack.indexOf(item) + delta + stack.length) % stack.length];
      this.stopPreview();
      if (!this.revealStackItem(next)) return;
      this.selectGridItem(next, { activate: true });
      next.el.querySelector(`.xg-card-${direction}`)?.focus({ preventScroll: true });
    }

    // Keep the media model intact; only choose which existing card occupies each grid slot.
    renderTextButton() {
      this.textBtn?.classList.toggle('xg-active', Boolean(settings.showText));
      this.textBtn?.setAttribute('aria-pressed', String(Boolean(settings.showText)));
    }

    toggleCardText() {
      if (this.expandedCaption) this.expandCardCaption(this.expandedCaption, false);
      settings.showText = !settings.showText;
      saveSettings(); this.renderTextButton(); this.layout();
      const item = this.visibleItems()[this.lightboxIndex] || this.selectedGridItem();
      if (item) this.selectGridItem(item, { scroll: true });
    }

    expandCardCaption(item, expanded) {
      if (!item?.caption) return;
      expanded = Boolean(expanded && settings.showText && item.layoutRect && !item.el.hidden);
      if (expanded && this.expandedCaption && this.expandedCaption !== item) this.expandCardCaption(this.expandedCaption, false);
      // Measure only this caption on hover/focus. The card's layout rectangle never changes.
      const height = expanded ? Math.max(48, Math.min(item.captionCopy.scrollHeight + 32, Math.floor(item.layoutRect.height / 2))) : 24;
      item.caption.style.setProperty('--xg-caption-height', `${height}px`);
      item.caption.classList.toggle('xg-caption-expanded', expanded);
      item.captionPreview.setAttribute('aria-hidden', String(expanded));
      item.captionPanel.setAttribute('aria-hidden', String(!expanded));
      if (expanded) this.expandedCaption = item;
      else if (this.expandedCaption === item) this.expandedCaption = null;
    }

    isPostCollapsed(tweet) {
      if (tweet.media.length < 2) return false;
      const override = this.collapseOverrides?.get(tweet.id);
      return override ?? (settings.multiMedia === 'collapse' || (settings.multiMedia === 'vertical'
        && tweet.media.every(media => media.w > 0 && media.h / media.w >= 1.25)));
    }

    togglePostGroup(item) {
      if (item.tweet.media.length < 2) return;
      const collapse = !this.isPostCollapsed(item.tweet);
      const selected = collapse
        ? this.items.find(candidate => candidate.tweet.id === item.tweet.id && !this.isHidden(candidate)) || item
        : item;
      this.collapseOverrides ??= new Map();
      this.collapseOverrides.set(item.tweet.id, collapse);
      this.cardSelections.set(item.tweet.id, selected.id);
      this.stopPreview(); this.layout();
      this.selectGridItem(selected, { scroll: true });
      selected.countBadge?.focus({ preventScroll: true });
    }

    // Measure new/reflowed text cards in one hidden batch. Navigation only uses the cached height.
    measureTextCards(items, width) {
      const pending = items.filter(item => item.media.kind === 'text' && item.textMeasureWidth !== width);
      if (!pending.length) return;
      const host = el('div', 'xg-post-measure');
      host.style.width = `${width}px`;
      for (const item of pending) {
        const content = el('div', 'xg-text-content', item.postHTML);
        if (item.pageStart) content.style.paddingTop = '36px';
        host.append(content);
      }
      this.root.append(host);
      const nodes = [...host.children];
      const heights = nodes.map(node => Math.ceil(node.scrollHeight));
      pending.forEach((item, i) => { item.textHeight = Math.max(90, heights[i]); item.textMeasureWidth = width; });
      host.remove();
    }

    cardStacks(visible) {
      const byPost = new Map();
      const stacks = [];
      for (const item of visible) {
        const collapse = this.isPostCollapsed(item.tweet);
        if (!collapse) { stacks.push([item]); continue; }
        let stack = byPost.get(item.tweet.id);
        if (!stack) { stack = []; byPost.set(item.tweet.id, stack); stacks.push(stack); }
        stack.push(item);
      }
      return stacks;
    }

    bindQuoteMedia(host, tweet, item = null) {
      const previews = [];
      if (!tweet.quote) return previews;
      for (const link of host.querySelectorAll('[data-xg-quote-depth]')) {
        let quoted = tweet;
        for (let depth = 0; depth < Number(link.dataset.xgQuoteDepth); depth++) quoted = quoted?.quote;
        const media = quoted?.media?.[Number(link.dataset.xgQuoteIndex)];
        if (!media?.videoUrl) continue;
        previews.push({ link, media });
        const start = () => {
          const owner = item || this.visibleItems()[this.lightboxIndex];
          if (owner) this.startPreview(owner, link, media);
        };
        link.addEventListener('mouseenter', () => { if (!item || !this.previewFromNavigation) start(); });
        link.addEventListener('pointermove', event => {
          if (event.pointerType === 'mouse' && !event.movementX && !event.movementY) return;
          if (item) { this.previewFromNavigation = false; this.selectGridItem(item); }
          start();
        });
        link.addEventListener('focus', () => { if (item) this.previewFromNavigation = true; start(); });
        link.addEventListener('mouseleave', () => {
          if ((!item || !this.previewFromNavigation) && this.preview?.link === link && !this.preview.seeking) this.stopPreview();
        });
        link.addEventListener('blur', () => {
          if (!item && this.preview?.link === link && !this.preview.seeking) this.stopPreview();
        });
        link.addEventListener('click', event => {
          if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault(); event.stopPropagation(); start();
        });
        link.addEventListener('dragstart', event => { if (this.preview?.seeking) event.preventDefault(); });
      }
      return previews;
    }

    startPreview(item, link, media = item.media) {
      const inViewer = this.lightboxIndex >= 0;
      if (!this.isOpen || !media.videoUrl || !link || (inViewer ? !this.lb?.contains?.(link) : item.el.hidden)) return;
      if (this.preview?.item === item && this.preview.link === link) return;
      this.stopPreview();
      if (inViewer) this.lb.querySelector('.xg-lb-video')?.pause();
      const img = media === item.media ? item.img : link.querySelector('img');
      const playOverlay = media === item.media ? item.playOverlay : link.querySelector('.xg-play-center');
      const video = el('video', 'xg-preview');
      this.applyVolume(video, media);
      video.loop = true;
      video.playsInline = true;
      video.preload = 'none';
      video.poster = img?.currentSrc || img?.src || mediaUrl(media, 'large');
      const seek = this.buildSeekBar(item, video, inViewer ? link : item.el);
      this.preview = { item, media, link, playOverlay, video, seek, seeking: false, raf: 0 };
      const stopOnFailure = () => {
        if (this.preview?.video === video) this.stopPreview();
      };
      video.addEventListener('error', stopOnFailure, { once: true });
      video.addEventListener('playing', () => {
        if (this.preview?.video !== video) return;
        playOverlay?.classList.add('xg-playing');
        seek.el.hidden = false;
        this.trackProgress();
      });
      link.insertBefore(video, img?.nextSibling || null);
      link.append(seek.el);
      video.src = media.videoUrl;
      video.play().catch(stopOnFailure);
    }

    // Progress bar under a playing preview; click or drag seeks. Hidden until playback starts.
    buildSeekBar(item, video, host = item.el) {
      const bar = el('div', 'xg-seek');
      const track = el('div', 'xg-seek-track');
      const fill = el('div', 'xg-seek-fill');
      track.append(fill);
      bar.append(track);
      bar.hidden = true;
      bar.setAttribute('role', 'slider');
      bar.setAttribute('aria-label', T.seek);
      const active = () => this.preview?.video === video;
      const seekTo = (e) => {
        const rect = bar.getBoundingClientRect();
        const t = rect.width ? clamp((e.clientX - rect.left) / rect.width, 0, 1) : 0;
        if (Number.isFinite(video.duration) && video.duration > 0) video.currentTime = t * video.duration;
        fill.style.transform = `scaleX(${t})`;
      };
      bar.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 || !active()) return;
        e.preventDefault(); e.stopPropagation();
        this.preview.seeking = true;
        bar.classList.add('xg-seeking');
        try { bar.setPointerCapture(e.pointerId); } catch { /* capture unsupported */ }
        seekTo(e);
      });
      bar.addEventListener('pointermove', (e) => { if (active() && this.preview.seeking) seekTo(e); });
      const release = (e) => {
        if (!active() || !this.preview.seeking) return;
        this.preview.seeking = false;
        bar.classList.remove('xg-seeking');
        // The card's mouseleave is ignored while dragging; stop now if the pointer ended outside it.
        const under = document.elementFromPoint(e.clientX, e.clientY);
        if ((this.lightboxIndex >= 0 || !this.previewFromNavigation) && (!under || !host.contains(under))) this.stopPreview();
      };
      bar.addEventListener('pointerup', release);
      bar.addEventListener('pointercancel', release);
      bar.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); });
      return { el: bar, fill };
    }

    trackProgress() {
      const preview = this.preview;
      if (!preview) return;
      const { video, seek } = preview;
      const tick = () => {
        if (this.preview !== preview) return;
        if (!preview.seeking && video.duration > 0) seek.fill.style.transform = `scaleX(${video.currentTime / video.duration})`;
        preview.raf = requestAnimationFrame(tick);
      };
      if (preview.raf) cancelAnimationFrame(preview.raf);
      tick();
    }

    stopPreview() {
      if (!this.preview) return;
      const { video, playOverlay, seek, raf } = this.preview;
      this.preview = null;
      if (raf) cancelAnimationFrame(raf);
      playOverlay?.classList.remove('xg-playing');
      seek?.el.remove();
      video.pause();
      video.removeAttribute('src');
      video.load();
      video.remove();
    }

    onImageLoad(item) {
      if (item.sig || item.noHash || item.dupOf) return;
      try {
        item.sig = Signature.compute(item.img);
      } catch { item.noHash = true; return; }
      this.indexSignature(item);
    }

    indexSignature(item) {
      const ratio = item.media.w / item.media.h;
      // Only compare like with like: a video poster must not be folded into a photo of the same frame.
      const matches = this.signed.filter((other) => other !== item
        && other.media.kind === item.media.kind
        && Math.abs(other.media.w / other.media.h - ratio) / ratio <= DUP_MAX_RATIO_DIFF
        && Signature.similar(other.sig, item.sig));
      this.signed.push(item);
      if (!matches.length) return;
      const group = new Set([item, ...matches]);
      for (const m of matches) if (m.dupOf) group.add(m.dupOf);
      let rep = item;
      for (const g of group) if (g.order < rep.order) rep = g;
      for (const g of group) g.dupOf = g === rep ? null : rep;
      for (const it of this.items) if (it.dupOf && it.dupOf !== rep && group.has(it.dupOf)) it.dupOf = rep;
      this.renderDupButton();
      this.renderHeading();
      if (settings.hideDuplicates) this.scheduleLayout();
    }

    isHidden(item) {
      return (settings.hideDuplicates && Boolean(item.dupOf)) || (settings.showVideos === false && ['video', 'gif'].includes(item.media.kind))
        || this.isHiddenReply(item.tweet) || Boolean(item.el?.dataset?.xgHide);
    }

    // "threads" keeps the replies an author wrote under their own post (a thread continuing the same work)
    // and drops the ones addressed to somebody else; "none" drops every reply.
    isHiddenReply(tweet) {
      if (!tweet?.isReply || !settings.replies || settings.replies === 'all') return false;
      if (settings.replies === 'none') return true;
      return tweet.replyToUserId !== tweet.userId;
    }

    // Items in on-screen order (grouping may reorder them); drives the lightbox.
    visibleItems() { return this.ordered || this.items.filter((it) => !this.isHidden(it)); }

    /* ── layout: masonry or aligned rows, optionally grouped by month ──── */

    layout() {
      if (!this.root) return;
      const n = Math.max(1, settings.columns);
      const width = this.grid.clientWidth;
      const colW = Math.max(1, (width - GRID_GAP * (n - 1)) / n);
      const compact = colW < COMPACT_BELOW;
      const rows = settings.layout === 'rows';
      this.root.classList.toggle('xg-narrow', colW < NARROW_BELOW);
      this.root.classList.toggle('xg-compact', compact);
      this.root.classList.toggle('xg-tiny', colW < TINY_BELOW);
      this.root.classList.toggle('xg-rows', rows);
      const metaH = (compact ? META_HEIGHT_COMPACT : META_HEIGHT) + (settings.showText ? 24 : 0);
      this.root.classList.toggle('xg-show-text', Boolean(settings.showText));

      const visible = [];
      for (const item of this.items) {
        if (!item.el) continue;
        if (this.isHidden(item)) {
          if (this.preview?.item === item) this.stopPreview();
          item.el.hidden = true;
          continue;
        }
        item.el.hidden = false;
        visible.push(item);
      }

      const cards = [];
      const stitchPosts = new Set();
      for (const stack of this.cardStacks(visible)) {
        const active = stack.find((it) => it.id === this.cardSelections.get(it.tweet.id)) || stack[0];
        const ratio = stack[0].media.h / stack[0].media.w;
        for (const item of stack) {
          item.stack = stack;
          item.frameRatio = ratio;
          item.el.hidden = item !== active;
          item.el.classList.toggle('xg-stacked', stack.length > 1);
          if (item.stitchButton) {
            item.stitchButton.hidden = item !== active || stitchPosts.has(item.tweet.id);
            if (!item.stitchButton.hidden) stitchPosts.add(item.tweet.id);
          }
          if (item.countBadge) {
            const collapsed = this.isPostCollapsed(item.tweet);
            item.countBadge.setAttribute('aria-expanded', String(!collapsed));
            item.countBadge.title = collapsed ? T.expandPost : T.collapsePost;
            item.countBadge.setAttribute('aria-label', `${item.media.index}/${item.tweet.media.length} · ${item.countBadge.title}`);
          }
          for (const button of item.nav) button.hidden = stack.length < 2;
          if (item !== active && this.preview?.item === item) this.stopPreview();
        }
        cards.push(active);
      }
      const groups = !this.isFeed && settings.groupByMonth ? this.groupByMonth(cards) : [{ key: null, items: cards }];
      this.renderPageStarts(groups.flatMap(group => group.items));
      this.measureTextCards(cards, colW);
      const usedHeaders = new Set();
      const ctx = { n, colW, metaH };
      let y = 0;
      this.ordered = [];
      for (const group of groups) {
        if (group.key) {
          const header = this.groupHeader(group);
          header.style.top = `${Math.round(y)}px`;
          header.hidden = false;
          usedHeaders.add(group.key);
          y += GROUP_HEADER_H;
        }
        y = rows ? this.layoutRows(group.items, y, ctx) : this.layoutMasonry(group.items, y, ctx);
        for (const item of group.items) this.ordered.push(...item.stack);
      }
      for (const [key, header] of this.groupHeaders) if (!usedHeaders.has(key)) header.hidden = true;
      this.grid.style.height = `${Math.max(0, Math.round(y) - GRID_GAP)}px`;
      this.renderPostOutlines(cards);
      this.indexNavigation();
      this.measureNavigationViewport();
      this.renderSelectionCounts();
      if (this.expandedCaption) this.expandCardCaption(this.expandedCaption, true);
      this.scheduleReadingSave({ touch: false });
    }

    // Masonry uses each consecutive row-sized set as the height reference for text cards.
    layoutMasonry(items, y0, { n, colW, metaH }) {
      const heights = new Array(n).fill(y0);
      const half = Math.max(90, (this.root.clientHeight || 800) / 2 - metaH);
      for (let index = 0; index < items.length; index += n) {
        const row = items.slice(index, index + n);
        const rowHeight = Math.max(0, ...row.filter(it => it.media.kind !== 'text').map(it => Math.round(colW * it.frameRatio)));
        for (const item of row) {
          let col = 0;
          for (let i = 1; i < n; i++) if (heights[i] < heights[col]) col = i;
          const imgH = item.media.kind === 'text'
            ? Math.max(66, Math.min(item.textHeight || 90, Math.max(half, rowHeight) + (settings.showText ? 24 : 0)) - (settings.showText ? 24 : 0))
            : Math.round(colW * item.frameRatio);
          this.placeCard(item, col, heights[col], colW, imgH, metaH);
          heights[col] += imgH + metaH + GRID_GAP;
        }
      }
      return items.length ? Math.max(...heights) : y0;
    }

    // Text can grow a short row up to half the viewport; a taller media row remains the limit.
    layoutRows(items, y0, { n, colW, metaH }) {
      let y = y0;
      const maxImgH = Math.round(colW * ROW_MAX_RATIO);
      const half = Math.max(90, (this.root.clientHeight || 800) / 2 - metaH);
      for (let i = 0; i < items.length; i += n) {
        const row = items.slice(i, i + n);
        const mediaH = Math.min(maxImgH, Math.max(0, ...row.filter(it => it.media.kind !== 'text').map(it => Math.round(colW * it.frameRatio))));
        const textH = Math.max(0, ...row.filter(it => it.media.kind === 'text').map(it => Math.max(66, (it.textHeight || 90) - (settings.showText ? 24 : 0))));
        const imgH = Math.max(mediaH, Math.min(textH, Math.max(half, mediaH)));
        row.forEach((item, col) => this.placeCard(item, col, y, colW, imgH, metaH));
        y += imgH + metaH + GRID_GAP;
      }
      return y;
    }

    placeCard(item, col, top, colW, imgH, metaH) {
      const card = item.el;
      if (item.media.kind === 'text') card.classList.toggle('xg-text-clipped', (item.textHeight || 90) > imgH + (settings.showText ? 24 : 0));
      item.layoutFrame = [col, top, colW, imgH, metaH];
      item.layoutRect = { x: Math.round(col * (colW + GRID_GAP)), y: Math.round(top), width: colW, height: imgH + metaH };
      card.style.height = `${imgH + metaH}px`; // retain geometry when off-screen contents are skipped
      card.style.width = `${colW}px`;
      card.style.left = `${Math.round(col * (colW + GRID_GAP))}px`;
      card.style.top = `${Math.round(top)}px`;
      card.style.setProperty('--xg-img-h', `${imgH}px`);
      this.ensureVariant(item, colW);
    }

    renderPostOutlines(cards) {
      const posts = new Map(), used = new Set();
      for (const item of cards) {
        if (!posts.has(item.tweet.id)) posts.set(item.tweet.id, []);
        posts.get(item.tweet.id).push(item);
      }
      for (const [id, items] of posts) {
        if (items.length === 1 && items[0].stack.length === 1) continue;
        used.add(id);
        let outline = this.postOutlines.get(id);
        if (!outline) {
          const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          svg.setAttribute('class', 'xg-post-outline');
          svg.setAttribute('aria-hidden', 'true');
          svg.setAttribute('focusable', 'false');
          let hash = 2166136261;
          for (const ch of String(id)) hash = Math.imul(hash ^ ch.charCodeAt(0), 16777619);
          svg.style.color = `hsl(${(hash >>> 0) % 360} 68% ${this.palette?.key === 'light' ? 40 : 67}%)`;
          svg.append(path);
          this.grid.append(svg);
          outline = { svg, path, signature: '' };
          this.postOutlines.set(id, outline);
        }
        const rects = items.map((item) => item.layoutRect);
        const signature = JSON.stringify(rects);
        if (signature !== outline.signature) {
          const contours = postOutlineContours(rects);
          const points = contours.flat();
          const x = Math.min(...points.map((p) => p[0])), y = Math.min(...points.map((p) => p[1]));
          const width = Math.max(...points.map((p) => p[0])) - x, height = Math.max(...points.map((p) => p[1])) - y;
          Object.assign(outline.svg.style, { left: `${x}px`, top: `${y}px`, width: `${width}px`, height: `${height}px` });
          outline.svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
          outline.path.setAttribute('d', roundedPostOutline(contours, x, y));
          outline.signature = signature;
        }
        outline.svg.classList.toggle('xg-post-outline-active', this.selectedItem?.tweet.id === id && !this.selectedItem.el.hidden);
      }
      for (const [id, outline] of this.postOutlines) if (!used.has(id)) {
        outline.svg.remove();
        this.postOutlines.delete(id);
      }
    }

    // Buckets items by calendar month, newest month first; order inside a month follows the current sort.
    groupByMonth(items) {
      const buckets = new Map();
      for (const item of items) {
        const key = monthKey(item.tweet.createdAt);
        let b = buckets.get(key);
        if (!b) { b = { key, date: item.tweet.createdAt, items: [] }; buckets.set(key, b); }
        b.items.push(item);
      }
      return [...buckets.values()].sort((a, b) => (a.key < b.key ? 1 : a.key > b.key ? -1 : 0));
    }

    renderPageStarts(cards) {
      const marked = new Set(), pages = new Set();
      for (const card of cards) {
        const number = card.page?.number;
        if (!number || pages.has(number)) continue;
        pages.add(number);
        for (const item of card.stack || [card]) marked.add(item);
      }
      for (const item of this.items) {
        const show = marked.has(item);
        if (item.pageStart !== show) {
          item.pageStart = show;
          if (item.media.kind === 'text') item.textMeasureWidth = null;
          item.el?.classList.toggle('xg-starts-page', show);
        }
        if (item.pageLabel) {
          item.pageLabel.hidden = !show;
          if (show) item.pageLabel.textContent = `${T.page} ${item.page.number}`;
        }
      }
    }

    groupHeader(group) {
      let header = this.groupHeaders.get(group.key);
      if (!header) {
        header = el('div', 'xg-group', `<span class="xg-group-title">${escapeHtml(monthLabel(group.date))}</span><span class="xg-group-count"></span>`);
        this.groupHeaders.set(group.key, header);
        this.grid.append(header);
      }
      header.counterNode = header.querySelector('.xg-group-count');
      header.counterPositions = new Map(group.items.flatMap(item => item.stack).map((item, index) => [item, index]));
      return header;
    }

    ensureVariant(item, colW) {
      if (item.media.kind === 'text') return;
      const want = pickVariant(item.media, colW);
      if (item.variant && VARIANT_RANK[want] <= VARIANT_RANK[item.variant]) return;
      item.variant = want;
      item.img.src = mediaUrl(item.media, want);
    }

    /* ── lightbox ──────────────────────────────────────────────────────── */

    async stitchPostGroup(item) {
      const attachments = item.tweet.media;
      if (!this.isOpen || !this.checkViewer() || item.tweet.mediaComplete !== true
        || attachments.length < 2 || !attachments.every(media => media.kind === 'photo')) return;
      if (this.stitchRequest?.tweetId === item.tweet.id) return;
      const request = { tweetId: item.tweet.id }, session = this.session;
      this.stitchRequest = request;
      const button = item.stitchButton;
      if (button) {
        button.disabled = true; button.title = T.stitching;
        button.setAttribute('aria-label', T.stitching); button.setAttribute('aria-busy', 'true');
      }
      const isCurrent = () => this.isOpen && this.session === session && this.stitchRequest === request && this.checkViewer();
      let objectUrl;
      try {
        const result = await stitchPhotos(attachments, isCurrent);
        if (!result || !isCurrent() || !this.visibleItems().includes(item)) return;
        objectUrl = URL.createObjectURL(result.blob);
        const stitched = { tweet: item.tweet, media: { kind: 'photo', key: 'stitched', index: `${attachments[0].index}-${attachments.at(-1).index}`,
          ext: 'png', objectUrl, ...result } };
        this.openLightbox(item, stitched);
        objectUrl = null; // The viewer owns this URL until it closes or navigates.
      } catch {
        if (isCurrent()) showLikeNotice(T.stitchFailed);
      } finally {
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        if (this.stitchRequest === request) this.stitchRequest = null;
        if (button) {
          button.disabled = false; button.title = T.stitch;
          button.setAttribute('aria-label', T.stitch); button.removeAttribute('aria-busy');
        }
      }
    }

    clearStitchedPhoto() {
      this.stitchRequest = null;
      if (this.lbStitchedItem) URL.revokeObjectURL(this.lbStitchedItem.media.objectUrl);
      this.lbStitchedItem = null;
    }

    lightboxItem() { return this.lbStitchedItem || this.visibleItems()[this.lightboxIndex]; }

    openLightbox(item, stitched = null) {
      const list = this.visibleItems();
      const idx = list.indexOf(item);
      if (idx < 0) return;
      this.clearStitchedPhoto();
      this.lbStitchedItem = stitched;
      const startTime = this.preview?.item === item && this.preview.media === item.media
        && Number.isFinite(this.preview.video.currentTime) ? Math.max(0, this.preview.video.currentTime) : 0;
      this.stopPreview();
      if (!this.lb) {
        const lb = el('div', 'xg-lb');
        lb.setAttribute('role', 'dialog');
        lb.setAttribute('aria-label', T.tab);
        lb.tabIndex = -1;
        lb.innerHTML = mediaFrameMarkup() + `
          <aside class="xg-lb-drawer">
            <div class="xg-lb-quick-like" hidden></div>
            <button class="xg-lb-drawer-toggle" type="button" aria-controls="xg-tweet-content" aria-keyshortcuts="I"></button>
          <div class="xg-lb-bottom" id="xg-tweet-content">
            <div class="xg-lb-text"></div>
            <div class="xg-lb-stats"></div>
            <div class="xg-lb-actions">
              <button class="xg-pill xg-lb-search" title="${T.searchHint}">${ICONS.search}<span>${T.search}</span></button>
              <button class="xg-pill xg-lb-dl" title="${T.download} (D)" aria-keyshortcuts="D">${ICONS.download}<span>${T.download}</span></button>
              <button class="xg-pill xg-lb-copy" title="${T.copyFull} (Ctrl/Cmd+C)" aria-keyshortcuts="Control+C Meta+C">${ICONS.copies}<span aria-live="polite">${T.copy}</span></button>
              <a class="xg-pill xg-lb-open" target="_blank" rel="noopener" title="${T.openPostHint}" aria-keyshortcuts="O P">${ICONS.external}<span>${T.open}</span></a>
            </div>
          </div></aside>`;
        lb.querySelector('.xg-lb-drawer-toggle').addEventListener('click', (event) => { event.stopPropagation(); this.togglePostDrawer(); });
        lb.querySelector('.xg-lb-text').addEventListener('click', togglePostExpansion);
        lb.querySelector('.xg-lb-close').addEventListener('click', () => this.closeLightbox());
        lb.querySelector('.xg-lb-shortcuts').addEventListener('click', () => this.openShortcutHelp());
        lb.querySelector('.xg-lb-prev').addEventListener('click', (e) => { e.stopPropagation(); this.stepLightbox(-1); });
        lb.querySelector('.xg-lb-next').addEventListener('click', (e) => { e.stopPropagation(); this.stepLightbox(1); });
        const viewport = lb.querySelector('.xg-lb-viewport');
        let pointerOnBackdrop = true;
        // Pointer capture during zoom retargets clicks to the viewport even when a tap began on media.
        viewport.addEventListener('pointerdown', e => { pointerOnBackdrop = e.target === viewport; }, true);
        viewport.addEventListener('click', e => {
          if (e.target === viewport && pointerOnBackdrop && Date.now() >= (this.zoom?.suppressClickUntil || 0)) this.closeLightbox();
        });
        lb.querySelector('.xg-lb-dl').addEventListener('click', (e) => { const it = this.lightboxItem(); if (it && it.media.kind !== 'text') downloadItem(it, e.currentTarget); });
        lb.querySelector('.xg-lb-copy').addEventListener('click', () => this.copyLightboxPhoto());
        lb.querySelector('.xg-lb-search').addEventListener('click', () => { const it = this.lightboxItem(); if (it && it.media.kind !== 'text' && !it.media.blob) openInBackground(searchUrl(it.media)); });
        // The spinner stays while a sharper photo is still pending and while the player is buffering.
        const lbImg = lb.querySelector('.xg-lb-img');
        lbImg.addEventListener('load', () => this.onLightboxImageSettled(lbImg));
        lbImg.addEventListener('error', () => this.onLightboxImageSettled(lbImg, { failed: true }));
        const lbVideo = lb.querySelector('.xg-lb-video');
        for (const type of ['timeupdate', 'loadedmetadata', 'durationchange', 'seeking', 'seeked', 'emptied', 'ended']) {
          lbVideo.addEventListener(type, () => this.renderVideoProgress());
        }
        lbVideo.addEventListener('play', () => { if (!lbVideo.paused) this.stopPreview(); });
        for (const type of ['canplay', 'playing', 'error']) lbVideo.addEventListener(type, () => {
          // Ignore queued events belonging to an old/cleared source.
          if (lbVideo.hidden || !lbVideo.getAttribute('src')) return;
          if (type !== 'error' && lbVideo.readyState < 2) return;
          if (type === 'error' && !lbVideo.error) return;
          lbVideo.classList.remove('xg-lb-placeholder');
          this.setLightboxLoading(false);
        });
        lbVideo.addEventListener('waiting', () => { if (lbVideo.src) this.setLightboxLoading(true); });
        // Mute / volume changes made in the native player keep the header sound control in sync.
        lbVideo.addEventListener('volumechange', () => this.syncPlayerVolume(lbVideo, this.lightboxItem()?.media));
        // Wheel zoom stays under the cursor; Shift+wheel retains the previous navigation shortcut.
        lb.addEventListener('wheel', (e) => {
          if (e.shiftKey) { e.preventDefault(); this.onLightboxWheel(e); }
          else if (!lb.classList.contains('xg-lb-text-only') && lb.querySelector('.xg-lb-stage').contains(e.target)) { e.preventDefault(); this.zoom.wheel(e); }
        }, { passive: false });
        this.lb = lb;
        this.zoom = new LightboxZoom(lb, (scale) => { if (scale > 1) this.loadLightboxOriginal(); });
      }
      this.wheelAcc = 0;
      this.wheelAt = 0;
      this.root.append(this.lb);
      this.lightboxIndex = idx;
      this.renderLightbox(startTime);
      this.lb.focus({ preventScroll: true });
    }

    togglePostDrawer() {
      if (!this.lb || this.lightboxIndex < 0 || this.lb.classList.contains('xg-lb-text-only')) return;
      settings.showViewerPost = settings.showViewerPost === false;
      saveSettings();
      this.renderPostDrawer();
      this.zoom?.render?.();
    }

    renderPostDrawer() {
      if (!this.lb) return;
      // Text cards use the post itself as their main content; don't leave an empty viewer.
      const textOnly = this.lb.classList.contains('xg-lb-text-only');
      const hidden = !textOnly && settings.showViewerPost === false;
      if (hidden && this.preview && this.lb.contains?.(this.preview.link)) this.stopPreview();
      const panel = this.lb.querySelector('.xg-lb-bottom');
      const button = this.lb.querySelector('.xg-lb-drawer-toggle');
      const quickLike = this.lb.querySelector('.xg-lb-quick-like');
      if (hidden && panel.contains?.(document.activeElement)) button.focus({ preventScroll: true });
      if (!hidden && quickLike.contains?.(document.activeElement)) button.focus({ preventScroll: true });
      this.lb.classList.toggle('xg-lb-drawer-hidden', hidden);
      panel.hidden = hidden;
      button.hidden = textOnly;
      button.textContent = hidden ? '<<' : '>>';
      button.title = hidden ? T.showPostDrawer : T.hidePostDrawer;
      button.setAttribute('aria-label', button.title);
      button.setAttribute('aria-expanded', String(!hidden));
      quickLike.hidden = !hidden;
      const tweet = hidden ? this.visibleItems()[this.lightboxIndex]?.tweet : null;
      if (tweet && quickLike.querySelector('.xg-like-button')?.dataset?.tweetId !== tweet.id) {
        quickLike.innerHTML = ''; quickLike.prepend(createLikeButton(tweet));
      } else if (!hidden) quickLike.innerHTML = '';
      if (!hidden) refreshPostExpansion(this.lb.querySelector('.xg-lb-text'));
    }

    onLightboxWheel(e) {
      navigateMediaWheel(this, e, delta => this.stepLightbox(delta));
    }

    async copyPostUrl(item) {
      if (!item?.tweet || this.copyInProgress) return;
      this.copyInProgress = true;
      try {
        await navigator.clipboard.writeText(copiedPostUrl(item.tweet));
        showLikeNotice(T.postUrlCopied, { success: true });
      } catch {
        showLikeNotice(T.postUrlCopyFailed);
      } finally { this.copyInProgress = false; }
    }

    copyLightboxPhoto() {
      return this.copySelectedPhoto(this.lightboxItem(), this.lb?.querySelector('.xg-lb-copy'));
    }

    async copySelectedPhoto(item, button = null) {
      if (item?.media.kind !== 'photo' || this.copyInProgress) return;
      this.copyInProgress = true;
      const label = button?.querySelector('span');
      clearTimeout(this.copyFeedbackTimer);
      button?.classList.add('xg-busy');
      if (label) label.textContent = T.copying;
      if (!button) showLikeNotice(T.copying);
      let result = T.copied;
      try {
        if (typeof ClipboardItem !== 'function' || !navigator.clipboard?.write) throw new Error('Image clipboard unavailable');
        const png = photoPng(item.media);
        // A rejected clipboard write may never consume the image promise.
        png.catch(() => {});
        // Start the write in the input event to preserve transient user activation.
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]);
      } catch {
        result = T.copyFailed;
      } finally {
        this.copyInProgress = false;
        button?.classList.remove('xg-busy');
      }
      showLikeNotice(result, { success: result === T.copied });
      const commentMedia = this.comments?.media;
      const currentMedia = commentMedia ? commentMedia.tweet.media[commentMedia.index] : this.lightboxItem()?.media;
      if (label && currentMedia === item.media) {
        label.textContent = result;
        this.copyFeedbackTimer = setTimeout(() => { label.textContent = T.copy; }, 2500);
      }
    }

    stepLightbox(delta) {
      this.releaseResumePause();
      const list = this.visibleItems();
      if (!list.length) return;
      this.clearStitchedPhoto();
      this.lightboxIndex = (this.lightboxIndex + delta + list.length) % list.length;
      this.renderLightbox();
      if (this.lightboxIndex >= list.length - 3) this.maybeLoad();
    }

    renderLightbox(startTime = 0) {
      this.stopPreview();
      const list = this.visibleItems();
      const original = list[this.lightboxIndex];
      if (!original) { this.closeLightbox(); return; }
      if (this.lbStitchedItem && this.lbStitchedItem.tweet !== original.tweet) this.clearStitchedPhoto();
      const item = this.lightboxItem();
      this.syncGridToViewer(original);
      const { tweet, media } = item;
      const lb = this.lb;
      const img = lb.querySelector('.xg-lb-img');
      const video = lb.querySelector('.xg-lb-video');
      const copy = lb.querySelector('.xg-lb-copy');
      const textOnly = media.kind === 'text';
      const isVideo = media.kind === 'video' || media.kind === 'gif';
      lb.classList.toggle('xg-lb-text-only', textOnly);
      this.renderPostDrawer();
      lb.querySelector('.xg-zoom-controls').hidden = textOnly;
      lb.querySelector('.xg-lb-dl').hidden = textOnly;
      lb.querySelector('.xg-lb-search').hidden = textOnly || Boolean(media.blob);
      this.lbOriginalItem = null;
      img.hidden = isVideo || textOnly;
      video.hidden = !isVideo;
      this.zoom?.setMedia(media.w, media.h);
      copy.hidden = isVideo || textOnly;
      copy.querySelector('span').textContent = T.copy;
      if (textOnly) {
        this.lbPhotoToken = (this.lbPhotoToken || 0) + 1; this.lbPending = null;
        img.removeAttribute('src'); img.classList.remove('xg-lb-placeholder');
        this.stopVideo(); this.setLightboxLoading(false);
      } else if (isVideo) {
        this.lbPhotoToken = (this.lbPhotoToken || 0) + 1;
        img.classList.remove('xg-lb-placeholder');
        img.removeAttribute('src');
        this.lbPending = null;
        this.setLightboxLoading(true);
        video.poster = item.img?.currentSrc || item.img?.src || mediaUrl(media, 'large');
        video.classList.add('xg-lb-placeholder');
        video.loop = media.kind === 'gif';
        this.applyVolume(video, media);
        video.controls = media.kind !== 'gif';
        video.src = media.videoUrl;
        // With no metadata yet, currentTime sets the browser's pending start position.
        video.currentTime = startTime;
        video.play().catch(() => { /* autoplay may be blocked until the user interacts */ });
      } else {
        this.stopVideo();
        this.showLightboxPhoto(item, img);
        img.alt = tweet.text.slice(0, 200);
      }
      this.renderVideoProgress();
      lb.querySelector('.xg-lb-counter').textContent = positionCount(this.lightboxIndex, list.length);
      this.renderSelectionCounts();
      const groupCounter = lb.querySelector('.xg-lb-group-counter');
      const groupSize = tweet.media?.length || 0;
      const groupIndex = tweet.media?.findIndex(attachment => attachment === media || attachment.key === media.key) ?? -1;
      groupCounter.hidden = !media.blob && (groupSize < 2 || groupIndex < 0);
      groupCounter.innerHTML = media.blob ? `${ICONS.stitch}<span>${escapeHtml(T.stitched)}</span>`
        : groupCounter.hidden ? '' : `${ICONS.copies}<span>${groupIndex + 1} / ${groupSize}</span>`;
      groupCounter.title = media.blob ? T.stitched : T.groupPosition;
      groupCounter.setAttribute('aria-label', media.blob ? T.stitched : `${T.groupPosition}: ${groupIndex + 1} / ${groupSize}`);
      if (this.lbPostTweet !== tweet) {
        lb.querySelector('.xg-lb-text').innerHTML = postMarkup(tweet);
        this.bindQuoteMedia(lb.querySelector('.xg-lb-text'), tweet);
        lb.querySelector('.xg-lb-bottom').scrollTop = 0;
        this.lbPostTweet = tweet;
        refreshPostExpansion(lb.querySelector('.xg-lb-text'));
      }
      lb.querySelector('.xg-lb-stats').innerHTML = `
        ${commentCountMarkup(tweet)}
        <span title="${T.reposts}">${ICONS.repost}${formatCount(tweet.retweets)}</span>
        ${tweet.views ? `<span title="${T.views}">${ICONS.views}${formatCount(tweet.views)}</span>` : ''}
        <span>${Number.isFinite(new Date(tweet.createdAt).getTime()) ? formatDate(new Date(tweet.createdAt)) : ''}</span>`;
      lb.querySelector('.xg-lb-stats').prepend(createLikeButton(tweet));
      lb.querySelector('.xg-lb-open').href = tweet.url;
      // Preload neighbouring photos for snappy navigation.
      for (const d of [1, -1]) {
        const nb = list[(this.lightboxIndex + d + list.length) % list.length];
        if (nb && nb !== item && nb.media.kind === 'photo') new Image().src = mediaUrl(nb.media, 'large');
      }
      this.scheduleReadingSave();
    }

    // Shows the variant the grid already holds (cached, so it paints at once) and swaps in the large one
    // when it has loaded, so flipping never leaves the previous photo on screen while the next downloads.
    showLightboxPhoto(item, img) {
      const large = mediaUrl(item.media, 'large');
      const current = item.img?.currentSrc || item.img?.src || '';
      const token = (this.lbPhotoToken = (this.lbPhotoToken || 0) + 1);
      img.classList.remove('xg-lb-placeholder');
      this.lbPending = null;
      this.setLightboxLoading(true);
      // Use the displayed URL's quality: item.variant can already name a pending grid upgrade.
      if (!current || current === large || /[?&]name=(?:large|orig)(?:&|$)/.test(current)) {
        img.src = current || large;
        this.onLightboxImageSettled(img);
        return;
      }
      const loader = new Image();
      loader.onload = () => {
        if (this.lbPhotoToken !== token) return;
        this.lbPending = null;
        if (this.lightboxIndex >= 0) img.src = large;
        this.onLightboxImageSettled(img);
      };
      loader.onerror = () => {
        if (this.lbPhotoToken !== token) return;
        this.lbPending = null;
        img.classList.remove('xg-lb-placeholder');
        this.setLightboxLoading(false);
      };
      loader.src = large;
      // A cached large variant (e.g. preloaded as a neighbour) is complete right away: skip the low-res step.
      if (loader.complete && loader.naturalWidth > 0) { img.src = large; this.onLightboxImageSettled(img); return; }
      this.lbPending = token;
      img.classList.add('xg-lb-placeholder');
      img.src = current;
    }

    loadLightboxOriginal() {
      const item = this.lightboxItem();
      if (item?.media.kind !== 'photo' || item.media.blob || this.lbOriginalItem === item) return;
      this.lbOriginalItem = item;
      const token = (this.lbPhotoToken = (this.lbPhotoToken || 0) + 1);
      this.lbPending = token;
      this.setLightboxLoading(true);
      const loader = new Image();
      const img = this.lb.querySelector('.xg-lb-img');
      loader.onload = () => {
        if (this.lbPhotoToken !== token || this.lightboxIndex < 0) return;
        this.lbPending = null;
        img.src = loader.src;
        this.onLightboxImageSettled(img);
      };
      loader.onerror = () => {
        if (this.lbPhotoToken !== token) return;
        this.lbPending = null;
        img.classList.remove('xg-lb-placeholder');
        this.setLightboxLoading(false);
      };
      loader.src = mediaUrl(item.media, 'orig');
      if (loader.complete && loader.naturalWidth > 0) loader.onload();
    }

    // Hides the spinner once the shown image is ready, unless a sharper variant is still on its way.
    // Setting src to an already complete image may not fire load again, hence the explicit check.
    onLightboxImageSettled(img, { failed = false } = {}) {
      if (this.lbPending || img?.hidden) return;
      if (img && !failed && !(img.complete && img.naturalWidth > 0)) return;
      img?.classList.remove('xg-lb-placeholder');
      this.setLightboxLoading(false);
    }

    setLightboxLoading(on) {
      const loader = this.lb?.querySelector('.xg-lb-loader');
      if (loader) loader.hidden = !on;
    }

    renderVideoProgress() {
      renderMediaProgress(this.lb, this.lightboxIndex >= 0);
    }

    stopVideo() {
      const video = this.lb?.querySelector('.xg-lb-video');
      if (!video || !video.src) return;
      video.pause();
      video.removeAttribute('src');
      video.load();
    }

    closeLightbox() {
      this.clearStitchedPhoto();
      if (this.lightboxIndex < 0) return;
      this.stopPreview();
      const item = this.visibleItems()[this.lightboxIndex];
      this.closeShortcutHelp();
      this.zoom?.reset();
      this.lightboxIndex = -1;
      this.lbPhotoToken = (this.lbPhotoToken || 0) + 1;
      this.lbPending = null;
      this.setLightboxLoading(false);
      this.stopVideo();
      this.lb?.remove();
      this.lbPostTweet = null;
      if (this.isOpen) this.selectGridItem(item, { focus: true, activate: true });
      this.scheduleReadingSave();
    }
  }

  /* ═══════════════════════════════════════════════════════════════════════
     Profile tab injection + routing
     ═══════════════════════════════════════════════════════════════════════ */

  const gallery = new Gallery();
  ViewerSession.onChange = () => { PostLikes.syncSession(); PostTranslations.syncSession(); gallery.checkViewer(); };

  function findProfileTablist() {
    const profile = location.pathname.split('/')[1]?.toLowerCase();
    if (!profile) return null;
    for (const tablist of document.querySelectorAll('main [role="tablist"], [data-testid="primaryColumn"] [role="tablist"]')) {
      let fallback = null;
      for (const tab of tablist.querySelectorAll('a[role="tab"][href]')) {
        const path = tab.getAttribute('href').split(/[?#]/, 1)[0];
        const match = path.match(/^\/([A-Za-z0-9_]{1,15})\/(media|with_replies|reposts)$/);
        if (match?.[1].toLowerCase() !== profile) continue;
        const info = { tablist, tab, screenName: match[1] };
        if (match[2] === 'media') return info;
        fallback ||= info;
      }
      // On the active Media route, Relay renders Videos/Photos as a menu button with no href.
      // Replies and Reposts still identify the profile and provide an ordinary link to clone.
      if (fallback) return fallback;
    }
    return null;
  }

  function ensureHomeTab() {
    const native = nativeHomeTabs();
    if (!native) return;
    const existing = native.tablist.querySelector('.xg-tab');
    if (existing?.dataset.home === '1') return;
    if (existing) (existing.closest('[data-xg-entry]') || existing).remove();
    const link = el('a', 'xg-tab');
    link.dataset.home = '1'; link.dataset.xgEntry = '1';
    link.href = `${location.pathname}${location.search}#gallery`;
    link.textContent = T.tab;
    link.setAttribute('role', 'tab'); link.setAttribute('aria-selected', 'false');
    link.style.cssText = 'display:flex;align-items:center;justify-content:center;flex:1 0 auto;min-height:53px;padding:0 18px;color:inherit;text-decoration:none;font:inherit;font-weight:700;cursor:pointer';
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault(); event.stopPropagation();
      gallery.open(null, { homeFeed: nativeHomeTabs()?.feed || 'for-you' });
    });
    native.tablist.append(link);
  }

  function ensureTab() {
    if (/^\/home\/?$/.test(location.pathname)) { ensureHomeTab(); return; }
    const info = findProfileTablist();
    if (!info) return;
    const { tablist, tab, screenName } = info;
    let existing = tablist.querySelector('.xg-tab');
    if (existing?.dataset.home === '1') { existing.remove(); existing = null; }
    if (existing) {
      if (existing.dataset.screenName !== screenName) { existing.dataset.screenName = screenName; existing.href = `/${screenName}#gallery`; }
      return;
    }
    const presentation = tab.closest('[role="presentation"]');
    const template = presentation && tablist.contains(presentation) ? presentation : tab;
    const clone = template.cloneNode(true);
    clone.dataset.xgEntry = '1';
    const link = template === tab ? clone : clone.querySelector('a[role="tab"]');
    link.classList.add('xg-tab');
    link.dataset.screenName = screenName;
    link.href = `/${screenName}#gallery`;
    link.setAttribute('aria-selected', 'false');
    for (const attr of ['id', 'tabindex', 'aria-label', 'aria-controls', 'aria-current', 'data-active', 'data-composite-item-active']) link.removeAttribute(attr);

    const underline = link.querySelector('[data-tab-underline]');
    if (underline) underline.remove();
    else {
      // The old layout puts a separate underline after the label inside the same container.
      const labelHost = link.querySelector('div[dir]') || link.firstElementChild?.firstElementChild;
      if (labelHost) while (labelHost.children.length > 1) labelHost.lastElementChild.remove();
    }
    // The new layout uses a visible label and a hidden copy that sets its width.
    const labels = [...link.querySelectorAll('span')].filter((span) => !span.children.length && span.textContent.trim());
    for (const label of labels.length ? labels : [link]) label.textContent = T.tab;
    link.addEventListener('click', (e) => {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault(); e.stopPropagation();
      gallery.open(link.dataset.screenName);
    });
    tablist.append(clone);
  }

  function handleHashRoute() {
    if (!document.body || location.hash !== '#gallery' || gallery.isOpen) return;
    if (/^\/home\/?$/.test(location.pathname)) { gallery.open(null, { pushHistory: false, homeFeed: nativeHomeTabs()?.feed || 'for-you' }); return; }
    const info = findProfileTablist();
    if (info) gallery.open(info.screenName, { pushHistory: false });
  }

  // Coalesce mutations without waiting for a quiet page: X can keep changing during hydration.
  const onDomChange = (() => {
    let pending = false;
    return () => {
      if (pending) return;
      pending = true;
      setTimeout(() => {
        pending = false;
        ViewerSession.current(); ensureTab(); handleHashRoute();
      }, 120);
    };
  })();
  const onPageMutations = (records) => {
    if (records.some((record) => !gallery.root?.contains(record.target))) onDomChange();
  };
  new MutationObserver(onPageMutations).observe(document, {
    childList: true, subtree: true, attributes: true, attributeFilter: ['href', 'role'],
  });
  window.addEventListener('popstate', () => {
    if (gallery.isOpen && location.hash !== '#gallery') gallery.close({ fromPopState: true });
    else if (!gallery.isOpen && location.hash === '#gallery') handleHashRoute();
    onDomChange();
  });
  HomeFeed.install();
  onDomChange();
})();
