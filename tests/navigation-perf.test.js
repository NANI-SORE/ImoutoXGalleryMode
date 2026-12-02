const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const source = fs.readFileSync(path.join(__dirname, '..', 'x-gallery-mode.user.js'), 'utf8');
function harness(count = 2000) {
  const work = { hiddenReads: 0, scrolls: 0, variants: 0, outlines: 0 };
  const settings = { columns: 4, multiMedia: 'all', layout: 'masonry' };
  const ctx = vm.createContext({
    T: { items: 'items', photos: 'media', posts: 'posts', selectedPosition: 'Selected / loaded' },
    ViewerSession: { current: () => 'test-viewer' },
    settings,
    clearInterval,
    GRID_GAP: 10,
    COMPACT_BELOW: 150,
    NARROW_BELOW: 235,
    TINY_BELOW: 110,
    META_HEIGHT: 36,
    META_HEIGHT_COMPACT: 28,
    ROW_MAX_RATIO: 1.5,
    clamp: (v, min, max) => Math.max(min, Math.min(max, v)),
    getComputedStyle: () => ({ scrollPaddingBottom: '92px' }),
  });
  vm.runInContext(
    source.slice(source.indexOf('  function positionCount('), source.indexOf('  class CommentsViewer {')) + source.slice(
      source.indexOf('  function postOutlineContours('),
      source.indexOf('  const gallery = new Gallery();'),
    ) + '\nglobalThis.Gallery = Gallery;',
    ctx,
  );
  const g = Object.create(ctx.Gallery.prototype);
  g.viewerSession = 'test-viewer';
  g.resetState();
  g.isOpen = true;
  g.maybeLoad = () => {};
  const classes = () => ({ add() {}, remove() {}, toggle() {} });
  g.root = {
    classList: classes(),
    scrollTop: 0,
    clientHeight: 800,
    scrollTo({ top }) {
      this.scrollTop = top;
      work.scrolls++;
    },
    querySelector() {
      throw Error('navigation queried the gallery DOM');
    },
  };
  g.grid = { clientWidth: 1200, offsetTop: 63, style: {} };
  g.navigationViewport = { height: 800, header: 53, gridTop: 63, bottom: 80 };
  g.ensureVariant = () => work.variants++;
  g.renderPostOutlines = () => work.outlines++;
  g.items = Array.from({ length: count }, (_, i) => {
    let hidden = false;
    const media = { kind: 'photo', w: 100, h: 100 };
    const item = {
      id: String(i),
      tweet: { id: String(i), media: [media] },
      media,
      nav: [],
      layoutRect: { x: (i % 4) * 300, y: Math.floor(i / 4) * 310, width: 290, height: 300 },
    };
    item.el = {
      get hidden() {
        work.hiddenReads++;
        return hidden;
      },
      set hidden(v) {
        hidden = v;
      },
      dataset: {},
      classList: classes(),
      style: {
        setProperty(k, v) {
          this[k] = v;
        },
      },
      querySelector: () => ({ focus() {} }),
      scrollIntoView() {
        throw Error('uncached scrolling in the navigation path');
      },
    };
    return item;
  });
  g.ordered = g.items.slice();
  return { g, ctx, settings, work };
}

test('100 moves through 2,000 cards use cached indexes without scanning unrelated DOM or measuring layout', () => {
  const { g, work } = harness();
  g.indexNavigation();
  work.hiddenReads = 0;
  g.header = {
    get offsetHeight() {
      throw Error('header measured during navigation');
    },
  };
  Object.defineProperty(g.root, 'clientHeight', {
    get() {
      throw Error('viewport measured during navigation');
    },
  });
  for (let i = 0; i < 100; i++) g.moveGridSelection(1);
  assert.equal(g.selectedItem, g.items[99]);
  assert.ok(
    work.hiddenReads <= 400,
    `Expected constant work per move, got ${work.hiddenReads} DOM reads`,
  );
  assert.equal(work.outlines, 0);
  assert.equal(work.variants, 0);
  assert.ok(work.scrolls > 0);
});

test('selection counters use visible media and distinct post positions, update month counts and clear hidden selection', () => {
  const { g } = harness(4);
  g.items[1].tweet = g.items[0].tweet;
  g.selectionCount = {};
  const month = { counterNode: {}, counterPositions: new Map([[g.items[0], 0], [g.items[1], 1]]) };
  g.groupHeaders = new Map([['month', month]]);
  g.selectGridItem(g.items[1]);
  assert.equal(g.selectionCount.textContent, '2 / 4 media · 1 / 3 posts');
  assert.equal(month.counterNode.textContent, '2 / 2 media');
  g.selectGridItem(g.items[3]);
  assert.equal(g.selectionCount.textContent, '4 / 4 media · 3 / 3 posts');
  assert.equal(month.counterNode.textContent, '— / 2 media');
  g.items[3].el.hidden = true;
  g.renderSelectionCounts();
  assert.equal(g.selectionCount.textContent, '— / 4 media · — / 3 posts');
  g.ordered = g.items.slice(0, 3);
  g.renderSelectionCounts();
  assert.equal(g.selectionCount.textContent, '— / 3 media · — / 2 posts');
});

test('cached scrolling preserves bottom clearance, handles tall cards, and updates after toolbar resize', () => {
  const { g } = harness(1),
    item = g.items[0];
  item.layoutRect = { x: 0, y: 600, width: 290, height: 200 };
  g.selectGridItem(item, { scroll: true });
  assert.equal(g.root.scrollTop, 143); // card bottom 863, viewport bottom 943, clearance 80
  assert.equal(g.navigationScrollTop(item), null);
  item.layoutRect.y = 0;
  assert.equal(g.navigationScrollTop(item), 2);
  item.layoutRect.height = 1200;
  g.root.scrollTop = 200;
  assert.equal(
    g.navigationScrollTop(item),
    null,
    'a tall card already covering the viewport should not jump',
  );
  g.header = { offsetHeight: 109 };
  g.grid.offsetTop = 119;
  g.root.clientHeight = 700;
  g.measureNavigationViewport();
  assert.equal(g.navigationViewport.header, 109);
  assert.equal(g.navigationViewport.bottom, 92);
  item.layoutRect.y = 600;
  item.layoutRect.height = 200;
  g.root.scrollTop = 0;
  assert.equal(g.navigationScrollTop(item), 311);
});

test('changing collapsed attachments among 1,000 posts updates one slot without a full layout', () => {
  for (const layout of ['rows', 'masonry']) {
    const { g, settings, work } = harness(4000);
    settings.layout = layout;
    settings.multiMedia = 'collapse';
    for (let i = 0; i < g.items.length; i += 4) {
      const group = g.items.slice(i, i + 4),
        tweet = { id: String(i), media: group.map(it => it.media) };
      for (const item of group) item.tweet = tweet;
    }
    g.layout();
    const order = g.visibleItems(),
      before = { ...g.items[2000].layoutRect };
    const outlineCalls = work.outlines;
    g.layout = () => {
      throw Error('full gallery layout during an attachment change');
    };
    work.variants = 0;
    work.hiddenReads = 0;
    g.lightboxIndex = 2001;
    g.syncGridToViewer(g.items[2001]);
    assert.equal(g.visibleItems(), order);
    assert.equal(g.gridOrder[500], g.items[2001]);
    assert.equal(g.gridIndex.has(g.items[2000]), false);
    assert.deepEqual({ ...g.items[2001].layoutRect }, before);
    assert.equal(g.selectedGridItem(), g.items[2001]);
    assert.equal(work.variants, 1);
    assert.equal(work.outlines, outlineCalls);
    assert.ok(work.hiddenReads < 20);
    g.lightboxIndex = -1;
    g.moveGridSelection(1);
    assert.equal(g.selectedItem, g.items[2004]);
    g.syncGridToViewer(g.items[2000]);
    assert.equal(g.gridOrder[500], g.items[2000]);
  }
});

test('navigation indexes refresh when filtering or appending changes the laid-out order', () => {
  const { g, settings } = harness(12);
  g.layout();
  g.selectGridItem(g.items[4]);
  settings.hideDuplicates = true;
  g.items[5].dupOf = g.items[0];
  g.items[6].el.dataset.xgHide = 'local';
  g.layout();
  g.moveGridSelection(1);
  assert.equal(g.selectedItem, g.items[7]);
  assert.equal(g.visibleIndex.has(g.items[5]), false);
  delete g.items[6].el.dataset.xgHide;
  g.items[5].dupOf = null;
  g.layout();
  g.moveGridSelection(-1);
  assert.equal(g.selectedItem, g.items[6]);
  const extra = harness(1).g.items[0];
  extra.id = 'new';
  extra.tweet.id = 'new';
  g.items.push(extra);
  g.layout();
  g.moveGridSelection(1, 'last');
  assert.equal(g.selectedItem, extra);
});

test('gallery mutations do not trigger whole-page profile discovery, while X changes still do', () => {
  const own = {},
    page = {},
    gallery = { root: { contains: node => node === own } };
  let scans = 0;
  const ctx = vm.createContext({ gallery, onDomChange: () => scans++ });
  vm.runInContext(
    source.slice(
      source.indexOf('  const onPageMutations ='),
      source.indexOf('  new MutationObserver(onPageMutations)'),
    ) + '\nglobalThis.handle = onPageMutations;',
    ctx,
  );
  ctx.handle([{ target: own }]);
  assert.equal(scans, 0);
  ctx.handle([{ target: own }, { target: page }]);
  assert.equal(scans, 1);
  gallery.root = null;
  ctx.handle([{ target: page }]);
  assert.equal(scans, 2);
});

function pageObserverHarness() {
  let time = 0, nextTimer = 0, scans = 0, observer, options;
  const timers = new Map(), listeners = {};
  const outside = {}, inside = {};
  const ctx = vm.createContext({
    gallery: { isOpen: false, root: { contains: node => node === inside } },
    document: {},
    window: { addEventListener: (name, fn) => { listeners[name] = fn; } },
    location: { hash: '' },
    ViewerSession: { current() {} },
    HomeFeed: { install() {} },
    ensureTab: () => scans++,
    handleHashRoute() {},
    MutationObserver: class {
      constructor(fn) { observer = fn; }
      observe(_target, config) { options = config; }
    },
    setTimeout(fn, delay) { const id = ++nextTimer; timers.set(id, { fn, at: time + delay }); return id; },
    clearTimeout: id => timers.delete(id),
  });
  vm.runInContext(
    source.slice(source.indexOf('  const debounce ='), source.indexOf('\n', source.indexOf('  const debounce ='))) +
    source.slice(source.indexOf('  const onDomChange ='), source.lastIndexOf('\n})();')),
    ctx,
  );
  return {
    get scans() { return scans; },
    advance(ms) {
      const until = time + ms;
      for (;;) {
        const next = [...timers].filter(([, task]) => task.at <= until).sort((a, b) => a[1].at - b[1].at)[0];
        if (!next) break;
        time = next[1].at;
        timers.delete(next[0]);
        next[1].fn();
      }
      time = until;
    },
    emit(type = 'childList', attributeName = null, target = outside) {
      if (type === 'attributes' && (!options.attributes || !options.attributeFilter?.includes(attributeName))) return;
      observer([{ type, attributeName, target }]);
    },
    inside,
    listeners,
  };
}

test('profile discovery runs during continuous refresh mutations instead of waiting for a quiet page', () => {
  const h = pageObserverHarness();
  for (let i = 0; i < 30; i++) { h.advance(40); h.emit(); }
  assert.ok(h.scans >= 9, 'a busy page must not postpone discovery indefinitely');
  assert.ok(h.scans <= 10, 'mutation bursts still coalesce into bounded scans');
});

test('profile discovery responds to late href and role hydration but ignores unrelated attributes and gallery updates', () => {
  const h = pageObserverHarness();
  h.advance(120);
  assert.equal(h.scans, 1);
  for (const attribute of ['href', 'role']) {
    h.emit('attributes', attribute);
    h.advance(120);
  }
  assert.equal(h.scans, 3);
  h.emit('attributes', 'style');
  h.emit('attributes', 'href', h.inside);
  h.emit('childList', null, h.inside);
  h.advance(120);
  assert.equal(h.scans, 3);
});

test('history navigation rechecks the profile tab even when X reuses the existing DOM', () => {
  const h = pageObserverHarness();
  h.advance(120);
  h.listeners.popstate();
  h.advance(120);
  assert.equal(h.scans, 2);
});
