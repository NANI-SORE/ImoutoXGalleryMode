const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const source = fs.readFileSync(path.join(__dirname, '..', 'x-gallery-mode.user.js'), 'utf8');
function node(tag) {
  const classes = new Set();
  return {
    tag,
    attrs: {},
    writes: 0,
    classes,
    style: {
      setProperty(k, v) {
        this[k] = v;
      },
    },
    children: [],
    hidden: false,
    classList: {
      add: v => classes.add(v),
      remove: v => classes.delete(v),
      toggle: (v, on) => (on ? classes.add(v) : classes.delete(v)),
    },
    append(child) {
      this.children.push(child);
    },
    remove() {
      this.removed = true;
    },
    setAttribute(k, v) {
      this.attrs[k] = v;
      this.writes++;
    },
  };
}
const ctx = vm.createContext({
  GRID_GAP: Number(source.match(/const GRID_GAP = (\d+);/)[1]),
  COMPACT_BELOW: 150,
  NARROW_BELOW: 100,
  TINY_BELOW: 50,
  META_HEIGHT: 36,
  META_HEIGHT_COMPACT: 28,
  ROW_MAX_RATIO: 1.5,
  settings: { columns: 4, layout: 'rows', multiMedia: 'all' },
  document: { createElementNS: (_namespace, tag) => node(tag) },
  clearInterval,
});
vm.runInContext(
  source.slice(
    source.indexOf('  function postOutlineContours('),
    source.indexOf('  const gallery = new Gallery();'),
  ) + '\nglobalThis.Gallery = Gallery;',
  ctx,
);
const rect = (x, y, width = 100, height = 100) => ({ x, y, width, height });
const contours = rects => JSON.parse(JSON.stringify(ctx.postOutlineContours(rects)));
const area = loops =>
  loops.reduce(
    (total, loop) =>
      total +
      loop.reduce((sum, p, i) => {
        const next = loop[(i + 1) % loop.length];
        return sum + p[0] * next[1] - next[0] * p[1];
      }, 0) /
        2,
    0,
  );
function contains(loops, x, y) {
  let inside = false;
  for (const loop of loops)
    for (let i = 0, j = loop.length - 1; i < loop.length; j = i++) {
      const [a, b] = [loop[i], loop[j]];
      if (a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0])
        inside = !inside;
    }
  return inside;
}
function gallery() {
  const g = Object.create(ctx.Gallery.prototype);
  g.resetState();
  g.root = node('root');
  g.grid = node('grid');
  g.grid.clientWidth = 412;
  g.ensureVariant = () => {};
  return g;
}
function items(id, count, ratio = 1) {
  const media = Array.from({ length: count }, () => ({ kind: 'photo', w: 100, h: ratio * 100 }));
  const tweet = { id, media };
  return Array.from({ length: count }, (_, i) => ({
    id: `${id}-${i}`,
    tweet,
    media: media[i],
    el: node('article'),
    nav: [],
    stack: [],
    layoutRect: rect(i * 104, 0),
  })).map(item => {
    item.stack = [item];
    return item;
  });
}

test('adjacent cards share one rounded border without an internal dividing stroke', () => {
  for (const rects of [
    [rect(0, 0), rect(104, 0)],
    [rect(0, 0), rect(0, 104)],
  ]) {
    const loops = contours(rects);
    assert.equal(loops.length, 1);
    assert.equal(loops[0].length, 4);
    assert.equal(area(loops), 206 * 102);
    const d = ctx.roundedPostOutline(loops, -1, -1);
    assert.equal((d.match(/Q/g) || []).length, 4);
    assert.equal((d.match(/M/g) || []).length, 1);
    assert.doesNotMatch(d, /NaN|Infinity/);
  }
});

test('an L across rows follows the step and excludes the unrelated fourth card', () => {
  const loops = contours([rect(0, 0), rect(104, 0), rect(0, 104)]);
  assert.equal(loops.length, 1);
  assert.equal(loops[0].length, 6);
  assert.equal(area(loops), 206 * 206 - 104 * 104);
  assert.equal(contains(loops, 154, 154), false);
  assert.equal(contains(loops, 50, 154), true);
});

test('unequal masonry heights keep the outline tight around each card', () => {
  const loops = contours([rect(0, 0), rect(104, 0, 100, 200)]);
  assert.equal(loops.length, 1);
  assert.equal(loops[0].length, 6);
  assert.equal(area(loops), 102 * 102 + 102 * 202 + 2 * 102);
  assert.equal(contains(loops, 50, 150), false);
});

test('row wrap creates separate contours rather than enclosing posts in between', () => {
  const loops = contours([rect(312, 0), rect(0, 104), rect(104, 104)]);
  assert.equal(loops.length, 2);
  assert.equal(contains(loops, 350, 50), true);
  assert.equal(contains(loops, 50, 150), true);
  assert.equal(contains(loops, 150, 50), false);
  assert.equal(contains(loops, 350, 150), false);
});

test('diagonal touches stay separate, fractional columns join, and empty input is safe', () => {
  assert.equal(contours([rect(0, 0), rect(102, 102)]).length, 2);
  const loops = contours([rect(0, 0, 97.33), rect(101, 0, 97.33), rect(203, 0, 97.33)]);
  assert.equal(loops.length, 1);
  assert.equal(loops[0].length, 4);
  assert.deepEqual(contours([]), []);
});

test('borders never span a month heading or a large masonry gap', () => {
  const loops = contours([rect(0, 0), rect(0, 164)]);
  assert.equal(loops.length, 2);
  assert.equal(contains(loops, 50, 130), false);
});

test('wrapped post uses one decorative SVG, updates on resize, and cleans up after filtering', () => {
  const g = gallery();
  ctx.settings.columns = 4;
  ctx.settings.layout = 'rows';
  ctx.settings.multiMedia = 'all';
  g.items = [...items('before', 3), ...items('wrapped', 3), ...items('single', 1)];
  g.layout();
  const outline = g.postOutlines.get('wrapped');
  assert.equal((outline.path.attrs.d.match(/M/g) || []).length, 2);
  assert.equal(outline.svg.attrs['aria-hidden'], 'true');
  assert.equal(outline.svg.attrs.focusable, 'false');
  assert.equal(g.postOutlines.has('single'), false);
  const firstPath = outline.path.attrs.d,
    writes = outline.path.writes;
  g.layout();
  assert.equal(outline.path.writes, writes, 'unchanged layout reuses the existing SVG path');
  ctx.settings.columns = 2;
  g.grid.clientWidth = 504;
  g.layout();
  assert.equal(g.postOutlines.get('wrapped'), outline);
  assert.notEqual(outline.path.attrs.d, firstPath);
  for (const item of g.items.filter(it => it.tweet.id === 'wrapped'))
    item.el.dataset = { xgHide: 'local' };
  g.layout();
  assert.equal(outline.svg.removed, true);
  assert.equal(g.postOutlines.has('wrapped'), false);
});

test('selection highlights every contour of the post, including viewer background sync', () => {
  const g = gallery(),
    a = items('a', 2),
    b = items('b', 2);
  g.renderPostOutlines([...a, ...b]);
  const first = g.postOutlines.get('a'),
    second = g.postOutlines.get('b');
  g.selectGridItem(a[1]);
  assert.ok(first.svg.classes.has('xg-post-outline-active'));
  g.selectGridItem(b[0]);
  assert.equal(first.svg.classes.has('xg-post-outline-active'), false);
  assert.ok(second.svg.classes.has('xg-post-outline-active'));
  g.resetState();
  assert.ok(first.svg.removed && second.svg.removed);
  assert.equal(g.postOutlines.size, 0);
});

test('collapsed attachments retain one border, and changing the slide reuses its geometry', () => {
  const g = gallery();
  ctx.settings.multiMedia = 'collapse';
  ctx.settings.columns = 4;
  g.items = items('stack', 3);
  g.layout();
  const outline = g.postOutlines.get('stack'),
    writes = outline.path.writes;
  assert.equal((outline.path.attrs.d.match(/M/g) || []).length, 1);
  g.cardSelections.set('stack', 'stack-2');
  g.layout();
  assert.equal(outline.path.writes, writes);
  assert.equal(g.items[2].el.hidden, false);
  g.items[0].el.dataset = g.items[1].el.dataset = { xgHide: 'local' };
  g.layout();
  assert.equal(g.postOutlines.size, 0);
});

test('SVG overlays cannot steal pointer events and do not fill over media', () => {
  assert.match(source, /\.xg-post-outline\s*\{[^}]*pointer-events:\s*none/);
  assert.match(source, /\.xg-post-outline path\s*\{[^}]*fill:\s*none/);
});
