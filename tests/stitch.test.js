const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const source = fs.readFileSync(path.join(__dirname, '..', 'x-gallery-mode.user.js'), 'utf8');

function harness(sizes, { encode = true, current = () => true } = {}) {
  const draws = [], images = [], downloads = [], timers = [], revoked = [];
  const blob = new Blob(['stitched pixels'], { type: 'image/png' });
  const canvas = {
    getContext: () => ({ drawImage: (...args) => draws.push(args) }),
    toBlob: callback => callback(encode ? blob : null),
  };
  const ctx = vm.createContext({
    Image: class {
      constructor() { images.push(this); }
      async decode() {
        const size = sizes[images.indexOf(this)];
        if (size instanceof Error) throw size;
        [this.naturalWidth, this.naturalHeight] = size;
      }
      removeAttribute() {}
    },
    el: () => canvas,
    fileDate: () => '20261128',
    GM: { download() { throw new Error('Generated files must download locally'); } },
    URL: { createObjectURL: () => 'blob:download', revokeObjectURL: url => revoked.push(url) },
    setTimeout: fn => timers.push(fn),
    document: {
      createElement: () => ({ click() { downloads.push({ url: this.href, name: this.download }); }, remove() {} }),
      body: { append() {} },
    },
    console, Blob,
  });
  vm.runInContext(
    source.slice(source.indexOf('  const mediaUrl ='), source.indexOf('\n', source.indexOf('  const mediaUrl ='))) +
    source.slice(source.indexOf('  function downloadTarget('), source.indexOf('  /* ═', source.indexOf('  async function photoPng('))) +
    '\nObject.assign(globalThis, { downloadTarget, downloadItem, photoPng, stitchPhotos: typeof stitchPhotos === "function" ? stitchPhotos : null });', ctx);
  const media = sizes.map((_, i) => ({ kind: 'photo', base: `https://pbs.twimg.com/media/${i}`, ext: 'jpg', index: i + 1 }));
  return { ctx, media, canvas, blob, draws, images, downloads, timers, revoked, current };
}

test('stitching joins every original left to right at a common height without cropping', async () => {
  const h = harness([[600, 300], [300, 600], [600, 400]]);
  assert.equal(typeof h.ctx.stitchPhotos, 'function');
  const result = await h.ctx.stitchPhotos(h.media);
  assert.equal(result.blob, h.blob);
  assert.equal(result.w, 2400);
  assert.equal(result.h, 600);
  assert.deepEqual(h.draws.map(args => args.slice(1)), [[0, 0, 1200, 600], [1200, 0, 300, 600], [1500, 0, 900, 600]]);
  assert.deepEqual(h.draws.map(args => h.images.indexOf(args[0])), [0, 1, 2]);
  assert.ok(h.images.every(image => image.crossOrigin === 'anonymous' && image.src.endsWith('name=orig')));
  assert.equal(h.canvas.width, 0, 'Release canvas storage after encoding');
});

test('large stitched output stays within canvas size and pixel bounds', async () => {
  const h = harness([[16000, 8000], [16000, 8000], [16000, 8000], [16000, 8000]]);
  assert.equal(typeof h.ctx.stitchPhotos, 'function');
  const result = await h.ctx.stitchPhotos(h.media);
  assert.ok(result.h > 0 && result.w <= 16384 && result.h <= 16384);
  assert.ok(result.w * result.h <= 32_000_000);
  assert.equal(h.draws.reduce((sum, args) => sum + args[3], 0), result.w);
});

test('stitching rejects incomplete, mixed-media, failed and unencodable groups', async () => {
  for (const kind of ['gif', 'video', 'text']) {
    const h = harness([[10, 20], [10, 20]]);
    assert.equal(typeof h.ctx.stitchPhotos, 'function');
    h.media[1].kind = kind;
    await assert.rejects(h.ctx.stitchPhotos(h.media));
    assert.equal(h.images.length, 0);
  }
  for (const sizes of [[[10, 20]], [[10, 20], new Error('decode failed')], [[0, 0], [10, 20]]]) {
    const h = harness(sizes);
    await assert.rejects(h.ctx.stitchPhotos(h.media));
  }
  const h = harness([[10, 20], [10, 20]], { encode: false });
  await assert.rejects(h.ctx.stitchPhotos(h.media));
  assert.equal(h.canvas.width, 0);
});

test('cancelled stitching stops before loading more photos', async () => {
  const h = harness([[10, 20], [10, 20]]);
  assert.equal(typeof h.ctx.stitchPhotos, 'function');
  const result = await h.ctx.stitchPhotos(h.media, () => h.images.length === 0);
  assert.equal(result, null);
  assert.equal(h.images.length, 1);
  assert.equal(h.draws.length, 0);
});

test('copy and save reuse the generated PNG with its attachment range filename', async () => {
  const h = harness([]);
  const item = {
    tweet: { screenName: 'artist', createdAt: '2026-11-28', id: '123' },
    media: { kind: 'photo', blob: h.blob, objectUrl: 'blob:stitched', ext: 'png', index: '1-3' },
  };
  assert.equal(h.ctx.downloadTarget(item).url, 'blob:stitched');
  assert.equal(await h.ctx.photoPng(item.media), h.blob);
  await h.ctx.downloadItem(item);
  assert.deepEqual(h.downloads, [{ url: 'blob:download', name: 'artist_20261128_123_1-3.png' }]);
  h.timers.forEach(fn => fn());
  assert.deepEqual(h.revoked, ['blob:download']);
  assert.equal(h.images.length, 0);
});
