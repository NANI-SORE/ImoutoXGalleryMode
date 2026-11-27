const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const source = fs.readFileSync(path.join(__dirname, '..', 'x-gallery-mode.user.js'), 'utf8');
function section(a, b) {
  const from = source.indexOf(a),
    to = source.indexOf(b, from);
  assert.ok(from >= 0 && to > from);
  return source.slice(from, to);
}
function harness() {
  const writes = [],
    notices = [];
  const settings = { copyPostDomain: 'fxtwitter.com' };
  const ctx = vm.createContext({
    URL,
    settings,
    navigator: { clipboard: { writeText: async text => writes.push(text) } },
    T: { postUrlCopied: 'copied', postUrlCopyFailed: 'failed' },
    showLikeNotice: (...args) => notices.push(args),
  });
  vm.runInContext(
    section('  function normalizePostLinkDomain(', '  const settings =') +
      section('  function copiedPostUrl(', '  function postTextMarkup(') +
      'globalThis.actions = {' +
      section('    async copyPostUrl(', '    copyLightboxPhoto()') +
      '};',
    ctx,
  );
  return { ctx, settings, writes, notices };
}
test('copied link domains normalize common input and reject paths, credentials, ports and malformed hosts', () => {
  const { ctx } = harness();
  const normalize = ctx.normalizePostLinkDomain;
  for (const input of [
    'FxTwitter.com',
    'https://fxtwitter.com/',
    'http://fxtwitter.com',
    ' fxtwitter.com. ',
  ])
    assert.equal(normalize(input), 'fxtwitter.com');
  assert.equal(normalize(''), 'x.com');
  assert.equal(normalize('sub.example.org'), 'sub.example.org');
  for (const input of [
    'https://example.com/post',
    'user@example.com',
    'example.com:8443',
    'example.com?q=1',
    'example.com#x',
    'javascript:alert(1)',
    'example.com\\x',
    'example..com',
    '-example.com',
    'localhost',
  ])
    assert.equal(normalize(input), '', input);
});
test('copied links strip media suffixes and tracking, force HTTPS and use the chosen host', () => {
  const { ctx } = harness();
  assert.equal(
    ctx.copiedPostUrl({ url: 'http://twitter.com/artist/status/123/photo/2?s=20#x' }),
    'https://fxtwitter.com/artist/status/123',
  );
  assert.equal(
    ctx.copiedPostUrl({ url: 'https://x.com/i/web/status/456/video/1' }, 'vx.example'),
    'https://vx.example/i/web/status/456',
  );
  for (const url of [
    'https://x.com/home',
    'javascript:alert(1)',
    'https://x.com/artist/status/123/garbage',
  ])
    assert.throws(() => ctx.copiedPostUrl({ url }));
});
test('copy requests toast only after completion, reject duplicate actions and recover from clipboard denial', async () => {
  const { ctx, writes, notices } = harness(),
    g = ctx.actions,
    item = { tweet: { url: 'https://x.com/artist/status/123' } };
  let release;
  ctx.navigator.clipboard.writeText = text => {
    writes.push(text);
    return new Promise(r => (release = r));
  };
  const pending = g.copyPostUrl(item);
  await g.copyPostUrl(item);
  assert.equal(writes.length, 1);
  assert.equal(notices.length, 0);
  release();
  await pending;
  assert.equal(notices[0][0], 'copied');
  assert.equal(notices[0][1].success, true);
  assert.equal(g.copyInProgress, false);
  ctx.navigator.clipboard.writeText = async () => {
    throw new Error('denied');
  };
  await g.copyPostUrl(item);
  assert.equal(notices.at(-1)[0], 'failed');
  assert.equal(g.copyInProgress, false);
});
