# Changelog

The scripts remain the authoritative release history.

## Main script

### 1.26.0 — 2026-12-03
- Translate captions, posts, quotes and comments through X; use Shift+T on the selected post.
- Show nested reply breadcrumbs and pin the current thread's post, with selection and scroll restored on Back.
- Show selected positions in browsing counters and label the first visible post of each loaded page.
- Keep group indicators in their usual position and place page labels below them when both are present.
- Unify profile, feed and comment menus with keyboard navigation and consistent focus handling.
- Keep dropdowns open during pointer focus changes so option clicks apply reliably.
- Share media viewer controls; fix comment media sizing and add wheel zoom, navigation and playback progress.
- Synchronize comment player sound, restore attachment focus and clarify inactive feed controls.
- Use consistent post links: click for a background tab, Ctrl/Cmd-click or middle-click to switch to it.

### 1.25.1 — 2026-12-01
- Keep comment query flags separate from post-reading flags to prevent first-open HTTP 422 errors.
- Include redacted comment request, pagination and failure events in Help diagnostics.

### 1.25.0 — 2026-11-28
- Browse comments inside Gallery with a pinned original post, reply navigation, sorting and pagination.
- View comment media, zoom photos, play videos, like replies, copy links and download attachments.
- Use P to open the selected post or comment in an active tab, O for a background tab and R for replies.
- Ctrl/Cmd-click or middle-click a comment button to open and switch to its X tab.

### 1.24.0 — 2026-11-28
- Show Gallery after refreshing Media when X replaces its link with a Videos or Photos menu.
- Restore the Gallery tab during busy page loads, late tab hydration and history navigation.
- Keep Russian interface wording informal and conversational.
- Show a slim video progress bar along the bottom of the viewer.
- Explain profile loading pauses after pages without new media; Load more continues browsing.
- Explain empty Media history and offer an explicit restart with Posts to try deeper history.
- Include redacted profile pagination, cursor progress and request failures in diagnostics.

### 1.23.0 — 2026-11-28
- Seek the active grid or viewer video by ten seconds with Ctrl+Left / Ctrl+Right.
- Resume the grid video's playback position when opening it in the viewer.
- Place the viewer's collapsed-drawer like control beside the drawer toggle on the right.

### 1.22.1 — 2026-11-28
- Capture feed requests from the page window so switching feeds retains native POST parameters.
- Pause native X videos while Gallery is open, including autoplay during feed discovery.
- Recognize Relay's `HomeLatestTimelineQuery` as Following during capture and late-start recovery.
- Recover Home feeds when an already-selected native tab does not issue a fresh request.
- Retry unacknowledged Home tab selections and report bounded native reactivation attempts.

### 1.22.0 — 2026-11-28
- Stitch every photo in a post into a single horizontal PNG from the first displayed attachment's badge.
- Open the result in the viewer with zoom, copy and download controls. Hide the action for groups containing a GIF or video.

### 1.21.8 — 2026-11-28
- Retry unacknowledged artist-feed menu actions within the existing discovery timeout.
- Report redacted native-control states and activation attempts in feed diagnostics.

### 1.21.7 — 2026-11-28
- Discover artist feeds through the new Posts → All menu as well as legacy profile tabs.
- Match Relay feed requests by screen name while preserving profile and viewer isolation.
- Wait for native profile controls to mount instead of failing immediately.

### 1.21.6 — 2026-11-28
- Show quoted media at full width with its original aspect ratio and sharper images.
- Play quoted videos and GIFs on hover or selection, with seeking and shared sound controls.

### 1.21.5 — 2026-11-28
- Isolate saved progress and like state by signed-in viewer, including delegated accounts.
- Close stale galleries and discard pending reads and writes when the session changes.
- Ignore older checkpoints without viewer ownership.

### 1.21.4 — 2026-11-28
- Use X Gallery Mode consistently across project descriptions and publishing instructions.
- Keep the About dialog focused on the project repository and issue tracker.

### 1.21.3 — 2026-11-28
- Move diagnostics into keyboard help and make both help actions keyboard accessible.
- Allowlist diagnostic fields, schema keys, type names and operations; remove request URLs,
  dynamic object keys, arbitrary stack names, account identifiers and all request/post values.

### 1.21.2 — 2026-11-28
- Complete the English/Russian UI audit: localize error messages, feed operation labels,
  compact counts and date tooltips; correct source descriptions and companion metadata.

### 1.21.1 — 2026-11-28
- Carry the gallery's recent post IDs into Home pagination instead of clearing seenTweetIds on
  every page. Keep the request bounded and reset it when refreshing or switching feeds.
- Pause repeated cursors and sustained low-yield pages with explicit Continue/Refresh controls,
  preserving loaded cards. Count visible additions so filtered pages cannot cause endless loading.
- Diagnose repeated posts, visible additions, cursor progress, and unresolved repost schemas
  without logging post IDs, text, cursor values or credentials.

### 1.21.0 — 2026-11-28
- Press Shift+C in the grid or viewer to copy the selected post's URL, with success/error feedback.
- Choose a custom copied-link domain from the toolbar's link settings; remember it across sessions.
  Copy a clean HTTPS post link without media suffixes or tracking parameters.

### 1.20.1 — 2026-11-28
- Collapsing a post with its index badge starts at the first visible attachment and selects it.
- Press C in the grid or viewer to open the current post's comments in an active new tab.

### 1.20.0 — 2026-11-28
- Keep an interactive like/count control visible over media while the viewer drawer is collapsed.
- Collapse viewer post/quote text only beyond 75% of viewport height; expand grid captions on
  hover or keyboard focus with animation, up to half the card height, without reflowing the grid.
- Open comment counters in an active new tab. Close on empty viewer-space taps at any zoom,
  while preserving image clicks and suppressing clicks produced by pan/pinch gestures.
- Show author avatars on Home-feed cards, with both accounts and a repost badge for reposts.
- Copy the selected photo at its original resolution with Ctrl/Cmd+C from either grid or viewer.

### 1.19.1 — 2026-11-27
- Show the current attachment's position within its post beside the viewer's overall item counter.
  Keep the post's full group numbering when grid groups are collapsed or attachments are filtered.

### 1.19.0 — 2026-11-27
- Parse the Relay feed format shown in diagnostics: nested content, snake-case cursors, details,
  media_entities2 and quoted_tweet_results, alongside existing GraphQL/REST timelines.
- Add an artist Feed source using X's native UserTweets request, including text-only posts and
  repost attribution while keeping likes/downloads attached to the original post.
- Keep artist-feed checkpoints separate from media-gallery progress and preserve native order.
- Toggle the viewer's content drawer with I or an outside >> / << handle; remember the preference.

### 1.18.2 — 2026-11-27
- Recover named home-feed GET requests from Resource Timing when X loaded them before the
  userscript observer, preserving live query parameters without extra discovery requests.
- Keep recovery separate for For you / Following, discard old-account and rejected templates,
  and report missing request parameters instead of silently depending on native scrolling.

### 1.18.1 — 2026-11-27
- Add bounded, redacted home-feed diagnostics: request names/status, response schemas, parser rejection,
  template discovery and rendering counts. Copy the report from the Home toolbar or error state.
- Observe unrecognized read operations without replaying them, and associate named home requests
  before tabs mount. Stop discovery on a rejected home response and limit background scrolling to two attempts.

### 1.18.0 — 2026-11-27
- Render author, full note text and quoted posts in a responsive viewer panel. Long post and quote
  texts collapse independently by default; unavailable quotes keep an explicit placeholder.
- Add quote indicators, one-line grid captions and a Text / T toggle. Tap an attachment's index badge
  to collapse or expand that post's media without changing the global grouping preference.
- Include text-only posts in Home, with full post/quote previews capped by half the viewport or the
  surrounding row height, whichever is larger. Keep text cards navigable and likeable.

### 1.17.0 — 2026-11-27
- Add Gallery on Home with For you / Following switches and Refresh. Home feeds always start fresh;
  artist checkpoints remain separate and unchanged. Preserve native feed order and include reposted media.
- Observe home reads from document start and learn each feed's current request from X itself, keeping its query, features and feed options
  in memory only. Support GraphQL and REST timeline responses, pagination, ads and stale-request guards.
- Show the post author in home cards and the viewer. Keep likes, shortcuts, zoom and video controls.

### 1.16.0 — 2026-11-27
- Save the current page, item and reading position separately for each artist across tabs and sessions.
  Restore only that page from cached metadata, then continue with its next cursor; never replay earlier pages.
- Restore the account's timeline/filter choices and viewer state. Save after navigation/scrolling and on exit.
- Add a page indicator and Start from beginning button that clears only the current artist's checkpoint.

### 1.15.1 — 2026-11-27
- Cache navigation indexes and viewport geometry so moving between cards does not scan the
  full gallery or measure every scroll target after changing selection.
- Swap collapsed attachments inside their existing slots without relaying out the gallery.
- Skip rendering off-screen card contents and keep gallery-only mutations out of profile-tab discovery.

### 1.15.0 — 2026-11-27
- Show comment counts from the timeline's existing reply_count in cards and the viewer;
  omit unavailable counts and make no additional requests for them.
- Leave 80 px plus the device safe area below items scrolled into view, including the last row.
- Lightly blur cached photo thumbnails and video posters while the full media loads.
  Clear the blur on success or failure and ignore loads from previously viewed items.

### 1.14.2 — 2026-11-27
- Increase row and column spacing to 10 px and strengthen the rounded post-group borders.
- Draw the selected card's 4 px accent border above images and videos, with light/dark
  contrast edges. Keep selection below the sticky toolbar and transparent to pointer input.

### 1.14.1 — 2026-11-27
- Start video/GIF previews when navigating or focusing grid items, including collapsed slides.
  Stop the previous preview when moving away, reuse it when staying on the same item, and
  ignore hover changes caused by scrolling until the pointer actually moves.

### 1.14.0 — 2026-11-27
- Add translucent rounded outlines around media belonging to the same post. Borders follow
  adjacent cards across rows and masonry steps; separate sections share a stable color.
- Highlight the complete post outline on pointer/keyboard selection. Rebuild outlines after
  resizing, filtering, loading more media or changing collapsed attachments without moving cards.

### 1.13.0 — 2026-11-24
- Keyboard controls in the grid and viewer: L likes/unlikes, arrows or J/K navigate, Enter opens,
  Home/End jump to the first/last loaded item, D downloads, O opens the post, and ? shows help.
  Physical letter keys work with non-English layouts; typing and held action keys are protected.
- Viewer navigation scrolls and selects the corresponding grid card, including collapsed media.
  Closing the viewer restores focus there for continued keyboard navigation.
- Show a short success toast only after X confirms a like/unlike; preserve error feedback.

### 1.12.3 — 2026-11-24
- Reuse X's transaction-header middleware and its cached signer instead of initializing the
  low-level signer again after the page's loading-animation nodes have been removed.
- Missing, broken or stalled optional signing can no longer prevent the actual API request.
  Keep the existing hover cache, rate-limit backoff and single-attempt mutations.

### 1.12.2 — 2026-11-24
- Allow clicks using known liked state even when an optional hover lookup fails. Ignore stale
  lookups after a click; verify uncertain state after failed writes before another mutation.
- Coalesce pan/pinch updates into animation frames, cache viewport geometry, and avoid redundant
  layout/control updates during dragging.

### 1.12.1 — 2026-11-24
- Fix likes for the new X frontend: api.x.com endpoints, current mutation names, camelCase variables,
  Relay query discovery and fresh transaction headers generated by X's own current module.
- Read existing likes from both legacy responses and the new perspective/counts fields.

### 1.12.0 — 2026-11-24
- Zoom photos, GIFs and videos in the lightbox with the wheel, pinch, +/- or the zoom buttons.
- Drag to pan, double-click to zoom/reset, and press 0 or the percentage to fit the viewport.
  Arrows and Shift+wheel navigate; each new item resets the view. Zooming a photo loads its original.

### 1.11.0 — 2026-11-24
- Like and unlike posts from grid cards and the lightbox, with synchronized counts and filled hearts.
- Preserve timeline liked state; refresh on hover/focus or before clicking, with a two-minute cache,
  debounced hovers, serialized lookups and shared rate-limit backoff. No bulk state requests.

### 1.10.2 — 2026-11-24
- Restore the Gallery tab on profiles using the new X web layout.

### 1.10.0 — 2026-11-24
- Copy the full-size photo from the lightbox with Ctrl+C (Command+C on Mac) or the Copy button.

### 1.9.0 — 2026-09-18
- "Replies" menu in the header: "Show all" (default), "Own threads only" — replies addressed to other
  people leave the grid while the author's replies under their own posts stay — and "Hide all".
  The mode persists and switches without reloading the feed.
- A reply is recognised by in_reply_to_status_id_str, with conversation_id_str as a fallback should X
  stop sending the field; the addressee comes from in_reply_to_user_id_str. Only the Media source
  carries replies to other people, Posts never returns them, but replies to one's own posts appear
  in both.

### 1.8.2 — 2026-09-09
- New logo: the heart mark as an embedded SVG, used for the script icon, the About button and the About
  dialog. Much smaller than the previous PNGs. The About button grew from 36 to 54 px; the API panel moved
  left to make room.
- The header carries "@license Copyright ImoutoChan": all rights reserved, installing and using the
  script is allowed. Greasy Fork shows the line on the script page.

### 1.8.1 — 2026-09-06
- The About dialog no longer lists a license line.

### 1.8.0 — 2026-09-06
- Round logo button in the bottom-right corner, next to the API panel, with an "About this extension"
  tooltip. It opens a centred About dialog: version, date of the last update, license and links to the
  GitHub repository and its issues. The logo is embedded and also serves as the script icon.

### 1.7.1 — 2026-09-06
- Update and download URLs point at the GitHub repository (ImoutoChan/ImoutoXGalleryMode), so
  userscript managers pick up new versions on their own; homepage and support URLs added.

### 1.7.0 — 2026-09-06
- Header tools follow the profile name and wrap onto further lines only when they run out of room,
  so the first line is no longer left empty on the right.
- The Sound pill opens a volume popover: a slider, a mute button and the level in per cent. The level
  applies to hover previews and to the lightbox player and is remembered; changes made in the player
  itself are picked up too.
- "Search image" button on every card and in the lightbox: a reverse image search on IQDB opens in a
  background tab (GM_openInTab; a regular new tab when it is unavailable).
- The lightbox shows the photo at once, using the variant already loaded for the grid, and swaps in
  the large one when it arrives instead of keeping the previous photo on screen.
- Spinner in the lightbox while a sharper photo or a video is still loading (it only appears when the
  wait is noticeable, so cached images never blink).
- Downloads are guaranteed to take the original: name=orig in the original format for photos and the
  highest-bitrate mp4 for videos and GIFs; resized variants are never used.

### 1.6.0 — 2026-09-06
- The header wraps its tools onto a second line when they do not fit in one.
- Sound toggle in the header (off by default) applies to hover previews and to the lightbox player;
  muting or unmuting in the player itself is remembered.
- Progress bar under a playing preview: click or drag it to seek.
- Cards carrying the data-xg-hide attribute are excluded from the layout — an extension point for
  companion scripts (used by the "Hide saved" button of the local file check).

### 1.5.2 — 2026-09-06
- DOM markers on the gallery and download URLs on cards for the separate local file check extension.

### 1.5.1 — 2026-09-06
- Translucent play badge centred on videos and GIFs; it fades out once the preview starts.

### 1.5.0 — 2026-09-06
- Multiple media per post: separate cards, a carousel for vertical sets, or a carousel for every set.
  Switching does not reload the feed; every attachment stays reachable in the card and the lightbox.

### 1.4.1 — 2026-09-06
- The source is chosen through a menu styled like the rest of the gallery controls.
- The API panel is collapsed by default; its header shows remaining / limit of requests.

### 1.4.0 — 2026-09-06
- Source selector: Auto (original behaviour), Media or Posts. An explicit choice never switches the
  source automatically. Media supports chronological order only.

### 1.3.4 — 2026-09-06
- Restored the original Most recent source selection: an empty first UserMedia page switches to
  UserOriginalsTimeline right away, whether or not a cursor is present.

### 1.3.3 — 2026-09-06
- A panel in the bottom-right corner shows the status and rate-limit headers of the last API response.

### 1.3.2 — 2026-09-06
- An empty page with a fresh cursor no longer ends loading or switches the source.
- A missing timeline structure and GraphQL errors are shown as an error with a retry button.
- Video previews start again after the lightbox is closed.

### 1.3.1 — 2026-09-06
- Videos and GIFs autoplay muted while the card is hovered; leaving the card stops playback and
  brings the poster back.

### 1.3.0 — 2026-09-06
- Videos and GIFs in the gallery: the grid shows a poster with a ▶ badge and the duration (or "GIF"),
  the lightbox has a player (GIFs loop silently), downloads take the best-bitrate mp4.
- "Videos" toggle in the header (on by default) hides or shows videos and GIFs.
- "Most recent" now uses UserMedia (photos + videos) instead of UserPhotoTimeline; the fallback to the
  chronological UserOriginalsTimeline for sensitive accounts is kept.
- Duplicates are only searched among media of the same kind: a video poster is never folded into a
  photo of the same frame.
- Counters in the header and in month headers say "media" instead of "photos".

### 1.2.2 — 2026-09-06
- Download file names now include the post date: <handle>_<YYYYMMDD>_<post id>_<photo index>.<ext>,
  e.g. Annu_art__20260819_2096226125081104526_1.jpg. The date is local, as shown in the gallery.

### 1.2.1 — 2026-09-06
- Fix: X returns an empty photo timeline for age-restricted (sensitive) accounts, so "Most recent"
  showed "No photos yet". An empty first page now falls back to the chronological
  UserOriginalsTimeline automatically (the same source "Popular" uses).

### 1.2.0 — 2026-09-06
- Two layouts with a header switch: "masonry" and "aligned rows" — every card in a row shares the
  height of the tallest one (capped at 1.5 × column width) and images fit inside.
- "Group by month" toggle: month separators from newest to oldest, the current sort order inside a
  month. The lightbox follows the on-screen order.
- Fix: display:flex overrode the hidden attribute — stale month headers and hidden duplicates stayed
  painted on top of cards.
- The columns icon is now "bars"; toggle labels collapse to icons on windows narrower than 1280px.

### 1.1.0 — 2026-09-06
- Mouse wheel / touchpad flips photos in the lightbox (one notch = one photo, touchpad inertia is
  swallowed); the grid underneath does not scroll.

### 1.0.0 — 2026-09-05
- "Gallery" tab on profiles (a clone of the native tab), full-screen gallery across the whole window.
- Uncropped masonry, any number of columns (1…∞), image quality picked for the column width and DPR.
- Under each photo: likes, date, download original, open post; lightbox with arrows and stats.
- Duplicate hiding (dHash + thumbnail correlation + media key); reposts are never shown.
- Sort orders "Popular" (server-side, UserOriginalsTimeline + sortByMostLiked) and "Most recent"
  (UserPhotoTimeline); "Popular" by default.
- Palette taken from the X theme (Lights out / Dim / Default + accent), en/ru interface, settings persist.
- queryIds are read from X's main bundle with a cache and fallbacks; 429 rate limits are handled.

## Local-check companion

### 1.1.2 — 2026-11-28
- Add Russian metadata, normalize language detection and use informal Russian consistently.

### 1.1.1 — 2026-09-06
- Update and download URLs point at the GitHub repository (ImoutoChan/ImoutoXGalleryMode), so
  userscript managers pick up new versions on their own; license, homepage and support URLs added.

### 1.1.0 — 2026-09-06
- Progress ring on the check button: the arc is the share of checked media; it spins while work is in flight.
- "Hide saved" button: cards with an exact MD5 match are removed from the gallery (through the
  data-xg-hide attribute of the main script 1.6.0+); the toggle is remembered.
- Turning the check off removes frames, tooltips and hide markers from every card.

### 1.0.1 — 2026-09-06
- Original MD5s are checked against the local Kekkai API; exact matches are outlined.
