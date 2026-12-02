const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const source = fs.readFileSync(path.join(__dirname, '..', 'x-gallery-mode.user.js'), 'utf8');
function section(start, end) {
  const a = source.indexOf(start), b = source.indexOf(end, a);
  assert.ok(a >= 0 && b > a, `Missing section: ${start}`);
  return source.slice(a, b);
}
function harness() {
  const calls = [], session = {};
  const ctx = vm.createContext({
    URL, AbortController, setTimeout, clearTimeout,
    console: { info() {} }, location: { href: 'https://x.com/home', pathname: '/home' }, document: { readyState: 'complete' },
    nativeHomeTabs: () => null, nativeArtistTabs: () => null, HomeFeed: { templates: new Map() },
    clamp: (n, min, max) => Math.max(min, Math.min(max, n)),
    T: new Proxy({}, { get: (_, key) => key }),
    decodeEntities: text => text,
    ViewerSession: { current: () => session },
    gql: async (...args) => { calls.push(args); return ctx.response; },
  });
  vm.runInContext(section('  class ApiError', '  const ApiStatus') +
    section('  const FeedDiagnostics =', '  function feedDiagnosticButton(') +
    section('  function parseMediaUrl(', '  // These render only data') +
    section('  function parseConversation(', '  // Splits a pbs.twimg.com URL') +
    '\nglobalThis.api = {parseConversation, fetchConversationPage, ApiError, FeedDiagnostics};', ctx);
  return { ctx, calls, session, ...ctx.api };
}

function viewerHarness() {
  const h = harness();
  vm.runInContext(section('  function positionCount(', '  /* ═══════════════════════════════════════════════════════════════════════\n     Styles') + '\nglobalThis.CommentsViewer = CommentsViewer;', h.ctx);
  const owner = { isOpen: true, viewerSession: h.session, checkViewer: () => true };
  const viewer = new h.ctx.CommentsViewer(owner, { id: 'root', media: [] });
  viewer.isOpen = true;
  viewer.render = () => {};
  viewer.renderStatus = () => {};
  viewer.pauseMedia = () => {};
  return { ...h, viewer, owner };
}
const parsedPage = (ids, cursor = null, continuations = []) => ({
  tweets: ids.map(id => ({ id, media: [] })), cursor, continuations, unavailable: 0, focal: null, ancestors: [],
});
function raw(id, parent = null, modern = false) {
  return { __typename: 'Tweet', rest_id: id,
    core: { user_results: { result: { rest_id: 'author', core: { screen_name: 'author', name: 'Author' } } } },
    ...(modern ? { details: { full_text: `Post ${id}`, created_at_ms: 1000 }, reply_to_results: parent ? { rest_id: parent } : null }
      : { legacy: { full_text: `Post ${id}`, created_at: '2026-11-28T00:00:00Z', in_reply_to_status_id_str: parent } }),
  };
}
const item = tweet => ({ content: { itemContent: { tweet_results: { result: tweet } } } });
const cursor = (type, value) => ({ content: { cursorType: type, value } });
const response = entries => ({ data: { threaded_conversation_with_injections_v2: { instructions: [{ type: 'TimelineAddEntries', entries }] } } });

test('conversation parsing separates the focal post and ancestors from threaded replies and retains continuation cursors', () => {
  const h = harness();
  const data = response([
    item(raw('parent')), item(raw('focal', 'parent')), item(raw('reply', 'focal')),
    { content: { items: [
      { item: { itemContent: { tweet_results: { result: raw('nested', 'reply') } } } },
      { item: { itemContent: { cursorType: 'ShowMore', value: 'thread-next' } } },
    ] } },
    item(raw('reply', 'focal')),
    cursor('Top', 'top'), cursor('Bottom', 'next'),
    { content: { itemContent: { promotedMetadata: {}, tweet_results: { result: raw('advert') } } } },
  ]);
  const page = h.parseConversation(data, 'focal');
  assert.equal(page.focal.id, 'focal');
  assert.deepEqual(Array.from(page.tweets, t => t.id), ['reply', 'nested']);
  assert.deepEqual(Array.from(page.ancestors, t => t.id), ['parent']);
  assert.equal(page.tweets[1].replyToId, 'reply');
  assert.equal(page.cursor, 'next');
  assert.deepEqual(Array.from(page.continuations, c => c.cursor), ['thread-next']);
});

test('conversation parser accepts Relay entries, visibility wrappers, module additions and unavailable replies', () => {
  const h = harness();
  const data = { data: { tweet_result_by_rest_id: { result: raw('focal', null, true) },
    threaded_conversation_with_injections_v2: { instructions: [
      { addEntries: { entries: [{ content: { item: { content: { tweet_results: { result: {
        __typename: 'TweetWithVisibilityResults', tweet: raw('reply', 'focal', true),
      } } } } } }] } },
      { addToModule: { moduleItems: [{ item: { content: { tweet_results: { result: raw('nested', 'reply', true) } } } }] } },
      { replaceEntry: { entry: cursor('Bottom', 'next') } },
      { entries: [item({ __typename: 'TweetTombstone' })] },
    ] } } };
  const page = h.parseConversation(data, 'focal');
  assert.deepEqual(Array.from(page.tweets, t => t.id), ['reply', 'nested']);
  assert.equal(page.tweets[0].replyToId, 'focal');
  assert.equal(page.unavailable, 1);
  assert.equal(page.cursor, 'next');
  data.data.threaded_conversation_with_injections_v2 = { entries: [item(raw('direct', 'focal', true))] };
  assert.equal(h.parseConversation(data, 'focal').tweets[0].id, 'direct');
});

test('malformed or failed conversation responses are errors, not an empty thread', () => {
  const h = harness();
  assert.throws(() => h.parseConversation({}, 'focal'), /commentsUnavailable/);
  assert.throws(() => h.parseConversation({ errors: [{ message: 'denied' }] }, 'focal'), /denied/);
  assert.equal(h.parseConversation(response([]), 'focal').tweets.length, 0);
});

test('module bottom cursors stay separate from the main timeline cursor', () => {
  const h = harness();
  const page = h.parseConversation(response([
    { content: { cursor_type: 'Bottom', value: 'main', stop_on_empty_response: true } },
    { content: { items: [item(raw('a', 'focal')), cursor('Bottom', 'thread-a')] } },
    { content: { items: [item(raw('b', 'focal')), cursor('Bottom', 'thread-b')] } },
    { content: { itemContent: { __typename: 'TimelineTombstone' } } },
  ]), 'focal');
  assert.equal(page.cursor, 'main');
  assert.equal(page.cursorStopsOnEmpty, true);
  assert.deepEqual(Array.from(page.continuations, c => [c.cursor, c.afterId]), [['thread-a', 'a'], ['thread-b', 'b']]);
  assert.equal(page.unavailable, 1);
});

test('Relay continuation instructions add module items and conversation threads', () => {
  const h = harness();
  const data = { data: { threaded_conversation_with_injections_v2: { instructions: [
    { __typename: 'TimelineAddToModule', module_items: [
      { item: { content: { tweet_results: { result: raw('module-reply', 'focal', true) } } } },
    ] },
    { __typename: 'TimelineAddToThread', conversation_thread: { content: { items: [
      { item: { content: { tweet_results: { result: raw('thread-reply', 'module-reply', true) } } } },
      { item: { content: { cursorType: 'ShowMore', value: 'next-thread' } } },
    ] } } },
  ] } } };
  const page = h.parseConversation(data, 'focal');
  assert.deepEqual(Array.from(page.tweets, post => post.id), ['module-reply', 'thread-reply']);
  assert.equal(page.continuations[0].afterId, 'thread-reply');
});

test('conversation requests use verified Relay variables and keep thread and sort cursors isolated', async () => {
  const h = harness(), controller = new AbortController();
  h.ctx.response = response([]);
  await h.fetchConversationPage('focal', null, 'Relevance', { signal: controller.signal, viewerSession: h.session });
  await h.fetchConversationPage('reply', 'next', 'Recency', { signal: controller.signal, viewerSession: h.session });
  assert.equal(h.calls[0][0], 'TweetDetail');
  assert.equal(h.calls[0][1].focalTweetId, 'focal');
  assert.equal(h.calls[0][1].withFocalTweet, true);
  assert.equal(h.calls[0][1].cursor, null);
  assert.equal(h.calls[1][1].focalTweetId, 'reply');
  assert.equal(h.calls[1][1].withFocalTweet, false);
  assert.equal(h.calls[1][1].rankingMode, 'Recency');
  assert.equal(h.calls[1][4].signal, controller.signal);
  assert.equal(h.calls[1][4].viewerSession, h.session);
  assert.equal(h.calls[1][4].xweb, true);
  assert.equal(h.calls[1][4].strict, true);
});

test('comment diagnostics identify first-page failures and pagination without exporting private values', async () => {
  const h = harness();
  h.ctx.gql = async () => { throw new h.ApiError('PRIVATE_ERROR PRIVATE_POST PRIVATE_URL', { status: 422 }); };
  await assert.rejects(h.fetchConversationPage('PRIVATE_POST'), error => error.status === 422);
  h.ctx.gql = async () => response([item(raw('PRIVATE_REPLY', 'PRIVATE_POST')), cursor('Bottom', 'PRIVATE_NEXT')]);
  await h.fetchConversationPage('PRIVATE_POST', 'PRIVATE_CURSOR', 'Recency');
  const report = h.FeedDiagnostics.report(), events = JSON.parse(report).events;
  assert.ok(events.some(e => e.event === 'comments-request' && e.endpoint === 'TweetDetail' && e.rankingMode === 'Relevance' && !e.hasCursor));
  assert.ok(events.some(e => e.event === 'comments-request-error' && e.status === 422));
  assert.ok(events.some(e => e.event === 'comments-request' && e.rankingMode === 'Recency' && e.hasCursor));
  assert.ok(events.some(e => e.event === 'comments-page' && e.posts === 1 && e.hasNextCursor));
  assert.doesNotMatch(report, /PRIVATE_|fixture|author|https:/);
});

test('comments pagination deduplicates overlapping pages and stops a repeated cursor', async () => {
  const h = viewerHarness();
  const pages = [parsedPage(['a', 'b'], 'next'), parsedPage(['b', 'c'], 'next')];
  h.ctx.fetchConversationPage = async () => pages.shift();
  await h.viewer.load();
  await h.viewer.load();
  assert.deepEqual(Array.from(h.viewer.state.posts, p => p.id), ['a', 'b', 'c']);
  assert.equal(h.viewer.state.ended, true);
  await h.viewer.load();
  assert.equal(pages.length, 0);
});

test('opening a reply cancels the old request; Back restores posts, selection and scroll without refetching', async () => {
  const h = viewerHarness();
  h.viewer.state.posts = [{ id: 'a', media: [] }, { id: 'b', media: [] }];
  h.viewer.state.selected = 1;
  h.viewer.list = { scrollTop: 245 };
  let resolveOld, oldSignal;
  h.ctx.fetchConversationPage = (_id, _cursor, _sort, options) => {
    oldSignal = options.signal;
    return new Promise(resolve => { resolveOld = resolve; });
  };
  const old = h.viewer.load();
  h.ctx.fetchConversationPage = async () => parsedPage(['nested']);
  h.viewer.navigate({ id: 'b', media: [] });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(oldSignal.aborted, true);
  resolveOld(parsedPage(['stale']));
  await old;
  assert.deepEqual(Array.from(h.viewer.state.posts, p => p.id), ['nested']);
  h.ctx.fetchConversationPage = () => { throw Error('Back should use loaded state'); };
  h.viewer.back();
  assert.deepEqual(Array.from(h.viewer.state.posts, p => p.id), ['a', 'b']);
  assert.equal(h.viewer.state.selected, 1);
  assert.equal(h.viewer.state.scrollTop, 245);
});

test('thread continuations insert replies next to their parent without replacing the main cursor', async () => {
  const h = viewerHarness();
  h.viewer.state.posts = [{ id: 'a' }, { id: 'b' }];
  h.viewer.state.cursor = 'main';
  const more = { cursor: 'thread', afterId: 'a', kind: 'showmore' };
  h.viewer.state.continuations = [more];
  h.ctx.fetchConversationPage = async () => parsedPage(['nested'], 'thread-next');
  await h.viewer.load(more);
  assert.deepEqual(Array.from(h.viewer.state.posts, p => p.id), ['a', 'nested', 'b']);
  assert.equal(h.viewer.state.cursor, 'main');
  assert.deepEqual(Array.from(h.viewer.state.continuations, c => c.cursor), ['thread-next']);
});

test('a failed page preserves its cursor for retry and an account change discards the response', async () => {
  const h = viewerHarness();
  h.viewer.state.cursor = 'keep';
  h.ctx.fetchConversationPage = async () => { throw new h.ApiError('rate-limited', { status: 429, retryAt: Date.now() + 1000 }); };
  await h.viewer.load();
  assert.equal(h.viewer.state.cursor, 'keep');
  assert.equal(h.viewer.state.error.status, 429);
  h.viewer.state.error = null;
  let fetched = false;
  h.ctx.fetchConversationPage = async () => { fetched = true; h.owner.viewerSession = {}; return parsedPage(['wrong-account']); };
  await h.viewer.load();
  assert.equal(fetched, true);
  assert.equal(h.viewer.state.posts.length, 0);
});

test('pages with no new replies pause automatic loading while retaining a manual continuation', async () => {
  const h = viewerHarness();
  const pages = [parsedPage(['a'], 'one'), parsedPage(['a'], 'two'), parsedPage(['b'])];
  h.ctx.fetchConversationPage = async () => pages.shift();
  await h.viewer.load(); await h.viewer.load();
  assert.equal(h.viewer.state.autoPaused, true);
  assert.equal(h.viewer.state.cursor, 'two');
  assert.equal(h.viewer.state.ended, false);
  await h.viewer.load();
  assert.equal(h.viewer.state.autoPaused, false);
  assert.deepEqual(Array.from(h.viewer.state.posts, p => p.id), ['a', 'b']);
});

test('empty responses finish cursors explicitly marked stop_on_empty_response', async () => {
  const h = viewerHarness();
  h.viewer.state.cursor = 'next'; h.viewer.state.cursorStopsOnEmpty = true;
  h.ctx.fetchConversationPage = async () => parsedPage([], 'another');
  await h.viewer.load();
  assert.equal(h.viewer.state.ended, true);
  const continuation = { cursor: 'thread', afterId: 'a', stopOnEmpty: true };
  h.viewer.state.continuations = [continuation];
  await h.viewer.load(continuation);
  assert.equal(h.viewer.state.continuations.length, 0);
});

test('closing comments cancels its request and cannot resurrect a removed viewer', async () => {
  const h = viewerHarness();
  let resolve, signal;
  h.ctx.fetchConversationPage = (_id, _cursor, _sort, options) => {
    signal = options.signal; return new Promise(r => { resolve = r; });
  };
  h.owner.comments = h.viewer;
  const pending = h.viewer.load();
  h.viewer.close();
  assert.equal(signal.aborted, true);
  assert.equal(h.owner.comments, null);
  resolve(parsedPage(['late'])); await pending;
  assert.equal(h.viewer.state.posts.length, 0);
});

test('comment shortcuts target selection or viewed media, preserve copying and ignore plain C and typing', () => {
  const h = viewerHarness(), actions = [];
  h.ctx.window = { getSelection: () => ({ toString: () => '' }) };
  h.ctx.openInForeground = url => actions.push(['foreground', url]);
  h.ctx.openInBackground = url => actions.push(['background', url]);
  h.owner.copyPostUrl = item => actions.push(['link', item.tweet.url]);
  h.owner.copySelectedPhoto = item => actions.push(['photo', item.tweet.url]);
  const post = { id: 'selected', url: 'selected-url', media: [{ kind: 'photo' }] };
  h.viewer.state.posts = [post]; h.viewer.state.selected = 0;
  const press = (key, extra = {}) => h.viewer.onKeyDown({ key, target: {}, preventDefault() {}, stopPropagation() {}, ...extra });
  press('з', { code: 'KeyP' }); press('o'); press('C', { shiftKey: true }); press('c', { ctrlKey: true });
  assert.deepEqual(actions, [['foreground', post.url], ['background', post.url], ['link', post.url], ['photo', post.url]]);
  for (const event of [{}, { repeat: true, code: 'KeyP' }, { code: 'KeyP', target: { tagName: 'INPUT' } },
    { ctrlKey: true, target: { isContentEditable: true } }]) press('c', event);
  assert.equal(actions.length, 4);
  h.viewer.media = { tweet: { url: 'quote-url', media: [{ kind: 'photo' }] }, index: 0 };
  press('p');
  assert.deepEqual(actions.at(-1), ['foreground', 'quote-url']);
});

test('conversation transport merges Relay providers and aborts an in-flight fetch', async () => {
  const h = harness(), calls = [], controller = new AbortController();
  Object.assign(h.ctx, {
    URLSearchParams, AbortSignal, BEARER: 'fixture', LANG: 'en', csrfToken: () => 'fixture',
    XWebApi: { get: async () => ({ ids: { TweetDetail: 'verified-id' }, providers: { unrelatedReadProvider: true },
      commentProviders: { fixtureProvider: false, __relay_internal__pv__timelineuserbioautotranslationrelayprovider: false } }), transaction: async () => null },
    fetch: (url, options) => {
      calls.push({ url, options });
      return new Promise((_resolve, reject) => options.signal.addEventListener('abort', () => reject(options.signal.reason), { once: true }));
    },
  });
  vm.runInContext(section('  async function gql(', '  async function fetchUser('), h.ctx);
  const pending = h.ctx.gql('TweetDetail', { focalTweetId: 'root' }, null, null,
    { xweb: true, signal: controller.signal, timeoutMs: 20000 });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(calls.length, 1);
  const variables = JSON.parse(new URL(calls[0].url).searchParams.get('variables'));
  assert.equal(variables.fixtureProvider, false);
  assert.equal(variables.unrelatedReadProvider, undefined);
  assert.equal(variables.__relay_internal__pv__timelineuserbioautotranslationrelayprovider, false);
  controller.abort();
  await assert.rejects(pending, { name: 'AbortError' });
  await assert.rejects(h.ctx.gql('TweetDetail', {}, null, null, { xweb: true, signal: controller.signal }), { name: 'AbortError' });
  assert.equal(calls.length, 1);
});

test('conversation breadcrumbs jump to saved ancestors; navigating the current focal post does not duplicate history', async () => {
  const { viewer, ctx } = viewerHarness();
  ctx.fetchConversationPage = async () => parsedPage([]);
  viewer.state.posts = [{ id: 'a', media: [] }]; viewer.state.selected = 0;
  viewer.list = { scrollTop: 140 };
  const original = viewer.state;
  viewer.navigate({ id: 'a', media: [] });
  await new Promise(resolve => setImmediate(resolve));
  viewer.navigate({ id: 'a', media: [] });
  assert.equal(viewer.history.length, 1);
  viewer.navigate({ id: 'b', media: [] });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(viewer.history.length, 2);
  ctx.fetchConversationPage = () => { throw Error('Breadcrumb must restore loaded state'); };
  viewer.backTo(0);
  assert.equal(viewer.state, original);
  assert.equal(viewer.state.selected, 0); assert.equal(viewer.state.scrollTop, 140);
  assert.equal(viewer.history.length, 0);
});

test('comment counters track selected position, including selecting the focal post and empty results', () => {
  const { viewer } = viewerHarness();
  viewer.heading = {};
  viewer.state.posts = [{ id: 'a' }, { id: 'b' }];
  viewer.select(1);
  assert.equal(viewer.heading.textContent, 'comments · 2 / 2');
  viewer.select(-1);
  assert.equal(viewer.heading.textContent, 'comments · — / 2');
  viewer.state.posts = []; viewer.select(0);
  assert.equal(viewer.heading.textContent, 'comments · — / 0');
});

test('selecting the focal post during initial or subsequent loading survives the response', async () => {
  for (const loaded of [false, true]) {
    const { viewer, ctx } = viewerHarness();
    viewer.state.loaded = loaded; viewer.state.posts = loaded ? [{id:'a'}] : [];
    viewer.state.selected = loaded ? 0 : -1;
    let finish;
    ctx.fetchConversationPage = () => new Promise(resolve => { finish = resolve; });
    const pending = viewer.load();
    viewer.select(-1);
    finish(parsedPage(['b'])); await pending;
    assert.equal(viewer.state.selected, -1);
    assert.equal(viewer.selectedTweet().id, 'root');
  }
});

test('comment page markers retain main page boundaries when thread continuations insert replies', async () => {
  const { viewer, ctx } = viewerHarness();
  const pages = [parsedPage(['a', 'b'], 'next'), parsedPage(['b', 'c']), parsedPage(['nested'])];
  ctx.fetchConversationPage = async () => pages.shift();
  await viewer.load();
  await viewer.load();
  await viewer.load({cursor:'thread',afterId:'a'});
  assert.equal(viewer.state.pages, 2);
  assert.deepEqual(Array.from(viewer.state.posts, post => [post.id, viewer.state.pageById.get(post.id)]),
    [['a', 1], ['nested', 1], ['b', 1], ['c', 2]]);
});

test('refreshing or sorting a nested thread keeps its ancestor history and Back restores its parent', async () => {
  const { viewer, ctx } = viewerHarness();
  const calls = [];
  ctx.fetchConversationPage = async (id, _cursor, ranking) => {
    calls.push([id, ranking]);
    return parsedPage([]);
  };
  const original = viewer.state;
  viewer.navigate({id:'reply',media:[]});
  await new Promise(resolve => setImmediate(resolve));
  viewer.state.rankingMode = 'Likes';
  viewer.navigate(viewer.state.focal, false);
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(viewer.history.length, 1);
  assert.equal(viewer.state.focal.id, 'reply');
  assert.deepEqual(calls, [['reply', 'Relevance'], ['reply', 'Likes']]);
  viewer.back();
  assert.equal(viewer.state, original);
});
