const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { test } = require('node:test');
const source = fs.readFileSync(
  require('node:path').join(__dirname, '..', 'x-gallery-mode.user.js'),
  'utf8',
);
function section(a, b) {
  const start = source.indexOf(a),
    end = source.indexOf(b, start);
  assert.ok(start >= 0 && end > start);
  return source.slice(start, end);
}
const tick = () => new Promise(resolve => setImmediate(resolve));
function node() {
  return {
    dataset: {},
    style: {},
    children: [],
    hidden: false,
    classes: new Set(),
    isConnected: true,
    classList: {
      contains() {
        return false;
      },
      add() {},
      remove() {},
      toggle() {},
    },
    append(...items) {
      this.children.push(...items);
    },
    remove() {},
    setAttribute() {},
    getAttribute() {
      return null;
    },
    addEventListener() {},
    querySelector() {
      return null;
    },
  };
}
function harness() {
  const calls = [],
    responses = [],
    writes = [],
    timers = new Map();
  let nextTimer = 0;
  const tabs = [node(), node()];
  let feed = 'for-you';
  tabs.forEach((tab, i) => {
    tab.getAttribute = () => String((feed === 'following' ? 1 : 0) === i);
    tab.click = () => {
      feed = i ? 'following' : 'for-you';
    };
  });
  const tablist = { querySelectorAll: () => tabs };
  const document = {
    cookie: 'twid=u1; ct0=test',
    querySelectorAll: () => [tablist],
    querySelector: () => null,
    scrollingElement: { scrollTop: 10, scrollHeight: 1000, isConnected: true },
    createDocumentFragment: node,
  };
  const window = {
    fetch: async (input, init) => {
      calls.push([input, init]);
      const r = responses.shift();
      if (r instanceof Error) throw r;
      return r || new Response('{}');
    },
  };
  const settings = {
    source: 'media',
    sort: 'popular',
    groupByMonth: true,
    replies: 'all',
    showVideos: true,
    hideDuplicates: false,
  };
  const ctx = vm.createContext({
    window,
    document,
    settings,
    console,
    URL,
    URLSearchParams,
    Request,
    Response,
    Headers,
    AbortSignal,
    AbortController,
    location: { href: 'https://x.com/home', pathname: '/home', hash: '' },
    MAX_EMPTY_PAGES: 6,
    BEARER: 'public-test',
    LANG: 'en',
    csrfToken: () => 'fresh-test-token',
    XWebApi: {
      get: async () => {
        throw new Error('optional signer unavailable');
      },
    },
    decodeEntities: x => x,
    debounce: fn => fn,
    T: new Proxy({}, { get: (_, key) => key }),
    setTimeout(fn) {
      const id = ++nextTimer;
      timers.set(id, fn);
      return id;
    },
    clearTimeout: id => timers.delete(id),
    clearInterval() {},
    ReadingProgress: {
      load() {
        writes.push('read');
      },
      save() {
        writes.push('write');
      },
      clear() {
        writes.push('clear');
      },
    },
    saveSettings() {
      writes.push('settings');
    },
    getComputedStyle: () => ({ overflowY: 'auto' }),
  });
  vm.runInContext(
    section('  const ViewerSession =', '  // One page per viewer') +
      section('  class ApiError', '  const QueryIds') +
      section('  async function fetchTimelinePage(', "  // Home uses the page's own read request") +
      section(
        '  function nativeHomeTabs()',
        '  /* ═══════════════════════════════════════════════════════════════════════\n     Post likes',
      ) +
      section('  function postOutlineContours(', '  const gallery = new Gallery();') +
      '\nglobalThis.api={FeedDiagnostics,HomeFeed,homeReadUrl,homeRequestTemplate,homePageRequest,parseHomeTimeline,Gallery,ApiError};',
    ctx,
  );
  const api = ctx.api,
    g = new api.Gallery();
  g.isOpen = true;
  g.isHome = true;
  g.homeFeed = 'for-you';
  g.root = node();
  g.grid = node();
  g.status = node();
  g.heading = node();
  g.progressLabel = node();
  g.resetProgressBtn = node();
  g.renderItem = item => {
    item.el = node();
    return item.el;
  };
  for (const key of ['layout', 'renderHeading', 'renderDupButton', 'renderRepliesButton'])
    g[key] = () => {};
  g.setStatus = state => {
    g.status.dataset.state = state;
  };
  g.showError = error => {
    g.error = error;
    g.setStatus('error');
  };
  const flush = async () => {
    for (const [id, fn] of [...timers]) {
      timers.delete(id);
      fn();
    }
    await tick();
  };
  return {
    ...api,
    g,
    ctx,
    document,
    window,
    tabs,
    settings,
    calls,
    responses,
    writes,
    timers,
    flush,
  };
}
const media = id => ({
  media_key: id,
  type: 'photo',
  media_url_https: `https://pbs.twimg.com/media/${id}.jpg`,
  original_info: { width: 1200, height: 800 },
});
const raw = (id, user = 'artist') => ({
  rest_id: id,
  legacy: {
    id_str: id,
    user_id_str: user,
    full_text: `Post ${id}`,
    created_at: '2026-11-27T10:00:00Z',
    favorited: true,
    favorite_count: 4,
    reply_count: 2,
    extended_entities: { media: [media(id)] },
  },
  core: { user_results: { result: { legacy: { screen_name: user } } } },
});
const entry = result => ({ content: { itemContent: { tweet_results: { result } } } });
function page(results = [raw('1')], cursor = 'next') {
  return {
    data: {
      home: {
        home_timeline_urt: {
          instructions: [
            {
              type: 'TimelineAddEntries',
              entries: [
                ...results.map(entry),
                ...(cursor ? [{ content: { cursorType: 'Bottom', value: cursor } }] : []),
              ],
            },
          ],
        },
      },
    },
  };
}
const endpoint = 'https://api.x.com/graphql/live/HomeTimeline';
const tpl = (h, url = endpoint) =>
  h.homeRequestTemplate(
    url,
    'POST',
    JSON.stringify({
      queryId: 'live',
      variables: {
        count: 20,
        cursor: 'native-scroll',
        seenTweetIds: ['old'],
        enableRanking: false,
      },
      features: { live_feature: true },
    }),
  );

test('parses home media across authors, visibility wrappers, reposts and modules; skips promoted posts and duplicates', () => {
  const h = harness(),
    original = raw('2', 'second');
  const json = page([
    raw('1'),
    { __typename: 'TweetWithVisibilityResults', tweet: raw('3') },
    { legacy: { retweeted_status_result: { result: original } } },
    original,
  ]);
  const instructions = json.data.home.home_timeline_urt.instructions;
  instructions[0].entries.push({
    content: { itemContent: { promotedMetadata: {}, tweet_results: { result: raw('ad') } } },
  });
  instructions.push({
    type: 'TimelineAddToModule',
    moduleItems: [{ item: { itemContent: { tweet_results: { result: raw('4') } } } }],
  });
  const out = h.parseHomeTimeline(json);
  assert.deepEqual(
    Array.from(out.tweets, t => t.id),
    ['1', '3', '2', '4'],
  );
  assert.equal(out.cursor, 'next');
  assert.equal(out.tweets[2].userId, 'second');
  assert.equal(out.tweets[2].liked, true);
  assert.equal(out.tweets[2].replyCount, 2);
  assert.equal(out.tweets[2].url, 'https://x.com/second/status/2');
});
test('supports REST globalObjects, original IDs, text fallback, modules and replacement bottom cursor', () => {
  const h = harness(),
    one = raw('1'),
    two = raw('2', 'second');
  const out = h.parseHomeTimeline({
    globalObjects: {
      tweets: {
        1: { ...one.legacy, full_text: '', text: 'Fallback' },
        2: two.legacy,
        3: { id_str: '3', retweeted_status_id_str: '2' },
      },
      users: { artist: { screen_name: 'artist' }, second: { screen_name: 'second' } },
    },
    timeline: {
      instructions: [
        {
          addEntries: {
            entries: [
              { content: { item: { content: { tweet: { id: '1' } } } } },
              {
                content: {
                  timelineModule: { items: [{ item: { content: { tweet: { id: '3' } } } }] },
                },
              },
            ],
          },
        },
        {
          replaceEntry: {
            entry: {
              content: { operation: { cursor: { cursorType: 'Bottom', value: 'rest-next' } } },
            },
          },
        },
      ],
    },
  });
  assert.deepEqual(
    Array.from(out.tweets, t => t.id),
    ['1', '2'],
  );
  assert.equal(out.tweets[0].text, 'Fallback');
  assert.equal(out.cursor, 'rest-next');
});
test('malformed/partial home responses are errors, never a false successful end', () => {
  const h = harness();
  for (const json of [{ data: {} }, { errors: [{ message: 'bad' }], ...page() }, {}])
    assert.throws(() => h.parseHomeTimeline(json));
  assert.equal(h.parseHomeTimeline(page([], null)).tweets.length, 0);
});
test('fresh/paginated request preserves live query and flags, clearing native cursor without mutating template', () => {
  const h = harness(),
    template = tpl(h),
    fresh = h.homePageRequest(template, null),
    next = h.homePageRequest(template, 'gallery-next');
  const body = JSON.parse(fresh.body);
  assert.equal(body.queryId, 'live');
  assert.equal(body.variables.cursor, undefined);
  assert.deepEqual(body.variables.seenTweetIds, []);
  assert.equal(body.features.live_feature, true);
  assert.equal(body.variables.enableRanking, false);
  assert.equal(JSON.parse(next.body).variables.cursor, 'gallery-next');
  assert.equal(template.payload.variables.cursor, 'native-scroll');
});
test('GET GraphQL and REST requests paginate without changing the selected feed', () => {
  const h = harness();
  const get = h.homeRequestTemplate(
    `https://x.com/i/api/graphql/id/HomeLatestTimeline?variables=${encodeURIComponent(JSON.stringify({ cursor: 'old', count: 30 }))}&features=%7B%7D`,
    'GET',
  );
  const url = new URL(h.homePageRequest(get, 'next').url);
  assert.equal(JSON.parse(url.searchParams.get('variables')).cursor, 'next');
  const rest = h.homeRequestTemplate(
    'https://api.x.com/2/timeline/home.json?count=20&cursor=old&max_id=old&ext=mediaStats',
    'GET',
  );
  const r = new URL(h.homePageRequest(rest, null).url);
  assert.equal(r.searchParams.get('cursor'), null);
  assert.equal(r.searchParams.get('max_id'), null);
  assert.equal(r.searchParams.get('ext'), 'mediaStats');
});
test('only trusted home read URLs qualify; likes, DMs and external hosts remain untouched', () => {
  const h = harness();
  for (const url of [
    'https://evil.test/graphql/id/HomeTimeline',
    'https://api.x.com/graphql/id/FavoriteTweet',
    'https://api.x.com/1.1/dm/inbox.json',
    'https://x.com/i/api/graphql/id/UserMedia',
  ])
    assert.equal(h.homeReadUrl(url), null);
  assert.ok(h.homeReadUrl('https://x.com/i/api/graphql/id/HomeLatestTimeline'));
  assert.equal(h.homeRequestTemplate(endpoint, 'POST', 'invalid'), null);
  assert.equal(h.homeRequestTemplate(endpoint, 'DELETE', '{}'), null);
});
test('fetch observer leaves the response readable and records separate live feed templates without account storage', async () => {
  const h = harness();
  h.HomeFeed.install();
  h.responses.push(new Response(JSON.stringify(page())));
  const response = await h.window.fetch(endpoint, {
    method: 'POST',
    body: JSON.stringify({ variables: { count: 20 } }),
  });
  assert.equal((await response.json()).data.home.home_timeline_urt.instructions.length, 1);
  await tick();
  await tick();
  assert.ok(h.HomeFeed.templates.has('for-you'));
  h.tabs[1].click();
  h.responses.push(new Response(JSON.stringify(page([raw('other')]))));
  await h.window.fetch('https://api.x.com/graphql/id/HomeLatestTimeline', {
    method: 'POST',
    body: JSON.stringify({ variables: { count: 30 } }),
  });
  await tick();
  await tick();
  assert.ok(h.HomeFeed.templates.has('following'));
  assert.equal(h.HomeFeed.templates.size, 2);
  assert.deepEqual(h.writes, []);
});
test('home pagination uses fresh auth, optional signing cannot block it, and 429 prevents further requests', async () => {
  const h = harness();
  h.HomeFeed.install();
  h.HomeFeed.syncAccount();
  h.HomeFeed.templates.set('for-you', tpl(h));
  h.responses.push(new Response(JSON.stringify(page())));
  const result = await h.HomeFeed.page('for-you', null, new AbortController().signal);
  assert.equal(result.tweets[0].id, '1');
  assert.equal(h.calls[0][1].headers['x-csrf-token'], 'fresh-test-token');
  h.responses.push(new Response('{}', { status: 429, headers: { 'retry-after': '60' } }));
  await assert.rejects(
    h.HomeFeed.page('for-you', 'next', new AbortController().signal),
    e => e.status === 429,
  );
  const count = h.calls.length;
  await assert.rejects(
    h.HomeFeed.page('for-you', 'next', new AbortController().signal),
    e => e.status === 429,
  );
  assert.equal(h.calls.length, count);
});
test('new account clears home templates; a late response from the previous account cannot re-add them', () => {
  const h = harness();
  const account = h.HomeFeed.syncAccount();
  h.HomeFeed.observe(tpl(h), 'for-you', account, page());
  assert.equal(h.HomeFeed.templates.size, 1);
  h.document.cookie = 'twid=u2';
  h.HomeFeed.observe(tpl(h), 'following', account, page());
  assert.equal(h.HomeFeed.templates.size, 0);
});

test('switching accounts during feed signing cannot send the previous cursor', async () => {
  const h = harness();
  h.HomeFeed.install();
  h.HomeFeed.syncAccount();
  h.HomeFeed.templates.set('for-you', tpl(h));
  let resolve;
  const signing = new Promise(done => {
    resolve = done;
  });
  h.ctx.XWebApi = { get: async () => ({}), transaction: () => signing };
  h.responses.push(new Response(JSON.stringify(page())));
  const request = h.HomeFeed.page(
    'for-you',
    'previous-viewer-cursor',
    new AbortController().signal,
  );
  await tick();
  h.document.cookie = 'twid=u2; ct0=second-token';
  resolve('synthetic-header');
  await assert.rejects(request, /requestCancelled/);
  assert.equal(h.calls.length, 0);
});

test('a late feed body cannot populate new-session data or rate-limit state', async () => {
  const h = harness();
  h.HomeFeed.install();
  h.HomeFeed.syncAccount();
  h.HomeFeed.templates.set('for-you', tpl(h));
  let resolve;
  const body = new Promise(done => {
    resolve = done;
  });
  h.HomeFeed.nativeFetch = async () => ({
    status: 200,
    ok: true,
    headers: new Headers(),
    json: () => body,
  });
  const request = h.HomeFeed.page('for-you', null, new AbortController().signal);
  await tick();
  h.document.cookie = 'twid=u2; ct0=second-token';
  resolve({ errors: [{ code: 88 }], ...page() });
  await assert.rejects(request, /requestCancelled/);
  assert.equal(h.HomeFeed.cooldowns.size, 0);
  assert.equal(h.HomeFeed.templates.size, 0);
});

test('credential rotation invalidates feed templates even for the same account', () => {
  const h = harness();
  const before = h.HomeFeed.syncAccount();
  h.HomeFeed.templates.set('for-you', tpl(h));
  h.document.cookie = 'twid=u1; ct0=rotated-token';
  assert.notEqual(h.HomeFeed.syncAccount(), before);
  assert.equal(h.HomeFeed.templates.size, 0);
});
test('profile diagnostics record page progress and request failures without private values', async () => {
  const h = harness();
  h.g.isHome = false;
  h.g.user = { id: 'PRIVATE_PROFILE' };
  h.settings.source = 'media';
  h.settings.sort = 'recent';
  h.ctx.PAGE_SIZE = 20;
  h.ctx.TIMELINE_FEATURES = {};
  const data = page([raw('PRIVATE_POST', 'PRIVATE_PROFILE')], 'PRIVATE_CURSOR');
  h.ctx.gql = async () => ({ data: { user: { result: { timeline: { timeline: data.data.home.home_timeline_urt } } } } });
  await h.g.loadMore();
  assert.equal(h.g.items.length, 1);
  let events = JSON.parse(h.FeedDiagnostics.report()).events;
  assert.ok(events.some(event => event.event === 'profile-request' && event.endpoint === 'UserMedia' && event.sort === 'recent'));
  assert.ok(events.some(event => event.event === 'profile-page' && event.posts === 1 && event.hasNextCursor));
  assert.ok(events.some(event => event.event === 'profile-grid-added' && event.totalItems === 1 && !event.ended));
  await h.g.loadMore();
  const repeated = JSON.parse(h.FeedDiagnostics.report()).events.filter(event => event.event === 'profile-grid-added').at(-1);
  assert.equal(repeated.receivedPosts, 1);
  assert.equal(repeated.repeatedPosts, 1);
  assert.equal(repeated.addedItems, 0, 'a nonempty Media response can contain only previously loaded posts');
  assert.ok(events.some(event => event.event === 'profile-page' && event.mediaPosts === 1));
  h.g.ended = false;
  h.ctx.gql = async () => { throw new h.ApiError('PRIVATE_ERROR', { status: 429 }); };
  await h.g.loadMore();
  events = JSON.parse(h.FeedDiagnostics.report()).events;
  assert.ok(events.some(event => event.event === 'profile-request-error' && event.status === 429));
  assert.equal(h.g.cursor, 'PRIVATE_CURSOR', 'a failed request keeps the cursor for retry');
  assert.doesNotMatch(h.FeedDiagnostics.report(), /PRIVATE_|api\.x\.com|csrf|authorization/);
});

test('profile diagnostics distinguish a repeated cursor from a missing next cursor', async () => {
  for (const cursor of ['PRIVATE_CURSOR', null]) {
    const h = harness();
    h.g.isHome = false;
    h.g.user = { id: 'artist' };
    h.g.cursor = 'PRIVATE_CURSOR';
    h.settings.source = 'originals';
    h.ctx.PAGE_SIZE = 20;
    h.ctx.TIMELINE_FEATURES = {};
    const data = page([], cursor);
    h.ctx.gql = async () => ({ data: { user: { result: { timeline_v2: { timeline: data.data.home.home_timeline_urt } } } } });
    await h.g.loadMore();
    assert.equal(h.g.ended, true);
    const result = JSON.parse(h.FeedDiagnostics.report()).events.find(event => event.event === 'profile-grid-added');
    assert.ok(result);
    assert.equal(result.hasNextCursor, Boolean(cursor));
    assert.equal(result.repeatedCursor, Boolean(cursor));
    assert.equal(result.ended, true);
  }
});

test('switching feeds starts from the top and ignores the old in-flight page', async () => {
  const h = harness(),
    { g } = h;
  let resolve;
  const calls = [];
  h.HomeFeed.page = (feed, cursor, signal) => {
    calls.push({ feed, cursor, signal });
    if (feed === 'for-you') return new Promise(r => (resolve = r));
    return Promise.resolve({
      tweets: h.parseHomeTimeline(page([raw('new', 'other')])).tweets,
      cursor: 'following-next',
    });
  };
  const old = g.loadMore();
  g.setHomeFeed('following');
  await tick();
  resolve({ tweets: h.parseHomeTimeline(page([raw('old')])).tweets, cursor: 'stale' });
  await old;
  assert.equal(calls[0].signal.aborted, true);
  assert.equal(calls[1].cursor, null);
  assert.equal(g.cursor, 'following-next');
  assert.deepEqual(
    Array.from(g.items, it => it.tweet.id),
    ['new'],
  );
  assert.equal(g.progressEnabled, false);
  assert.deepEqual(h.writes, []);
  assert.equal(h.settings.sort, 'popular');
  assert.equal(h.settings.source, 'media');
});
test('switching feeds captures native POST options through the page window outside a userscript proxy', async () => {
  const h = harness();
  const pageWindow = { fetch: h.window.fetch };
  h.ctx.unsafeWindow = pageWindow;
  const resources = resourceTiming(h);
  h.g.homeFeed = 'following';
  h.tabs[1].click();
  h.HomeFeed.install();
  let nativeResponse;
  h.tabs[0].click = () => {
    h.tabs[0].getAttribute = () => 'true';
    h.tabs[1].getAttribute = () => 'false';
    h.responses.push(new Response(JSON.stringify(page([raw('native-for-you')]))));
    const request = new Request(endpoint, {
      method: 'POST',
      body: JSON.stringify({ variables: { count: 20, seenTweetIds: ['PRIVATE_NATIVE_SEEN'], tag: 'PRIVATE_FILTER' } }),
    });
    nativeResponse = pageWindow.fetch(request).then(async response => {
      assert.equal((await request.json()).variables.tag, 'PRIVATE_FILTER', 'observation must not consume the native body');
      resources.push(recordedHome('for-you', { name: endpoint }));
      h.responses.push(new Response(JSON.stringify(page([raw('for-you-card')], null))));
      return response.json();
    });
  };
  h.g.setHomeFeed('for-you');
  for (let i = 0; i < 41; i++) await h.flush();
  assert.equal(h.g.error, undefined, h.g.error?.message);
  assert.equal(h.g.items[0].tweet.id, 'for-you-card');
  assert.ok((await nativeResponse).data, 'the native caller still owns a readable response');
  assert.equal(h.calls.length, 2, 'one native request and one gallery request');
  assert.equal(h.calls[1][1].method, 'POST');
  assert.deepEqual(JSON.parse(h.calls[1][1].body).variables, { count: 20, seenTweetIds: [], tag: 'PRIVATE_FILTER' });
  assert.equal(JSON.parse(h.FeedDiagnostics.report()).fetchHookActive, true);
  assert.doesNotMatch(h.FeedDiagnostics.report(), /PRIVATE_NATIVE_SEEN|PRIVATE_FILTER/);
  pageWindow.fetch = () => {};
  assert.equal(JSON.parse(h.FeedDiagnostics.report()).fetchHookActive, false, 'report checks the actual page hook');
});

test('the page fetch observer accepts URL objects from a different realm', async () => {
  const h = harness();
  const pageWindow = { fetch: h.window.fetch };
  h.ctx.unsafeWindow = pageWindow;
  h.ctx.URL = class UserscriptURL extends URL {};
  const url = new URL('https://api.x.com/graphql/live/HomeLatestTimelineQuery');
  url.searchParams.set('variables', JSON.stringify({ count: 20, enableRanking: false }));
  assert.equal(url instanceof h.ctx.URL, false);
  h.HomeFeed.install();
  h.responses.push(new Response(JSON.stringify(page())));
  const response = await pageWindow.fetch(url);
  assert.ok((await response.json()).data);
  await tick();
  await tick();
  const template = h.HomeFeed.templates.get('following');
  assert.ok(template);
  assert.equal(template.url, url.href);
  assert.equal(template.method, 'GET');
  assert.equal(h.calls[0][0], url, 'native fetch receives its original input');
});

test('sandbox exports keep page transports and diagnostics callable across compartments', async () => {
  const h = harness(), exported = new WeakSet(), cloned = new WeakSet();
  const xhrCalls = [];
  class PageXHR {
    open(...args) { xhrCalls.push(['open', this, ...args]); }
    send(body) { xhrCalls.push(['send', this, body]); }
  }
  const pageWindow = new Proxy({
    XMLHttpRequest: PageXHR,
    fetch(input, init) {
      assert.equal(this, pageWindow);
      assert.ok(cloned.has(init), 'gallery options must be readable by an existing page fetch wrapper');
      assert.ok(cloned.has(init.headers));
      assert.ok(init.signal instanceof AbortSignal, 'cancellation remains a usable DOM signal');
      return h.window.fetch(input, init);
    },
  }, {
    set(target, key, value) {
      if (key === 'fetch') assert.ok(exported.has(value), 'page fetch must be an exported function');
      if (key === 'XGalleryDiagnostics') assert.ok(cloned.has(value), 'diagnostics must be a page object');
      target[key] = value;
      return true;
    },
  });
  h.ctx.unsafeWindow = pageWindow;
  h.ctx.exportFunction = (fn, target) => {
    assert.equal(target, pageWindow);
    const exportedFn = function(...args) { return fn.apply(this, args); };
    exported.add(exportedFn);
    return exportedFn;
  };
  h.ctx.cloneInto = (value, target, options) => {
    assert.equal(target, pageWindow);
    const clone = { ...value };
    cloned.add(clone);
    if (typeof value.export === 'function') {
      assert.equal(options.cloneFunctions, true);
      clone.export = h.ctx.exportFunction(value.export, target);
    } else {
      assert.equal(options.wrapReflectors, true);
      clone.headers = { ...value.headers };
      cloned.add(clone.headers);
    }
    return clone;
  };
  h.HomeFeed.install();
  assert.ok(exported.has(PageXHR.prototype.open));
  assert.ok(exported.has(PageXHR.prototype.send));
  const xhr = new PageXHR();
  xhr.open('POST', 'https://example.test/unrelated');
  xhr.send('unchanged');
  assert.deepEqual(xhrCalls, [['open', xhr, 'POST', 'https://example.test/unrelated'], ['send', xhr, 'unchanged']]);
  assert.equal(JSON.parse(pageWindow.XGalleryDiagnostics.export()).fetchHookActive, true);
  h.HomeFeed.syncAccount();
  h.HomeFeed.templates.set('for-you', tpl(h));
  h.responses.push(new Response(JSON.stringify(page())));
  const result = await h.HomeFeed.page('for-you', null, new AbortController().signal);
  assert.equal(result.tweets[0].id, '1');
});

test('Gallery pauses native videos on open and during feed loading, then releases them on close', async () => {
  const h = harness();
  const events = new Map();
  const video = () => ({ tagName: 'VIDEO', paused: false, pause() { this.paused = true; } });
  const nativeVideo = video(), galleryVideo = video(), lightboxVideo = video();
  h.document.querySelectorAll = selector => selector === 'video' ? [nativeVideo, galleryVideo] : [];
  h.document.addEventListener = (event, listener, capture) => events.set(event, { listener, capture });
  h.document.removeEventListener = (event, listener) => {
    if (events.get(event)?.listener === listener) events.delete(event);
  };
  h.document.documentElement = node();
  h.window.addEventListener = h.window.removeEventListener = () => {};
  h.ctx.injectStyles = () => {};
  h.ctx.detectPalette = () => ({});
  h.ctx.setInterval = () => 1;
  h.g.isOpen = false;
  h.g.root.contains = target => target === galleryVideo;
  h.g.buildDom = () => {};
  h.g.loadMore = () => { h.g.loading = true; };
  await h.g.open(null, { homeFeed: 'following', pushHistory: false });
  assert.equal(nativeVideo.paused, true, 'a native video already playing is silenced');
  assert.equal(galleryVideo.paused, false, 'gallery playback is unaffected');
  h.g.setHomeFeed('for-you');
  assert.equal(h.g.loading, true);
  const autoplayVideo = video();
  assert.equal(events.get('play')?.capture, true, 'native play does not bubble');
  events.get('play').listener({ target: autoplayVideo });
  assert.equal(autoplayVideo.paused, true, 'native scrolling cannot start hidden playback');
  events.get('play').listener({ target: galleryVideo });
  assert.equal(galleryVideo.paused, false);
  h.g.lb = { contains: target => target === lightboxVideo };
  events.get('play').listener({ target: lightboxVideo });
  assert.equal(lightboxVideo.paused, false, 'lightbox playback is unaffected');
  h.g.lb = null;
  h.g.close({ fromPopState: true });
  assert.equal(events.has('play'), false);
  assert.equal(nativeVideo.paused, true, 'closing does not start unexpected playback');
  nativeVideo.paused = false;
  h.g.onNativeVideoPlay({ target: nativeVideo });
  assert.equal(nativeVideo.paused, false, 'native playback is available again after closing');
});

test('home save, restore, reset and filter-source calls never touch artist checkpoints', () => {
  const h = harness(),
    { g } = h;
  g.user = { id: 'old-artist' };
  g.progressEnabled = true;
  g.progressReady = true;
  g.saveReadingProgress();
  g.scheduleReadingSave();
  assert.equal(g.restoreReadingProgress(), false);
  g.startFromBeginning();
  g.setSort('recent');
  g.setSource('originals');
  g.renderReadingProgress();
  assert.deepEqual(h.writes, []);
  assert.equal(h.timers.size, 0);
  assert.equal(g.progressLabel.hidden, true);
  assert.equal(g.resetProgressBtn.hidden, true);
});
test('home accepts media from multiple authors and deduplicates repeated posts while profile keeps its author filter', () => {
  const h = harness(),
    tweets = h.parseHomeTimeline(page([raw('1'), raw('2', 'other')])).tweets;
  h.g.addTweets(tweets);
  h.g.addTweets(tweets);
  assert.equal(h.g.items.length, 2);
  const profile = new h.Gallery();
  Object.assign(profile, {
    isOpen: true,
    user: { id: 'artist' },
    grid: node(),
    renderItem: h.g.renderItem,
    layout() {},
    renderHeading() {},
    renderDupButton() {},
    renderRepliesButton() {},
  });
  profile.addTweets(tweets);
  assert.equal(profile.items.length, 1);
});
test('aborting native template discovery stops its wait without sending a gallery request', async () => {
  const h = harness(),
    control = new AbortController();
  h.HomeFeed.install();
  const pending = h.HomeFeed.template('following', control.signal);
  assert.equal(h.tabs[1].getAttribute('aria-selected'), 'true');
  control.abort();
  await assert.rejects(pending, e => e.name === 'AbortError');
  assert.equal(h.calls.length, 0);
  assert.equal(h.timers.size, 0);
});

test('full userscript installs before the document element/body exist without loading gallery or touching profile progress', () => {
  const tasks = [],
    targets = [],
    events = [],
    fetch = async () => new Response('{}');
  const document = {
    documentElement: null,
    body: null,
    cookie: 'lang=ru',
    querySelectorAll: () => [],
    createElement: () => ({ getContext: () => ({}) }),
  };
  const context = vm.createContext({
    document,
    navigator: { language: 'en' },
    window: { fetch, addEventListener: (...args) => events.push(args) },
    MutationObserver: class {
      constructor(fn) {
        this.fn = fn;
      }
      observe(target) {
        targets.push(target);
      }
    },
    localStorage: { getItem: () => null },
    setTimeout: fn => tasks.push(fn),
    clearTimeout() {},
    URL,
    URLSearchParams,
    location: { pathname: '/home', href: 'https://x.com/home#gallery', hash: '#gallery' },
    console,
  });
  assert.doesNotThrow(() => vm.runInContext(source, context));
  assert.equal(targets[0], document);
  assert.notEqual(context.window.fetch, fetch);
  assert.equal(events[0][0], 'popstate');
  for (const fn of [...tasks]) assert.doesNotThrow(fn);
});

test('native discovery learns the requested tab and completes automatically; refreshing uses the learned template', async () => {
  const h = harness();
  h.HomeFeed.install();
  h.tabs[1].click = () => {
    h.tabs[1].getAttribute = () => 'true';
    h.tabs[0].getAttribute = () => 'false';
    h.responses.push(new Response(JSON.stringify(page())));
    h.window.fetch('https://api.x.com/graphql/current/HomeLatestTimeline', {
      method: 'POST',
      body: JSON.stringify({ variables: { count: 20 } }),
    });
  };
  const pending = h.HomeFeed.template('following', new AbortController().signal);
  await tick();
  await tick();
  await h.flush();
  const template = await pending;
  assert.equal(new URL(template.url).pathname, '/graphql/current/HomeLatestTimeline');
  const count = h.calls.length;
  await h.HomeFeed.template('following', new AbortController().signal);
  assert.equal(h.calls.length, count);
});

test('late-start Following discovery loads cards when the selected native tab does not refetch', async () => {
  const h = harness();
  h.document.readyState = 'complete';
  resourceTiming(h);
  h.g.homeFeed = 'following';
  let selected = 1;
  const clicks = [];
  h.tabs.forEach((tab, index) => {
    tab.getAttribute = key => key === 'aria-selected' ? String(selected === index) : null;
    tab.click = () => {
      clicks.push(index);
      if (selected === index) return; // A cached selected tab ignores another click.
      selected = index;
      h.responses.push(new Response(JSON.stringify(page([raw(index ? 'native-following' : 'native-for-you')]))));
      h.window.fetch(index ? 'https://api.x.com/graphql/current/HomeLatestTimeline' : endpoint, {
        method: 'POST',
        body: JSON.stringify({ variables: { count: 20 } }),
      });
    };
  });
  h.HomeFeed.install();
  const nativeFetch = h.HomeFeed.nativeFetch;
  h.HomeFeed.nativeFetch = (input, init) => {
    if (init?.signal) h.responses.push(new Response(JSON.stringify(page([raw('following-card')]))));
    return nativeFetch(input, init);
  };
  const pending = h.g.loadMore();
  for (let i = 0; i < 41; i++) await h.flush();
  await pending;
  assert.equal(h.g.error, undefined, h.g.error?.message);
  assert.equal(h.g.items.length, 1);
  assert.equal(h.g.items[0].tweet.id, 'following-card');
  assert.equal(selected, 1, 'discovery leaves the requested native feed selected');
  assert.deepEqual(clicks, [1, 0, 1], 'only one native tab round trip is needed');
  assert.match(h.calls.at(-1)[0], /HomeLatestTimeline$/);
  assert.equal(h.document.scrollingElement.scrollTop, 10);
});

test('Home discovery retries tab activation until native selection acknowledges the click', async () => {
  const h = harness();
  let clicks = 0;
  h.tabs[1].click = () => {
    if (++clicks < 3) return; // Controls mounted before their handlers hydrated.
    h.tabs[1].getAttribute = () => 'true';
    h.tabs[0].getAttribute = () => 'false';
    h.responses.push(new Response(JSON.stringify(page())));
    h.window.fetch('https://api.x.com/graphql/current/HomeLatestTimeline', {
      method: 'POST',
      body: JSON.stringify({ variables: { count: 20 } }),
    });
  };
  h.HomeFeed.install();
  const pending = h.HomeFeed.template('following', new AbortController().signal).catch(error => error);
  for (let i = 0; i < 41; i++) await h.flush();
  const result = await pending;
  assert.equal(result.url, 'https://api.x.com/graphql/current/HomeLatestTimeline', result.message);
  assert.equal(clicks, 3);
});

for (const finish of ['abort', 'late-template', 'route-change', 'account-change', 'new-discovery', 'timeout']) {
  test(`Home reactivation restores the requested tab only in its own page and session: ${finish}`, async () => {
    const h = harness(), controller = new AbortController();
    let selected = 1;
    const clicks = [];
    h.tabs.forEach((tab, index) => {
      tab.getAttribute = key => key === 'aria-selected' ? String(selected === index) : null;
      tab.click = () => { clicks.push(index); selected = index; };
    });
    h.HomeFeed.install();
    const pending = h.HomeFeed.template('following', controller.signal).catch(error => error);
    for (let i = 0; i < 41 && selected === 1; i++) await h.flush();
    assert.equal(selected, 0, 'recovery temporarily activates the other feed');
    assert.equal(h.FeedDiagnostics.events.filter(event => event.event === 'discovery-scroll').length, 2);
    if (finish === 'route-change') h.ctx.location.pathname = '/some-artist';
    if (finish === 'account-change') h.document.cookie = 'twid=u2; ct0=new-session';
    if (finish === 'late-template') {
      h.HomeFeed.templates.set('following', tpl(h, 'https://api.x.com/graphql/current/HomeLatestTimeline'));
    } else if (finish !== 'timeout') {
      controller.abort();
      if (finish === 'new-discovery') {
        h.HomeFeed.templates.set('for-you', tpl(h));
        await h.HomeFeed.template('for-you', new AbortController().signal);
      }
    }
    for (let i = 0; i < 41; i++) await h.flush();
    const result = await pending;
    const restore = ['abort', 'late-template', 'timeout'].includes(finish);
    assert.equal(selected, restore ? 1 : 0);
    assert.deepEqual(clicks, restore ? [1, 0, 1] : [1, 0]);
    assert.equal(h.document.scrollingElement.scrollTop, 10);
    assert.equal(h.timers.size, 0);
    assert.equal(h.calls.length, 0, 'recovery only uses native controls');
    if (finish === 'timeout') assert.equal(result.message, 'homeUnavailable');
    const actions = JSON.parse(h.FeedDiagnostics.report()).events.filter(event => event.event === 'discovery-action');
    assert.equal(actions.filter(event => event.action === 'switch-away').length, 1);
  });
}

test('diagnostics retain schemas but exclude credentials, user values, text and cursor values', () => {
  const h = harness();
  h.HomeFeed.install();
  const secret = {
    authorization: 'BEARER_DO_NOT_COPY',
    cookie: 'COOKIE_DO_NOT_COPY',
    password: 'PASSWORD_DO_NOT_COPY',
    variables: { cursor: 'CURSOR_DO_NOT_COPY', tweetId: '1234567890123456789' },
    data: {
      home: {
        home_timeline_urt: {
          instructions: [
            {
              type: 'TimelineAddEntries',
              entries: [
                {
                  content: {
                    itemContent: {
                      tweet_results: {
                        result: {
                          __typename: 'Tweet',
                          rest_id: '1234567890123456789',
                          legacy: {
                            full_text: 'PRIVATE_POST_TEXT',
                            user_id_str: '2345678901234567890',
                          },
                        },
                      },
                    },
                  },
                },
              ],
            },
          ],
        },
      },
    },
  };
  h.FeedDiagnostics.record('response-schema', h.FeedDiagnostics.responseShape(secret));
  h.FeedDiagnostics.record('request-schema', { schema: h.FeedDiagnostics.shape(secret) });
  const report = h.FeedDiagnostics.report();
  for (const value of [
    'BEARER_DO_NOT_COPY',
    'COOKIE_DO_NOT_COPY',
    'PASSWORD_DO_NOT_COPY',
    'CURSOR_DO_NOT_COPY',
    '1234567890123456789',
    '2345678901234567890',
    'PRIVATE_POST_TEXT',
  ])
    assert.equal(report.includes(value), false, value);
  assert.match(report, /TimelineAddEntries/);
  assert.match(report, /tweet_results/);
  assert.match(report, /\[redacted\]/);
});

test('unknown home read operations are logged with request/response structure without being replayed', async () => {
  const h = harness();
  h.HomeFeed.install();
  h.responses.push(new Response(JSON.stringify(page())));
  const response = await h.window.fetch('https://api.x.com/graphql/current/NewLandingFeedQuery', {
    method: 'POST',
    body: JSON.stringify({ variables: { count: 30, cursor: 'SECRET_CURSOR' } }),
  });
  assert.ok((await response.json()).data);
  await tick();
  await tick();
  const events = h.FeedDiagnostics.events;
  assert.ok(events.some(e => e.event === 'native-request' && !e.matchedHome));
  assert.ok(events.some(e => e.event === 'request-schema' && e.schema.body.variables.cursor));
  assert.ok(events.some(e => e.event === 'response-schema' && e.timelines.length));
  assert.ok(events.some(e => e.event === 'request-not-recognized-as-home'));
  assert.equal(h.HomeFeed.templates.size, 0);
  assert.equal(h.calls.length, 1);
  assert.equal(h.FeedDiagnostics.report().includes('SECRET_CURSOR'), false);
});

test('named home requests are captured before the native tab DOM mounts', async () => {
  const h = harness();
  h.document.querySelectorAll = () => [];
  h.HomeFeed.install();
  h.responses.push(new Response(JSON.stringify(page())));
  await h.window.fetch(endpoint, {
    method: 'POST',
    body: JSON.stringify({ variables: { count: 20 } }),
  });
  await tick();
  await tick();
  assert.ok(h.HomeFeed.templates.has('for-you'));
  assert.ok(h.FeedDiagnostics.events.some(e => e.event === 'native-request' && !e.nativeTabs));
});

test('unsupported home responses stop discovery with an actionable error instead of scrolling repeatedly', async () => {
  const h = harness();
  h.HomeFeed.install();
  const pending = h.HomeFeed.template('for-you', new AbortController().signal).then(
    () => null,
    error => error,
  );
  h.responses.push(new Response(JSON.stringify({ data: { new_layout: { posts: [] } } })));
  await h.window.fetch(endpoint, {
    method: 'POST',
    body: JSON.stringify({ variables: { count: 20 } }),
  });
  await tick();
  await tick();
  await h.flush();
  const error = await pending;
  assert.equal(error.message, 'homePayloadUnsupported');
  assert.ok(h.FeedDiagnostics.events.some(e => e.event === 'template-rejected'));
  assert.equal(h.FeedDiagnostics.events.filter(e => e.event === 'discovery-scroll').length, 0);
  assert.equal(h.HomeFeed.templates.size, 0);
});

test('native HTTP failures stop discovery even if the error body is not JSON', async () => {
  const h = harness();
  h.HomeFeed.install();
  const pending = h.HomeFeed.template('for-you', new AbortController().signal).then(
    () => null,
    error => error,
  );
  h.responses.push(new Response('<html>sign in</html>', { status: 403 }));
  await h.window.fetch(endpoint, {
    method: 'POST',
    body: JSON.stringify({ variables: { count: 20 } }),
  });
  await tick();
  await tick();
  await h.flush();
  assert.equal((await pending).message, 'loginRequired');
  assert.ok(h.FeedDiagnostics.events.some(e => e.event === 'native-response' && e.status === 403));
  assert.ok(h.FeedDiagnostics.events.some(e => e.event === 'response-not-json'));
});

test('discovery timeout makes only two scroll attempts and records why it stopped', async () => {
  const h = harness();
  h.HomeFeed.install();
  const pending = h.HomeFeed.template('for-you', new AbortController().signal).then(
    () => null,
    error => error,
  );
  for (let i = 0; i < 41; i++) await h.flush();
  assert.equal((await pending).message, 'homeUnavailable');
  assert.equal(h.FeedDiagnostics.events.filter(e => e.event === 'discovery-scroll').length, 2);
  assert.ok(h.FeedDiagnostics.events.some(e => e.event === 'discovery-timeout'));
  assert.equal(h.calls.length, 0, 'discovery itself cannot guess/replay an API request');
});

test('parser diagnostics explain dropped Tweet payloads and successful normalization without retaining IDs', () => {
  const h = harness();
  const response = page([
    { __typename: 'Tweet', rest_id: 'new-api-id', core: { name: 'new format' } },
    raw('good'),
  ]);
  const parsed = h.parseHomeTimeline(response);
  assert.equal(parsed.stats.tweetResults, 2);
  assert.equal(parsed.stats.missingLegacy, 1);
  assert.equal(parsed.stats.normalized, 1);
});

test('reports are bounded and expose hook replacement and sanitized error locations', () => {
  const h = harness();
  h.HomeFeed.install();
  h.ctx.console = { info() {} };
  for (let i = 0; i < 150; i++) h.FeedDiagnostics.record('test', { index: i });
  assert.equal(h.FeedDiagnostics.events.length, 100);
  h.window.fetch = () => {};
  assert.equal(JSON.parse(h.FeedDiagnostics.report()).fetchHookActive, false);
  const err = new Error('request contains SECRET_TOKEN');
  err.stack =
    'Error: SECRET_TOKEN\n    at Gallery.loadMore (https://x.com/home?token=SECRET_TOKEN:500:12)';
  const safe = h.FeedDiagnostics.error(err);
  assert.equal('function' in safe.frames[0], false);
  assert.equal(safe.frames[0].line, 500);
  assert.equal(JSON.stringify(safe).includes('SECRET_TOKEN'), false);
});

test('Copy diagnostics writes the exported report and shows confirmation', async () => {
  const h = harness();
  h.HomeFeed.install();
  let text, notice;
  h.ctx.navigator = {
    clipboard: {
      async writeText(value) {
        text = value;
      },
    },
  };
  h.ctx.showLikeNotice = value => (notice = value);
  await h.FeedDiagnostics.copy();
  assert.equal(JSON.parse(text).format, 'x-gallery-feed-diagnostics-v2');
  assert.equal(notice, 'diagnosticsCopied');
});

function recordedHome(feed = 'for-you', extra = {}) {
  const url = new URL(
    `https://api.x.com/graphql/${feed === 'following' ? 'latest-live' : 'cLqL-B9IUSFzJYVDQT03Ag'}/${feed === 'following' ? 'HomeLatestTimeline' : 'HomeTimeline'}`,
  );
  url.searchParams.set(
    'variables',
    JSON.stringify({
      count: 30,
      cursor: 'PRIVATE_NATIVE_CURSOR',
      seenTweetIds: ['PRIVATE_SEEN_ID'],
      enableRanking: feed !== 'following',
      requestContext: 'launch',
    }),
  );
  url.searchParams.set(
    'features',
    JSON.stringify({ current_x_flag: true, disabled_x_flag: false }),
  );
  url.searchParams.set('fieldToggles', JSON.stringify({ withArticlePlainText: true }));
  return {
    name: url.href,
    initiatorType: 'fetch',
    startTime: 100,
    responseEnd: 110,
    responseStatus: 200,
    ...extra,
  };
}
function resourceTiming(h, entries = []) {
  h.ctx.performance = {
    getEntriesByType: type => (type === 'resource' ? entries : []),
    now: () => 200,
  };
  return entries;
}

test('late-start Following recovers Relay HomeLatestTimelineQuery and loads its own cards', async () => {
  const h = harness();
  // This operation name is used by X's following-preload Relay artifact.
  const resource = recordedHome('following');
  resource.name = resource.name.replace('/HomeLatestTimeline?', '/HomeLatestTimelineQuery?');
  resourceTiming(h, [resource, recordedHome('for-you', { startTime: 150 })]);
  h.document.readyState = 'complete';
  h.tabs[1].click();
  h.g.homeFeed = 'following';
  h.HomeFeed.install();
  h.responses.push(new Response(JSON.stringify(page([raw('following-card')], 'following-next'))));
  const pending = h.g.loadMore();
  for (let i = 0; i < 41; i++) await h.flush();
  await pending;
  assert.equal(h.g.error, undefined, h.g.error?.message);
  assert.equal(h.g.items[0].tweet.id, 'following-card');
  const request = new URL(h.calls[0][0]);
  assert.equal(request.pathname, '/graphql/latest-live/HomeLatestTimelineQuery');
  const variables = JSON.parse(request.searchParams.get('variables'));
  assert.equal(variables.enableRanking, false);
  assert.equal(variables.requestContext, 'launch');
  assert.equal(variables.cursor, undefined);
  assert.deepEqual(variables.seenTweetIds, []);
  assert.equal(h.HomeFeed.templates.has('for-you'), false);
  assert.equal(h.FeedDiagnostics.events.some(event => event.event === 'discovery-start'), false);
  h.responses.push(new Response(JSON.stringify(page([raw('next-following-card')], null))));
  await h.g.loadMore();
  assert.equal(JSON.parse(new URL(h.calls[1][0]).searchParams.get('variables')).cursor, 'following-next');
  assert.equal(h.g.items.length, 2);
  const report = h.FeedDiagnostics.report();
  assert.match(report, /HomeLatestTimelineQuery/);
  assert.doesNotMatch(report, /PRIVATE_NATIVE_CURSOR|PRIVATE_SEEN_ID|latest-live|following-card|following-next/);
});

for (const mounted of [false, true]) {
  test(`Relay Following requests stay associated with Following when its tab is not selected: mounted=${mounted}`, async () => {
    const h = harness();
    if (!mounted) h.document.querySelectorAll = () => [];
    h.HomeFeed.install();
    h.responses.push(new Response(JSON.stringify(page())));
    await h.window.fetch('https://api.x.com/graphql/live/HomeLatestTimelineQuery', {
      method: 'POST',
      body: JSON.stringify({ variables: { count: 20, enableRanking: true, requestContext: 'launch' } }),
    });
    await tick();
    await tick();
    assert.equal(h.HomeFeed.templates.has('following'), true);
    assert.equal(h.HomeFeed.templates.has('for-you'), false);
    const report = JSON.parse(h.FeedDiagnostics.report());
    const request = report.events.find(event => event.event === 'native-request');
    assert.equal(request.endpoint, 'HomeLatestTimelineQuery');
    assert.equal(request.feed, 'following');
  });
}

test('late-start report regression: recorded HomeTimeline loads cards immediately and paginates with live query options', async () => {
  const h = harness(),
    resource = recordedHome();
  resourceTiming(h, [resource]);
  h.document.readyState = 'complete';
  h.HomeFeed.install();
  assert.equal(h.HomeFeed.templates.size, 0);
  assert.equal(h.FeedDiagnostics.events[0].beforeDocumentReady, false);
  h.responses.push(new Response(JSON.stringify(page([raw('recovered')], 'gallery-next'))));
  await h.g.loadMore();
  assert.equal(h.g.error, undefined);
  assert.equal(h.g.items.length, 1);
  assert.equal(h.g.items[0].tweet.id, 'recovered');
  assert.equal(h.calls.length, 1);
  assert.equal(h.calls[0][1].method, 'GET');
  assert.equal(h.document.scrollingElement.scrollTop, 10);
  const request = new URL(h.calls[0][0]),
    variables = JSON.parse(request.searchParams.get('variables'));
  assert.equal(request.pathname, '/graphql/cLqL-B9IUSFzJYVDQT03Ag/HomeTimeline');
  assert.equal(variables.cursor, undefined);
  assert.deepEqual(variables.seenTweetIds, []);
  assert.equal(variables.count, 30);
  assert.equal(variables.enableRanking, true);
  assert.equal(variables.requestContext, 'launch');
  assert.deepEqual(JSON.parse(request.searchParams.get('features')), {
    current_x_flag: true,
    disabled_x_flag: false,
  });
  assert.deepEqual(JSON.parse(request.searchParams.get('fieldToggles')), {
    withArticlePlainText: true,
  });
  assert.equal(h.calls[0][1].headers['x-csrf-token'], 'fresh-test-token');
  assert.equal(
    h.FeedDiagnostics.events.some(e => e.event === 'discovery-scroll'),
    false,
  );
  assert.equal(
    h.FeedDiagnostics.events.some(e => e.event === 'template-recovered'),
    true,
  );
  h.responses.push(new Response(JSON.stringify(page([raw('next-item')], null))));
  await h.g.loadMore();
  assert.equal(
    JSON.parse(new URL(h.calls[1][0]).searchParams.get('variables')).cursor,
    'gallery-next',
  );
  assert.equal(h.g.items.length, 2);
  assert.deepEqual(h.writes, []);
  const report = h.FeedDiagnostics.report();
  for (const privateValue of ['PRIVATE_NATIVE_CURSOR', 'PRIVATE_SEEN_ID'])
    assert.equal(report.includes(privateValue), false);
  assert.equal(
    new URL(resource.name).searchParams.get('variables').includes('PRIVATE_NATIVE_CURSOR'),
    true,
    'native record is unchanged',
  );
});

test('resource recovery associates each named feed even before native tabs mount', async () => {
  const h = harness();
  resourceTiming(h, [recordedHome('following'), recordedHome('for-you', { startTime: 150 })]);
  h.document.querySelectorAll = () => [];
  h.HomeFeed.install();
  const following = await h.HomeFeed.template('following', new AbortController().signal);
  const forYou = await h.HomeFeed.template('for-you', new AbortController().signal);
  assert.match(following.url, /HomeLatestTimeline/);
  assert.match(forYou.url, /HomeTimeline/);
  assert.equal(
    JSON.parse(new URL(following.url).searchParams.get('variables')).enableRanking,
    false,
  );
  assert.equal(h.calls.length, 0);
  assert.equal(h.timers.size, 0);
});

test('a missed POST without URL parameters produces actionable diagnostics without guessing a body or sending a GET', async () => {
  const h = harness();
  resourceTiming(h, [recordedHome('for-you', { name: endpoint })]);
  h.HomeFeed.install();
  const pending = h.HomeFeed.template('for-you', new AbortController().signal).then(
    () => null,
    error => error,
  );
  for (let i = 0; i < 41; i++) await h.flush();
  assert.equal((await pending).message, 'homeRequestMissing');
  assert.equal(h.calls.length, 0);
  const reports = h.FeedDiagnostics.events.filter(e => e.event === 'resource-home-request');
  assert.equal(reports.length, 1);
  assert.equal(reports[0].reason, 'missing-parameters');
  assert.equal(reports[0].hasVariables, false);
});

test('resource recovery rejects malformed variables/features, unrelated endpoints, untrusted hosts and non-request resources', () => {
  const h = harness(),
    make = (name, extra = {}) => recordedHome('for-you', { name, ...extra });
  resourceTiming(h, [
    make(`${endpoint}?variables=null`),
    make(`${endpoint}?variables=[]`),
    make(`${endpoint}?variables=%7B%7D`),
    make(`${endpoint}?variables=%7B%22count%22%3A20%7D&features=invalid`),
    make(recordedHome().name.replace('api.x.com', 'example.com')),
    make(recordedHome().name.replace('HomeTimeline', 'FavoriteTweet')),
    make(recordedHome().name, { initiatorType: 'img' }),
  ]);
  h.HomeFeed.install();
  assert.equal(h.HomeFeed.recoverTemplate('for-you'), null);
  assert.equal(h.HomeFeed.templates.size, 0);
  assert.equal(h.calls.length, 0);
  assert.equal(h.FeedDiagnostics.events.filter(e => e.event === 'resource-home-request').length, 4);
});

test('requests through an already-cached native fetch are recovered from new timing records during discovery', async () => {
  const h = harness(),
    entries = resourceTiming(h);
  h.HomeFeed.install();
  const pending = h.HomeFeed.template('following', new AbortController().signal);
  entries.push(recordedHome('following', { startTime: 201 }));
  for (let i = 0; i < 4; i++) await h.flush();
  assert.match((await pending).url, /HomeLatestTimeline/);
  assert.equal(h.calls.length, 0);
  assert.equal(h.timers.size, 0);
});

test('account switches cannot recover old request options from persistent performance records', () => {
  const h = harness(),
    entries = resourceTiming(h, [recordedHome()]);
  h.HomeFeed.install();
  assert.ok(h.HomeFeed.recoverTemplate('for-you'));
  h.document.cookie = 'twid=u2';
  assert.equal(h.HomeFeed.recoverTemplate('for-you'), null);
  assert.equal(h.HomeFeed.templates.size, 0);
  entries.push(recordedHome('for-you', { startTime: 201 }));
  assert.ok(h.HomeFeed.recoverTemplate('for-you'));
  h.ctx.location.href = 'https://x.com/home?actAsUserId=other-account';
  h.ctx.performance.now = () => 300;
  assert.equal(h.HomeFeed.recoverTemplate('for-you'), null);
  assert.equal(h.HomeFeed.templates.size, 0);
});

test('a rejected recovered request is not resurrected on retry, and a new native template can replace it', async () => {
  const h = harness();
  resourceTiming(h, [recordedHome()]);
  h.HomeFeed.install();
  h.responses.push(new Response('{}', { status: 404 }));
  await assert.rejects(
    h.HomeFeed.page('for-you', null, new AbortController().signal),
    e => e.status === 404,
  );
  assert.equal(h.HomeFeed.templates.size, 0);
  assert.equal(h.HomeFeed.recoverTemplate('for-you'), null);
  assert.equal(h.calls.length, 1);
  const native = tpl(h);
  h.HomeFeed.observe(native, 'for-you', h.HomeFeed.syncAccount(), page());
  assert.equal(await h.HomeFeed.template('for-you', new AbortController().signal), native);
});

test('unreadable recovered responses log the parser failure and retire their request template', async () => {
  const h = harness();
  resourceTiming(h, [recordedHome()]);
  h.HomeFeed.install();
  h.responses.push(new Response(JSON.stringify({ data: { unknown_feed: [] } })));
  await assert.rejects(h.HomeFeed.page('for-you', null, new AbortController().signal));
  assert.equal(h.HomeFeed.templates.size, 0);
  assert.equal(h.HomeFeed.recoverTemplate('for-you'), null);
  assert.ok(h.FeedDiagnostics.events.some(e => e.event === 'page-parse-failed'));
  assert.ok(h.FeedDiagnostics.events.some(e => e.event === 'response-schema'));
});

test('a recent recorded 429 blocks recovery and cannot fall back to an older successful request', async () => {
  const h = harness();
  resourceTiming(h, [
    recordedHome(),
    recordedHome('for-you', { startTime: 120, responseEnd: 130, responseStatus: 429 }),
  ]);
  h.HomeFeed.install();
  await assert.rejects(
    h.HomeFeed.page('for-you', null, new AbortController().signal),
    e => e.status === 429,
  );
  assert.equal(h.calls.length, 0);
  assert.equal(h.HomeFeed.templates.size, 0);
  assert.ok(h.FeedDiagnostics.events.some(e => e.event === 'resource-rate-limit'));
});

test('an expired resource rate limit does not prevent recovery indefinitely', async () => {
  const h = harness();
  resourceTiming(h, [
    recordedHome(),
    recordedHome('for-you', { startTime: 120, responseEnd: 130, responseStatus: 429 }),
  ]);
  h.ctx.performance.now = () => 70_000;
  h.HomeFeed.install();
  assert.ok(await h.HomeFeed.template('for-you', new AbortController().signal));
  assert.equal(h.calls.length, 0);
});

test('an already-aborted gallery load cannot recover a template or send a request', async () => {
  const h = harness();
  resourceTiming(h, [recordedHome()]);
  h.HomeFeed.install();
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(
    h.HomeFeed.page('for-you', null, controller.signal),
    e => e.name === 'AbortError',
  );
  assert.equal(h.HomeFeed.templates.size, 0);
  assert.equal(h.calls.length, 0);
});

function recordedArtist(userId = 'artist', extra = {}) {
  const record = recordedHome(),
    url = new URL(record.name);
  url.pathname = '/graphql/live-profile/UserTweets';
  url.searchParams.set(
    'variables',
    JSON.stringify({
      userId,
      count: 30,
      cursor: 'PROFILE_CURSOR',
      includePromotedContent: true,
      withVoice: true,
    }),
  );
  return { ...record, name: url.href, ...extra };
}
function profilePage(results, cursor = 'next') {
  return {
    data: {
      user: {
        result: { timeline: { timeline: page(results, cursor).data.home.home_timeline_urt } },
      },
    },
  };
}

test('artist feed learns a native UserTweets request on a profile and unwraps reposts to original action IDs', async () => {
  const h = harness();
  h.ctx.location.pathname = '/artist';
  h.ctx.location.href = 'https://x.com/artist';
  h.HomeFeed.install();
  const original = raw('original', 'other'),
    repost = raw('repost', 'artist');
  repost.legacy.retweeted_status_result = { result: original };
  const json = profilePage([repost]);
  h.responses.push(new Response(JSON.stringify(json)));
  const url = 'https://api.x.com/graphql/live-profile/UserTweets';
  await h.window.fetch(url, {
    method: 'POST',
    body: JSON.stringify({ queryId: 'live-profile', variables: { userId: 'artist', count: 20 } }),
  });
  await tick();
  await tick();
  assert.ok(h.HomeFeed.templates.has('artist'));
  h.responses.push(new Response(JSON.stringify(json)));
  const result = await h.HomeFeed.page('artist', null, new AbortController().signal, 'artist');
  const t = result.tweets[0];
  assert.equal(t.id, 'original');
  assert.equal(t.userId, 'other');
  assert.equal(t.repostedBy.id, 'artist');
  assert.equal(t.repostId, 'repost');
  assert.equal(t.isRetweet, false);
  assert.equal(t.liked, true);
  assert.match(t.url, /other\/status\/original$/);
  assert.equal(h.calls.length, 2);
  assert.equal(JSON.parse(h.calls[1][1].body).variables.userId, 'artist');
});

test('artist recovery uses the requested profile even when the most recent UserTweets record belongs to someone else', async () => {
  const h = harness();
  h.ctx.location.pathname = '/artist';
  h.ctx.location.href = 'https://x.com/artist';
  resourceTiming(h, [recordedArtist(), recordedArtist('different', { startTime: 150 })]);
  h.HomeFeed.install();
  const template = await h.HomeFeed.template('artist', new AbortController().signal, 'artist');
  assert.equal(JSON.parse(new URL(template.url).searchParams.get('variables')).userId, 'artist');
  const next = await h.HomeFeed.template('artist', new AbortController().signal, 'different');
  assert.equal(JSON.parse(new URL(next.url).searchParams.get('variables')).userId, 'different');
  assert.equal(h.calls.length, 0);
  assert.equal(h.timers.size, 0);
  assert.equal(h.FeedDiagnostics.report().includes('PROFILE_CURSOR'), false);
});

test('artist discovery clicks the native Posts tab when opened from Media, then learns its request', async () => {
  const h = harness();
  h.ctx.location.pathname = '/artist/media';
  h.ctx.location.href = 'https://x.com/artist/media';
  let selected = false;
  const tab = node();
  tab.getAttribute = key => (key === 'href' ? '/artist' : String(selected));
  tab.click = () => {
    selected = true;
    h.responses.push(new Response(JSON.stringify(profilePage([raw('native')]))));
    h.window.fetch(recordedArtist().name);
  };
  h.document.querySelectorAll = () => [{ querySelectorAll: () => [tab] }];
  h.HomeFeed.install();
  const pending = h.HomeFeed.template('artist', new AbortController().signal, 'artist');
  await tick();
  await tick();
  await h.flush();
  assert.match((await pending).url, /UserTweets/);
  assert.equal(selected, true);
  assert.equal(h.calls.length, 1);
});

for (const start of ['Posts', 'Media', 'unmounted tabs', 'unlinked menu', 'ignored menu click', 'ignored All click']) test(`artist discovery selects All from ${start} in the Relay layout`, async () => {
  const h = harness();
  h.ctx.location.pathname = start === 'Media' ? '/artist/media' : '/artist';
  h.ctx.location.href = 'https://x.com/artist#gallery';
  let menuOpen = false, selected = start !== 'Media', mounted = start !== 'unmounted tabs';
  let menuClicks = 0, allClicks = 0;
  const posts = node(), replies = node(), all = node();
  posts.id = 'posts-trigger';
  posts.getAttribute = key => ({ 'aria-selected': String(selected), 'aria-haspopup': 'menu', 'aria-expanded': String(menuOpen), 'aria-controls': start === 'unlinked menu' ? null : 'posts-menu' })[key] || null;
  posts.click = () => {
    if (++menuClicks === 1 && start === 'ignored menu click') return;
    if (selected) menuOpen = !menuOpen; else selected = true;
  };
  replies.getAttribute = key => key === 'href' ? '/Artist/with_replies' : 'false';
  all.getAttribute = key => key === 'role' ? 'menuitemradio' : null;
  all.click = () => {
    if (++allClicks === 1 && start === 'ignored All click') return;
    h.ctx.location.pathname = '/Artist/all';
    menuOpen = false;
    h.responses.push(new Response(JSON.stringify(profilePage([raw('native')]))));
    h.window.fetch('https://api.x.com/graphql/live-profile/UserTweets', {
      method: 'POST',
      body: JSON.stringify({ variables: { screenName: 'Artist', count: 20 } }),
    });
  };
  const tablist = { querySelectorAll: selector => selector === 'a[role="tab"][href]' ? [replies] : [posts, replies] };
  const menu = {
    getAttribute: key => key === 'aria-labelledby' ? 'posts-trigger' : null,
    querySelector: selector => selector === '[role="menuitemradio"]' ? all : null,
  };
  const unrelatedMenu = {
    getAttribute: () => 'other-trigger',
    querySelector: () => ({ click() { assert.fail('must not activate another menu'); } }),
  };
  h.document.querySelectorAll = selector => {
    if (selector.includes('[role="tablist"]')) return mounted ? [tablist] : [];
    if (selector === '[role="menu"][aria-labelledby]') return menuOpen ? [unrelatedMenu, menu] : [unrelatedMenu];
    return [];
  };
  h.document.getElementById = id => id === 'posts-menu' && menuOpen ? menu : null;
  h.HomeFeed.install();
  const pending = h.HomeFeed.template('artist', new AbortController().signal, 'artist-id', 'artist').catch(error => error);
  await h.flush();
  mounted = true;
  for (let i = 0; i < 41; i++) await h.flush();
  const result = await pending;
  assert.equal(result.url, 'https://api.x.com/graphql/live-profile/UserTweets', result.message);
  assert.equal(h.ctx.location.pathname, '/Artist/all');
  assert.equal(h.calls.length, 1);
  assert.equal(menuOpen, false);
});

test('artist feed matches Relay screenName requests and preserves their options during pagination', async () => {
  const h = harness();
  h.ctx.location.pathname = '/artist/all';
  h.ctx.location.href = 'https://x.com/artist/all';
  h.HomeFeed.install();
  const url = 'https://api.x.com/graphql/live-profile/UserTweets';
  h.responses.push(new Response(JSON.stringify(profilePage([raw('native')]))));
  await h.window.fetch(url, {
    method: 'POST',
    body: JSON.stringify({ variables: { screenName: 'Artist', count: 20 }, features: { live: true } }),
  });
  await tick();
  await tick();
  assert.ok(h.HomeFeed.templates.has('artist'), 'the native profile feed must be captured');
  h.responses.push(new Response(JSON.stringify({
    data: { user_result_by_screen_name: { result: {
      profile_with_replies_timeline_v2: { timeline: page([raw('next-post')], 'after-next').data.home.home_timeline_urt },
    } } },
  })));
  const result = await h.HomeFeed.page('artist', 'next', new AbortController().signal, 'artist-id', [], 'artist');
  assert.equal(result.tweets[0].id, 'next-post');
  assert.equal(result.cursor, 'after-next');
  assert.equal(h.calls[1][0], url);
  const payload = JSON.parse(h.calls[1][1].body);
  assert.equal(payload.variables.screenName, 'Artist');
  assert.equal(payload.variables.cursor, 'next');
  assert.equal(payload.features.live, true);
});

test('Relay resource recovery rejects other profiles and conflicting IDs without exposing screen names', () => {
  const h = harness();
  h.ctx.location.pathname = '/PrivateArtist';
  h.ctx.location.href = 'https://x.com/PrivateArtist';
  const record = (variables, startTime) => {
    const entry = recordedArtist();
    const url = new URL(entry.name);
    url.searchParams.set('variables', JSON.stringify(variables));
    return { ...entry, name: url.href, startTime };
  };
  const matching = record({ screenName: 'PrivateArtist', count: 20 }, 100);
  resourceTiming(h, [
    matching,
    record({ screenName: 'OtherArtist', count: 20 }, 110),
    record({ screenName: 'PrivateArtist', userId: 'wrong-id', count: 20 }, 120),
  ]);
  h.HomeFeed.install();
  assert.equal(h.HomeFeed.recoverTemplate('artist', 'artist-id'), null);
  assert.equal(h.HomeFeed.recoverTemplate('artist', 'artist-id', 'PRIVATEARTIST').url, matching.name);
  assert.doesNotMatch(h.FeedDiagnostics.report(), /PrivateArtist|OtherArtist|wrong-id|artist-id/);
  h.document.cookie = 'twid=u2; ct0=new-session';
  assert.equal(h.HomeFeed.recoverTemplate('artist', 'artist-id', 'PrivateArtist'), null);
  assert.equal(h.HomeFeed.templates.size, 0);
});

test('aborting artist discovery closes the native menu it opened and sends no gallery request', async () => {
  const h = harness(), control = new AbortController();
  h.ctx.location.pathname = '/artist';
  h.ctx.location.href = 'https://x.com/artist';
  let menuOpen = false;
  const posts = node(), replies = node();
  posts.getAttribute = key => ({ 'aria-selected': 'true', 'aria-haspopup': 'menu', 'aria-expanded': String(menuOpen) })[key] || null;
  posts.click = () => { menuOpen = !menuOpen; };
  replies.getAttribute = key => key === 'href' ? '/artist/with_replies' : 'false';
  const tablist = { querySelectorAll: selector => selector === 'a[role="tab"][href]' ? [replies] : [posts, replies] };
  h.document.querySelectorAll = selector => selector.includes('[role="tablist"]') ? [tablist] : [];
  h.HomeFeed.install();
  const pending = h.HomeFeed.template('artist', control.signal, 'artist-id', 'artist');
  assert.equal(menuOpen, true);
  control.abort();
  await assert.rejects(pending, error => error.name === 'AbortError');
  assert.equal(menuOpen, false);
  assert.equal(h.timers.size, 0);
  assert.equal(h.calls.length, 0);
});

test('unresponsive artist controls have bounded retries and export only technical activation state', async () => {
  const h = harness();
  h.ctx.location.pathname = '/PrivateArtist';
  h.ctx.location.href = 'https://x.com/PrivateArtist#gallery';
  const posts = node(), replies = node();
  posts.id = 'PRIVATE_TRIGGER_ID';
  posts.textContent = 'PRIVATE_VISIBLE_LABEL';
  posts.getAttribute = key => ({
    'aria-selected': 'true', 'aria-haspopup': 'menu', 'aria-expanded': 'false',
    'aria-controls': 'PRIVATE_MENU_ID',
  })[key] || null;
  let clicks = 0;
  posts.click = () => { clicks++; };
  replies.getAttribute = key => key === 'href' ? '/PrivateArtist/with_replies' : 'false';
  const tablist = { querySelectorAll: selector => selector === 'a[role="tab"][href]' ? [replies] : [posts, replies] };
  h.document.querySelectorAll = selector => selector.includes('[role="tablist"]') ? [tablist] : [];
  h.document.getElementById = () => null;
  h.HomeFeed.install();
  const pending = h.HomeFeed.template('artist', new AbortController().signal, 'private-id', 'PrivateArtist').catch(error => error);
  for (let i = 0; i < 41; i++) await h.flush();
  assert.equal((await pending).message, 'homeUnavailable');
  assert.equal(clicks, 6);
  assert.equal(h.calls.length, 0);
  const reportText = h.FeedDiagnostics.report(), report = JSON.parse(reportText);
  const controls = report.events.filter(event => event.event === 'discovery-controls');
  assert.equal(controls[0].control, 'menu');
  assert.equal(controls[0].selected, true);
  assert.equal(controls[0].expanded, false);
  assert.equal(controls[0].menuFound, false);
  assert.equal(controls[0].menuItemFound, false);
  assert.equal(controls.at(-1).activationAttempts, 6);
  assert.equal(report.events.filter(event => event.event === 'discovery-action' && event.action === 'open-menu').length, 6);
  assert.doesNotMatch(reportText, /PrivateArtist|private-id|PRIVATE_TRIGGER_ID|PRIVATE_VISIBLE_LABEL|PRIVATE_MENU_ID/);
});

test('late-mounted cached artist feeds scroll their current container and restore its position', async () => {
  const h = harness();
  h.ctx.location.pathname = '/artist/all';
  h.ctx.location.href = 'https://x.com/artist/all#gallery';
  let mounted = false, scrollTop = 23;
  const tab = node();
  tab.getAttribute = key => key === 'href' ? '/artist/all' : 'true';
  tab.click = () => {};
  h.document.querySelectorAll = () => mounted ? [{ querySelectorAll: () => [tab] }] : [];
  const scroller = {
    isConnected: true, scrollHeight: 1000, clientHeight: 100, parentElement: null,
    get scrollTop() { return scrollTop; },
    set scrollTop(value) {
      scrollTop = value;
      if (value === this.scrollHeight) {
        h.responses.push(new Response(JSON.stringify(profilePage([raw('native')]))));
        h.window.fetch(recordedArtist().name);
      }
    },
  };
  h.document.querySelector = () => mounted ? { parentElement: scroller } : null;
  h.HomeFeed.install();
  const pending = h.HomeFeed.template('artist', new AbortController().signal, 'artist').catch(error => error);
  for (let i = 0; i < 17; i++) await h.flush();
  mounted = true;
  for (let i = 0; i < 41; i++) await h.flush();
  const result = await pending;
  assert.equal(result.url, recordedArtist().name, result.message);
  assert.equal(h.calls.length, 1);
  assert.equal(scrollTop, 23);
  assert.equal(h.document.scrollingElement.scrollTop, 10);
});

test('artist gallery loads text and repost cards in native order and passes the profile ID without altering home mode', async () => {
  const h = harness();
  h.g.isHome = false;
  h.g.user = { id: 'artist', screenName: 'Artist' };
  h.settings.source = 'feed';
  h.settings.sort = 'recent';
  const text = raw('text');
  text.legacy.extended_entities.media = [];
  const original = raw('original', 'other'),
    repost = raw('wrapper');
  repost.legacy.retweeted_status_result = { result: original };
  const parsed = h.parseHomeTimeline(profilePage([text, repost]));
  let args;
  h.HomeFeed.page = async (...value) => {
    args = value;
    return parsed;
  };
  await h.g.loadMore();
  assert.equal(h.g.error, undefined);
  assert.equal(args[0], 'artist');
  assert.equal(args[3], 'artist');
  assert.equal(args[5], 'Artist');
  assert.deepEqual(
    Array.from(h.g.items, x => x.tweet.id),
    ['text', 'original'],
  );
  assert.equal(h.g.items[0].media.kind, 'text');
  assert.equal(h.g.lastPage.source, 'feed');
  assert.equal(h.g.lastPage.tweets.length, 2);
  assert.equal(h.g.items[1].tweet.repostedBy.id, 'artist');
  assert.equal(h.g.items[1].page, h.g.lastPage);
});

// Synthetic values with the exact key layout from the user's 1.18.2 diagnostics (2026-11-27).
function relayTweet(id = '9001') {
  return {
    __typename: 'Tweet',
    rest_id: id,
    core: {
      user_results: {
        result: {
          __typename: 'User',
          rest_id: 'artist',
          core: { name: 'Relay Artist', screen_name: 'artist' },
          avatar: { image_url: 'https://pbs.twimg.com/profile_images/avatar.jpg' },
        },
      },
    },
    counts: { favorite_count: 27, reply_count: 3, retweet_count: 8 },
    details: {
      created_at_ms: Date.UTC(2026, 10, 27, 12),
      full_text: 'Full relay post',
      display_text_range: [0, 15],
    },
    legacy: {
      conversation_id_str: id,
      entities: { media: [{ expanded_url: 'https://x.com/artist/status/' + id + '/photo/1' }] },
      lang: 'en',
    },
    media_entities2: [
      {
        __typename: 'ApiImageEntity',
        id_str: 'media-' + id,
        type: 'photo',
        media_url_https: 'https://pbs.twimg.com/media/' + id + '.jpg',
        original_info: { width: 1200, height: 800 },
      },
    ],
    perspective: { favorited: true, retweeted: false },
    url_entities: [],
    views: { count: '1234' },
  };
}
function relayEntry(result) {
  return {
    entry_id: 'tweet-' + result.rest_id,
    content: {
      __typename: 'TimelineTimelineItem',
      content: { __typename: 'TimelineTweet', tweet_results: { result } },
    },
  };
}
function relayPage() {
  const post = relayTweet(),
    quote = relayTweet('9002');
  quote.media_entities2 = [];
  quote.details.full_text = 'Quoted relay post';
  post.quoted_tweet_results = { __typename: 'TweetResults', result: quote };
  const text = relayTweet('9003');
  text.media_entities2 = [];
  text.details.full_text = 'Text-only relay post';
  return {
    data: {
      home_timeline: {
        home_timeline_urt: {
          id: 'timeline',
          instructions: [
            {
              __typename: 'TimelineAddEntries',
              entries: [
                {
                  entry_id: 'cursor-top',
                  content: {
                    __typename: 'TimelineTimelineCursor',
                    cursor_type: 'Top',
                    value: 'top',
                  },
                },
                relayEntry(post),
                relayEntry(text),
                {
                  entry_id: 'cursor-bottom',
                  content: {
                    __typename: 'TimelineTimelineCursor',
                    cursor_type: 'Bottom',
                    value: 'relay-next',
                  },
                },
              ],
            },
          ],
          response_objects: {},
        },
      },
    },
  };
}

test('reported Relay schema yields photos, full text, quotes, author/counts and bottom cursor instead of a false empty page', () => {
  const h = harness(),
    parsed = h.parseHomeTimeline(relayPage());
  assert.equal(parsed.tweets.length, 2);
  assert.equal(parsed.cursor, 'relay-next');
  const [post, text] = parsed.tweets;
  assert.equal(post.id, '9001');
  assert.equal(post.text, 'Full relay post');
  assert.equal(post.media.length, 1);
  assert.equal(post.media[0].key, 'media-9001');
  assert.equal(post.media[0].base, 'https://pbs.twimg.com/media/9001');
  assert.equal(post.media[0].w, 1200);
  assert.equal(post.authorName, 'Relay Artist');
  assert.equal(post.userId, 'artist');
  assert.equal(post.replyCount, 3);
  assert.equal(post.retweets, 8);
  assert.equal(post.favs, 27);
  assert.equal(post.liked, true);
  assert.equal(post.createdAt.toISOString(), '2026-11-27T12:00:00.000Z');
  assert.equal(post.quote.id, '9002');
  assert.equal(post.quote.text, 'Quoted relay post');
  assert.equal(post.quote.media.length, 0);
  assert.equal(text.text, 'Text-only relay post');
  assert.equal(text.media.length, 0);
  assert.deepEqual(
    Array.from(parsed.tweets, x => x.id),
    ['9001', '9003'],
    'quoted post is not duplicated as a top-level feed card',
  );
});

test('late-start recovery plus actual Relay response layout populates media/text cards and preserves pagination', async () => {
  const h = harness();
  resourceTiming(h, [recordedHome()]);
  h.HomeFeed.install();
  h.responses.push(new Response(JSON.stringify(relayPage())));
  await h.g.loadMore();
  assert.equal(h.g.error, undefined);
  assert.equal(h.g.items.length, 2);
  assert.equal(h.g.items[0].media.kind, 'photo');
  assert.equal(h.g.items[1].media.kind, 'text');
  assert.equal(h.g.cursor, 'relay-next');
  assert.equal(h.g.ended, false);
  assert.equal(h.calls.length, 1);
  assert.ok(h.FeedDiagnostics.events.some(e => e.event === 'grid-added' && e.addedItems === 2));
});

test('Relay module items, promoted entry IDs, replacement cursors and repost aliases preserve original post IDs', () => {
  const h = harness(),
    original = relayTweet('original'),
    wrapper = relayTweet('wrapper');
  wrapper.retweeted_tweet_results = { result: original };
  const json = relayPage(),
    instructions = json.data.home_timeline.home_timeline_urt.instructions;
  instructions.push({
    __typename: 'TimelineAddToModule',
    module_items: [
      { item: { content: { __typename: 'TimelineTweet', tweet_results: { result: wrapper } } } },
    ],
  });
  instructions[0].entries.push({ ...relayEntry(relayTweet('ad')), entry_id: 'promoted-ad' });
  instructions.push({
    __typename: 'TimelineReplaceEntry',
    entry: {
      content: {
        __typename: 'TimelineTimelineCursor',
        cursor_type: 'Bottom',
        value: 'replacement',
      },
    },
  });
  const parsed = h.parseHomeTimeline(json);
  assert.deepEqual(
    Array.from(parsed.tweets, x => x.id),
    ['9001', '9003', 'original'],
  );
  assert.equal(parsed.cursor, 'replacement');
  assert.equal(parsed.tweets[2].repostId, 'wrapper');
  assert.equal(parsed.tweets[2].repostedBy.screenName, 'artist');
  assert.equal(parsed.stats.promoted, 1);
});

test('Relay tweets without legacy still use details/media, and unknown item containers are errors rather than No photos yet', () => {
  const h = harness(),
    tweet = relayTweet();
  delete tweet.legacy;
  let json = relayPage();
  json.data.home_timeline.home_timeline_urt.instructions[0].entries = [relayEntry(tweet)];
  assert.equal(h.parseHomeTimeline(json).tweets[0].text, 'Full relay post');
  json = relayPage();
  json.data.home_timeline.home_timeline_urt.instructions[0].entries = [
    { content: { __typename: 'TimelineTimelineItem', new_content: { tweet } } },
  ];
  assert.throws(() => h.parseHomeTimeline(json), { message: 'homePayloadUnsupported' });
});

test('Home requests carry bounded gallery history in GET and POST, reset on first page, and leave native templates intact', () => {
  const h = harness(),
    ids = Array.from({ length: 160 }, (_, i) => String(i + 1));
  const post = tpl(h),
    get = h.homeRequestTemplate(recordedHome().name, 'GET');
  for (const template of [post, get]) {
    const original = JSON.stringify(template),
      request = h.homePageRequest(template, 'page-2', [...ids, ids.at(-1)]);
    const variables = request.body
      ? JSON.parse(request.body).variables
      : JSON.parse(new URL(request.url).searchParams.get('variables'));
    assert.deepEqual(variables.seenTweetIds, ids.slice(-100));
    assert.equal(request.seenTweetIdsCount, 100);
    assert.equal(variables.cursor, 'page-2');
    assert.equal(JSON.stringify(template), original);
    const fresh = h.homePageRequest(template, null, ids),
      freshVariables = fresh.body
        ? JSON.parse(fresh.body).variables
        : JSON.parse(new URL(fresh.url).searchParams.get('variables'));
    assert.deepEqual(freshVariables.seenTweetIds, []);
    assert.equal(fresh.seenTweetIdsCount, 0);
  }
  const withoutSeen = h.homeRequestTemplate(
    endpoint,
    'POST',
    JSON.stringify({ variables: { count: 30 } }),
  );
  assert.deepEqual(
    JSON.parse(h.homePageRequest(withoutSeen, 'next', ['123']).body).variables.seenTweetIds,
    ['123'],
  );
  const artist = h.homeRequestTemplate(recordedArtist('artist').name, 'GET');
  assert.equal(
    JSON.parse(new URL(h.homePageRequest(artist, 'next', ids).url).searchParams.get('variables'))
      .seenTweetIds,
    undefined,
  );
});

test('actual Home page loading reports previously returned posts to X and receives the next unique card', async () => {
  const h = harness();
  h.HomeFeed.install();
  h.HomeFeed.syncAccount();
  h.HomeFeed.templates.set('for-you', tpl(h));
  const requests = [];
  h.HomeFeed.nativeFetch = async (url, init) => {
    const vars = JSON.parse(init.body).variables;
    requests.push(vars);
    const id = vars.seenTweetIds.includes('1234567890') ? '2234567890' : '1234567890';
    return new Response(JSON.stringify(page([raw(id)], `cursor-${requests.length}`)));
  };
  await h.g.loadMore();
  await h.g.loadMore();
  assert.deepEqual(
    Array.from(h.g.items, item => item.tweet.id),
    ['1234567890', '2234567890'],
  );
  assert.deepEqual(requests[0].seenTweetIds, []);
  assert.deepEqual(requests[1].seenTweetIds, ['1234567890']);
  assert.equal(requests[1].cursor, 'cursor-1');
  assert.equal(h.HomeFeed.templates.get('for-you').payload.variables.seenTweetIds[0], 'old');
  const log = h.FeedDiagnostics.events.filter(e => e.event === 'gallery-request');
  assert.equal(log[1].seenTweetIdsCount, 1);
  assert.equal(h.FeedDiagnostics.report().includes('1234567890'), false);
});

test('repost envelopes and unresolved originals enter seen history while quoted posts do not', async () => {
  const h = harness(),
    wrapper = raw('PRIVATE_WRAPPER'),
    original = raw('PRIVATE_ORIGINAL'),
    unresolved = raw('PRIVATE_UNRESOLVED');
  wrapper.legacy.retweeted_status_result = { result: original };
  unresolved.legacy.full_text = 'RT @someone: PRIVATE_POST_TEXT';
  original.quoted_status_result = { result: raw('PRIVATE_QUOTE') };
  const json = page([wrapper, unresolved]);
  const parsed = h.parseHomeTimeline(json);
  assert.deepEqual(Array.from(parsed.seenTweetIds), [
    'PRIVATE_WRAPPER',
    'PRIVATE_ORIGINAL',
    'PRIVATE_UNRESOLVED',
  ]);
  assert.equal(parsed.stats.unresolvedReposts, 1);
  assert.deepEqual(
    Array.from(parsed.tweets, t => t.id),
    ['PRIVATE_ORIGINAL'],
  );
  h.HomeFeed.install();
  h.HomeFeed.syncAccount();
  h.HomeFeed.templates.set('for-you', tpl(h));
  h.responses.push(new Response(JSON.stringify(json)));
  await h.g.loadMore();
  assert.deepEqual(Array.from(h.g.feedSeenTweetIds), Array.from(parsed.seenTweetIds));
  assert.ok(h.FeedDiagnostics.events.some(e => e.event === 'unresolved-repost-schema'));
  for (const secret of [
    'PRIVATE_WRAPPER',
    'PRIVATE_ORIGINAL',
    'PRIVATE_UNRESOLVED',
    'PRIVATE_QUOTE',
    'PRIVATE_POST_TEXT',
  ])
    assert.equal(h.FeedDiagnostics.report().includes(secret), false);
});

test('duplicate-heavy Home pages pause even if an occasional new card resets the empty-page counter', async () => {
  const h = harness(),
    base = h.parseHomeTimeline(page([raw('100')])).tweets;
  h.g.addTweets(base);
  h.g.sentinelVisible = true;
  let requests = 0;
  h.HomeFeed.page = async () => ({
    tweets: requests++ === 2 ? [...base, ...h.parseHomeTimeline(page([raw('200')])).tweets] : base,
    cursor: `cursor-${requests}`,
  });
  await h.g.loadMore();
  await tick();
  assert.equal(requests, 6);
  assert.equal(h.g.items.length, 2);
  assert.equal(h.g.paused, true);
  assert.equal(h.g.ended, false);
  assert.equal(h.g.status.dataset.state, 'feed-paused');
  assert.equal(h.g.feedPauseReason, 'sparse');
  h.g.maybeLoad();
  await tick();
  assert.equal(requests, 6);
  const summary = h.FeedDiagnostics.events.filter(e => e.event === 'grid-added').at(-1);
  assert.equal(summary.repeatedPosts, 1);
  assert.equal(summary.newPosts, 0);
  assert.equal(summary.recentVisibleAdded, 1);
  assert.equal(summary.paused, true);
  assert.ok(
    h.FeedDiagnostics.events.some(e => e.event === 'pagination-paused' && e.reason === 'sparse'),
  );
  // Explicit continuation retains cards, cursor and seen history, but starts a fresh loading budget.
  h.g.sentinelVisible = false;
  let resumed;
  h.HomeFeed.page = async (feed, cursor, signal, userId, seen) => {
    resumed = { cursor, seen: [...seen] };
    return { tweets: h.parseHomeTimeline(page([raw('300')])).tweets, cursor: 'continued' };
  };
  h.g.continueLoading();
  await tick();
  assert.equal(resumed.cursor, 'cursor-6');
  assert.ok(resumed.seen.includes('100'));
  assert.ok(resumed.seen.includes('200'));
  assert.equal(h.g.items.length, 3);
  assert.equal(h.g.paused, false);
  assert.equal(h.g.feedPageYield.length, 1);
});

test('unchanged and cycling feed cursors pause without claiming the end or discarding new cards', async () => {
  for (const cursors of [
    ['same', 'same'],
    ['a', 'b', 'a'],
  ]) {
    const h = harness();
    let i = 0;
    h.HomeFeed.page = async () => ({
      tweets: h.parseHomeTimeline(page([raw(String(++i))])).tweets,
      cursor: cursors[i - 1],
    });
    for (let n = 0; n < cursors.length; n++) await h.g.loadMore();
    assert.equal(h.g.items.length, cursors.length);
    assert.equal(h.g.ended, false);
    assert.equal(h.g.paused, true);
    assert.equal(h.g.feedPauseReason, 'cursor');
    assert.equal(h.g.status.dataset.state, 'feed-paused');
    assert.equal(
      h.FeedDiagnostics.events.filter(e => e.event === 'grid-added').at(-1).repeatedCursor,
      true,
    );
  }
});

test('filtered new items cannot keep automatic feed pagination running forever', async () => {
  const h = harness();
  h.settings.hideDuplicates = true;
  h.g.addTweets(h.parseHomeTimeline(page([raw('base')])).tweets);
  h.g.sentinelVisible = true;
  let requests = 0;
  h.HomeFeed.page = async () => {
    const tweet = raw(String(++requests));
    tweet.legacy.extended_entities.media = [media('base')];
    return { tweets: h.parseHomeTimeline(page([tweet])).tweets, cursor: `cursor-${requests}` };
  };
  await h.g.loadMore();
  await tick();
  assert.equal(requests, 6);
  assert.equal(h.g.items.length, 7);
  assert.equal(h.g.visibleItems().length, 1);
  assert.equal(h.g.paused, true);
  const summary = h.FeedDiagnostics.events.filter(e => e.event === 'grid-added').at(-1);
  assert.equal(summary.addedItems, 1);
  assert.equal(summary.visibleAdded, 0);
  assert.equal(summary.repeatedPosts, 0);
});

test('feed history stays bounded and refresh or feed switching clears it; failed pages preserve it for retry', async () => {
  const h = harness();
  h.g.recordFeedProgress(
    [],
    Array.from({ length: 150 }, (_, i) => String(i)),
    null,
    'next',
    5,
  );
  assert.equal(h.g.feedSeenTweetIds.length, 100);
  assert.equal(h.g.feedSeenTweetIds[0], '50');
  const saved = [...h.g.feedSeenTweetIds];
  h.g.cursor = 'keep-cursor';
  h.HomeFeed.page = async () => {
    throw Error('temporary');
  };
  await h.g.loadMore();
  assert.deepEqual(Array.from(h.g.feedSeenTweetIds), saved);
  assert.equal(h.g.cursor, 'keep-cursor');
  assert.equal(h.g.status.dataset.state, 'error');
  const seen = [];
  h.HomeFeed.page = async (feed, cursor, signal, userId, ids) => {
    seen.push({ feed, cursor, ids: [...ids] });
    return { tweets: [], cursor: null };
  };
  h.g.restartTimeline({ discardProgress: true });
  await tick();
  assert.deepEqual(seen[0], { feed: 'for-you', cursor: null, ids: [] });
  h.g.feedSeenTweetIds = ['old-feed'];
  h.g.setHomeFeed('following');
  await tick();
  assert.deepEqual(seen[1], { feed: 'following', cursor: null, ids: [] });
});

test('diagnostics exclude dynamic schema keys, type names, query keys, URL paths and stack function names', () => {
  const h = harness();
  h.HomeFeed.install();
  h.ctx.console = { info() {} };
  h.ctx.location = {
    href: 'https://x.com/PRIVATE_HANDLE?token=PRIVATE_QUERY',
    pathname: '/PRIVATE_HANDLE',
  };
  h.ctx.performance = {
    getEntriesByType: () => [
      {
        name: 'https://api.x.com/graphql/PRIVATE_QUERY_ID/HomeTimeline?variables=PRIVATE_VARIABLES',
      },
      { name: 'https://api.x.com/1.1/users/PRIVATE_PATH.json?cursor=PRIVATE_CURSOR' },
      { name: 'https://api.x.com/graphql/PRIVATE_QUERY_ID/PrivateOperationName' },
      { name: 'https://api.x.com/1.1/account/PRIVATE_ACCOUNT' },
    ],
  };
  const response = {
    data: {
      PRIVATE_DYNAMIC_KEY: {
        instructions: [{ type: 'TimelinePrivateName', entries: [] }],
        __typename: 'UserPrivateHandle',
        screen_name: 'PRIVATE_HANDLE',
        full_text: 'PRIVATE_TEXT',
        'private@example.test': { url: 'https://private.example.test/media' },
        '1234567890123456789': { rest_id: '1234567890123456789' },
        cookies: 'PRIVATE_COOKIE',
        authorization: 'PRIVATE_BEARER',
        cursor: 'PRIVATE_CURSOR',
      },
    },
  };
  h.FeedDiagnostics.record('response-schema', h.FeedDiagnostics.responseShape(response));
  h.FeedDiagnostics.record('request-schema', { schema: h.FeedDiagnostics.shape(response, 0) });
  h.FeedDiagnostics.record('native-request', {
    endpoint: 'https://api.x.com/PRIVATE_PATH',
    queryKeys: ['variables', 'PRIVATE_KEY'],
    account: 'PRIVATE_ACCOUNT',
  });
  const error = new Error('PRIVATE_MESSAGE');
  error.stack =
    'Error: PRIVATE_MESSAGE\n at PRIVATE_FUNCTION (https://x.com/PRIVATE_HANDLE:123:45)';
  h.FeedDiagnostics.record('gallery-error', h.FeedDiagnostics.error(error));
  h.HomeFeed.templates.set('PRIVATE_TEMPLATE', {});
  // Export sanitizes again, protecting against accidentally stored raw fields too.
  h.FeedDiagnostics.events.push({
    event: 'native-request',
    cookie: 'PRIVATE_COOKIE',
    endpoint: 'https://x.com/PRIVATE_PATH',
    extra: 'PRIVATE_VALUE',
    userId: 81234,
    screen_name: 'HomeTimeline',
    authorization: 76543,
  });
  const report = h.FeedDiagnostics.report();
  for (const value of [
    'PRIVATE_',
    'private@example.test',
    'private.example.test',
    '1234567890123456789',
    'UserPrivateHandle',
    'TimelinePrivateName',
    'PrivateOperationName',
    'https://',
    '81234',
    '76543',
  ])
    assert.equal(report.includes(value), false, value);
  assert.match(report, /HomeTimeline/);
  assert.match(report, /instructions/);
  assert.match(report, /<field>/);
  const parsed = JSON.parse(report);
  assert.deepEqual(parsed.knownTemplates, []);
  assert.ok(parsed.events.length < 101);
});

test('schema diagnostics discard values across deep dictionaries and array samples', () => {
  const h = harness();
  const value = { globalObjects: { tweets: {} } };
  for (let i = 0; i < 50; i++)
    value.globalObjects.tweets[`PERSONAL_KEY_${i}`] = {
      text: `PRIVATE_TEXT_${i}`,
      type: 'TweetPrivateName',
      tweetId: 9007199254740991,
      authorization: 'PRIVATE_TOKEN',
    };
  const report = JSON.stringify(h.FeedDiagnostics.responseShape(value));
  for (const marker of [
    'PERSONAL_KEY',
    'PRIVATE_TEXT',
    'TweetPrivateName',
    '9007199254740991',
    'PRIVATE_TOKEN',
  ])
    assert.equal(report.includes(marker), false);
  assert.ok(report.length < 20000);
});
