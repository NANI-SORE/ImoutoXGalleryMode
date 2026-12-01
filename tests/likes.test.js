const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { test } = require('node:test');
const source = fs.readFileSync(
  require('node:path').join(__dirname, '..', 'x-gallery-mode.user.js'),
  'utf8',
);
function section(start, end) {
  const a = source.indexOf(start);
  const b = source.indexOf(end, a);
  assert.ok(a >= 0 && b > a);
  return source.slice(a, b);
}
const tick = () => new Promise(resolve => setImmediate(resolve));
const deferred = () => {
  let resolve, reject;
  const promise = new Promise((a, b) => {
    resolve = a;
    reject = b;
  });
  return { promise, resolve, reject };
};

// Authored parser inputs use synthetic IDs and the syntax that discovery accepts.
const queryBundle =
  'params:{id:`synthetic-read`,metadata:{},name:`TweetResultByRestId`,providedVariables:{__relay_internal__pv__loggedin:yes,__relay_internal__pv__optional:no}}';
const transactionBundle =
  'function wrap(enabled){return async function(request,next){const headers=new Headers(request.headers);headers.set(`x-client-transaction-id`,`synthetic`);return next({...request,headers})}}var ready;function initialize(){return ready=true}export{wrap as middleware,initialize as initialize};';
const transactionUrl = 'https://abs.twimg.com/x-web/x-web/assets/synthetic-transaction.js';

class Button {
  constructor() {
    this.dataset = {};
    this.attrs = {};
    this.listeners = {};
    this.classes = new Set();
    this.innerHTML = '';
    this.title = '';
    this.disabled = false;
    this.isConnected = true;
    this.classList = {
      contains: n => this.classes.has(n),
      toggle: (n, on) => (on ? this.classes.add(n) : this.classes.delete(n)),
    };
  }
  setAttribute(k, v) {
    this.attrs[k] = v;
  }
  getAttribute(k) {
    return this.attrs[k] ?? null;
  }
  removeAttribute(k) {
    delete this.attrs[k];
  }
  addEventListener(k, fn) {
    this.listeners[k] = fn;
  }
  remove() {
    this.removed = true;
  }
  dispatch(k) {
    this.listeners[k]?.({ preventDefault() {}, stopPropagation() {} });
  }
}
function harness({ toasts = false } = {}) {
  const buttons = [],
    calls = [],
    requests = [],
    notices = [];
  const root = { querySelector: () => notices.find(n => !n.removed), append: n => notices.push(n) };
  let now = 1_000_000;
  const timers = new Map();
  let timerId = 0;
  class Clock extends Date {
    static now() {
      return now;
    }
  }
  const ctx = vm.createContext({
    console,
    URL,
    URLSearchParams,
    AbortSignal,
    Date: Clock,
    location: { href: 'https://x.com/home' },
    setTimeout(fn, ms) {
      const id = ++timerId;
      timers.set(id, { fn, at: now + ms });
      return id;
    },
    clearTimeout(id) {
      timers.delete(id);
    },
    T: new Proxy({}, { get: (_, k) => k }),
    csrfToken: () => 'fake-test-csrf',
    XWebApi: { active: () => false },
    TIMELINE_FEATURES: {},
    LIKE_CACHE_MS: 120_000,
    formatCount: String,
    ICONS: { heart: 'outline', heartFilled: 'filled' },
    document: {
      activeElement: null,
      cookie: 'twid=u%3D100; ct0=fake-test-csrf',
      scripts: [],
      querySelectorAll(selector) {
        const id = selector.match(/data-tweet-id="(.*?)"/)[1];
        return buttons.filter(b => b.isConnected && b.dataset.tweetId === id);
      },
      getElementById() {
        return toasts ? root : null;
      },
    },
    el() {
      const b = new Button();
      buttons.push(b);
      return b;
    },
    gql: async (...args) => {
      calls.push(args);
      assert.ok(requests.length, 'Unexpected API call');
      const r = requests.shift();
      if (r instanceof Error) throw r;
      return await r;
    },
  });
  vm.runInContext(
    section('  const ViewerSession =', '  // One page per viewer') +
      section('  class ApiError', '  const ApiStatus') +
      section(
        '  const LIKE_CACHE_MS',
        '  /* ═══════════════════════════════════════════════════════════════════════\n     Image URLs',
      ) +
      '\nglobalThis.api={PostLikes,createLikeButton,fetchLikeState,setLikeState};',
    ctx,
  );
  async function advance(ms) {
    now += ms;
    for (const [id, t] of timers)
      if (t.at <= now) {
        timers.delete(id);
        t.fn();
      }
    await tick();
  }
  const tweet = (id = '123', liked = null) => ({ id, liked, favs: 10 });
  return { ctx, ...ctx.api, buttons, calls, requests, advance, tweet, timers, notices };
}
function response(id = '123', liked = true, count = 10) {
  return {
    data: {
      tweetResult: { result: { rest_id: id, legacy: { favorited: liked, favorite_count: count } } },
    },
  };
}
const done = liked => ({ data: { [liked ? 'favorite_tweet' : 'unfavorite_tweet']: 'Done' } });

test('timeline liked state paints every card immediately without API calls', () => {
  const h = harness();
  const a = h.createLikeButton(h.tweet('123', true));
  const b = h.createLikeButton(h.tweet('123', true));
  assert.equal(a.attrs['aria-pressed'], 'true');
  assert.equal(b.innerHTML, 'filled<span>10</span>');
  assert.equal(h.calls.length, 0);
});
test('missing liked state stays unknown, never false', () => {
  const h = harness();
  const b = h.createLikeButton(h.tweet());
  assert.equal(b.getAttribute('aria-pressed'), null);
  assert.ok(b.classes.has('xg-like-unknown'));
});

test('switching viewers uses the new timeline state and the intended like action', async () => {
  const h = harness();
  h.PostLikes.get(h.tweet('123', true));
  h.ctx.document.cookie = 'twid=u%3D200; ct0=second-test-csrf';
  const state = h.PostLikes.get(h.tweet('123', false));
  assert.equal(state.liked, false);
  h.requests.push(done(true));
  await h.PostLikes.toggle(state);
  assert.equal(h.calls[0][0], 'FavoriteTweet');
});

test('old controls cannot send writes after logout or a delegated-viewer change', async () => {
  for (const change of [
    h => {
      h.ctx.document.cookie = '';
    },
    h => {
      h.ctx.location.href += '?actAsUserId=300';
    },
  ]) {
    const h = harness();
    const state = h.PostLikes.get(h.tweet('123', false));
    change(h);
    await h.PostLikes.toggle(state);
    assert.equal(h.calls.length, 0);
  }
});

test('an old lookup cannot update new-viewer controls or dispatch a waiting mutation', async () => {
  const h = harness();
  const pending = deferred();
  const old = h.PostLikes.get(h.tweet());
  h.requests.push(pending.promise);
  const action = h.PostLikes.toggle(old);
  await tick();
  h.ctx.document.cookie = 'twid=u%3D200; ct0=second-test-csrf';
  const current = h.PostLikes.get(h.tweet('123', false));
  pending.resolve(response('123', true));
  await action;
  assert.equal(h.calls.length, 1);
  assert.equal(current.liked, false);
});

test('an old mutation completion cannot affect new-viewer state or show a success notice', async () => {
  const h = harness({ toasts: true });
  const pending = deferred();
  h.requests.push(pending.promise);
  const action = h.PostLikes.toggle(h.PostLikes.get(h.tweet('123', false)));
  await tick();
  h.ctx.document.cookie = 'twid=u%3D200; ct0=second-test-csrf';
  const current = h.PostLikes.get(h.tweet('123', false));
  pending.resolve(done(true));
  await action;
  assert.equal(current.liked, false);
  assert.equal(h.notices.length, 0);
});
test('hover debounce cancels short flyovers; focus checks and reuses two-minute cache', async () => {
  const h = harness();
  const b = h.createLikeButton(h.tweet());
  b.dispatch('mouseenter');
  b.dispatch('mouseleave');
  await h.advance(1000);
  assert.equal(h.calls.length, 0);
  h.requests.push(response());
  h.ctx.document.activeElement = b;
  b.dispatch('focus');
  await h.advance(350);
  assert.equal(b.attrs['aria-pressed'], 'true');
  assert.equal(h.calls.length, 1);
  b.dispatch('focus');
  await h.advance(350);
  assert.equal(h.calls.length, 1);
  h.requests.push(response('123', false, 9));
  await h.advance(120001);
  b.dispatch('focus');
  await h.advance(350);
  assert.equal(b.attrs['aria-pressed'], 'false');
  assert.equal(h.calls.length, 2);
});
test('click checks preexisting like and sends unlike, synchronizing all controls', async () => {
  const h = harness();
  const a = h.createLikeButton(h.tweet());
  const b = h.createLikeButton(h.tweet());
  const c = h.createLikeButton(h.tweet());
  h.requests.push(response(), done(false));
  await h.PostLikes.toggle(h.PostLikes.get(h.tweet()));
  assert.deepEqual(
    h.calls.map(x => x[0]),
    ['TweetResultByRestId', 'likeButtonControlUnfavoriteMutation'],
  );
  for (const control of [a, b, c]) {
    assert.equal(control.attrs['aria-pressed'], 'false');
    assert.equal(control.innerHTML, 'outline<span>9</span>');
    assert.equal(control.disabled, false);
  }
  h.requests.push(done(true));
  await h.PostLikes.toggle(h.PostLikes.get(h.tweet()));
  assert.equal(h.calls.at(-1)[0], 'FavoriteTweet');
  assert.equal(h.calls.length, 3);
  assert.equal(a.attrs['aria-pressed'], 'true');
});
test('hover and rapid repeated clicks share one lookup and one mutation', async () => {
  const h = harness();
  const s = h.PostLikes.get(h.tweet());
  const r = deferred();
  h.requests.push(r.promise, done(false));
  const a = h.PostLikes.refresh(s);
  const b = h.PostLikes.toggle(s);
  const c = h.PostLikes.toggle(s);
  await tick();
  assert.equal(h.calls.length, 1);
  r.resolve(response());
  await Promise.all([a, b, c]);
  assert.equal(h.calls.length, 2);
  assert.equal(s.liked, false);
});
test('failed mutation rolls back count and liked state, and forces a later recheck', async () => {
  const h = harness();
  const b = h.createLikeButton(h.tweet('123', false));
  const write = deferred();
  h.requests.push(write.promise);
  const s = h.PostLikes.get(h.tweet());
  const p = h.PostLikes.toggle(s);
  await tick();
  assert.equal(b.attrs['aria-pressed'], 'true');
  assert.equal(s.count, 11);
  write.reject(new Error('offline'));
  await p;
  assert.equal(s.liked, false);
  assert.equal(s.count, 10);
  assert.equal(s.checkedAt, 0);
  assert.match(s.error, /networkError/);
  assert.equal(b.disabled, false);
});
test('unverifiable state prevents writes and ignores quoted posts', async () => {
  const h = harness();
  const s = h.PostLikes.get(h.tweet());
  h.requests.push(response('999', true));
  await h.PostLikes.toggle(s);
  assert.equal(h.calls.length, 1);
  assert.equal(s.liked, null);
  assert.match(s.error, /likeStateFailed/);
});
test('missing state and partial errors cannot be interpreted as successful like', async () => {
  const h = harness();
  const s = h.PostLikes.get(h.tweet());
  const r = response();
  delete r.data.tweetResult.result.legacy.favorited;
  h.requests.push(r);
  await assert.rejects(h.PostLikes.refresh(s), /likeStateFailed/);
  assert.equal(s.liked, null);
  h.requests.push({ data: { favorite_tweet: null } });
  await assert.rejects(h.setLikeState('123', true), /likeFailed/);
});
test('visibility wrapper is parsed correctly', async () => {
  const h = harness();
  const r = response();
  r.data.tweetResult.result = {
    __typename: 'TweetWithVisibilityResults',
    tweet: r.data.tweetResult.result,
  };
  h.requests.push(r);
  assert.equal((await h.fetchLikeState('123')).liked, true);
});
test('rate limits pause lookups across all posts', async () => {
  const h = harness();
  const error = Object.assign(new Error('limited'), { status: 429, retryAt: 1_060_000 });
  h.requests.push(error);
  await assert.rejects(h.PostLikes.refresh(h.PostLikes.get(h.tweet('1'))));
  await assert.rejects(h.PostLikes.refresh(h.PostLikes.get(h.tweet('2'))));
  assert.equal(h.calls.length, 1);
  await h.advance(60_001);
  h.requests.push(response('2', false));
  await h.PostLikes.refresh(h.PostLikes.get(h.tweet('2')));
  assert.equal(h.calls.length, 2);
});
test('mutation rate limit prevents additional writes and never auto-retries', async () => {
  const h = harness();
  const s = h.PostLikes.get(h.tweet());
  h.requests.push(
    response('123', false),
    Object.assign(new Error('limited'), { status: 429, retryAt: 1_060_000 }),
  );
  await h.PostLikes.toggle(s);
  await h.PostLikes.toggle(s);
  assert.equal(h.calls.length, 2);
  assert.equal(s.liked, false);
  assert.equal(s.count, 10);
});
test('cancelled queued hover is skipped; required click still verifies its state', async () => {
  const h = harness();
  const first = deferred();
  h.requests.push(first.promise, response('2', false), done(true));
  const a = h.PostLikes.refresh(h.PostLikes.get(h.tweet('1')));
  let interested = true;
  const s = h.PostLikes.get(h.tweet('2'));
  const b = h.PostLikes.refresh(s, { interested: () => interested });
  const c = h.PostLikes.toggle(s);
  interested = false;
  first.resolve(response('1'));
  await a;
  await tick();
  await h.advance(1500);
  await Promise.all([b, c]);
  assert.deepEqual(
    h.calls.map(x => x[0]),
    ['TweetResultByRestId', 'TweetResultByRestId', 'FavoriteTweet'],
  );
  assert.equal(s.liked, true);
});
test('lookups are serialized and spaced apart', async () => {
  const h = harness();
  h.requests.push(response('1'), response('2'));
  const a = h.PostLikes.refresh(h.PostLikes.get(h.tweet('1')));
  const b = h.PostLikes.refresh(h.PostLikes.get(h.tweet('2')));
  await a;
  await tick();
  assert.equal(h.calls.length, 1);
  await h.advance(1499);
  assert.equal(h.calls.length, 1);
  await h.advance(1);
  await b;
  assert.equal(h.calls.length, 2);
});

function apiHarness(responses, withLikes = false) {
  const calls = [];
  const cache = {
    mainUrl: 'https://abs.twimg.com/responsive-web/client-web/main.test.js',
    ids: { UserByScreenName: 'old' },
  };
  const ctx = vm.createContext({
    URLSearchParams,
    AbortSignal,
    Date,
    URL,
    Headers,
    setTimeout,
    clearTimeout,
    console: { warn() {} },
    location: { origin: 'https://x.com', href: 'https://x.com/' },
    document: {
      cookie: 'twid=u%3D100; ct0=fake',
      scripts: [{ src: cache.mainUrl }],
      querySelectorAll: () => [],
      getElementById: () => null,
    },
    LANG: 'en',
    BEARER: 'public-test-bearer',
    T: { error: 'error', loginRequired: 'login', likeApiMissing: 'missing' },
    QUERY_IDS_KEY: 'ids',
    DEFAULT_QUERY_IDS: { UserByScreenName: 'fallback' },
    LIKE_OPERATIONS: [
      'FavoriteTweet',
      'likeButtonControlUnfavoriteMutation',
      'TweetResultByRestId',
    ],
    storage: { get: () => cache, set() {} },
    fetch: async (url, init) => {
      calls.push({ url, init });
      assert.ok(responses.length);
      return responses.shift();
    },
  });
  vm.runInContext(
    section('  const ViewerSession =', '  // One page per viewer') +
      section('  class ApiError', '  async function fetchUser(') +
      '\nglobalThis.api={gql,QueryIds,XWebApi,inspectXWebBundle,xwebAssetUrl};',
    ctx,
  );
  if (withLikes) {
    ctx.TIMELINE_FEATURES = {};
    ctx.T = { ...ctx.T, likeStateFailed: 'state failed', likeFailed: 'write failed' };
    vm.runInContext(
      section(
        '  const LIKE_CACHE_MS',
        '  /* ═══════════════════════════════════════════════════════════════════════\n     Lightbox zoom',
      ) + '\nglobalThis.api.PostLikes=PostLikes;',
      ctx,
    );
  }
  return { ...ctx.api, calls, ctx };
}

for (const stage of ['discovery', 'signing']) {
  test(`a viewer change during ${stage} cancels a mutation before fetch`, async () => {
    const h = apiHarness([]);
    const pending = deferred();
    const config = { ids: { FavoriteTweet: 'synthetic-like' }, providers: {}, transaction: null };
    h.XWebApi.promise = stage === 'discovery' ? pending.promise : Promise.resolve(config);
    h.XWebApi.transaction = () => (stage === 'signing' ? pending.promise : Promise.resolve(null));
    const request = h.gql('FavoriteTweet', { tweetId: '123' }, null, null, {
      method: 'POST',
      xweb: true,
    });
    await tick();
    h.ctx.document.cookie = 'twid=u%3D200; ct0=second-test-csrf';
    pending.resolve(stage === 'discovery' ? config : 'synthetic-header');
    await assert.rejects(request);
    assert.equal(h.calls.length, 0);
  });
}

test('queued hover reads do not start under a different viewer', async () => {
  const h = harness();
  const pending = deferred();
  h.requests.push(pending.promise);
  const first = h.PostLikes.refresh(h.PostLikes.get(h.tweet('1')));
  const second = h.PostLikes.refresh(h.PostLikes.get(h.tweet('2')));
  await tick();
  h.ctx.document.cookie = 'twid=u%3D200; ct0=second-test-csrf';
  pending.resolve(response('1'));
  await Promise.all([first, second]);
  assert.equal(h.calls.length, 1);
});

test('returning to the same viewer cannot revive a response from an earlier session', async () => {
  const h = harness();
  const pending = deferred();
  h.requests.push(pending.promise);
  const read = h.PostLikes.refresh(h.PostLikes.get(h.tweet()));
  await tick();
  h.ctx.document.cookie = 'twid=u%3D200; ct0=second-test-csrf';
  h.PostLikes.get(h.tweet('123', false));
  h.ctx.document.cookie = 'twid=u%3D100; ct0=new-test-csrf';
  const current = h.PostLikes.get(h.tweet('123', false));
  pending.resolve(response('123', true));
  await read;
  assert.equal(current.liked, false);
  assert.equal(current.checkedAt, 0);
});
function http(status, json, headers = {}) {
  return {
    status,
    ok: status >= 200 && status < 300,
    headers: { get: n => headers[n] || null },
    json: async () => json,
  };
}
test('query resolver upgrades old caches with live mutation operation IDs', async () => {
  const text = ['FavoriteTweet', 'likeButtonControlUnfavoriteMutation', 'TweetResultByRestId']
    .map((n, i) => `queryId:"id${i}",operationName:"${n}"`)
    .join(';');
  const h = apiHarness([{ text: async () => text }]);
  const ids = await h.QueryIds.get();
  assert.equal(ids.FavoriteTweet, 'id0');
  assert.equal(h.calls.length, 1);
});
test('mutations use credentialed JSON POST with CSRF and do not replay on 400', async () => {
  const h = apiHarness([http(400, {})]);
  h.QueryIds.promise = Promise.resolve({ FavoriteTweet: 'test-query' });
  await assert.rejects(
    h.gql('FavoriteTweet', { tweet_id: '123' }, null, null, { method: 'POST', strict: true }),
    /400/,
  );
  assert.equal(h.calls.length, 1);
  const { url, init } = h.calls[0];
  assert.equal(url, 'https://x.com/i/api/graphql/test-query/FavoriteTweet');
  assert.equal(init.method, 'POST');
  assert.equal(init.credentials, 'include');
  assert.equal(init.headers['x-csrf-token'], 'fake');
  assert.deepEqual(JSON.parse(init.body), {
    variables: { tweet_id: '123' },
    queryId: 'test-query',
  });
});
test('partial GraphQL errors and HTTP 200 rate limits are rejected', async () => {
  const h = apiHarness([
    http(200, { data: { favorite_tweet: 'Done' }, errors: [{ message: 'denied' }] }),
    http(200, { errors: [{ code: 88, message: 'limited' }] }),
  ]);
  h.QueryIds.promise = Promise.resolve({ FavoriteTweet: 'test-query' });
  await assert.rejects(
    h.gql('FavoriteTweet', {}, null, null, { method: 'POST', strict: true }),
    /denied/,
  );
  await assert.rejects(
    h.gql('FavoriteTweet', {}, null, null, { method: 'POST', strict: true }),
    e => e.status === 429,
  );
});
test('Retry-After is respected when longer than reset fallback', async () => {
  const h = apiHarness([http(429, {}, { 'retry-after': '600' })]);
  h.QueryIds.promise = Promise.resolve({ FavoriteTweet: 'test-query' });
  const before = Date.now();
  await assert.rejects(
    h.gql('FavoriteTweet', {}, null, null, { method: 'POST', strict: true }),
    e => e.status === 429 && e.retryAt >= before + 600_000,
  );
});

test('like and unlike calls match the current successful browser request bodies', async () => {
  const h = harness();
  h.requests.push(done(true), done(false));
  await h.setLikeState('123', true);
  await h.setLikeState('123', false);
  assert.deepEqual(
    h.calls.map(c => c[0]),
    ['FavoriteTweet', 'likeButtonControlUnfavoriteMutation'],
  );
  for (const c of h.calls) {
    assert.deepEqual(JSON.parse(JSON.stringify(c[1])), { tweetId: '123', engagementRequest: null });
    assert.equal(c[4].xweb, true);
    assert.equal(c[4].method, 'POST');
  }
});

test('new frontend reads use restId and parse perspective/counts, including false', async () => {
  const h = harness();
  h.ctx.XWebApi.active = () => true;
  h.requests.push({
    data: {
      tweet_result_by_rest_id: {
        result: {
          rest_id: '123',
          perspective: { favorited: false },
          counts: { favorite_count: 42 },
        },
      },
    },
  });
  const result = await h.fetchLikeState('123');
  assert.equal(result.liked, false);
  assert.equal(result.count, 42);
  assert.deepEqual(JSON.parse(JSON.stringify(h.calls[0][1])), {
    restId: '123',
    withFocalTweet: true,
  });
  assert.equal(h.calls[0][4].xweb, true);
});

test('new frontend visibility wrappers use the focal tweet state', async () => {
  const h = harness();
  h.ctx.XWebApi.active = () => true;
  h.requests.push({
    data: {
      tweet_result_by_rest_id: {
        result: {
          __typename: 'TweetWithVisibilityResults',
          tweet: {
            rest_id: '123',
            perspective: { favorited: true },
            counts: { favorite_count: 50 },
            quoted_status_result: { result: { perspective: { favorited: false } } },
          },
        },
      },
    },
  });
  const result = await h.fetchLikeState('123');
  assert.equal(result.liked, true);
  assert.equal(result.count, 50);
});

test('Relay query discovery reads IDs and provided variables from synthetic source', () => {
  const h = apiHarness([]);
  const r = h.inspectXWebBundle(
    queryBundle,
    'https://abs.twimg.com/x-web/x-web/assets/synthetic-query.js',
  );
  assert.equal(r.ids.TweetResultByRestId, 'synthetic-read');
  assert.equal(Object.keys(r.providers).length, 2);
  assert.equal(r.providers.__relay_internal__pv__loggedin, true);
  assert.equal(r.providers.__relay_internal__pv__optional, false);
});

test('comments retain their required providers when X renames a provider in the post-reading query', async () => {
  const h = apiHarness([]), requests = [];
  h.XWebApi.promise = Promise.resolve({ ids: { TweetDetail: 'existing-comment-query' }, transaction: null,
    providers: { __relay_internal__pv__xclientsfeaturesappviewerisloggedinrelayprovider: true,
      __relay_internal__pv__xclientsfeaturestweetcomponentspostctapostctafetchenabledrelayprovider: false } });
  h.ctx.fetch = async (url, init) => {
    requests.push({ url, init });
    const vars = JSON.parse(new URL(url).searchParams.get('variables'));
    // The verified TweetDetail artifact still requires this name; the current post reader does not.
    return typeof vars.__relay_internal__pv__postctafetchenabledrelayprovider === 'boolean'
      ? http(200, { data: { threaded_conversation_with_injections_v2: { instructions: [] } } })
      : http(422, { errors: [{ message: 'A required provider variable is missing' }] });
  };
  const data = await h.gql('TweetDetail', { focalTweetId: '123', withFocalTweet: true }, null, null, { xweb: true });
  assert.ok(data.data.threaded_conversation_with_injections_v2);
  assert.equal(requests.length, 1);
  const vars = JSON.parse(new URL(requests[0].url).searchParams.get('variables'));
  assert.equal(vars.__relay_internal__pv__postctafetchenabledrelayprovider, false);
  assert.equal(vars.__relay_internal__pv__timelineuserbioautotranslationrelayprovider, false);
  assert.equal(vars.__relay_internal__pv__xclientsfeaturestweetcomponentspostctapostctafetchenabledrelayprovider, undefined);
});

test('Relay discovery pairs each comment query ID with its own provider list', () => {
  const h = apiHarness([]);
  const parsed = h.inspectXWebBundle(queryBundle + ';params:{id:`new-comments`,metadata:{},name:`TweetDetail`,operationKind:`query`,providedVariables:{__relay_internal__pv__commentflag:a}}',
    'https://abs.twimg.com/x-web/x-web/assets/synthetic-query.js');
  assert.equal(parsed.ids.TweetDetail, 'new-comments');
  assert.equal(parsed.commentProviders.__relay_internal__pv__commentflag, false);
  assert.equal(parsed.providers.__relay_internal__pv__commentflag, undefined);
});

test('transaction discovery finds exported middleware without executing synthetic source', () => {
  const h = apiHarness([]);
  const r = h.inspectXWebBundle(transactionBundle, transactionUrl);
  assert.equal(r.transaction.url, transactionUrl);
  assert.equal(r.transaction.middleware, 'middleware');
  assert.equal(r.transaction.initialize, 'initialize');
  assert.equal(h.xwebAssetUrl('https://attacker.example/assets/signer.js'), null);
  assert.equal(
    h.xwebAssetUrl('https://abs.twimg.com.attacker.example/x-web/x-web/assets/signer.js'),
    null,
  );
});

test('modern mutations use api.x.com and generate a fresh transaction header per request', async () => {
  const h = apiHarness([http(200, done(true)), http(200, done(false))]);
  h.XWebApi.promise = Promise.resolve({
    ids: {
      FavoriteTweet: 'gWHQmsY1Atd_XuOoMR2v5A',
      likeButtonControlUnfavoriteMutation: 'jd_5MSDRzKH4MJ3c4BmrqQ',
    },
    providers: {},
    transaction: null,
  });
  const signed = [];
  h.XWebApi.transactionPromise = Promise.resolve(async (path, method) => {
    signed.push({ path: new URL(path).pathname, method });
    return 'fresh-transaction-' + signed.length;
  });
  for (const op of ['FavoriteTweet', 'likeButtonControlUnfavoriteMutation'])
    await h.gql(op, { tweetId: '123', engagementRequest: null }, null, null, {
      method: 'POST',
      strict: true,
      xweb: true,
    });
  assert.equal(h.calls[0].url, 'https://api.x.com/graphql/gWHQmsY1Atd_XuOoMR2v5A/FavoriteTweet');
  assert.equal(
    h.calls[1].url,
    'https://api.x.com/graphql/jd_5MSDRzKH4MJ3c4BmrqQ/likeButtonControlUnfavoriteMutation',
  );
  assert.equal(h.calls[0].init.headers['x-client-transaction-id'], 'fresh-transaction-1');
  assert.equal(h.calls[1].init.headers['x-client-transaction-id'], 'fresh-transaction-2');
  assert.equal(signed[0].path, '/graphql/gWHQmsY1Atd_XuOoMR2v5A/FavoriteTweet');
  assert.equal(signed[0].method, 'POST');
  for (const c of h.calls) {
    assert.equal(c.init.credentials, 'include');
    assert.equal(c.init.mode, 'cors');
    assert.equal(c.init.headers['x-csrf-token'], 'fake');
  }
});

test('modern state read includes provider booleans required by the persisted Relay query', async () => {
  const h = apiHarness([http(200, { data: {} })]);
  h.XWebApi.promise = Promise.resolve({
    ids: { TweetResultByRestId: 'current-read' },
    providers: { __relay_internal__pv__xclientsfeaturesappviewerisloggedinrelayprovider: true },
    transaction: null,
  });
  h.XWebApi.transactionPromise = Promise.resolve(async () => 'fresh-transaction');
  await h.gql('TweetResultByRestId', { restId: '123', withFocalTweet: true }, null, null, {
    xweb: true,
  });
  const url = new URL(h.calls[0].url);
  assert.equal(url.origin, 'https://api.x.com');
  const variables = JSON.parse(url.searchParams.get('variables'));
  assert.equal(variables.restId, '123');
  assert.equal(variables.withFocalTweet, true);
  assert.equal(
    variables.__relay_internal__pv__xclientsfeaturesappviewerisloggedinrelayprovider,
    true,
  );
});

test('new frontend mutation failures invalidate discovery but never replay the write', async () => {
  const h = apiHarness([http(400, {})]);
  h.XWebApi.promise = Promise.resolve({
    ids: { FavoriteTweet: 'current-id' },
    providers: {},
    transaction: null,
  });
  h.XWebApi.transactionPromise = Promise.resolve(async () => 'fresh-transaction');
  await assert.rejects(
    h.gql('FavoriteTweet', { tweetId: '123', engagementRequest: null }, null, null, {
      method: 'POST',
      strict: true,
      xweb: true,
    }),
  );
  assert.equal(h.calls.length, 1);
  assert.equal(h.XWebApi.promise, null);
  assert.equal(h.XWebApi.transactionPromise, null);
});

for (const liked of [false, true])
  test(`known ${liked} state toggles even after hover verification failed`, async () => {
    const h = harness(),
      s = h.PostLikes.get(h.tweet('123', liked));
    h.requests.push({ data: {} });
    await assert.rejects(h.PostLikes.refresh(s), /likeStateFailed/);
    assert.ok(s.retryAt > 0);
    h.requests.push(done(!liked));
    await h.PostLikes.toggle(s);
    assert.equal(h.calls.length, 2);
    assert.equal(h.calls[1][0], liked ? 'likeButtonControlUnfavoriteMutation' : 'FavoriteTweet');
    assert.equal(s.liked, !liked);
    assert.equal(s.error, '');
    assert.equal(s.needsVerification, false);
  });
test('known timeline state needs no preflight read or read rate-limit budget', async () => {
  const h = harness(),
    s = h.PostLikes.get(h.tweet('123', false));
  h.PostLikes.readPausedUntil = 2_000_000;
  h.requests.push(done(true));
  await h.PostLikes.toggle(s);
  assert.deepEqual(
    h.calls.map(c => c[0]),
    ['FavoriteTweet'],
  );
  assert.equal(s.liked, true);
});
for (const failed of [false, true])
  test(`late hover ${failed ? 'failure' : 'result'} cannot block or overwrite a successful click`, async () => {
    const h = harness(),
      s = h.PostLikes.get(h.tweet('123', false)),
      read = deferred();
    h.requests.push(read.promise, done(true));
    const lookup = h.PostLikes.refresh(s);
    await tick();
    await h.PostLikes.toggle(s);
    assert.equal(s.liked, true);
    assert.equal(h.calls.length, 2);
    if (failed) read.reject(new Error('offline'));
    else read.resolve(response('123', false, 10));
    await lookup;
    assert.equal(s.liked, true);
    assert.equal(s.count, 11);
    assert.equal(s.error, '');
    assert.equal(s.retryAt, 0);
  });
test('queued hover skips reading after a known-state click', async () => {
  const h = harness(),
    s = h.PostLikes.get(h.tweet('123', false));
  h.requests.push(done(true));
  const read = h.PostLikes.refresh(s);
  await h.PostLikes.toggle(s);
  await read;
  assert.deepEqual(
    h.calls.map(c => c[0]),
    ['FavoriteTweet'],
  );
  assert.equal(s.liked, true);
});
test('failed write requires verification before another write, despite rollback to known state', async () => {
  const h = harness(),
    s = h.PostLikes.get(h.tweet('123', false));
  h.requests.push(new Error('offline'));
  await h.PostLikes.toggle(s);
  assert.equal(s.needsVerification, true);
  assert.equal(s.liked, false);
  h.requests.push({ data: {} });
  await h.PostLikes.toggle(s);
  assert.deepEqual(
    h.calls.map(c => c[0]),
    ['FavoriteTweet', 'TweetResultByRestId'],
  );
  assert.equal(s.needsVerification, true);
  await h.advance(30_001);
  h.requests.push(response('123', true, 11), done(false));
  await h.PostLikes.toggle(s);
  assert.equal(h.calls.at(-1)[0], 'likeButtonControlUnfavoriteMutation');
  assert.equal(s.liked, false);
  assert.equal(s.needsVerification, false);
});
test('a late hover response cannot clear uncertainty from a failed write', async () => {
  const h = harness(),
    s = h.PostLikes.get(h.tweet('123', false)),
    read = deferred();
  h.requests.push(read.promise, new Error('offline'));
  const lookup = h.PostLikes.refresh(s);
  await tick();
  await h.PostLikes.toggle(s);
  read.resolve(response('123', false));
  await lookup;
  assert.equal(s.needsVerification, true);
  assert.equal(s.checkedAt, 0);
  assert.match(s.error, /networkError/);
});
test('TweetResults outer ID can identify a focal result that omits its own ID', async () => {
  const h = harness();
  h.requests.push({
    data: {
      tweet_result_by_rest_id: {
        rest_id: '123',
        result: { perspective: { favorited: false }, counts: { favorite_count: 4 } },
      },
    },
  });
  const r = await h.fetchLikeState('123');
  assert.equal(r.liked, false);
  assert.equal(r.count, 4);
});

function syntheticTransactionModule(sign) {
  return {
    initialize() {},
    middleware: enabled => async (request, next) => {
      if (!enabled()) return next(request);
      const header = await sign(request.url.pathname, request.method);
      const headers = new Headers(request.headers);
      headers.set('x-client-transaction-id', header);
      return next({ ...request, headers });
    },
  };
}
function configureNativeWrapper(h, sign) {
  const parsed = h.inspectXWebBundle(transactionBundle, transactionUrl);
  const native = syntheticTransactionModule(sign);
  h.XWebApi.promise = Promise.resolve({
    ids: {
      FavoriteTweet: 'like',
      likeButtonControlUnfavoriteMutation: 'unlike',
      TweetResultByRestId: 'read',
    },
    providers: {},
    transaction: parsed.transaction,
  });
  let imports = 0;
  h.XWebApi.importModule = async url => {
    assert.equal(url, parsed.transaction.url);
    imports++;
    return native;
  };
  return () => imports;
}
test('reuses the imported middleware and signs each request with its own path', async () => {
  const h = apiHarness([http(200, done(true)), http(200, done(false))]),
    signed = [];
  const imports = configureNativeWrapper(h, async (path, method) => {
    signed.push({ path, method });
    return 'native-' + signed.length;
  });
  for (const op of ['FavoriteTweet', 'likeButtonControlUnfavoriteMutation'])
    await h.gql(op, { tweetId: '123', engagementRequest: null }, null, null, {
      method: 'POST',
      strict: true,
      xweb: true,
    });
  assert.equal(imports(), 1);
  assert.equal(h.calls.length, 2);
  assert.equal(h.calls[0].init.headers['x-client-transaction-id'], 'native-1');
  assert.equal(h.calls[1].init.headers['x-client-transaction-id'], 'native-2');
  assert.deepEqual(signed, [
    { path: '/graphql/like/FavoriteTweet', method: 'POST' },
    { path: '/graphql/unlike/likeButtonControlUnfavoriteMutation', method: 'POST' },
  ]);
});
for (const method of ['GET', 'POST'])
  test(`a signer DOM error cannot block ${method}`, async () => {
    const h = apiHarness([http(200, method === 'POST' ? done(true) : response())]);
    configureNativeWrapper(h, async () => {
      throw new TypeError("Cannot read properties of undefined (reading 'childNodes')");
    });
    const json = await h.gql(
      method === 'POST' ? 'FavoriteTweet' : 'TweetResultByRestId',
      { tweetId: '123' },
      null,
      null,
      { method, strict: true, xweb: true },
    );
    assert.equal(h.calls.length, 1);
    assert.ok(json.data);
    assert.equal(h.calls[0].init.headers['x-client-transaction-id'], undefined);
  });
test('middleware import failure still sends one authenticated mutation and exposes actual HTTP errors', async () => {
  const h = apiHarness([http(403, { errors: [{ message: 'API denied write' }] })]);
  configureNativeWrapper(h, async () => 'unused');
  h.XWebApi.importModule = async () => {
    throw new Error('CSP import blocked');
  };
  await assert.rejects(
    h.gql('FavoriteTweet', { tweetId: '123' }, null, null, {
      method: 'POST',
      strict: true,
      xweb: true,
    }),
    /API denied write/,
  );
  assert.equal(h.calls.length, 1);
  assert.equal(h.calls[0].init.headers['x-client-transaction-id'], undefined);
  assert.equal(h.calls[0].init.headers['x-csrf-token'], 'fake');
  assert.equal(h.calls[0].init.credentials, 'include');
});
test('absence of a discoverable signing wrapper does not prevent state reads', async () => {
  const h = apiHarness([http(200, response())]);
  h.XWebApi.promise = Promise.resolve({
    ids: { TweetResultByRestId: 'read' },
    providers: {},
    transaction: null,
  });
  await h.gql('TweetResultByRestId', { restId: '123', withFocalTweet: true }, null, null, {
    xweb: true,
    strict: true,
  });
  assert.equal(h.calls.length, 1);
  assert.equal(h.calls[0].init.headers['x-client-transaction-id'], undefined);
});
test('even a failing wrapper cannot stop the request before fetch', async () => {
  const h = apiHarness([http(200, done(true))]);
  configureNativeWrapper(h, async () => 'unused');
  h.XWebApi.importModule = async () => ({
    initialize() {
      throw new Error('initializer failed');
    },
    middleware() {
      throw new Error('unreachable');
    },
  });
  await h.gql('FavoriteTweet', { tweetId: '123' }, null, null, {
    method: 'POST',
    strict: true,
    xweb: true,
  });
  assert.equal(h.calls.length, 1);
});

test('a stalled signer times out before fetch, and its late completion cannot replay the mutation', async () => {
  const h = apiHarness([http(200, done(true))]),
    sign = deferred();
  configureNativeWrapper(h, async () => 'unused');
  h.XWebApi.transactionPromise = Promise.resolve(() => sign.promise);
  h.ctx.setTimeout = (fn, ms) => {
    assert.equal(ms, 4000);
    queueMicrotask(fn);
    return 0;
  };
  await h.gql('FavoriteTweet', { tweetId: '123' }, null, null, {
    method: 'POST',
    strict: true,
    xweb: true,
  });
  assert.equal(h.calls.length, 1);
  assert.equal(h.calls[0].init.headers['x-client-transaction-id'], undefined);
  sign.resolve('late-header');
  await tick();
  assert.equal(h.calls.length, 1);
});
for (const initial of [null, false, true])
  test(`full click path (${initial} state): missing signer DOM still reaches API and synchronizes state`, async () => {
    const h = apiHarness(
      initial === null
        ? [
            http(200, {
              data: {
                tweet_result_by_rest_id: {
                  rest_id: '123',
                  result: {
                    rest_id: '123',
                    perspective: { favorited: true },
                    counts: { favorite_count: 10 },
                  },
                },
              },
            }),
            http(200, done(false)),
          ]
        : [http(200, done(!initial))],
      true,
    );
    h.XWebApi.active = () => true;
    configureNativeWrapper(h, async () => {
      throw new TypeError("Cannot read properties of undefined (reading 'childNodes')");
    });
    const s = h.PostLikes.get({ id: '123', liked: initial, favs: 10 });
    await h.PostLikes.toggle(s);
    assert.equal(s.busy, false);
    assert.equal(s.error, '');
    assert.equal(s.liked, initial === null ? false : !initial);
    assert.equal(s.count, initial === false ? 11 : 9);
    assert.deepEqual(
      h.calls.map(c => c.init.method),
      initial === null ? ['GET', 'POST'] : ['POST'],
    );
    assert.equal(
      h.calls.at(-1).url.split('/').at(-1),
      initial === false ? 'FavoriteTweet' : 'likeButtonControlUnfavoriteMutation',
    );
  });

test('success toast waits for confirmed mutation and disappears after 2.4 seconds', async () => {
  const h = harness({ toasts: true }),
    s = h.PostLikes.get(h.tweet('123', false)),
    write = deferred();
  h.requests.push(write.promise);
  const pending = h.PostLikes.toggle(s);
  await tick();
  assert.equal(s.liked, true);
  assert.equal(h.notices.length, 0);
  write.resolve(done(true));
  await pending;
  assert.equal(h.notices.length, 1);
  assert.equal(h.notices[0].textContent, '✓ likedSuccess');
  assert.ok(h.notices[0].classes.has('xg-like-success'));
  await h.advance(2399);
  assert.equal(h.notices[0].removed, undefined);
  await h.advance(1);
  assert.equal(h.notices[0].removed, true);
  h.requests.push(done(false));
  await h.PostLikes.toggle(s);
  assert.equal(h.notices[1].textContent, '✓ unlikedSuccess');
});
test('hover reads stay quiet and a failed write shows only an error toast', async () => {
  const h = harness({ toasts: true }),
    s = h.PostLikes.get(h.tweet('123', false));
  h.requests.push(response('123', false));
  await h.PostLikes.refresh(s);
  assert.equal(h.notices.length, 0);
  h.requests.push(new Error('offline'));
  await h.PostLikes.toggle(s);
  assert.equal(h.notices.length, 1);
  assert.match(h.notices[0].textContent, /networkError/);
  assert.equal(h.notices[0].classes.has('xg-like-success'), false);
  await h.advance(2400);
  assert.equal(h.notices[0].removed, undefined);
  await h.advance(3600);
  assert.equal(h.notices[0].removed, true);
});
