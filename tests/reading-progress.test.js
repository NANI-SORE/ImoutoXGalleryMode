const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const source = fs.readFileSync(path.join(__dirname, '..', 'x-gallery-mode.user.js'), 'utf8');

function tweet(id, userId = 'artist', attachments = 1) {
  return {
    id,
    userId,
    text: `Post ${id}`,
    createdAt: new Date('2025-01-02T12:00:00Z'),
    favs: 7,
    liked: true,
    isRetweet: false,
    isReply: false,
    url: `https://x.com/test/status/${id}`,
    media: Array.from({ length: attachments }, (_, i) => ({
      key: `${id}-${i}`,
      index: i + 1,
      kind: 'photo',
      w: 100,
      h: 100,
      base: `https://pbs.twimg.com/media/${id}-${i}`,
      ext: 'jpg',
    })),
  };
}
function node() {
  return {
    hidden: false,
    dataset: {},
    children: [],
    textContent: '',
    style: {
      setProperty(k, v) {
        this[k] = v;
      },
    },
    classList: { add() {}, remove() {}, toggle() {} },
    append(...nodes) {
      this.children.push(...nodes);
    },
    remove() {},
    querySelector: () => ({ focus() {} }),
    scrollIntoView() {},
  };
}
function harness(pages = [], db = new Map(), userId = 'artist', viewerId = '100') {
  const calls = [],
    writes = [],
    notices = [],
    timers = new Map();
  const clock = { now: 1000 },
    failure = { storage: false };
  let nextTimer = 0;
  const settings = {
    sort: 'recent',
    source: 'originals',
    columns: 2,
    layout: 'rows',
    multiMedia: 'all',
    showVideos: true,
    hideDuplicates: false,
    replies: 'all',
    groupByMonth: false,
  };
  const storage = {
    get: (key, fallback) => (db.has(key) ? JSON.parse(JSON.stringify(db.get(key))) : fallback),
    set(key, value) {
      if (failure.storage) return false;
      db.set(key, JSON.parse(JSON.stringify(value)));
      writes.push(key);
      return true;
    },
  };
  class ClockDate extends Date {
    static now() {
      return clock.now;
    }
  }
  const document = {
    cookie: viewerId ? `twid=u%3D${viewerId}; ct0=synthetic-${viewerId}` : '',
    visibilityState: 'visible',
    createDocumentFragment: node,
    documentElement: node(),
    addEventListener() {},
    removeEventListener() {},
  };
  const ctx = vm.createContext({
    PostTranslations: { cancel() {} },
    settings,
    storage,
    Date: ClockDate,
    document,
    URL,
    window: { removeEventListener() {} },
    location: { hash: '', href: 'https://x.com/artist' },
    setTimeout(fn) {
      const id = ++nextTimer;
      timers.set(id, fn);
      return id;
    },
    clearTimeout: id => timers.delete(id),
    clearInterval() {},
    debounce: fn => fn,
    saveSettings() {},
    MAX_EMPTY_PAGES: 6,
    GRID_GAP: 10,
    COMPACT_BELOW: 150,
    NARROW_BELOW: 235,
    TINY_BELOW: 110,
    META_HEIGHT: 36,
    META_HEIGHT_COMPACT: 28,
    ROW_MAX_RATIO: 1.5,
    clamp: (n, min, max) => Math.max(min, Math.min(max, n)),
    T: { page: 'Page', resumed: 'Resumed', progressFailed: 'Save failed' },
    showLikeNotice: (...args) => notices.push(args),
    ApiStatus: {},
    fetchTimelinePage: async (...args) => {
      calls.push(args);
      assert.ok(pages.length, 'Unexpected timeline request');
      const next = pages.shift();
      if (next instanceof Error) throw next;
      return next;
    },
  });
  vm.runInContext(
    source.slice(source.indexOf('  const ViewerSession ='), source.indexOf('  const settings =')) +
      source.slice(
        source.indexOf('  function postOutlineContours('),
        source.indexOf('  const gallery = new Gallery();'),
      ) +
      '\nglobalThis.Gallery = Gallery; globalThis.ReadingProgress = ReadingProgress; globalThis.ViewerSession = ViewerSession;',
    ctx,
  );
  const g = new ctx.Gallery();
  g.isOpen = true;
  g.user = { id: userId };
  g.screenName = userId;
  g.progressEnabled = true;
  g.progressTouchedAt = clock.now;
  g.root = Object.assign(node(), {
    scrollTop: 0,
    clientHeight: 800,
    scrollTo({ top }) {
      this.scrollTop = top;
    },
  });
  g.grid = Object.assign(node(), { clientWidth: 610 });
  g.status = node();
  g.progressLabel = node();
  g.resetProgressBtn = node();
  g.navigationViewport = { height: 800, header: 53, gridTop: 63, bottom: 80 };
  g.renderItem = item => {
    item.el = node();
    item.img = { src: 'thumbnail.jpg' };
    item.nav = [];
    return item.el;
  };
  for (const name of [
    'ensureVariant',
    'renderPostOutlines',
    'renderHeading',
    'renderDupButton',
    'renderRepliesButton',
    'renderSourceButton',
    'renderSortButton',
    'renderVideoButton',
    'renderMultiButton',
    'renderGroupButton',
  ])
    g[name] = () => {};
  g.setStatus = (state, payload) => {
    g.status.dataset.state = state;
    g.status.payload = payload;
  };
  g.showError = error => {
    g.error = error;
    g.setStatus('error');
  };
  g.openLightbox = item => {
    g.lightboxIndex = g.visibleItems().indexOf(item);
    g.syncGridToViewer(item);
    g.scheduleReadingSave();
  };
  g.setLightboxLoading = g.stopVideo = () => {};
  function flush() {
    for (const [id, fn] of [...timers]) {
      timers.delete(id);
      fn();
    }
  }
  return {
    g,
    ctx,
    db,
    settings,
    calls,
    writes,
    notices,
    timers,
    clock,
    failure,
    flush,
    store: ctx.ReadingProgress,
  };
}

test('profile pagination continues beyond one thousand cards with fresh cursors', async () => {
  const pages = Array.from({ length: 55 }, (_, page) => ({
    tweets: Array.from({ length: 20 }, (_, index) => tweet(String(page * 20 + index))),
    cursor: page === 54 ? null : `after-${page + 1}`,
  }));
  const h = harness(pages);
  for (let page = 0; page < 55; page++) {
    await h.g.loadMore();
    assert.equal(h.g.items.length, (page + 1) * 20);
    assert.equal(h.g.ended, page === 54);
    assert.equal(h.g.paused, false);
  }
  assert.equal(h.calls.length, 55);
  assert.equal(h.calls[50][3], 'after-50', 'the request after card 1000 uses the next cursor');
  assert.equal(h.g.visibleItems().length, 1100);
});

test('restores only the viewed page, not earlier or prefetched pages, and continues from that page cursor', async () => {
  const h = harness([
    { tweets: [tweet('p1a'), tweet('p1b')], cursor: 'after-1' },
    { tweets: [tweet('p2a'), tweet('p2b')], cursor: 'after-2' },
    { tweets: [tweet('p3a'), tweet('p3b')], cursor: 'after-3' },
  ]);
  await h.g.loadMore();
  await h.g.loadMore();
  h.g.selectGridItem(h.g.items[2], { scroll: true });
  await h.g.loadMore(); // prefetch must not move the checkpoint past page 2
  h.flush();
  const saved = h.db.get(h.store.key('artist'));
  assert.equal(saved.page.number, 2);
  assert.equal(saved.page.inputCursor, 'after-1');
  assert.equal(saved.page.nextCursor, 'after-2');
  assert.deepEqual(
    saved.page.tweets.map(t => t.id),
    ['p2a', 'p2b'],
  );
  assert.equal(saved.position.itemId, 'p2a:p2a-0');
  const resumed = harness([{ tweets: [tweet('p3a')], cursor: null }], h.db);
  resumed.settings.sort = 'popular';
  resumed.settings.source = 'auto';
  assert.equal(resumed.g.restoreReadingProgress(), true);
  assert.equal(resumed.calls.length, 0, 'resume must not fetch any old timeline pages');
  assert.deepEqual(
    Array.from(resumed.g.items, it => it.tweet.id),
    ['p2a', 'p2b'],
  );
  assert.equal(resumed.g.selectedItem.id, saved.position.itemId);
  assert.equal(resumed.g.items[0].tweet.createdAt.toISOString(), '2025-01-02T12:00:00.000Z');
  assert.equal(resumed.g.items[0].tweet.liked, null, 'a cached like is not current server state');
  assert.equal(resumed.settings.sort, 'recent');
  assert.equal(resumed.settings.source, 'originals');
  assert.equal(resumed.g.progressLabel.textContent, 'Page 2');
  resumed.g.sentinelVisible = true;
  resumed.g.maybeLoad();
  assert.equal(
    resumed.calls.length,
    0,
    'intersection delivery during restore cannot auto-fetch more pages',
  );
  resumed.g.releaseResumePause();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(resumed.calls.length, 1);
  assert.equal(resumed.calls[0][3], 'after-2');
  assert.equal(resumed.g.lastPage.number, 3);
});

test('restores a collapsed attachment and viewer state without serializing DOM or media bytes', async () => {
  const h = harness([{ tweets: [tweet('multi', 'artist', 3)], cursor: 'older' }]);
  h.settings.multiMedia = 'collapse';
  await h.g.loadMore();
  h.g.openLightbox(h.g.items[2]);
  h.flush();
  const saved = h.db.get(h.store.key('artist'));
  assert.equal(saved.position.viewer, true);
  assert.equal(saved.position.itemId, 'multi:multi-2');
  assert.equal(saved.page.tweets[0].media.length, 3);
  assert.equal(JSON.stringify(saved).includes('layoutRect'), false);
  const r = harness([], h.db);
  assert.equal(r.g.restoreReadingProgress(), true);
  assert.equal(r.settings.multiMedia, 'collapse');
  assert.equal(r.g.lightboxIndex, 2);
  assert.equal(r.g.selectedItem.id, 'multi:multi-2');
  assert.deepEqual(
    Array.from(r.g.items, it => it.el.hidden),
    [true, true, false],
  );
  assert.equal(r.calls.length, 0);
});

test('manual scrolling saves the page near the viewport when the old selection is off screen', async () => {
  const h = harness(
    Array.from({ length: 5 }, (_, n) => ({
      tweets: [tweet(`p${n}a`), tweet(`p${n}b`)],
      cursor: `c${n}`,
    })),
  );
  for (let i = 0; i < 5; i++) await h.g.loadMore();
  h.g.selectGridItem(h.g.items[0]);
  h.g.root.scrollTop = h.g.items[6].layoutRect.y;
  h.g.scheduleReadingSave();
  h.flush();
  assert.equal(h.db.get(h.store.key('artist')).page.number, 4);
});

test('checkpoints are isolated by artist and a handle rename still restores the same artist', async () => {
  const db = new Map();
  for (const artist of ['a', 'b']) {
    const h = harness(
      [{ tweets: [tweet(`${artist}-post`, artist)], cursor: `next-${artist}` }],
      db,
      artist,
    );
    await h.g.loadMore();
    h.g.screenName = `${artist}-old-name`;
    h.flush();
  }
  const r = harness([], db, 'a');
  r.g.screenName = 'new-handle';
  assert.equal(r.g.restoreReadingProgress(), true);
  assert.equal(r.g.items[0].tweet.id, 'a-post');
  assert.equal(r.store.load('b').page.tweets[0].id, 'b-post');
});

test("a different signed-in viewer cannot restore another viewer's saved posts", async () => {
  const first = harness([{ tweets: [tweet('private-a')], cursor: 'next-a' }]);
  await first.g.loadMore();
  first.flush();
  const second = harness([], first.db, 'artist', '200');
  assert.equal(second.g.restoreReadingProgress(), false);
  assert.equal(second.g.items.length, 0);
  assert.equal(harness([], first.db).g.restoreReadingProgress(), true);
});

test('missing viewer identity disables checkpoint reads and writes', async () => {
  const h = harness([{ tweets: [tweet('guest')], cursor: null }], new Map(), 'artist', '');
  await h.g.loadMore();
  h.flush();
  assert.equal(h.db.size, 0);
  assert.equal(h.store.load('artist'), null);
});

test('malformed identity or a missing session cookie cannot select a checkpoint namespace', () => {
  const h = harness();
  for (const cookie of ['twid=u%3D100', 'twid=%ZZ; ct0=test', 'twid=unexpected; ct0=test']) {
    h.ctx.document.cookie = cookie;
    assert.equal(h.store.key('artist'), null);
    assert.equal(h.store.load('artist'), null);
  }
  h.ctx.document.cookie = 'twid=u%3D100; ct0=test';
  h.ctx.location.href = 'https://x.com/artist?actAsUserId=invalid';
  assert.equal(h.store.key('artist'), null);
});

test("a session change cannot save an old gallery into the new viewer's checkpoint", async () => {
  const h = harness([{ tweets: [tweet('private-a')], cursor: null }]);
  await h.g.loadMore();
  h.ctx.document.cookie = 'twid=u%3D200; ct0=synthetic-200';
  h.flush();
  assert.equal(h.db.size, 0);
});

test('delegated viewers have separate checkpoints and unowned legacy records are ignored', async () => {
  const h = harness([{ tweets: [tweet('delegated')], cursor: null }]);
  h.ctx.location.href = 'https://x.com/artist?actAsUserId=300';
  h.g.viewerSession = h.ctx.ViewerSession.current();
  await h.g.loadMore();
  h.flush();
  const other = harness([], h.db);
  assert.equal(other.g.restoreReadingProgress(), false);
  const delegated = harness([], h.db);
  delegated.ctx.location.href = 'https://x.com/artist?actAsUserId=300';
  delegated.g.viewerSession = delegated.ctx.ViewerSession.current();
  assert.equal(delegated.g.restoreReadingProgress(), true);
  h.db.set('xg.reading.v1.artist', {
    version: 1,
    userId: 'artist',
    page: {
      number: 1,
      source: 'originals',
      sourceChoice: 'originals',
      sort: 'recent',
      inputCursor: null,
      nextCursor: null,
      tweets: [tweet('legacy-private')],
    },
  });
  assert.equal(other.g.restoreReadingProgress(), false);
});

test('viewer changes close visible content and reject late timeline responses', async () => {
  let resolve;
  const pending = new Promise(done => {
    resolve = done;
  });
  const h = harness([{ tweets: [tweet('visible-a')], cursor: 'next-a' }, pending]);
  await h.g.loadMore();
  const loading = h.g.loadMore();
  h.ctx.document.cookie = 'twid=u%3D200; ct0=synthetic-200';
  assert.equal(h.g.checkViewer(), false);
  assert.equal(h.g.isOpen, false);
  assert.equal(h.g.root, null);
  assert.equal(h.g.items.length, 0);
  resolve({ tweets: [tweet('late-a')], cursor: null });
  await loading;
  assert.equal(h.g.items.length, 0);
  assert.equal(h.db.size, 0);
});

test('a click after switching viewers closes the old gallery before its action runs', async () => {
  const h = harness([{ tweets: [tweet('private-a')], cursor: null }]);
  await h.g.loadMore();
  h.ctx.document.cookie = '';
  let prevented = false,
    stopped = false;
  h.g.onViewerInput({
    preventDefault() {
      prevented = true;
    },
    stopImmediatePropagation() {
      stopped = true;
    },
  });
  assert.equal(prevented, true);
  assert.equal(stopped, true);
  assert.equal(h.g.isOpen, false);
  assert.equal(h.db.size, 0);
});

test('only stable viewer IDs are persisted and credential rotation preserves owned progress', async () => {
  const h = harness([{ tweets: [tweet('saved')], cursor: null }]);
  await h.g.loadMore();
  h.flush();
  assert.doesNotMatch(JSON.stringify([...h.db]), /synthetic-100|twid|ct0/);
  const restored = harness([], h.db);
  restored.ctx.document.cookie = 'twid=u%3D100; ct0=replaced-synthetic-token';
  restored.g.viewerSession = restored.ctx.ViewerSession.current();
  assert.equal(restored.g.restoreReadingProgress(), true);
});

test('Start from beginning clears only this artist, requests cursor null, and defeats an idle older tab save', async () => {
  const h = harness([
    { tweets: [tweet('old')], cursor: 'deep' },
    { tweets: [tweet('first')], cursor: 'next' },
  ]);
  await h.g.loadMore();
  h.flush();
  const older = h.db.get(h.store.key('artist'));
  h.db.set(h.store.key('other'), { keep: true });
  h.clock.now = 2000;
  h.g.startFromBeginning();
  assert.equal(h.store.load('artist'), null);
  assert.equal(h.store.save('artist', older), true);
  assert.equal(
    h.store.load('artist'),
    null,
    'an idle old tab must not resurrect the cleared position',
  );
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(h.calls.at(-1)[3], null);
  assert.deepEqual(
    Array.from(h.g.items, it => it.tweet.id),
    ['first'],
  );
  assert.equal(h.g.lastPage.number, 1);
  assert.deepEqual(h.db.get(h.store.key('other')), { keep: true });
});

test('rapid navigation coalesces disk writes; pagehide and visibility loss flush the latest position', async () => {
  const h = harness([{ tweets: [tweet('a'), tweet('b')], cursor: 'next' }]);
  await h.g.loadMore();
  for (let i = 0; i < 100; i++) {
    h.clock.now++;
    h.g.selectGridItem(h.g.items[i % 2]);
  }
  assert.equal(h.writes.length, 0);
  assert.equal(h.timers.size, 1);
  h.g.onPageHide();
  assert.equal(h.writes.length, 1);
  assert.equal(h.timers.size, 0);
  assert.equal(h.store.load('artist').position.itemId, 'b:b-0');
  h.clock.now++;
  h.g.selectGridItem(h.g.items[0]);
  h.ctx.document.visibilityState = 'hidden';
  h.g.onVisibilityChange();
  assert.equal(h.store.load('artist').position.itemId, 'a:a-0');
  h.g.close();
  assert.equal(h.timers.size, 0);
});

test('a newer tab checkpoint wins over an old tab that merely closes', async () => {
  const h = harness([{ tweets: [tweet('a'), tweet('b')], cursor: 'next' }]);
  await h.g.loadMore();
  h.flush();
  const other = harness([], h.db);
  other.g.restoreReadingProgress();
  other.clock.now = 4000;
  other.g.selectGridItem(other.g.items[1]);
  other.flush();
  h.g.saveReadingProgress();
  assert.equal(h.store.load('artist').position.itemId, 'b:b-0');
});

test('continuation failure preserves the restored page and checkpoint instead of restarting from the top', async () => {
  const h = harness([{ tweets: [tweet('deep')], cursor: 'saved-cursor' }]);
  await h.g.loadMore();
  h.flush();
  const r = harness([new Error('Expired or rate-limited cursor')], h.db);
  r.g.restoreReadingProgress();
  await r.g.loadMore();
  assert.equal(r.calls[0][3], 'saved-cursor');
  assert.equal(r.calls.length, 1);
  assert.equal(r.g.status.dataset.state, 'error');
  assert.equal(r.g.items[0].tweet.id, 'deep');
  assert.equal(r.store.load('artist').page.nextCursor, 'saved-cursor');
});

test('invalid snapshots are ignored, and storage failure is reported once without losing the in-memory page', async () => {
  const h = harness([{ tweets: [tweet('a')], cursor: null }]);
  h.db.set(h.store.key('artist'), { version: 1, userId: 'artist', page: { tweets: [] } });
  assert.equal(h.g.restoreReadingProgress(), false);
  await h.g.loadMore();
  h.failure.storage = true;
  h.flush();
  h.g.saveReadingProgress();
  assert.equal(h.notices.filter(([text]) => text === 'Save failed').length, 1);
  assert.equal(h.g.items.length, 1);
  h.failure.storage = false;
  h.g.saveReadingProgress();
  assert.equal(h.store.load('artist').page.tweets[0].id, 'a');
});

test('artist feed text/repost checkpoints are separate from media checkpoints and reset independently', () => {
  const h = harness(),
    base = { version: 1, userId: 'artist', updatedAt: 1000, position: {}, filters: {} };
  const media = {
    ...base,
    page: {
      number: 8,
      source: 'media',
      sourceChoice: 'media',
      sort: 'recent',
      inputCursor: 'media-old',
      nextCursor: 'media-next',
      tweets: [tweet('media')],
    },
  };
  const repost = {
    ...tweet('original', 'other'),
    repostedBy: { id: 'artist', screenName: 'artist' },
    repostId: 'wrapper',
  };
  const feed = {
    ...base,
    page: {
      number: 3,
      source: 'feed',
      sourceChoice: 'feed',
      sort: 'recent',
      inputCursor: 'feed-old',
      nextCursor: 'feed-next',
      tweets: [tweet('text', 'artist', 0), repost],
    },
  };
  assert.equal(h.store.save('artist', media), true);
  assert.equal(h.store.save('artist', feed), true);
  assert.equal(h.store.load('artist').page.number, 8);
  const loaded = h.store.load('artist', 'feed');
  assert.equal(loaded.page.number, 3);
  assert.equal(loaded.page.tweets[0].media.length, 0);
  assert.equal(loaded.page.tweets[1].id, 'original');
  assert.equal(loaded.page.tweets[1].liked, null);
  h.settings.source = 'feed';
  h.g.layout = () => {};
  assert.equal(h.g.restoreReadingProgress(), true);
  assert.equal(h.g.cursor, 'feed-next');
  assert.equal(h.calls.length, 0);
  assert.deepEqual(
    Array.from(h.g.items, x => x.tweet.id),
    ['text', 'original'],
  );
  h.store.clear('artist', 'feed');
  assert.equal(h.store.load('artist', 'feed'), null);
  assert.equal(h.store.load('artist').page.number, 8);
});

test('restoring an artist feed page with a repeated cursor still allows continuation', () => {
  const h = harness();
  h.settings.source = 'feed';
  h.g.layout = () => {};
  h.store.save('artist', {
    version: 1,
    userId: 'artist',
    updatedAt: 1000,
    position: {},
    filters: {},
    page: {
      number: 12,
      source: 'feed',
      sourceChoice: 'feed',
      sort: 'recent',
      inputCursor: 'same',
      nextCursor: 'same',
      tweets: [tweet('saved')],
    },
  });
  assert.equal(h.g.restoreReadingProgress(), true);
  assert.equal(h.g.items.length, 1);
  assert.equal(h.g.cursor, 'same');
  assert.equal(h.g.ended, false);
  assert.equal(h.g.paused, true);
  assert.equal(h.g.status.dataset.state, 'more');
  assert.equal(h.calls.length, 0);
});
