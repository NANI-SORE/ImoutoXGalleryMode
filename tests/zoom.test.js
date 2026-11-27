const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { test } = require('node:test');
const source = fs.readFileSync(
  require('node:path').join(__dirname, '..', 'x-gallery-mode.user.js'),
  'utf8',
);
class Node {
  constructor() {
    this.style = {};
    this.listeners = {};
    this.hidden = false;
    this.classes = new Set();
    this.captured = new Set();
    this.clientWidth = 800;
    this.clientHeight = 600;
    this.classList = {
      contains: n => this.classes.has(n),
      toggle: (n, on) => (on ? this.classes.add(n) : this.classes.delete(n)),
    };
  }
  addEventListener(n, fn) {
    this.listeners[n] = fn;
  }
  getBoundingClientRect() {
    return {
      left: 10,
      top: 50,
      width: this.clientWidth,
      height: this.clientHeight,
      bottom: 50 + this.clientHeight,
    };
  }
  setPointerCapture(id) {
    this.captured.add(id);
  }
  hasPointerCapture(id) {
    return this.captured.has(id);
  }
  releasePointerCapture(id) {
    this.captured.delete(id);
  }
}
function harness() {
  const elements = Object.fromEntries(
    ['viewport', 'img', 'video', 'out', 'in', 'fit'].map(k => [k, new Node()]),
  );
  elements.video.hidden = true;
  const frames = new Map();
  let nextFrame = 0;
  const lb = { querySelector: s => elements[s.split('-').at(-1)] };
  const zooms = [];
  const ctx = vm.createContext({
    requestAnimationFrame: fn => {
      frames.set(++nextFrame, fn);
      return nextFrame;
    },
    cancelAnimationFrame: id => frames.delete(id),
    ResizeObserver: class {
      constructor(fn) {
        this.fn = fn;
      }
      observe() {}
    },
    clamp: (v, a, b) => Math.min(b, Math.max(a, v)),
    Date,
  });
  const a = source.indexOf('  class LightboxZoom');
  const b = source.indexOf('  /* ═', a);
  vm.runInContext(source.slice(a, b) + '\nglobalThis.LightboxZoom=LightboxZoom;', ctx);
  const z = new ctx.LightboxZoom(lb, n => zooms.push(n));
  z.setMedia(1600, 1000);
  function event(id, x, y, type = 'touch', target = elements.img) {
    return {
      pointerId: id,
      clientX: x,
      clientY: y,
      pointerType: type,
      button: 0,
      target,
      preventDefault() {},
      stopPropagation() {},
    };
  }
  function flushFrames() {
    const batch = [...frames.values()];
    frames.clear();
    for (const fn of batch) fn();
  }
  return { z, e: elements, zooms, event, frames, flushFrames };
}
test('photo fit uses metadata and keeps media inside viewport', () => {
  const { z, e } = harness();
  assert.equal(e.img.style.width, '768px');
  assert.equal(e.img.style.height, '480px');
  assert.equal(z.scale, 1);
  assert.equal(e.out.disabled, true);
  assert.equal(e.fit.textContent, '100%');
});
test('zoom preserves the image point beneath the cursor', () => {
  const { z } = harness();
  const x = 460,
    y = 380;
  const beforeX = (x - 410 - z.x) / z.scale,
    beforeY = (y - 350 - z.y) / z.scale;
  z.zoomTo(2, x, y);
  assert.equal((x - 410 - z.x) / z.scale, beforeX);
  assert.equal((y - 350 - z.y) / z.scale, beforeY);
});
test('wheel zoom and maximum/minimum clamp are bounded', () => {
  const { z, e } = harness();
  z.wheel({ deltaY: -450, deltaX: 0, deltaMode: 0, clientX: 410, clientY: 350 });
  assert.ok(z.scale > 2);
  z.zoomTo(50);
  assert.equal(z.scale, 10);
  assert.equal(e.in.disabled, true);
  z.zoomTo(0.2);
  assert.equal(z.scale, 1);
  assert.equal(z.x, 0);
  assert.equal(z.y, 0);
});
test('mouse drag pans and cannot move the media out of view', () => {
  const { z, e, event, flushFrames } = harness();
  z.zoomTo(2);
  z.pointerDown(event(1, 410, 350, 'mouse'));
  z.pointerMove(event(1, 510, 430, 'mouse'));
  assert.equal(z.x, 100);
  assert.equal(z.y, 80);
  z.pointerMove(event(1, 9000, 9000, 'mouse'));
  assert.equal(z.x, 368);
  assert.equal(z.y, 180);
  assert.ok(z.suppressClickUntil > Date.now());
  z.pointerEnd(event(1, 9000, 9000, 'mouse'));
  flushFrames();
  assert.equal(e.viewport.captured.size, 0);
  assert.equal(e.viewport.classes.has('xg-panning'), false);
});
test('pinch zoom starts from fit and can continue as a one-finger pan', () => {
  const { z, event } = harness();
  z.pointerDown(event(1, 360, 350));
  z.pointerDown(event(2, 460, 350));
  z.pointerMove(event(2, 560, 350));
  assert.equal(z.scale, 2);
  z.pointerEnd(event(2, 560, 350));
  const before = z.x;
  z.pointerMove(event(1, 380, 350));
  assert.equal(z.x, before + 20);
});
test('next item resets zoom, pan and pointer capture', () => {
  const { z, e, event } = harness();
  z.zoomTo(3);
  z.pointerDown(event(1, 410, 350, 'mouse'));
  z.pointerMove(event(1, 440, 380, 'mouse'));
  z.setMedia(1000, 1600);
  assert.equal(z.scale, 1);
  assert.equal(z.x, 0);
  assert.equal(z.y, 0);
  assert.equal(z.pointers.size, 0);
  assert.equal(e.viewport.captured.size, 0);
  assert.equal(e.img.style.height, '600px');
});
test('resize reclamps pan while preserving zoom', () => {
  const { z, e } = harness();
  z.zoomTo(3);
  z.x = 9999;
  z.y = 9999;
  e.viewport.clientWidth = 400;
  e.viewport.clientHeight = 300;
  z.render();
  assert.equal(z.scale, 3);
  assert.equal(z.x, 352);
  assert.equal(z.y, 195);
});
test('videos use aspect ratio metadata without becoming 16 by 9 pixels', () => {
  const { z, e } = harness();
  e.img.hidden = true;
  e.video.hidden = false;
  z.setMedia(16, 9);
  assert.equal(e.video.style.width, '768px');
  assert.equal(e.video.style.height, '432px');
  z.zoomTo(2);
  assert.match(e.video.style.transform, /scale\(2\)/);
});
test('video control strip keeps its native pointer actions', () => {
  const { z, e, event } = harness();
  e.img.hidden = true;
  e.video.hidden = false;
  e.video.controls = true;
  z.setMedia(16, 9);
  z.zoomTo(2);
  z.pointerDown(event(1, 410, 630, 'mouse', e.video));
  assert.equal(z.pointers.size, 0);
  z.pointerDown(event(1, 410, 200, 'mouse', e.video));
  assert.equal(z.pointers.size, 1);
});
test('double-click toggles zoom, and controls reset or step it', () => {
  const { z, e, event } = harness();
  e.viewport.listeners.dblclick(event(1, 410, 350, 'mouse'));
  assert.equal(z.scale, 2.5);
  e.viewport.listeners.dblclick(event(1, 410, 350, 'mouse'));
  assert.equal(z.scale, 1);
  e.in.listeners.click();
  assert.equal(z.scale, 1.4);
  e.out.listeners.click();
  assert.equal(z.scale, 1);
  e.in.listeners.click();
  e.fit.listeners.click();
  assert.equal(z.scale, 1);
});
test('panning click suppression prevents click-through after a drag', () => {
  const { z, e, event } = harness();
  z.zoomTo(2);
  z.pointerDown(event(1, 410, 350, 'mouse'));
  z.pointerMove(event(1, 450, 350, 'mouse'));
  z.pointerEnd(event(1, 450, 350, 'mouse'));
  let prevented = false,
    stopped = false;
  e.viewport.listeners.click({
    preventDefault() {
      prevented = true;
    },
    stopImmediatePropagation() {
      stopped = true;
    },
  });
  assert.ok(prevented && stopped);
});

test('a burst of pan events paints once, without layout reads or control rewrites', () => {
  const { z, e, event, frames, flushFrames } = harness();
  z.zoomTo(3);
  z.pointerDown(event(1, 410, 350, 'mouse'));
  let writes = 0,
    controls = 0;
  e.img.style = new Proxy(e.img.style, {
    set(target, key, value) {
      assert.equal(key, 'transform');
      writes++;
      target[key] = value;
      return true;
    },
  });
  for (const key of ['clientWidth', 'clientHeight'])
    Object.defineProperty(e.viewport, key, {
      get() {
        throw new Error('layout read during pan');
      },
    });
  e.viewport.getBoundingClientRect = () => {
    throw new Error('layout read during pan');
  };
  let text = e.fit.textContent;
  Object.defineProperty(e.fit, 'textContent', {
    get: () => text,
    set: v => {
      controls++;
      text = v;
    },
  });
  for (let i = 1; i <= 100; i++) z.pointerMove(event(1, 410 + i, 350 + i, 'mouse'));
  assert.equal(writes, 0);
  assert.equal(frames.size, 1);
  assert.equal(z.x, 100);
  assert.equal(z.y, 100);
  flushFrames();
  assert.equal(writes, 1);
  assert.equal(controls, 0);
  assert.match(e.img.style.transform, /100px, 100px/);
});
test('pinch and wheel coalesce paints and use cached viewport geometry', () => {
  const { z, e, event, frames, flushFrames } = harness();
  z.pointerDown(event(1, 360, 350));
  z.pointerDown(event(2, 460, 350));
  e.viewport.getBoundingClientRect = () => {
    throw new Error('layout read during pinch');
  };
  let writes = 0;
  e.img.style = new Proxy(e.img.style, {
    set(target, key, value) {
      assert.equal(key, 'transform');
      writes++;
      target[key] = value;
      return true;
    },
  });
  z.pointerMove(event(2, 510, 350));
  z.pointerMove(event(2, 560, 350));
  z.wheel({ deltaMode: 0, deltaY: -20, clientX: 410, clientY: 350 });
  assert.equal(frames.size, 1);
  assert.equal(writes, 0);
  flushFrames();
  assert.equal(writes, 1);
  assert.ok(z.scale > 2);
});
test('switching media cancels queued pan paint and resets the next item', () => {
  const { z, e, event, frames, flushFrames } = harness();
  z.zoomTo(3);
  z.pointerDown(event(1, 410, 350, 'mouse'));
  z.pointerMove(event(1, 450, 390, 'mouse'));
  assert.equal(frames.size, 1);
  z.setMedia(1000, 1600);
  assert.equal(frames.size, 0);
  flushFrames();
  assert.equal(z.scale, 1);
  assert.match(e.img.style.transform, /scale\(1\)/);
  assert.equal(e.viewport.classes.has('xg-panning'), false);
});
