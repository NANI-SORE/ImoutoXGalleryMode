const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const source = fs.readFileSync(path.join(__dirname, '..', 'x-gallery-mode.user.js'), 'utf8');

function harness() {
  const document = { activeElement: null };
  function node(tag, className = '', innerHTML = '') {
    const n = {
      tag, className, innerHTML, children: [], attrs: {}, events: {}, dataset: {}, style: {},
      hidden: false, disabled: false,
      classList: { toggle() {} },
      append(...children) { this.children.push(...children); },
      setAttribute(key, value) { this.attrs[key] = value; },
      getAttribute(key) { return this.attrs[key]; },
      removeAttribute(key) { delete this.attrs[key]; },
      addEventListener(key, callback) { this.events[key] = callback; },
      focus() { document.activeElement = this; },
      contains(target) { return target === this || this.children.some(child => child.contains(target)); },
      getBoundingClientRect() { return { left: 2, right: 36, top: 8, bottom: 42, width: 230, height: 160 }; },
      getClientRects() { return [this.getBoundingClientRect()]; },
      closest() { return null; },
      querySelector() { return this.fill; },
    };
    return n;
  }
  const context = vm.createContext({
    document, el: node, escapeHtml: String, queueMicrotask,
    window: { innerWidth: 320, innerHeight: 500 },
    T: new Proxy({}, { get: (_, key) => key }),
    ICONS: new Proxy({}, { get: (_, key) => `<svg>${key}</svg>` }),
    clamp: (n, low, high) => Math.max(low, Math.min(high, n)),
    performance: { now: () => 1000 }, WHEEL_STEP: 60, WHEEL_COOLDOWN: 220,
  });
  const start = source.indexOf('  class ChoiceMenu {');
  assert.ok(start >= 0, 'Shared controls exist');
  vm.runInContext(source.slice(start, source.indexOf('  const gallery = new Gallery();', start)) +
    source.slice(source.indexOf('  function positionCount('), source.indexOf('  const CSS = `')) +
    '\nObject.assign(globalThis, { ChoiceMenu, Gallery, CommentsViewer, mediaFrameMarkup, renderMediaProgress, navigateMediaWheel, openPostAction });', context);
  return { ...context, context, node };
}

function press(menu, key, extra = {}) {
  const event = { key, prevented: false, preventDefault() { this.prevented = true; }, stopPropagation() {}, ...extra };
  menu.onKeyDown(event);
  return event;
}

test('choice menus focus selection, navigate without applying, commit once and restore focus', () => {
  const h = harness();
  const selected = [];
  const menu = new h.ChoiceMenu('Sort', [['recent', 'Recent'], ['popular', 'Popular']], value => selected.push(value));
  menu.setValue('popular');
  menu.toggle(true);
  assert.equal(h.document.activeElement, menu.items[1]);
  assert.equal(menu.button.attrs['aria-expanded'], 'true');
  press(menu, 'ArrowDown');
  assert.equal(h.document.activeElement, menu.items[0]);
  assert.deepEqual(selected, []);
  menu.items[0].events.click();
  assert.deepEqual(selected, ['recent']);
  assert.equal(menu.menu.hidden, true);
  assert.equal(h.document.activeElement, menu.button);
  menu.toggle(true);
  press(menu, 'Escape');
  assert.equal(menu.menu.hidden, true);
  assert.equal(h.document.activeElement, menu.button);
});

test('Tab dismisses choices without trapping focus; disabled menus cannot open', () => {
  const h = harness();
  const menu = new h.ChoiceMenu('Sort', [['a', 'A'], ['b', 'B']], () => {});
  menu.setValue('a');
  menu.toggle(true);
  assert.equal(press(menu, 'Tab').prevented, false);
  assert.equal(menu.menu.hidden, true);
  assert.equal(h.document.activeElement, menu.button);
  menu.button.disabled = true;
  menu.toggle(true);
  assert.equal(menu.menu.hidden, true);
  assert.equal(menu.button.attrs['aria-expanded'], 'false');
});

test('pointer focus between menu options stays open until click, while focus leaving dismisses', async () => {
  const h = harness();
  const selected = [];
  const menu = new h.ChoiceMenu('Sort', [['recent', 'Recent'], ['popular', 'Popular']], value => selected.push(value));
  menu.setValue('recent');
  menu.toggle(true);

  // During native pointer focus transfer, activeElement is temporarily outside
  // the menu. A microtask can run before the destination receives focus.
  h.document.activeElement = null;
  menu.root.events.focusout({ relatedTarget: menu.items[1] });
  await Promise.resolve();
  assert.equal(menu.menu.hidden, false);

  menu.items[1].focus();
  menu.items[1].events.click();
  assert.deepEqual(selected, ['popular']);
  assert.equal(menu.menu.hidden, true);
  assert.equal(h.document.activeElement, menu.button);

  menu.toggle(true);
  menu.root.events.focusout({ relatedTarget: h.node('button') });
  await Promise.resolve();
  assert.equal(menu.menu.hidden, true);

  menu.toggle(true);
  menu.root.events.focusout({ relatedTarget: null });
  await Promise.resolve();
  assert.equal(menu.menu.hidden, true);
});

test('media progress handles seeking, missing duration, photos and closed viewers', () => {
  const h = harness();
  const bar = h.node('div');
  bar.fill = h.node('div');
  const video = { hidden: false, readyState: 1, duration: 80, currentTime: 20 };
  const root = { querySelector: key => key === '.xg-lb-video' ? video : bar };
  h.renderMediaProgress(root, true);
  assert.equal(bar.hidden, false);
  assert.equal(bar.fill.style.transform, 'scaleX(0.25)');
  assert.equal(bar.attrs['aria-valuenow'], '25');
  video.duration = NaN;
  h.renderMediaProgress(root, true);
  assert.equal(bar.hidden, true);
  video.duration = 80;
  h.renderMediaProgress(root, false);
  assert.equal(bar.hidden, true);
  video.hidden = true;
  h.renderMediaProgress(root, true);
  assert.equal(bar.hidden, true);
});

test('both media frames expose the same navigation, zoom, help and progress controls', () => {
  const h = harness();
  const markup = h.mediaFrameMarkup();
  for (const name of ['xg-lb-close', 'xg-lb-prev', 'xg-lb-next', 'xg-zoom-out', 'xg-zoom-in', 'xg-zoom-fit', 'xg-lb-shortcuts', 'xg-lb-progress']) {
    assert.ok(markup.includes(name), name);
  }
  const css = source.slice(source.indexOf('  const CSS = `'), source.indexOf('  function injectStyles('));
  assert.match(css, /\.xg-lb\.xg-comment-media\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)/);
});

test('Shift+wheel accumulates small deltas and suppresses navigation inertia', () => {
  const h = harness();
  const state = { wheelAcc: 0, wheelAt: 0 };
  const steps = [];
  const move = delta => steps.push(delta);
  const event = { deltaY: 30, deltaX: 0, deltaMode: 0 };
  h.navigateMediaWheel(state, event, move);
  assert.deepEqual(steps, []);
  h.navigateMediaWheel(state, event, move);
  assert.deepEqual(steps, [1]);
  h.navigateMediaWheel(state, event, move);
  assert.deepEqual(steps, [1]);
});

test('Shift+Tab from the first comments menu wraps inside its dialog after dismissal', () => {
  const h = harness();
  const menu = new h.ChoiceMenu('Sort', [['recent', 'Recent']], () => {});
  const last = h.node('button');
  const viewer = new h.CommentsViewer({}, { media: [] });
  viewer.root = { querySelectorAll: () => [menu.button, last] };
  menu.setValue('recent');
  menu.toggle(true);
  let prevented = false;
  viewer.onKeyDown({
    key: 'Tab', shiftKey: true,
    target: { closest: selector => selector === '.xg-menu-wrap' ? menu.root : null },
    preventDefault() { prevented = true; }, stopPropagation() {},
  });
  assert.equal(prevented, true);
  assert.equal(menu.menu.hidden, true);
  assert.equal(h.document.activeElement, last);
});

test('gallery capture handling delegates menu arrows without moving the selected media', () => {
  const h = harness();
  const menu = new h.ChoiceMenu('Sort', [['recent', 'Recent'], ['popular', 'Popular']], () => {});
  const gallery = Object.create(h.Gallery.prototype);
  gallery.checkViewer = () => true;
  gallery.moveGridSelection = () => assert.fail('Menu keys must not navigate the gallery');
  menu.setValue('recent');
  menu.toggle(true);
  gallery.onKeyDown({
    key: 'End', target: { closest: selector => selector === '.xg-menu-wrap' ? menu.root : null },
    preventDefault() {}, stopPropagation() {},
  });
  assert.equal(h.document.activeElement, menu.items[1]);
});

test('player volume is shared across viewers while GIF and detached-player events preserve preferences', () => {
  const h = harness();
  h.context.settings = { sound: true, volume: 0.4 };
  h.context.DEFAULT_SETTINGS = { volume: 0.5 };
  let saves = 0;
  h.context.saveSettings = () => saves++;
  const gallery = Object.create(h.Gallery.prototype);
  gallery.renderSoundButton = () => {};
  gallery.lightboxIndex = -1;
  const video = h.node('video');
  video.setAttribute('src', 'fixture.mp4');
  video.volume = 0.8; video.muted = false;
  const gif = { kind: 'gif' };
  const gifPlayer = h.node('video');
  gallery.comments = { media: { video: gifPlayer, index: 0, tweet: { media: [gif] } } };
  gallery.syncPlayerVolume(video, { kind: 'video' });
  assert.equal(h.context.settings.volume, 0.8);
  assert.equal(gifPlayer.muted, true);
  assert.equal(gifPlayer.volume, 0.8);
  gallery.syncPlayerVolume(video, gif);
  video.removeAttribute('src');
  video.volume = 0.1;
  gallery.syncPlayerVolume(video, { kind: 'video' });
  assert.equal(h.context.settings.volume, 0.8);
  assert.equal(saves, 1);
});

test('post links share background and foreground activation in every mode without double opening', () => {
  const h = harness();
  const opened = [];
  h.context.openInBackground = url => opened.push(['background', url]);
  h.context.openInForeground = url => opened.push(['foreground', url]);
  const event = extra => ({
    button: 0, target: { closest: () => ({ href: 'https://x.com/fixture/status/1' }) },
    preventDefault() { this.defaultPrevented = true; }, stopPropagation() {}, ...extra,
  });
  const click = event();
  h.openPostAction(click);
  h.openPostAction(click);
  for (const extra of [{ ctrlKey: true }, { metaKey: true }, { button: 1 }]) h.openPostAction(event(extra));
  h.openPostAction(event({ altKey: true }));
  h.openPostAction(event({ button: 2 }));
  assert.deepEqual(opened.map(([mode]) => mode), ['background', 'foreground', 'foreground', 'foreground']);
});
