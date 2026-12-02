const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const source = fs.readFileSync(path.join(__dirname, '..', 'x-gallery-mode.user.js'), 'utf8');
function section(start, end) {
  const from = source.indexOf(start);
  const to = source.indexOf(end, from);
  assert.ok(from >= 0 && to > from);
  return source.slice(from, to);
}

function viewerImage(props = {}) {
  const classes = new Set();
  return {
    classes,
    classList: { add: name => classes.add(name), remove: name => classes.delete(name) },
    removeAttribute(name) {
      delete this[name];
    },
    getAttribute(name) {
      return this[name] || null;
    },
    ...props,
  };
}

// Execute the actual userscript parser and Gallery class without bootstrapping X's DOM.
function harness(pages = [], sort = 'popular', sourceChoice = 'auto') {
  const calls = [];
  const videos = [];
  const nodes = [];
  const images = [];
  const cachedImages = new Set();
  const context = vm.createContext({
    ViewerSession: { current: () => 'test-viewer' },
    settings: { sort, source: sourceChoice },
    MAX_EMPTY_PAGES: 6,
    clearInterval,
    clamp: (n, min, max) => Math.min(max, Math.max(min, n)),
    DEFAULT_SETTINGS: { columns: 4, volume: 0.5 },
    VARIANT_RANK: { small: 0, medium: 1, large: 2, orig: 3 },
    mediaUrl: (m, v) => `${m.base}?format=${m.ext}&name=${v}`,
    Image: class {
      constructor() {
        this.complete = false;
        this.naturalWidth = 0;
        images.push(this);
      }
      set src(value) {
        this._src = value;
        if (cachedImages.has(value)) {
          this.complete = true;
          this.naturalWidth = 100;
        }
      }
      get src() {
        return this._src;
      }
    },
    cachedImages,
    GRID_GAP: Number(source.match(/const GRID_GAP = (\d+);/)[1]),
    COMPACT_BELOW: 140,
    NARROW_BELOW: 100,
    TINY_BELOW: 50,
    META_HEIGHT: 36,
    META_HEIGHT_COMPACT: 28,
    saveSettings() {},
    T: { error: 'Invalid response' },
    normalizeTweet: result => (result?.legacy ? result : null),
    fetchTimelinePage: async (...args) => {
      calls.push(args);
      assert.ok(pages.length, 'Unexpected extra request');
      return context.parseTimeline(pages.shift());
    },
    el: (tag, className) => {
      if (tag !== 'video') {
        const node = {
          tag,
          className,
          hidden: false,
          children: [],
          style: {},
          classList: { add() {}, remove() {}, toggle() {} },
          append(...items) {
            this.children.push(...items);
          },
          remove() {
            this.removed = true;
          },
          addEventListener() {},
          setAttribute() {},
          getBoundingClientRect() {
            return { left: 0, width: 100 };
          },
        };
        nodes.push(node);
        return node;
      }
      const video = {
        playCount: 0,
        pauseCount: 0,
        removed: false,
        addEventListener() {},
        play() {
          this.playCount++;
          return Promise.resolve();
        },
        pause() {
          this.pauseCount++;
        },
        removeAttribute(name) {
          delete this[name];
        },
        load() {},
        remove() {
          this.removed = true;
        },
      };
      videos.push(video);
      return video;
    },
  });
  vm.runInContext(
    section('  class ApiError', '  const QueryIds') +
      section('  function parseTimeline(', '  // Splits a pbs.twimg.com URL') +
      section('  async function photoPng(', '  /* ═') +
      section('  function postOutlineContours(', '  const gallery = new Gallery();') +
      section('  function positionCount(', '  class CommentsViewer {') +
      '\nglobalThis.Gallery = Gallery; globalThis.ApiStatus = ApiStatus;',
    context,
  );
  const gallery = Object.create(context.Gallery.prototype);
  Object.assign(gallery, {
    isOpen: true,
    user: { id: 'u' },
    session: 1,
    viewerSession: 'test-viewer',
    source: null,
    cursor: null,
    loading: false,
    ended: false,
    paused: false,
    emptyPages: 0,
    emptyMediaPages: 0,
    lightboxIndex: -1,
    sentinelVisible: false,
    status: { dataset: {} },
    added: [],
    items: [],
    postIds: new Set(),
    postOutlines: new Map(),
    setStatus(state) {
      this.status.dataset.state = state;
    },
    addTweets(tweets) {
      this.added.push(...tweets);
      this.items.push(...tweets);
      return tweets.length;
    },
    showError(error) {
      this.error = error;
      this.setStatus('error');
    },
  });
  context.document = { createElementNS: (_namespace, tag) => context.el(tag, '') };
  return {
    gallery,
    calls,
    videos,
    nodes,
    images,
    cachedImages,
    parse: context.parseTimeline,
    apiStatus: context.ApiStatus,
    settings: context.settings,
    context,
  };
}

function page(cursor, tweets = []) {
  const entries = tweets.map(result => ({
    content: { itemContent: { tweet_results: { result } } },
  }));
  if (cursor) entries.push({ content: { cursorType: 'Bottom', value: cursor } });
  return {
    data: {
      user: {
        result: {
          timeline: {
            timeline: {
              instructions: [{ type: 'TimelineAddEntries', entries }],
            },
          },
        },
      },
    },
  };
}

test('empty intermediate page keeps the cursor and reaches later posts', async () => {
  const { gallery: g, calls } = harness([page('c1'), page(null, [{ legacy: {}, id: 'later' }])]);
  await g.loadMore();
  assert.equal(g.ended, false);
  assert.equal(g.cursor, 'c1');
  await g.loadMore();
  assert.equal(calls[1][3], 'c1');
  assert.equal(g.added[0].id, 'later');
  assert.equal(g.ended, true);
});

test('first empty media page with a cursor immediately falls back as originally implemented', async () => {
  const { gallery: g, calls } = harness([page('c1'), page(null, [{ legacy: {} }])], 'recent');
  await g.loadMore();
  assert.equal(g.source, 'originals');
  assert.equal(calls.length, 2);
  assert.equal(calls[1][0], 'recent');
  assert.equal(calls[1][1], 'originals');
  assert.equal(calls[1][3], null);
  assert.equal(g.added.length, 1);
});

test('empty first media page without a cursor still falls back to originals', async () => {
  const { gallery: g, calls } = harness([page(null), page(null, [{ legacy: {} }])], 'recent');
  await g.loadMore();
  assert.deepEqual(
    calls.map(args => args[1]),
    ['media', 'originals'],
  );
  assert.equal(g.added.length, 1);
});

test('Most recent with posts keeps using UserMedia across pages', async () => {
  const { gallery: g, calls } = harness(
    [page('media-next', [{ legacy: {}, id: 'first' }]), page(null, [{ legacy: {}, id: 'second' }])],
    'recent',
  );
  await g.loadMore();
  await g.loadMore();
  assert.deepEqual(
    calls.map(args => args[1]),
    ['media', 'media'],
  );
  assert.equal(calls[1][3], 'media-next');
  assert.equal(g.added.length, 2);
});

test('Popular always starts with originals', async () => {
  const { gallery: g, calls } = harness([page('c1'), page(null, [{ legacy: {} }])]);
  await g.loadMore();
  await g.loadMore();
  assert.deepEqual(
    calls.map(args => args[1]),
    ['originals', 'originals'],
  );
  assert.equal(calls[0][0], 'popular');
  assert.equal(g.added.length, 1);
});

test('explicit Media does not fall back on an empty first page', async () => {
  for (const cursor of [null, 'next']) {
    const { gallery: g, calls } = harness([page(cursor)], 'recent', 'media');
    await g.loadMore();
    assert.equal(calls.length, 1);
    assert.equal(calls[0][1], 'media');
    assert.equal(g.source, 'media');
    assert.equal(g.cursor, cursor);
    assert.equal(g.ended, cursor === null);
  }
});

test('explicit Posts uses originals for either sort', async () => {
  for (const sort of ['recent', 'popular']) {
    const { gallery: g, calls } = harness([page(null, [{ legacy: {} }])], sort, 'originals');
    await g.loadMore();
    assert.equal(calls[0][0], sort);
    assert.equal(calls[0][1], 'originals');
  }
});

test('changing source resets pagination and forces chronological order for Media', () => {
  const { gallery: g, settings } = harness([], 'popular', 'originals');
  g.source = 'originals';
  g.cursor = 'old-cursor';
  g.ended = true;
  g.root = { scrollTop: 123 };
  g.grid = { innerHTML: 'old cards', style: {} };
  g.toggleSourceMenu =
    g.renderSourceButton =
    g.toggleMenu =
    g.renderSortButton =
    g.renderHeading =
    g.renderDupButton =
      () => {};
  let loads = 0;
  g.loadMore = () => {
    loads++;
    assert.equal(g.cursor, null);
    assert.equal(g.source, null);
    assert.equal(g.ended, false);
  };
  const session = g.session;
  g.setSource('media');
  assert.equal(settings.source, 'media');
  assert.equal(settings.sort, 'recent');
  assert.equal(g.session, session + 1);
  assert.equal(g.grid.innerHTML, '');
  assert.equal(g.root.scrollTop, 0);
  assert.equal(loads, 1);
  g.setSort('popular');
  assert.equal(settings.sort, 'recent');
  assert.equal(loads, 1);
  g.setSource('originals');
  g.setSort('popular');
  assert.equal(settings.source, 'originals');
  assert.equal(settings.sort, 'popular');
  assert.equal(loads, 3);
});

function mediaItems(postId, dimensions) {
  const media = dimensions.map(([w, h, kind = 'photo'], i) => ({ w, h, kind, index: i + 1 }));
  const tweet = { id: postId, media };
  return media.map((m, i) => ({ id: `${postId}:${i}`, tweet, media: m }));
}

test('vertical heuristic collapses only multi-media posts whose every attachment is tall', () => {
  const { gallery: g, settings } = harness();
  settings.multiMedia = 'vertical';
  const tall = mediaItems('tall', [
    [2327, 4096],
    [2327, 4096],
    [2327, 4096],
  ]);
  const mixed = mediaItems('mixed', [
    [600, 1000],
    [1000, 600],
  ]);
  const square = mediaItems('square', [
    [1000, 1000],
    [1000, 1000],
  ]);
  const single = mediaItems('single', [[600, 1000]]);
  const stacks = g.cardStacks([...tall, ...mixed, ...square, ...single]);
  assert.deepEqual(
    Array.from(stacks, stack => stack.length),
    [3, 1, 1, 1, 1, 1],
  );
  assert.deepEqual(Array.from(stacks[0]), tall);
});

test('all modes preserve every visible attachment, including mixed photos and videos', () => {
  const { gallery: g, settings } = harness();
  const items = [
    ...mediaItems('a', [
      [1000, 600],
      [600, 1000, 'video'],
    ]),
    ...mediaItems('b', [[800, 800]]),
  ];
  for (const [mode, sizes] of [
    ['all', [1, 1, 1]],
    ['collapse', [2, 1]],
  ]) {
    settings.multiMedia = mode;
    const stacks = g.cardStacks(items);
    assert.deepEqual(
      Array.from(stacks, stack => stack.length),
      sizes,
    );
    assert.deepEqual(Array.from(stacks.flat()), items);
  }
});

test('collapsed layout keeps one fixed-size slot and every slide in lightbox order', () => {
  const { gallery: g, settings } = harness();
  Object.assign(settings, { multiMedia: 'collapse', columns: 1, layout: 'masonry' });
  const items = mediaItems('a', [
    [600, 1000],
    [1000, 600, 'video'],
    [800, 800],
  ]);
  const styles = () => ({
    setProperty(key, value) {
      this[key] = value;
    },
  });
  for (const item of items) {
    item.el = { hidden: false, classList: { toggle() {} }, style: styles() };
    item.nav = [{ hidden: true }, { hidden: true }];
  }
  g.items = items;
  g.root = { classList: { toggle() {} } };
  g.grid = { clientWidth: 300, style: {}, append() {} };
  g.cardSelections = new Map();
  g.groupHeaders = new Map();
  g.ensureVariant = () => {};
  g.layout();
  assert.deepEqual(
    items.map(it => it.el.hidden),
    [false, true, true],
  );
  const height = g.grid.style.height;
  assert.deepEqual(Array.from(g.visibleItems()), items);
  g.cardSelections.set('a', items[1].id);
  g.layout();
  assert.deepEqual(
    items.map(it => it.el.hidden),
    [true, false, true],
  );
  assert.equal(g.grid.style.height, height);
  assert.equal(items[1].el.style['--xg-img-h'], '500px');
  assert.deepEqual(Array.from(g.visibleItems()), items);
  settings.showVideos = false;
  g.layout();
  assert.deepEqual(
    items.map(it => it.el.hidden),
    [false, true, true],
  );
  assert.deepEqual(Array.from(g.visibleItems()), [items[0], items[2]]);
  settings.multiMedia = 'all';
  g.layout();
  assert.deepEqual(
    items.map(it => it.el.hidden),
    [false, true, false],
  );
  assert.ok(items[0].nav.every(button => button.hidden));
});

test('switching multi-media mode only relayouts existing media without fetching', () => {
  const { gallery: g, settings, calls } = harness();
  settings.multiMedia = 'all';
  let layouts = 0;
  g.renderMultiButton = () => {};
  g.layout = () => layouts++;
  g.setMultiMedia('collapse');
  assert.equal(settings.multiMedia, 'collapse');
  assert.equal(layouts, 1);
  assert.equal(calls.length, 0);
});

test('empty stretch after collected media retains UserMedia and its cursor', async () => {
  const { gallery: g, calls } = harness(
    [page('first', [{ legacy: {} }]), ...Array.from({ length: 6 }, (_, i) => page(`media-${i}`))],
    'recent',
  );
  for (let i = 0; i < 7; i++) await g.loadMore();
  assert.equal(calls.length, 7);
  assert.equal(g.source, 'media');
  assert.equal(g.cursor, 'media-5');
  assert.equal(g.paused, true);
  assert.equal(g.ended, false);
  g.maybeLoad();
  assert.equal(calls.length, 7, 'Automatic loading must stop while Load more is shown');
});

test('six empty pages with advancing cursors pause without claiming the end', async () => {
  const { gallery: g } = harness(Array.from({ length: 6 }, (_, i) => page(`c${i}`)));
  for (let i = 0; i < 6; i++) await g.loadMore();
  assert.equal(g.ended, false);
  assert.equal(g.paused, true);
  assert.equal(g.status.dataset.state, 'more');
});

test('missing timeline and malformed instructions are errors', () => {
  const { parse } = harness();
  for (const response of [
    null,
    {},
    { data: { user: { result: {} } } },
    { data: { user: { result: { timeline: { timeline: { instructions: {} } } } } } },
  ]) {
    assert.throws(() => parse(response), /Invalid response/);
  }
});

test('partial GraphQL errors are not treated as end of feed or silently skipped', () => {
  const { parse } = harness();
  const response = page('next', [{ legacy: {} }]);
  response.errors = [{ message: 'Temporarily unavailable' }];
  assert.throws(() => parse(response), /Temporarily unavailable/);
});

test('failed page preserves the previous cursor and can be retried', async () => {
  const { gallery: g, calls } = harness([{}, page(null, [{ legacy: {} }])]);
  g.cursor = 'previous';
  await g.loadMore();
  assert.equal(g.status.dataset.state, 'error');
  assert.equal(g.ended, false);
  assert.equal(g.cursor, 'previous');
  await g.loadMore();
  assert.equal(calls[1][3], 'previous');
  assert.equal(g.added.length, 1);
});

test('invalid first media response does not trigger a fallback', async () => {
  const { gallery: g, calls } = harness([{}], 'recent');
  await g.loadMore();
  assert.equal(g.status.dataset.state, 'error');
  assert.equal(calls.length, 1);
  assert.equal(g.source, null);
});

test('valid empty timeline and timeline_v2 remain supported', () => {
  const { parse } = harness();
  assert.equal(parse(page(null)).cursor, null);
  const response = page('next');
  const result = response.data.user.result;
  result.timeline_v2 = result.timeline;
  delete result.timeline;
  assert.equal(parse(response).cursor, 'next');
});

test('video hover resumes after lightbox close and stops on preview cleanup', () => {
  const { gallery: g, videos } = harness();
  g.lightboxIndex = 0;
  g.lb = {
    remove() {},
    querySelector() {
      return null;
    },
  };
  const item = {
    el: { hidden: false },
    img: { src: 'poster.jpg' },
    media: { videoUrl: 'video.mp4' },
  };
  const link = {
    insertBefore() {},
    append(node) {
      this.seek = node;
    },
  };
  g.startPreview(item, link);
  assert.equal(videos.length, 0);
  g.closeLightbox();
  assert.ok(g.lb, 'Lightbox DOM remains cached for reuse');
  g.startPreview(item, link);
  assert.equal(videos.length, 1);
  assert.equal(videos[0].playCount, 1);
  assert.equal(videos[0].muted, true);
  assert.equal(link.seek.className, 'xg-seek');
  assert.equal(link.seek.hidden, true, 'Seek bar shows up only once playback starts');
  g.stopPreview();
  assert.equal(videos[0].pauseCount, 1);
  assert.equal(videos[0].removed, true);
  assert.equal(link.seek.removed, true);
  assert.equal(g.preview, null);
});

test('sound is off by default; the toggle and the volume level apply to a running preview, GIFs stay silent', () => {
  const { gallery: g, videos, settings } = harness();
  g.renderSoundButton = () => {};
  const link = { insertBefore() {}, append() {} };
  const video = {
    el: { hidden: false },
    img: { src: 'poster.jpg' },
    media: { videoUrl: 'video.mp4', kind: 'video' },
  };
  g.startPreview(video, link);
  assert.equal(videos[0].muted, true);
  g.setSound(true);
  assert.equal(settings.sound, true);
  assert.equal(settings.volume, 0.5, 'unmuting without a stored level uses the default');
  assert.equal(videos[0].muted, false);
  assert.equal(videos[0].volume, 0.5);
  g.setVolume(0.3);
  assert.equal(videos[0].volume, 0.3);
  assert.equal(videos[0].muted, false);
  g.setVolume(0);
  assert.equal(settings.sound, false, 'slider at zero mutes');
  assert.equal(videos[0].muted, true);
  g.setVolume(0.8);
  assert.equal(settings.sound, true);
  assert.equal(videos[0].muted, false);
  g.setSound(false);
  assert.equal(videos[0].muted, true);
  assert.equal(settings.volume, 0.8, 'muting keeps the level');
  g.stopPreview();
  settings.sound = true;
  g.startPreview({ ...video, media: { videoUrl: 'loop.mp4', kind: 'gif' } }, link);
  assert.equal(videos[1].muted, true);
  g.startPreview(video, link);
  assert.equal(videos[2].muted, false);
  assert.equal(videos[2].volume, 0.8);
});

test('lightbox paints the cached grid variant first and swaps in the large one when it loads', () => {
  const { gallery: g, images, cachedImages } = harness();
  const spinner = { hidden: true };
  g.lb = {
    querySelector: selector => (selector === '.xg-lb-loader' ? spinner : null),
    remove() {},
  };
  const base = 'https://pbs.twimg.com/media/A';
  const media = { base, ext: 'jpg', kind: 'photo' };
  const item = { media, variant: 'small', img: { currentSrc: `${base}?format=jpg&name=small` } };
  const img = viewerImage({ src: '', complete: true, naturalWidth: 100 });
  g.lightboxIndex = 0;
  g.showLightboxPhoto(item, img);
  assert.equal(
    img.src,
    `${base}?format=jpg&name=small`,
    'the cached grid image is shown immediately',
  );
  assert.equal(images.length, 1);
  assert.equal(images[0].src, `${base}?format=jpg&name=large`);
  assert.equal(spinner.hidden, false, 'spinner while the large variant is pending');
  assert.ok(img.classes.has('xg-lb-placeholder'), 'the cached thumbnail is lightly blurred');
  g.onLightboxImageSettled(img);
  assert.equal(spinner.hidden, false, 'the low-res load event must not hide the spinner');
  images[0].onload();
  assert.equal(img.src, `${base}?format=jpg&name=large`);
  assert.equal(spinner.hidden, true);
  assert.equal(img.classes.has('xg-lb-placeholder'), false, 'full image is sharp');
  // A large variant already in the cache (preloaded neighbour) skips the low-res step and the spinner.
  cachedImages.add('https://pbs.twimg.com/media/C?format=jpg&name=large');
  g.showLightboxPhoto(
    {
      ...item,
      media: { ...media, base: 'https://pbs.twimg.com/media/C' },
      img: { currentSrc: 'https://pbs.twimg.com/media/C?format=jpg&name=small' },
    },
    img,
  );
  assert.equal(img.src, 'https://pbs.twimg.com/media/C?format=jpg&name=large');
  assert.equal(spinner.hidden, true);
  assert.equal(img.classes.has('xg-lb-placeholder'), false, 'already cached full image skips blur');
  // Flipping on before the large variant arrives: the stale load must not overwrite the current photo.
  const other = {
    media: { ...media, base: 'https://pbs.twimg.com/media/B' },
    variant: 'small',
    img: { currentSrc: 'https://pbs.twimg.com/media/B?format=jpg&name=small' },
  };
  g.showLightboxPhoto(item, img);
  g.showLightboxPhoto(other, img);
  images[images.length - 2].onload();
  assert.equal(
    img.src,
    'https://pbs.twimg.com/media/B?format=jpg&name=small',
    'stale load ignored',
  );
  assert.ok(
    img.classes.has('xg-lb-placeholder'),
    'stale completion must not clear the new item blur',
  );
  assert.equal(spinner.hidden, false);
  images[images.length - 1].onload();
  assert.equal(img.src, 'https://pbs.twimg.com/media/B?format=jpg&name=large');
  assert.equal(spinner.hidden, true);
  // A failed large load just drops the spinner and keeps the low-res photo.
  g.showLightboxPhoto(item, img);
  images[images.length - 1].onerror();
  assert.equal(img.src, `${base}?format=jpg&name=small`);
  assert.equal(spinner.hidden, true);
  assert.equal(
    img.classes.has('xg-lb-placeholder'),
    false,
    'a failed upgrade leaves a usable sharp thumbnail',
  );
  // A closed lightbox ignores late loads.
  g.showLightboxPhoto(item, img);
  g.closeLightbox();
  images[images.length - 1].onload();
  assert.equal(img.src, `${base}?format=jpg&name=small`);
  assert.equal(spinner.hidden, true);
  // The grid already holds the large or original variant: use it directly, no extra request.
  g.lightboxIndex = 0;
  const before = images.length;
  g.showLightboxPhoto(
    { ...item, variant: 'orig', img: { currentSrc: `${base}?format=jpg&name=orig` } },
    img,
  );
  assert.equal(img.src, `${base}?format=jpg&name=orig`);
  assert.equal(images.length, before);
  assert.equal(spinner.hidden, true);
});

test('pending grid upgrade cannot disguise the currently displayed thumbnail as full quality', () => {
  const { gallery: g, images } = harness();
  const img = viewerImage({ complete: true, naturalWidth: 100 });
  g.lb = {
    querySelector() {
      return null;
    },
  };
  g.lightboxIndex = 0;
  g.showLightboxPhoto(
    {
      media: { base: 'https://pbs.twimg.com/media/test', ext: 'jpg' },
      variant: 'large',
      img: { currentSrc: 'https://pbs.twimg.com/media/test?format=jpg&name=small' },
    },
    img,
  );
  assert.equal(images.length, 1);
  assert.ok(img.classes.has('xg-lb-placeholder'));
  images[0].onload();
  assert.match(img.src, /name=large/);
  assert.equal(img.classes.has('xg-lb-placeholder'), false);
});

test('video posters stay blurred until ready and stale photo completions cannot dismiss their loading state', () => {
  const { gallery: g, context, images } = harness();
  const img = viewerImage({ complete: true, naturalWidth: 100 }),
    events = {};
  const video = viewerImage({
    readyState: 0,
    play() {
      return Promise.resolve();
    },
    addEventListener(type, fn) {
      events[type] = fn;
    },
  });
  const spinner = { hidden: true };
  const generic = {
    querySelector() {
      return { style: {} };
    },
    prepend() {},
    setAttribute() {},
  };
  g.lb = {
    classList: {
      toggle() {},
      contains() {
        return false;
      },
    },
    querySelector: selector =>
      selector === '.xg-lb-img'
        ? img
        : selector === '.xg-lb-video'
          ? video
          : selector === '.xg-lb-loader'
            ? spinner
            : generic,
  };
  Object.assign(context, {
    testGallery: g,
    testLightbox: g.lb,
    ICONS: {},
    postMarkup: () => '',
    refreshPostExpansion() {},
    commentCountMarkup: () => '',
    createLikeButton: () => ({}),
    formatCount: String,
    formatDate: () => '',
  });
  vm.runInContext(
    '(function(lb){const lbVideo=lb.querySelector(".xg-lb-video");' +
      section(
        "        for (const type of ['canplay', 'playing', 'error'])",
        '        // Mute / volume changes',
      ) +
      '}).call(testGallery,testLightbox);',
    context,
  );
  const photo = {
    tweet: {},
    media: { kind: 'photo', base: 'https://pbs.twimg.com/media/photo', ext: 'jpg' },
    img: { src: 'https://pbs.twimg.com/media/photo?format=jpg&name=small' },
  };
  const movie = {
    tweet: {},
    media: { kind: 'video', videoUrl: 'movie.mp4' },
    img: { currentSrc: 'cached-poster.jpg' },
  };
  g.ordered = [photo, movie];
  g.syncGridToViewer = () => {};
  g.lightboxIndex = 0;
  g.showLightboxPhoto(photo, img);
  g.lightboxIndex = 1;
  g.renderLightbox();
  assert.equal(video.poster, 'cached-poster.jpg');
  assert.ok(video.classes.has('xg-lb-placeholder'));
  images[0].onload();
  g.onLightboxImageSettled(img, { failed: true });
  assert.equal(spinner.hidden, false, 'old photo load/error cannot hide the video spinner');
  events.canplay();
  assert.ok(
    video.classes.has('xg-lb-placeholder'),
    'queued event cannot unblur a new source with no frame',
  );
  video.readyState = 3;
  events.canplay();
  assert.equal(video.classes.has('xg-lb-placeholder'), false);
  assert.equal(spinner.hidden, true);
  events.waiting();
  assert.equal(
    video.classes.has('xg-lb-placeholder'),
    false,
    'later buffering does not blur an already playing video',
  );
  video.classList.add('xg-lb-placeholder');
  video.error = { code: 3 };
  events.error();
  assert.equal(
    video.classes.has('xg-lb-placeholder'),
    false,
    'failed video loading clears the blur too',
  );
});

test('Ctrl+C copies the open photo unless text is selected or the user is typing', () => {
  const { gallery: g, context } = harness();
  let selection = '';
  let copies = 0;
  context.window = { getSelection: () => selection };
  g.copyLightboxPhoto = () => copies++;
  const photo = { media: { kind: 'photo' } };
  g.ordered = [photo, { media: { kind: 'gif' } }, { media: { kind: 'video' } }];

  const pressCopy = (index, options) => {
    let prevented = false;
    g.lightboxIndex = index;
    g.onKeyDown({
      key: 'c',
      code: 'KeyC',
      ctrlKey: true,
      stopPropagation() {},
      preventDefault() {
        prevented = true;
      },
      ...options,
    });
    return prevented;
  };

  assert.equal(
    pressCopy(0, { key: '\u0441' }),
    true,
    'physical key also works in the Russian layout',
  );
  assert.equal(pressCopy(0, { ctrlKey: false, metaKey: true }), true);
  assert.equal(
    pressCopy(0, { repeat: true }),
    true,
    'holding Ctrl+C suppresses native copy without a second write',
  );
  assert.equal(pressCopy(0, { target: { tagName: 'INPUT' } }), false);
  assert.equal(pressCopy(0, { target: { isContentEditable: true } }), false);
  assert.equal(pressCopy(1), false);
  assert.equal(pressCopy(2), false);
  assert.equal(pressCopy(-1), false);
  selection = 'Post text';
  assert.equal(pressCopy(0), false);
  assert.equal(copies, 2);
});

test('copy writes the full-size photo as a PNG and reports clipboard failure', async () => {
  const { gallery: g, context } = harness();
  const image = { naturalWidth: 3000, naturalHeight: 4000, async decode() {} };
  const png = new Blob([], { type: 'image/png' });
  const canvas = {
    getContext: () => ({
      drawImage(loadedImage, x, y) {
        assert.equal(loadedImage, image);
        assert.deepEqual([x, y], [0, 0]);
      },
    }),
    toBlob(callback, type) {
      assert.equal(type, 'image/png');
      callback(png);
    },
  };
  const label = {};
  const classes = new Set();
  const button = {
    classList: {
      contains: cls => classes.has(cls),
      add: cls => classes.add(cls),
      remove: cls => classes.delete(cls),
    },
    querySelector: () => label,
  };
  g.ordered = [{ media: { kind: 'photo', base: 'https://pbs.twimg.com/media/A', ext: 'jpg' } }];
  g.lightboxIndex = 0;
  g.lb = { querySelector: () => button };
  const writes = [];
  Object.assign(context, {
    Image: function () {
      return image;
    },
    el: () => canvas,
    clearTimeout() {},
    setTimeout() {},
    T: { copying: 'Copying', copied: 'Copied', copyFailed: 'Failed' },
    showLikeNotice() {},
    ClipboardItem: function (data) {
      this.data = data;
    },
    navigator: {
      clipboard: {
        async write([item]) {
          writes.push(item.data['image/png']);
          await writes.at(-1);
        },
      },
    },
  });

  const copying = g.copyLightboxPhoto();
  assert.equal(writes.length, 1, 'clipboard write starts synchronously from the user action');
  await g.copyLightboxPhoto();
  assert.equal(writes.length, 1, 'a pending write is not requeued');
  await copying;
  assert.equal(image.crossOrigin, 'anonymous');
  assert.equal(image.src, 'https://pbs.twimg.com/media/A?format=jpg&name=orig');
  assert.deepEqual([canvas.width, canvas.height], [3000, 4000]);
  assert.equal(await writes[0], png);
  assert.equal(label.textContent, 'Copied');
  assert.equal(classes.size, 0);

  context.navigator.clipboard.write = async () => {
    throw new Error('Clipboard denied');
  };
  await g.copyLightboxPhoto();
  assert.equal(label.textContent, 'Failed');
  assert.equal(classes.size, 0);
});

test('downloads always take the original: name=orig in the stored format, highest-bitrate mp4 for videos', () => {
  const ctx = vm.createContext({ fileDate: () => '20260819' });
  vm.runInContext(
    section('  const VARIANTS = ', '  function pickVariant(') +
      section('  function parseMediaUrl(', '  function normalizeTweet(') +
      section('  function downloadTarget(', '  async function downloadItem(') +
      '\nObject.assign(globalThis, { downloadTarget, normalizeMedia });',
    ctx,
  );
  const tweet = { id: '1', screenName: 'Annu_art_', createdAt: new Date() };
  const png = ctx.normalizeMedia(
    {
      media_key: '3_1',
      type: 'photo',
      media_url_https: 'https://pbs.twimg.com/media/F-ti3R5aAAAr997.png',
      original_info: { width: 3000, height: 4000 },
    },
    1,
  );
  const photo = ctx.downloadTarget({ tweet, media: png });
  assert.equal(photo.url, 'https://pbs.twimg.com/media/F-ti3R5aAAAr997?format=png&name=orig');
  assert.equal(photo.name, 'Annu_art__20260819_1_1.png');
  const jpg = ctx.normalizeMedia(
    { media_key: '3_2', type: 'photo', media_url_https: 'https://pbs.twimg.com/media/ABC.jpg' },
    2,
  );
  assert.equal(
    ctx.downloadTarget({ tweet, media: jpg }).url,
    'https://pbs.twimg.com/media/ABC?format=jpg&name=orig',
  );
  const video = ctx.normalizeMedia(
    {
      media_key: '7_3',
      type: 'video',
      media_url_https: 'https://pbs.twimg.com/ext_tw_video_thumb/1/pu/img/poster.jpg',
      video_info: {
        duration_millis: 63000,
        aspect_ratio: [16, 9],
        variants: [
          {
            content_type: 'application/x-mpegURL',
            url: 'https://video.twimg.com/ext_tw_video/1/pu/pl/list.m3u8',
          },
          {
            content_type: 'video/mp4',
            bitrate: 832000,
            url: 'https://video.twimg.com/ext_tw_video/1/pu/vid/avc1/640x360/low.mp4',
          },
          {
            content_type: 'video/mp4',
            bitrate: 2176000,
            url: 'https://video.twimg.com/ext_tw_video/1/pu/vid/avc1/1280x720/best.mp4?tag=12',
          },
          {
            content_type: 'video/mp4',
            bitrate: 256000,
            url: 'https://video.twimg.com/ext_tw_video/1/pu/vid/avc1/320x180/tiny.mp4',
          },
        ],
      },
    },
    3,
  );
  const clip = ctx.downloadTarget({ tweet, media: video });
  assert.equal(
    clip.url,
    'https://video.twimg.com/ext_tw_video/1/pu/vid/avc1/1280x720/best.mp4?tag=12',
  );
  assert.equal(clip.name, 'Annu_art__20260819_1_3.mp4');
  for (const target of [photo, clip])
    assert.doesNotMatch(target.url, /name=(small|medium|large|thumb|900x900|4096x4096)/);
});

test('profile tabs are found in either layout by the current handle and media route', () => {
  const tablist = (...hrefs) => ({
    querySelectorAll(selector) {
      assert.equal(selector, 'a[role="tab"][href]');
      return hrefs.map(href => ({ getAttribute: () => href }));
    },
  });
  const unrelated = tablist('/Other/media');
  const oldLayout = tablist('/Artist', '/Artist/media');
  const newLayout = tablist('/Artist/with_replies', '/Artist/media?tab=photos');
  const layouts = new Map([
    ['main [role="tablist"]', newLayout],
    ['[data-testid="primaryColumn"] [role="tablist"]', oldLayout],
  ]);

  for (const [scope, expected] of layouts) {
    const context = vm.createContext({
      location: { pathname: '/artist/with_replies' },
      document: {
        querySelectorAll: selector =>
          selector.split(', ').includes(scope) ? [unrelated, expected] : [],
      },
    });
    vm.runInContext(section('  function findProfileTablist(', '  function ensureTab('), context);
    const info = context.findProfileTablist();
    assert.equal(info?.tablist, expected);
    assert.equal(info.screenName, 'Artist');
    context.location.pathname = '/home';
    assert.equal(context.findProfileTablist(), null);
  }
});

test('profile Media refresh finds the tab bar when Videos or Photos is a dropdown without a link', () => {
  for (const filter of ['', '?filter=photo', '?filter=live']) {
    const replies = { getAttribute: () => '/Artist/with_replies' };
    const reposts = { getAttribute: () => '/Artist/reposts' };
    const mediaMenu = { getAttribute: name => name === 'aria-haspopup' ? 'menu' : null };
    const postsMenu = { getAttribute: name => name === 'aria-haspopup' ? 'menu' : null };
    const tablist = {
      querySelectorAll(selector) {
        if (selector === 'a[role="tab"][href]') return [replies, reposts];
        if (selector === '[role="tab"]') return [postsMenu, replies, reposts, mediaMenu];
        throw Error(`Unexpected selector: ${selector}`);
      },
    };
    const unrelated = { querySelectorAll: () => [{ getAttribute: () => '/Other/media' }] };
    const context = vm.createContext({
      location: { pathname: '/Artist/media', search: filter },
      document: { body: {}, querySelectorAll: () => [unrelated, tablist] },
      gallery: { isOpen: false, open: (...args) => { context.opened = args; } },
    });
    vm.runInContext(
      section('  function findProfileTablist(', '  function ensureHomeTab(') +
      section('  function handleHashRoute(', '  // Coalesce mutations'), context,
    );
    const info = context.findProfileTablist();
    assert.equal(info?.tablist, tablist, 'Replies and Reposts identify the same artist without a Media link');
    assert.equal(info.tab, replies, 'an ordinary link supplies the Gallery tab template');
    assert.equal(info.screenName, 'Artist');
    context.location.hash = '#gallery';
    context.handleHashRoute();
    assert.equal(context.opened[0], 'Artist');
    assert.equal(context.opened[1].pushHistory, false);
    context.location.pathname = '/Different/media';
    assert.equal(context.findProfileTablist(), null, 'do not attach to another artist during navigation');
  }
});

test('profile discovery prefers the Media link and ignores gallery or unrelated routes', () => {
  const replies = { getAttribute: () => '/Artist/with_replies' };
  const media = { getAttribute: () => '/Artist/media' };
  let tabs = [replies, media];
  const tablist = { querySelectorAll: () => tabs };
  const context = vm.createContext({
    location: { pathname: '/Artist' },
    document: { querySelectorAll: () => [tablist] },
  });
  vm.runInContext(section('  function findProfileTablist(', '  function ensureHomeTab('), context);
  assert.equal(context.findProfileTablist()?.tab, media);
  tabs = ['/Artist#gallery', '/Artist/status/123', '/Artist/followers', '/Other/reposts'].map(href => ({ getAttribute: () => href }));
  assert.equal(context.findProfileTablist(), null);
  tabs = [{ getAttribute: () => '/Artist/reposts' }];
  assert.equal(context.findProfileTablist()?.tab, tabs[0], 'Reposts is also a usable profile link');
});

test('VERSION and UPDATED agree with @version and the newest changelog entry', () => {
  const version = source.match(/^\/\/ @version\s+(\S+)$/m)[1];
  const entry = source.match(/\n  Changelog\n\n  (\d+\.\d+\.\d+) — (\d{4}-\d{2}-\d{2})\n/);
  assert.ok(entry, 'changelog starts with a dated version entry');
  assert.equal(entry[1], version, 'newest changelog entry matches @version');
  assert.equal(
    source.match(/^  const VERSION = '([^']+)';$/m)[1],
    version,
    'VERSION constant matches @version',
  );
  assert.equal(
    source.match(/^  const UPDATED = '([^']+)';$/m)[1],
    entry[2],
    'UPDATED constant matches the newest changelog date',
  );
  assert.match(
    source.match(/^\/\/ @icon\s+(\S+)$/m)[1],
    /^data:image\/svg\+xml;base64,[A-Za-z0-9+/=]+$/,
    'the script icon is the embedded logo',
  );
});

test('search links point IQDB at the large variant and open in a background tab', () => {
  const opened = [];
  const ctx = vm.createContext({
    GM: { openInTab: (url, options) => opened.push([url, options]) },
    window: {
      open() {
        throw new Error('GM_openInTab must be preferred');
      },
    },
  });
  vm.runInContext(
    section('  const VARIANTS = ', '  function pickVariant(') +
      section('  const SEARCH_URL', '  /* ═') +
      '\nObject.assign(globalThis, { searchUrl, openInBackground });',
    ctx,
  );
  const media = { base: 'https://pbs.twimg.com/media/F-ti3R5aAAAr997', ext: 'jpg', kind: 'photo' };
  const url = ctx.searchUrl(media);
  assert.equal(
    url,
    'https://iqdb.org/?url=https%3A%2F%2Fpbs.twimg.com%2Fmedia%2FF-ti3R5aAAAr997%3Fformat%3Djpg%26name%3Dlarge',
  );
  ctx.openInBackground(url);
  // Objects come from another vm realm, so compare by value rather than by prototype.
  assert.equal(
    JSON.stringify(opened),
    JSON.stringify([[url, { active: false, insert: true, setParent: true }]]),
  );
  const fallback = [];
  ctx.GM.openInTab = null;
  ctx.window.open = (...args) => fallback.push(args);
  ctx.openInBackground(url);
  assert.equal(JSON.stringify(fallback), JSON.stringify([[url, '_blank', 'noopener']]));
});

test('cards flagged by a companion via data-xg-hide leave the layout and the lightbox order', () => {
  const { gallery: g, settings } = harness();
  Object.assign(settings, { multiMedia: 'all', columns: 2, layout: 'masonry' });
  const items = [...mediaItems('a', [[1000, 1000]]), ...mediaItems('b', [[1000, 1000]])];
  for (const item of items) {
    item.el = {
      hidden: false,
      dataset: {},
      classList: { toggle() {} },
      style: { setProperty() {} },
    };
    item.nav = [];
  }
  g.items = items;
  g.root = { classList: { toggle() {} } };
  g.grid = { clientWidth: 400, style: {} };
  g.cardSelections = new Map();
  g.groupHeaders = new Map();
  g.ensureVariant = () => {};
  g.layout();
  assert.deepEqual(
    items.map(it => it.el.hidden),
    [false, false],
  );
  items[0].el.dataset.xgHide = 'local';
  g.layout();
  assert.deepEqual(
    items.map(it => it.el.hidden),
    [true, false],
  );
  assert.deepEqual(Array.from(g.visibleItems()), [items[1]]);
  delete items[0].el.dataset.xgHide;
  g.layout();
  assert.deepEqual(
    items.map(it => it.el.hidden),
    [false, false],
  );
  assert.deepEqual(Array.from(g.visibleItems()), items);
});

test('replies are recognised by in_reply_to_status_id_str, with conversation_id_str as the fallback', () => {
  const ctx = vm.createContext({ decodeEntities: text => text });
  vm.runInContext(
    section('  function parseMediaUrl(', '  function normalizeTweet(') +
      section('  function normalizeTweet(', '  /* ═') +
      '\nglobalThis.normalizeTweet = normalizeTweet;',
    ctx,
  );
  const tweet = legacy =>
    ctx.normalizeTweet({
      rest_id: 'p1',
      legacy: {
        created_at: 'Wed Sep 16 12:00:00 +0000 2026',
        user_id_str: 'author',
        full_text: '',
        ...legacy,
      },
    });

  const original = tweet({ conversation_id_str: 'p1' });
  assert.equal(original.isReply, false);
  assert.equal(original.replyToUserId, null);

  const toSomebody = tweet({
    conversation_id_str: 'root',
    in_reply_to_status_id_str: 'root',
    in_reply_to_user_id_str: 'somebody',
  });
  assert.equal(toSomebody.isReply, true);
  assert.equal(toSomebody.replyToUserId, 'somebody');

  const ownThread = tweet({
    conversation_id_str: 'root',
    in_reply_to_status_id_str: 'root',
    in_reply_to_user_id_str: 'author',
  });
  assert.equal(ownThread.isReply, true);
  assert.equal(ownThread.replyToUserId, 'author');

  // Should X stop sending in_reply_to_*, a differing conversation id still marks the post as a reply.
  assert.equal(tweet({ conversation_id_str: 'root' }).isReply, true);
});

test('comment counts use existing response data, preserve zero, and omit unknown values', () => {
  const ctx = vm.createContext({
    decodeEntities: text => text,
    escapeHtml: text => text,
    LANG: 'en',
    T: { comments: 'Comments' },
    ICONS: { comment: '<svg></svg>' },
  });
  vm.runInContext(
    section('  function parseMediaUrl(', '  function normalizeTweet(') +
      section('  function normalizeTweet(', '  /* ═') +
      section('  function formatCount(', '  const dateLocale'),
    ctx,
  );
  const normalize = (reply_count, counts) =>
    ctx.normalizeTweet({ rest_id: 'post', counts, legacy: { full_text: '', reply_count } });
  for (const value of [0, 42, 1500]) {
    const tweet = normalize(value);
    assert.equal(tweet.replyCount, value);
    const html = ctx.commentCountMarkup(tweet);
    assert.match(html, /class="xg-comments"/);
    assert.ok(html.includes(`Comments: ${value}`));
    if (value === 1500) assert.ok(html.includes('1.5K'));
  }
  assert.equal(normalize(undefined, { reply_count: 73 }).replyCount, 73);
  for (const value of [undefined, null, -1, NaN, 'invalid']) {
    assert.equal(normalize(value).replyCount, null);
    assert.equal(ctx.commentCountMarkup(normalize(value)), '');
  }
});

test('the replies filter drops answers to other people, and own threads as well in "Hide all"', () => {
  const { gallery: g, settings } = harness();
  Object.assign(settings, { multiMedia: 'all', columns: 3, layout: 'masonry', replies: 'all' });
  const post = mediaItems('post', [[1000, 1000]]);
  const ownThread = mediaItems('own', [[1000, 1000]]);
  const toSomebody = mediaItems('other', [[1000, 1000]]);
  Object.assign(post[0].tweet, { userId: 'author' });
  Object.assign(ownThread[0].tweet, { userId: 'author', isReply: true, replyToUserId: 'author' });
  Object.assign(toSomebody[0].tweet, {
    userId: 'author',
    isReply: true,
    replyToUserId: 'somebody',
  });
  const items = [...post, ...ownThread, ...toSomebody];
  for (const item of items) {
    item.el = {
      hidden: false,
      dataset: {},
      classList: { toggle() {} },
      style: { setProperty() {} },
    };
    item.nav = [];
  }
  g.items = items;
  g.root = { classList: { toggle() {} } };
  g.grid = { clientWidth: 600, style: {} };
  g.cardSelections = new Map();
  g.groupHeaders = new Map();
  g.ensureVariant = () => {};
  g.layout();
  assert.deepEqual(
    items.map(it => it.el.hidden),
    [false, false, false],
  );
  settings.replies = 'threads';
  g.layout();
  assert.deepEqual(
    items.map(it => it.el.hidden),
    [false, false, true],
  );
  assert.deepEqual(Array.from(g.visibleItems()), [post[0], ownThread[0]]);
  settings.replies = 'none';
  g.layout();
  assert.deepEqual(
    items.map(it => it.el.hidden),
    [false, true, true],
  );
  assert.deepEqual(Array.from(g.visibleItems()), [post[0]]);
  settings.replies = 'all';
  g.layout();
  assert.deepEqual(
    items.map(it => it.el.hidden),
    [false, false, false],
  );
});

test('switching the replies mode only relayouts existing media without fetching', () => {
  const { gallery: g, settings, calls } = harness();
  settings.replies = 'all';
  let layouts = 0;
  g.renderRepliesButton = () => {};
  g.renderHeading = () => {};
  g.layout = () => layouts++;
  g.setReplies('threads');
  assert.equal(settings.replies, 'threads');
  assert.equal(layouts, 1);
  assert.equal(calls.length, 0);
});

test('API status captures 429 headers and replaces them on the next response', () => {
  const { apiStatus } = harness();
  let updates = 0;
  apiStatus.onChange = () => updates++;
  const reset = String(Math.floor(Date.now() / 1000) + 600);
  const data = apiStatus.record('UserMedia', {
    status: 429,
    headers: new Headers({
      'x-rate-limit-limit': '100',
      'x-rate-limit-remaining': '0',
      'x-rate-limit-reset': reset,
      'retry-after': '120',
    }),
  });
  assert.equal(data.limit, '100');
  assert.equal(data.remaining, '0');
  assert.equal(data.retryAfter, '120');
  assert.equal(data.resetAt, Number(reset) * 1000);
  assert.equal(data.retryAt, data.resetAt);
  apiStatus.record('UserByScreenName', { status: 200, headers: new Headers() });
  assert.equal(apiStatus.last.operation, 'UserByScreenName');
  assert.equal(apiStatus.last.status, 200);
  assert.equal(apiStatus.last.limit, null);
  assert.equal(apiStatus.last.remaining, null);
  assert.equal(apiStatus.last.resetAt, null);
  assert.equal(apiStatus.last.retryAfter, null);
  assert.equal(apiStatus.last.retryAt, null);
  assert.equal(updates, 2);
});

test('API status reports the same 60-second retry fallback for missing or invalid reset', () => {
  const { apiStatus } = harness();
  for (const reset of [null, 'invalid', '0', '1']) {
    const headers = new Headers({ 'retry-after': 'Wed, 09 Sep 2026 12:00:00 GMT' });
    if (reset !== null) headers.set('x-rate-limit-reset', reset);
    const data = apiStatus.record('UserMedia', { status: 429, headers });
    assert.equal(data.retryAt - data.receivedAt, 60_000);
    assert.equal(data.retryAfter, 'Wed, 09 Sep 2026 12:00:00 GMT');
  }
});

test('zoom upgrades to original once and ignores an older pending large-image load', () => {
  const { gallery: g, images } = harness();
  const img = viewerImage({ src: '', complete: true, naturalWidth: 100 });
  const loader = { hidden: true };
  g.lb = { querySelector: selector => (selector === '.xg-lb-loader' ? loader : img) };
  const item = {
    media: { kind: 'photo', base: 'https://pbs.twimg.com/media/test', ext: 'jpg' },
    img: { src: 'cached-small' },
    variant: 'small',
  };
  g.visibleItems = () => [item];
  g.lightboxIndex = 0;
  g.showLightboxPhoto(item, img);
  g.loadLightboxOriginal();
  g.loadLightboxOriginal();
  assert.equal(images.length, 2);
  assert.match(images[1].src, /name=orig/);
  images[1].onload();
  assert.match(img.src, /name=orig/);
  images[0].onload();
  assert.match(img.src, /name=orig/);
  assert.equal(loader.hidden, true);
});

test('failed original upgrade retains the currently displayed image', () => {
  const { gallery: g, images } = harness();
  const img = viewerImage({ src: 'cached-large' });
  const loader = { hidden: true };
  g.lb = { querySelector: selector => (selector === '.xg-lb-loader' ? loader : img) };
  g.visibleItems = () => [
    { media: { kind: 'photo', base: 'https://pbs.twimg.com/media/test', ext: 'jpg' } },
  ];
  g.lightboxIndex = 0;
  g.loadLightboxOriginal();
  images[0].onerror();
  assert.equal(img.src, 'cached-large');
  assert.equal(loader.hidden, true);
});

function keyboardHarness() {
  const h = harness(),
    g = h.gallery,
    actions = [];
  const makeItem = id => {
    const classes = new Set(),
      log = [];
    const media = {
      focus: options => log.push(['focus', options]),
      insertBefore() {},
      append() {},
    };
    const item = {
      id,
      tweet: { id, url: `https://x.com/test/status/${id}` },
      media: { kind: 'photo' },
      img: { src: 'poster.jpg' },
      log,
      classes,
    };
    item.el = {
      hidden: false,
      style: {},
      classList: { add: n => classes.add(n), remove: n => classes.delete(n) },
      scrollIntoView: options => log.push(['scroll', options]),
      querySelector: s =>
        s === '.xg-media'
          ? media
          : s === '.xg-dl'
            ? { click: () => actions.push(['download', id]) }
            : null,
    };
    return item;
  };
  g.ordered = ['1', '2', '3'].map(makeItem);
  g.cardSelections = new Map();
  g.maybeLoad = () => {};
  h.context.PostLikes = { get: t => t, toggle: t => actions.push(['like', t.id]) };
  h.context.openInBackground = url => actions.push(['open', url]);
  h.context.openInForeground = url => actions.push(['comments', url]);
  h.context.showLikeNotice = text => actions.push(['notice', text]);
  h.context.window = { getSelection: () => '' };
  h.context.T.chooseItem = 'choose';
  function press(key, extra = {}) {
    const e = {
      key,
      prevented: false,
      stopped: false,
      preventDefault() {
        this.prevented = true;
      },
      stopPropagation() {
        this.stopped = true;
      },
      stopImmediatePropagation() {
        this.immediate = true;
      },
      ...extra,
    };
    g.onKeyDown(e);
    return e;
  }
  return { ...h, g, actions, press, makeItem };
}

test('keyboard navigation starts video/GIF previews, stops the old player, and keeps a selected player running', () => {
  const { g, press, videos, settings } = keyboardHarness();
  settings.sound = true;
  settings.volume = 0.4;
  Object.assign(g.ordered[0].media, { kind: 'video', videoUrl: 'one.mp4' });
  Object.assign(g.ordered[1].media, { kind: 'gif', videoUrl: 'two.mp4' });
  press('ArrowRight');
  assert.equal(g.preview.item, g.ordered[0]);
  assert.equal(videos[0].playCount, 1);
  assert.equal(videos[0].muted, false);
  assert.equal(videos[0].volume, 0.4);
  press('Home');
  g.selectGridItem(g.ordered[0], { activate: true });
  assert.equal(videos.length, 1, 'Repeated selection/focus must not restart playback');
  press('j');
  assert.equal(videos[0].pauseCount, 1);
  assert.equal(videos[0].removed, true);
  assert.equal(g.preview.item, g.ordered[1]);
  assert.equal(videos[1].muted, true);
  press('End');
  assert.equal(g.preview, null);
  assert.equal(videos[1].pauseCount, 1);
  assert.equal(
    g.previewFromNavigation,
    true,
    'A photo selection also owns playback until real pointer input',
  );
  press('k');
  assert.equal(g.preview.item, g.ordered[1]);
  assert.equal(videos.length, 3);
});

test('scroll-induced hover cannot steal navigation playback; real pointer movement can', () => {
  const h = keyboardHarness(),
    { g, press, videos, context } = h;
  for (const item of g.ordered.slice(0, 2))
    Object.assign(item.media, { kind: 'video', videoUrl: `${item.id}.mp4` });
  function events(item) {
    const handlers = {};
    Object.assign(context, {
      testGallery: g,
      testItem: item,
      testCard: { addEventListener: (name, fn) => (handlers[name] = fn) },
      testLink: item.el.querySelector('.xg-media'),
    });
    vm.runInContext(
      '(function(item,card,link){' +
        section("      card.addEventListener('pointermove', e =>", '      let img = null;') +
        section(
          "        card.addEventListener('mouseenter'",
          "        link.addEventListener('dragstart'",
        ) +
        '}).call(testGallery,testItem,testCard,testLink);',
      context,
    );
    return handlers;
  }
  const a = events(g.ordered[0]),
    b = events(g.ordered[1]);
  press('Home');
  a.mouseleave();
  b.mouseenter();
  b.pointermove({ pointerType: 'mouse', movementX: 0, movementY: 0 });
  assert.equal(g.preview.item, g.ordered[0]);
  assert.equal(videos.length, 1);
  b.pointermove({ pointerType: 'mouse', movementX: 1, movementY: 0 });
  assert.equal(g.previewFromNavigation, false);
  assert.equal(g.selectedItem, g.ordered[1]);
  assert.equal(g.preview.item, g.ordered[1]);
  assert.equal(videos[0].pauseCount, 1);
  b.mouseleave();
  assert.equal(g.preview, null);
  press('End');
  a.mouseenter();
  assert.equal(
    g.preview,
    null,
    'A stationary cursor must not start a video after navigating to a photo',
  );
  a.focusin();
  assert.equal(g.preview.item, g.ordered[0], 'Tab/focus navigation also starts playback');
});

test('viewer background selection never starts a second player and close resumes the selected grid video', () => {
  const { g, press, videos } = keyboardHarness();
  Object.assign(g.ordered[0].media, { kind: 'video', videoUrl: 'one.mp4' });
  g.lightboxIndex = 0;
  g.selectGridItem(g.ordered[0], { activate: true });
  g.syncGridToViewer(g.ordered[0]);
  assert.equal(videos.length, 0);
  g.lb = {
    remove() {},
    querySelector() {
      return null;
    },
  };
  g.closeLightbox();
  assert.equal(videos.length, 1);
  assert.equal(g.preview.item, g.ordered[0]);
  press('ArrowRight');
  assert.equal(g.preview, null);
});

test('collapsed slide navigation activates the revealed video without requiring hover', () => {
  const { g, videos } = keyboardHarness();
  const [a, b] = g.ordered;
  Object.assign(b.media, { kind: 'video', videoUrl: 'two.mp4' });
  a.stack = b.stack = [a, b];
  b.tweet.id = a.tweet.id;
  b.el.hidden = true;
  g.layout = () => {
    a.el.hidden = true;
    b.el.hidden = false;
  };
  g.stepCard(a, 1, 'next');
  assert.equal(g.selectedItem, b);
  assert.equal(g.preview.item, b);
  assert.equal(videos[0].playCount, 1);
});

test('grid keyboard navigation selects, focuses and scrolls visible cards, skipping hidden attachments', () => {
  const { g, press } = keyboardHarness();
  g.ordered[1].el.hidden = true;
  press('ArrowRight');
  assert.equal(g.selectedItem.id, '1');
  press('о', { code: 'KeyJ' });
  assert.equal(g.selectedItem.id, '3');
  assert.equal(g.selectedItem.log.at(-1)[0], 'scroll');
  assert.equal(g.ordered[0].classes.has('xg-key-selected'), false);
  assert.equal(g.selectedItem.classes.has('xg-key-selected'), true);
  press('л', { code: 'KeyK' });
  assert.equal(g.selectedItem.id, '1');
  press('End');
  assert.equal(g.selectedItem.id, '3');
  press('Home');
  assert.equal(g.selectedItem.id, '1');
  let opened;
  g.openLightbox = item => (opened = item);
  press('Enter');
  assert.equal(opened, g.selectedItem);
});
test('like shortcuts require a selected card, work with Russian layout, and ignore held keys and typing', () => {
  const { g, press, actions } = keyboardHarness();
  press('l', { code: 'KeyL' });
  assert.deepEqual(actions, [['notice', 'choose']]);
  actions.length = 0;
  g.selectGridItem(g.ordered[1]);
  assert.equal(press('д', { code: 'KeyL' }).immediate, true);
  assert.deepEqual(actions, [['like', '2']]);
  for (const extra of [
    { repeat: true },
    { ctrlKey: true },
    { altKey: true },
    { metaKey: true },
    { isComposing: true },
    { target: { tagName: 'INPUT' } },
    { target: { tagName: 'SELECT' } },
    { target: { isContentEditable: true } },
  ])
    press('l', { code: 'KeyL', ...extra });
  assert.equal(actions.length, 1);
  g.ordered[1].el.hidden = true;
  press('l');
  assert.equal(actions.at(-1)[0], 'notice');
});
test('L/D/O target the open post; P opens a foreground tab from grid or viewer and ignores repeats, typing and modifiers', () => {
  const { g, press, actions } = keyboardHarness();
  g.selectGridItem(g.ordered[0]);
  g.lightboxIndex = 2;
  g.lb = {
    querySelector: s =>
      s === '.xg-lb-dl' ? { click: () => actions.push(['download', 'viewer']) } : null,
  };
  press('l');
  press('в', { code: 'KeyD' });
  press('щ', { code: 'KeyO' });
  press('d', { repeat: true });
  press('o', { repeat: true });
  press('з', { code: 'KeyP' });
  assert.deepEqual(actions, [
    ['like', '3'],
    ['download', 'viewer'],
    ['open', 'https://x.com/test/status/3'],
    ['comments', 'https://x.com/test/status/3'],
  ]);
  g.lightboxIndex = -1;
  g.ordered[0].media.kind = 'text';
  press('p');
  assert.deepEqual(actions.at(-1), ['comments', 'https://x.com/test/status/1']);
  const count = actions.length;
  for (const extra of [
    { repeat: true },
    { ctrlKey: true },
    { altKey: true },
    { metaKey: true },
    { isComposing: true },
    { target: { tagName: 'INPUT' } },
    { target: { isContentEditable: true } },
    { target: { closest: selector => (selector.includes('[role="menu"]') ? {} : null) } },
  ])
    press('p', { code: 'KeyP', ...extra });
  assert.equal(actions.length, count);
});
test('native button activation and player arrows stay native; held Enter on a like button is suppressed', () => {
  const { g, press, actions } = keyboardHarness();
  g.lightboxIndex = 0;
  const button = {
    closest: s => (s === 'button, a, [role="button"]' || s === '.xg-like-button' ? {} : null),
  };
  assert.equal(press('Enter', { target: button }).prevented, false);
  assert.equal(press('Enter', { target: button, repeat: true }).prevented, true);
  let steps = 0;
  g.stepLightbox = () => steps++;
  assert.equal(press('ArrowRight', { target: { tagName: 'VIDEO' } }).prevented, false);
  assert.equal(steps, 0);
  press('j', { target: { tagName: 'VIDEO' } });
  assert.equal(steps, 1);
  assert.equal(actions.length, 0);
});
test('Ctrl+Left/Right seeks the grid preview by ten seconds without changing selection', () => {
  const { g, press } = keyboardHarness();
  Object.assign(g.ordered[0].media, { kind: 'video', videoUrl: 'one.mp4' });
  press('ArrowRight');
  const video = g.preview.video;
  Object.assign(video, { currentTime: 25, duration: 60 });
  assert.equal(press('ArrowRight', { ctrlKey: true }).immediate, true);
  assert.equal(video.currentTime, 35);
  press('ArrowLeft', { ctrlKey: true });
  assert.equal(video.currentTime, 25);
  press('ArrowRight', { ctrlKey: true, repeat: true });
  assert.equal(video.currentTime, 35);
  video.currentTime = 4;
  press('ArrowLeft', { ctrlKey: true });
  assert.equal(video.currentTime, 0);
  video.currentTime = 57;
  press('ArrowRight', { ctrlKey: true });
  assert.equal(video.currentTime, 60);
  assert.equal(g.selectedItem, g.ordered[0]);
  assert.equal(video.playCount, 1, 'seeking does not restart the preview');
  for (const extra of [
    { shiftKey: true }, { altKey: true }, { metaKey: true },
    { target: { tagName: 'INPUT' } }, { target: { isContentEditable: true } },
  ]) assert.equal(press('ArrowLeft', { ctrlKey: true, ...extra }).prevented, false);
  assert.equal(video.currentTime, 60);
});

test('Ctrl+arrows seek the active viewer video or quote and ignore hidden or unready players', () => {
  const { g, press } = keyboardHarness();
  const video = { hidden: false, currentTime: 30, duration: 80, tagName: 'VIDEO' };
  g.lightboxIndex = 0;
  g.lb = { querySelector: selector => selector === '.xg-lb-video' ? video : null };
  press('ArrowRight', { ctrlKey: true, target: video });
  assert.equal(video.currentTime, 40);
  assert.equal(g.lightboxIndex, 0);
  const quote = { currentTime: 15, duration: 30 };
  g.preview = { video: quote };
  press('ArrowLeft', { ctrlKey: true });
  assert.equal(quote.currentTime, 5);
  assert.equal(video.currentTime, 40);
  g.preview = null;
  video.hidden = true;
  assert.equal(press('ArrowRight', { ctrlKey: true }).prevented, false);
  video.hidden = false;
  video.duration = NaN;
  assert.equal(press('ArrowRight', { ctrlKey: true }).prevented, false);
  assert.equal(video.currentTime, 40);
});

test('viewer navigation scrolls the background grid, reveals collapsed attachments and restores focus on close', () => {
  const { g, press } = keyboardHarness();
  const [a, b, c] = g.ordered;
  a.stack = b.stack = [a, b];
  b.tweet.id = a.tweet.id;
  b.el.hidden = true;
  let layouts = 0;
  g.layout = () => {
    layouts++;
    const active = g.cardSelections.get(a.tweet.id);
    a.el.hidden = active !== a.id;
    b.el.hidden = active !== b.id;
  };
  // Exercise the real navigation, sync and close methods; only media rendering is stubbed.
  g.renderLightbox = () => g.syncGridToViewer(g.visibleItems()[g.lightboxIndex]);
  g.lightboxIndex = 0;
  g.lb = { remove() {} };
  g.setLightboxLoading = () => {};
  g.stopVideo = () => {};
  g.renderLightbox();
  press('ArrowRight');
  assert.equal(g.lightboxIndex, 1);
  assert.equal(layouts, 1);
  assert.equal(g.cardSelections.get(a.tweet.id), b.id);
  assert.equal(g.selectedItem, b);
  assert.equal(b.log.at(-1)[0], 'scroll');
  press('End');
  assert.equal(g.selectedItem, c);
  assert.equal(c.log.at(-1)[0], 'scroll');
  press('Home');
  assert.equal(g.lightboxIndex, 0);
  assert.equal(g.selectedItem, a);
  assert.equal(a.el.hidden, false);
  // Move to the last item again and close, then continue backwards in the grid.
  press('End');
  press('Escape');
  assert.equal(g.lightboxIndex, -1);
  assert.equal(g.selectedItem, c);
  assert.equal(c.log.at(-1)[0], 'focus');
  press('ArrowLeft');
  assert.equal(g.selectedItem, a);
});
test('shortcut help captures actions and Escape closes only the help panel', () => {
  const { g, press, actions } = keyboardHarness();
  let opened = 0,
    closed = 0,
    viewerClosed = 0;
  g.openShortcutHelp = () => {
    opened++;
    g.shortcutHelp = {};
  };
  g.closeShortcutHelp = () => {
    closed++;
    g.shortcutHelp = null;
  };
  g.closeLightbox = () => viewerClosed++;
  g.lightboxIndex = 0;
  press('?');
  press('l');
  press('Escape');
  assert.equal(opened, 1);
  assert.equal(closed, 1);
  assert.equal(viewerClosed, 0);
  assert.equal(actions.length, 0);
});

test('comment links open the internal viewer; modified and middle clicks activate a new tab', () => {
  const opened = [];
  let focused = 0,
    prevented = 0;
  const ctx = vm.createContext({
    GM: { openInTab: (url, opts) => opened.push([url, opts]) },
    window: {
      open: (...args) => {
        opened.push(args);
        return {
          focus() {
            focused++;
          },
        };
      },
    },
  });
  vm.runInContext(section('  function openInForeground(', '  /* ═'), ctx);
  const link = { href: 'https://x.com/author/status/original', dataset: { xgCommentId: 'original' } };
  const internal = [];
  const click = (extra = {}) =>
    ctx.openComments({
      target: { closest: () => link },
      button: 0,
      preventDefault() {
        prevented++;
      },
      stopPropagation() {},
      ...extra,
    }, id => internal.push(id));
  click();
  assert.deepEqual(internal, ['original']);
  assert.equal(opened.length, 0);
  click({ ctrlKey: true });
  assert.equal(opened[0][0], link.href);
  assert.equal(opened[0][1].active, true);
  click({ button: 1, type: 'auxclick' });
  click({ metaKey: true });
  assert.equal(opened.length, 3);
  assert.equal(prevented, 4);
  click({ button: 2, type: 'auxclick' });
  click({ altKey: true });
  click({ defaultPrevented: true });
  assert.equal(opened.length, 3);
  ctx.GM.openInTab = null;
  click({ ctrlKey: true });
  assert.deepEqual(opened[3], [link.href, '_blank', 'noopener']);
  assert.equal(focused, 1);
});

test('empty viewer taps close at any zoom, but captured media taps and post-pan clicks do not', () => {
  const events = {},
    viewport = { addEventListener: (type, fn) => (events[type] = fn) };
  let closes = 0;
  const gallery = {
    zoom: { scale: 3, suppressClickUntil: 0 },
    closeLightbox() {
      closes++;
    },
  };
  const ctx = vm.createContext({ lb: { querySelector: () => viewport }, gallery, Date });
  const start = "        const viewport = lb.querySelector('.xg-lb-viewport');";
  vm.runInContext(
    '(function(lb){' +
      section(start, "        lb.querySelector('.xg-lb-dl')") +
      '}).call(gallery,lb)',
    ctx,
  );
  events.pointerdown({ target: viewport });
  events.click({ target: viewport });
  assert.equal(closes, 1);
  events.pointerdown({ target: { tagName: 'IMG' } });
  events.click({ target: viewport });
  assert.equal(closes, 1, 'capture retargeting is not an empty-space tap');
  events.pointerdown({ target: viewport });
  gallery.zoom.suppressClickUntil = Date.now() + 1000;
  events.click({ target: viewport });
  assert.equal(closes, 1);
  gallery.zoom.suppressClickUntil = 0;
  gallery.zoom.scale = 1;
  events.pointerdown({ target: viewport });
  events.click({ target: viewport });
  assert.equal(closes, 2);
});

test('Ctrl/Cmd+C copies the selected grid photo and preserves text selection, input and modified shortcuts', () => {
  const { gallery: g, context } = harness();
  let selection = '',
    copies = [];
  const item = { media: { kind: 'photo' } };
  context.window = { getSelection: () => selection };
  g.selectedGridItem = () => item;
  g.copySelectedPhoto = value => copies.push(value);
  const press = (extra = {}) => {
    let prevented = false;
    g.onKeyDown({
      key: 'с',
      code: 'KeyC',
      ctrlKey: true,
      target: { tagName: 'DIV' },
      preventDefault() {
        prevented = true;
      },
      stopPropagation() {},
      ...extra,
    });
    return prevented;
  };
  assert.equal(press(), true);
  assert.equal(copies[0], item);
  assert.equal(press({ ctrlKey: false, metaKey: true }), true);
  assert.equal(press({ repeat: true }), true);
  assert.equal(copies.length, 2);
  assert.equal(press({ shiftKey: true }), false);
  assert.equal(press({ target: { tagName: 'TEXTAREA' } }), false);
  selection = 'selected text';
  assert.equal(press(), false);
  assert.equal(copies.length, 2);
});

test('Shift+C copies the selected post in both views and stays separate from comment/image shortcuts', () => {
  const { g, press, actions } = keyboardHarness();
  const copied = [];
  g.copyPostUrl = item => copied.push(item.tweet.url);
  g.selectGridItem(g.ordered[0]);
  press('C', { code: 'KeyC', shiftKey: true });
  assert.deepEqual(copied, ['https://x.com/test/status/1']);
  assert.deepEqual(actions, []);
  g.lightboxIndex = 2;
  press('С', { code: 'KeyC', shiftKey: true });
  assert.equal(copied.at(-1), 'https://x.com/test/status/3');
  for (const extra of [
    { repeat: true },
    { ctrlKey: true },
    { metaKey: true },
    { altKey: true },
    { isComposing: true },
    { target: { tagName: 'INPUT' } },
  ])
    press('C', { code: 'KeyC', shiftKey: true, ...extra });
  assert.equal(copied.length, 2);
  press('c');
  assert.deepEqual(actions, []);
  press('p');
  assert.deepEqual(actions.at(-1), ['comments', 'https://x.com/test/status/3']);
});

test('R opens internal replies from either gallery view; active comments receive keys before the grid', () => {
  const { g, press } = keyboardHarness();
  const opened = [], keys = [];
  g.openCommentsFor = tweet => opened.push(tweet.id);
  g.selectGridItem(g.ordered[0]);
  press('r');
  g.lightboxIndex = 2;
  press('к', { code: 'KeyR' });
  assert.deepEqual(opened, ['1', '3']);
  g.comments = { isOpen: true, onKeyDown: event => keys.push(event.key) };
  press('p'); press('ArrowDown'); press('Escape', { target: { tagName: 'SELECT' } });
  assert.deepEqual(keys, ['p', 'ArrowDown', 'Escape']);
});

test('help dialog places diagnostics after shortcuts and lets Tab reach both actions', () => {
  const { g, press, context } = keyboardHarness();
  let focused = null;
  const buttons = [
    {
      focus() {
        focused = this;
      },
    },
    {
      focus() {
        focused = this;
      },
    },
  ];
  g.shortcutHelp = { querySelectorAll: () => buttons };
  // A missing active element wraps forward to Close and backward to Diagnostics.
  assert.equal(press('Tab').prevented, true);
  assert.equal(focused, buttons[0]);
  assert.equal(press('Tab', { shiftKey: true }).prevented, true);
  assert.equal(focused, buttons[1]);
  context.document.activeElement = buttons[0];
  assert.equal(press('Tab').prevented, false);
  context.document.activeElement = buttons[1];
  assert.equal(press('Tab').prevented, true);
  assert.equal(focused, buttons[0]);
  // The source has exactly one creation site, inside help; no toolbar/error-state copies.
  assert.equal((source.match(/feedDiagnosticButton\(\)/g) || []).length, 2);
  assert.match(
    section('    openShortcutHelp()', '    closeShortcutHelp()'),
    /xg-help-diagnostics.*\n.*feedDiagnosticButton/s,
  );
});
