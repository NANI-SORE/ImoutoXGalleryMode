# Manual browser checks

Use this checklist after installing an update. It covers the parts that automated tests cannot check against the live X website. Tick each item after trying it and seeing the expected result.

## Before you start

- [ ] Sign in to X and install the version you want to check. Disable any other copy of X Gallery Mode, then reload the page.
- [ ] Choose an artist with photos, a video and a post with several attachments. Also find a text post or quote in a feed.
- [ ] Note the version shown in **About**. Repeat the main display checks in English and Russian, in light and dark themes, and with a narrower browser window.

## Open and browse

- [ ] Open **Gallery** on the artist's profile. Photos and videos should appear, and the toolbar should fit the window.
- [ ] Reload both the profile's Posts and Media tabs several times, including while X is still loading. Gallery should appear once in the native tab bar. Repeat after switching profiles and using Back/Forward; it should open the current artist. Check both older and newer X layouts when available.
- [ ] On Relay X, reload `/artist/media` with **Videos**, **Photos** (`?filter=photo`) and **Live** (`?filter=live`, when available) selected. Gallery should appear beside the native profile tabs even though the media control is a dropdown. Its menu should keep working, Gallery should open the current artist, and refreshing with `#gallery` should reopen Gallery.
- [ ] Try **Auto**, **Media**, **Posts** and **Feed**. Media and Posts should show the artist's own media; Feed may also show reposts and text posts.
- [ ] On the newer X layout, choose **Feed** while native **Posts** is selected. Discovery should select **Posts → All**, close the native menu and load the artist's feed. Repeat after opening another profile; its cards must belong to that profile. Closing Gallery during discovery should close any menu it opened.
- [ ] Open Gallery on Home. Switch between **For you** and **Following**, then choose **Refresh feed**. Each switch or refresh should start that feed again.
- [ ] On Relay X, open Gallery after **Following** has already loaded. Its recorded `HomeLatestTimelineQuery` should be recovered immediately, appear by name in diagnostics and paginate with Following's native sort options.
- [ ] With the updated userscript installed, reload Home, browse native **For you**, select native **Following**, then open Gallery and switch back to **For you**. If X sends a POST, diagnostics should show a `native-request` for `HomeTimeline`, a readable `request-template` and a `gallery-request`; cards should load even when the request URL has no parameters. Repeat in the other direction.
- [ ] Open Gallery after the native **Following** feed has already loaded. If selecting its tab and scrolling produce no request, discovery should switch native tabs once, return to **Following**, and load its cards. Close Gallery or choose **For you** during recovery; the final native selection should follow the latest choice. Repeat with **For you** already selected, and verify that **Copy diagnostics** shows only technical tab actions and counts.
- [ ] Scroll through several pages. If loading pauses, **Load more** should continue while keeping existing cards. On Home, **Refresh feed** should start over. Repeated or filtered pages should not cause an endless loading loop.
- [ ] On a large profile, continue beyond 1,000 media cards. If several pages add no new media, the **Load more** button should explain that loading paused. Clicking it should check older pages. A restored reading position should not show the empty-page explanation.
- [ ] If Auto or Media receives consecutive empty Media responses, check the history-limit explanation and **Restart with Posts** action. It should start Posts in Most recent order from the beginning, clear old cards and the Media cursor, and load more only through normal scrolling. A terminal empty Media response should offer the same action. Posts with no matching media should keep the ordinary pause explanation. Check the messages and buttons in both languages at narrow widths. On an affected large profile, verify how far Posts reaches and whether any reply media is omitted; synthetic tests cannot establish X's history coverage.
- [ ] Change columns, layout, video visibility, duplicate hiding and reply filters. Cards should remain usable in both masonry and aligned rows. Controls that would reorder a feed should be disabled there.

## View photos, videos and posts

- [ ] Click a different option in each source, sort, attachment-grouping, reply-filter and comment-ranking dropdown. Each selection should apply once and return focus to the trigger. Moving focus between options must keep the menu open until selection; clicking outside should dismiss it. Repeat with Home's dropdowns at a narrow width.
- [ ] Use the source, sort, attachment grouping, reply and comment-ranking menus with the keyboard. Opening should focus the selected option; arrows and Home/End should move within the menu; Enter should select once; Escape should return focus; Tab should dismiss. Shift+Tab from the first comments control should stay inside its dialog. Repeat at a narrow width, checking menu edges and scrolling.
- [ ] Switch between profile media, artist Feed and Home. Native-order feeds should keep sorting and month grouping inactive. Return to profile media and confirm the saved grouping preference is restored.
- [ ] Open a comment attachment at desktop and narrow widths. Its media should fill the viewer width, with close, help, zoom, navigation and actions visible. Check wheel zoom, Shift+wheel navigation, disabled first/last arrows and focus returning to the thumbnail. On videos, check the progress bar and volume synchronization with the gallery; GIFs should stay silent.
- [ ] Use **Open post** from a grid card, the gallery viewer, a comment and its media viewer. A normal click should open a background tab; Ctrl/Cmd-click or middle-click should switch to the new tab. Each activation should open only one tab. Verify **O** and **P** still work.
- [ ] Open a photo. Use the wheel or `+` / `-` to zoom, drag to pan, and press **0** to fit it again. Try a pinch gesture if your device supports it.
- [ ] Move between items quickly with the arrow keys or **Shift+wheel**. The selected item should update immediately, even if the sharper image is still loading. A previous image should never replace the current one.
- [ ] Preview a video by hovering over it, then by selecting it with the keyboard. Check playback, seeking, sound and volume. Native video controls should still work in the lightbox.
- [ ] During a grid video preview, press **Ctrl+Left** / **Ctrl+Right** to seek backward / forward by ten seconds. Open that video in the viewer; it should resume at the preview's position. Repeat seeking in the viewer and near both ends of the clip. Opening a different video should start it at the beginning.
- [ ] Play a video or GIF in the viewer. The slim bottom bar should track playback and seeking at wide and narrow widths, with the drawer open or closed. Switch to a photo or close the viewer; the bar should disappear.
- [ ] Start a video with sound in native X, then open Gallery. Native playback should stop. Switch feeds while Gallery is loading; native scrolling and autoplay should stay silent. Gallery previews and lightbox videos should still play. Close Gallery and verify that native videos can be played again.
- [ ] Open quotes with portrait and landscape media, including several attachments. Media should fill the quote width without cropping. Select a feed quote card with the keyboard, then hover or focus individual quoted videos and GIFs. Check playback, seeking and shared volume in the grid and lightbox; GIFs must stay silent. Moving to another card, closing the viewer or hiding its post panel should stop the old player.
- [ ] Open a post with long text or a long quote. **Show more** should appear when the text fills most of the window. Post and quote text should expand independently.
- [ ] Press **I** to hide and show the lightbox's text panel. With the panel hidden, the like control should sit beside the drawer toggle on the right at both wide and narrow widths. Both controls should remain clickable. Press **T** to hide and show grid captions; hovering or focusing a caption should expand it.
- [ ] On a post with several attachments, select a later attachment and click its index badge to collapse the group. The first attachment still visible after filtering should represent the group. Expand it again and check the post outline and attachment counter.
- [ ] On a photo-only post, click **Stitch all photos** on the first displayed card's badge. All attachments should form one horizontal image in order without cropping. Try different photo heights, collapsed groups and hidden duplicates. The badge's separate count button should still collapse and expand the group. After moving between collapsed attachments in the viewer and closing it, the displayed card should retain the stitch button.
- [ ] Copy and download the stitched image using both buttons and keyboard shortcuts, then paste/open the PNG and verify that all attachments are present. Zoom should keep the stitched image; next/previous should return to ordinary attachments. Close the viewer during loading and verify that it stays closed. A failed photo load should leave the badge ready to retry.
- [ ] Check a group containing a photo and a video or GIF. It must have no stitch button, including with **Videos** disabled. Repeat in both layouts, languages and themes.
- [ ] Click empty space around the lightbox media. It should close and return focus to the selected grid card. Dragging to pan or using media controls should keep it open.

## Likes, shortcuts and copying

Liking a post changes your real X account. Use a post you are comfortable liking and undo the action when finished.

- [ ] Like and unlike that post from a grid card and the lightbox, including with the text panel hidden. Hearts and counts should agree. The success message should appear after the request completes.
- [ ] Try arrows or **J/K**, **Home/End**, **Enter**, **L**, **D**, **O**, **P**, **R**, **Esc** and **?**. Help lists the actions. **R** opens comments inside Gallery; **P** opens the selected post in an active tab and **O** opens it in the background. Plain **C** has no action; **Shift+C** and **Ctrl/Cmd+C** retain copying.
- [ ] Click comment counts from grid and lightbox: the viewer loads real replies with the original post pinned above the scrolling list. Ctrl/Cmd-click and middle-click should open and switch to the correct X tab exactly once. Check text-only posts and comments with no replies.
- [ ] In comments, select with arrows or **J/K**, open replies with **Enter/R**, then go Back. Verify the original header, prior selection and scroll position remain. Sort by relevance, recency and likes; test Load more, nested continuations, overlapping replies and unavailable posts.
- [ ] Verify comments' **P/O**, likes, copying and downloads target the selected reply. Open photos, quoted media and videos; test zoom, navigation and Ctrl+arrow seeking. Opening comments pauses Gallery playback; changing threads or closing media/viewer stops comment audio. Close comments and verify Gallery focus, selection and scroll are preserved.
- [ ] Check comments at narrow widths, long text, all themes and both languages. The original-post preview stays visible. Tab stays within the viewer, **?** opens help above it, inputs retain typing and copying, and **Esc** closes only the foremost layer.
- [ ] Simulate a failed comment page and 429: keep loaded replies and the failed cursor, show Retry or a cooldown countdown. Empty/duplicate pages with a new cursor pause automatic loading. Close/navigate/sort or switch accounts during a slow response; stale replies must not appear.
- [ ] Open comments before and after a heart lookup has discovered X's current post-reading query. Both first-open requests should load, even if the two queries use different provider names. On a comment failure, Help diagnostics must record `TweetDetail`, sort, cursor presence and HTTP status while excluding post IDs, request URLs, content, cursor values and raw error messages.
- [ ] Select a photo and press **Ctrl+C** or **Command+C**, then paste into an image-capable app. Repeat from the lightbox. Selecting post text first should copy that text instead.
- [ ] Press **Shift+C** and paste the link into a text editor. Change the copied-link domain in the toolbar settings and repeat. The link should use that domain without tracking parameters or a photo/video suffix.
- [ ] Type in an input, select text, and try a Russian keyboard layout. Gallery shortcuts should leave normal typing and selected-text copying alone; physical shortcut keys should still work with the Russian layout.

## Saved progress and account privacy

- [ ] Browse several pages of an artist's gallery, select an item and close or reload the page. Returning should restore that page and selection. Earlier pages should not load again.
- [ ] Repeat with another artist and with the artist's **Feed** source. Each should keep its own position. **Start from beginning** should reset only the current artist/source. Home should always start fresh.
- [ ] If you use two X accounts, leave a gallery open, switch accounts in another X tab, then return. The old gallery should close. Reopen it and check that the new account has its own likes and saved progress.
- [ ] If the first account can view a protected profile that the second cannot, visit it with the second account. Cached text or media from the first account should not appear.
- [ ] If you use delegated accounts, repeat the account-switch check for those too. Logout should also close the old gallery and prevent its controls from sending actions.

Saved positions from versions before viewer isolation are intentionally not restored. Expect to start again once after that update. If X does not expose a usable viewer identity, saved progress is disabled.

## Help and diagnostics

- [ ] Open **?** and use **Tab** to reach both Close and **Copy diagnostics**. Press **Esc**. Focus should return to the gallery.
- [ ] Choose **Copy diagnostics** and paste the report into a text editor. It should contain technical operation names, counts, timings and response structure. It should not contain account names or IDs, post text, request/media URLs, cookies, tokens or cursor values. If copying is unavailable, a JSON file should download instead.
- [ ] For artist-feed discovery failures, check the `discovery-controls` and `discovery-action` events. They should show only fixed control/action names, booleans and attempt counts; native menu IDs, labels and links must remain private.
- [ ] For profile Media or Posts loading, check `profile-request`, `profile-page`, `profile-grid-added` and any `profile-request-error` events. They should distinguish empty pages, repeated/missing cursors and HTTP errors without exporting profile/post IDs, cursor values or error message text.
- [ ] Check menus, About, link settings and help in both languages. Labels, tooltips and messages should use the selected language; posts and account names should stay as written by their authors. Russian UI instructions should use informal singular address and conversational wording.

## Translation, thread context and positions

- [ ] On a permitted signed-in account, translate a public post in a different language. Check X's display language is used and **Show original** restores the exact original. The endpoint contract is verified from X's client source, but offline tests do not establish account eligibility or live rate limits.
- [ ] Try media captions, long/clipped feed text, the viewer drawer, quotes, the comments focal preview and replies. Each visible text surface should offer Translate. Duplicate copies of a post should update together, while quotes translate independently. Translation must not reset media playback, zoom or text expansion.
- [ ] Use **Shift+T** with a selected card, viewer item or comment, including a Russian keyboard layout. Leave focus on one post and hover another: the shortcut must follow selection. A focused quote within that selection remains independent. **T** still toggles captions; typing and repeated keydown events must not trigger extra requests.
- [ ] Enter two levels of replies. Check the current parent preview, breadcrumb path and depth; use Back, Esc and the original-post breadcrumb. Previously loaded replies, selection and scroll position should return. Sorting and refreshing should stay at the same depth. Select the focal post while another page loads; it must remain selected afterwards.
- [ ] Check current/total counters after pointer and keyboard selection, filtering, loading more, grouping by month and collapsing attachments. A hidden or absent selection should show an em dash. Verify counters and comment headings remain readable at 320–390 px in English and Russian.
- [ ] Check **Page N** on the first visible post of every loaded page in profiles, Home and comments. Hide that post or switch its collapsed attachment: the marker should move to the first visible representative. Restore an artist checkpoint and confirm its original page number remains.
- [ ] On photos, videos and GIFs with multiple attachments, the group indicator should keep its usual top position when a page marker is present. The page label should appear below that row without overlapping the group controls, including narrow cards.
- [ ] Fail a translation while offline, then retry online. Close Gallery or switch accounts while a request is pending: stale translated text must not appear in the next session. Translate a comment with many feed text cards loaded; unrelated cards should not be remeasured.

## Optional failure checks

Use these if you are comfortable with your browser's developer tools. Restore the Network panel to **Online** afterwards.

- [ ] Set the Network panel to **Offline**, then try loading another page. The gallery should show an understandable error. After returning online, Retry should work without losing loaded cards.
- [ ] With a known post selected, try a like while offline. The heart and count should return to their previous state, with an error instead of a success message. Going online should not automatically repeat the write.

## Optional local-check companion

These checks need a running local Kekkai service and the companion script.

- [ ] Check a file you know is saved locally and one that is not. Exact matches should be marked; a related-file result should not be shown as an exact match.
- [ ] Turn on **Hide saved**, load more cards, then stop the check. New cards should be checked while it runs, and stopping should remove its marks and hidden-card state.
- [ ] Try an incorrect token or stop the local service. The companion should show an understandable error and remain responsive.

## Report a problem

Include the script version, interface language, source/feed, steps to reproduce, what you expected and what happened. Add the report from **? → Copy diagnostics** for loading problems.

Check attachments before posting. Share the exported diagnostics rather than full network logs, cookies, authorization headers or page dumps, which can contain private account data.
