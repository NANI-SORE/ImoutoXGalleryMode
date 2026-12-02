const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { test } = require('node:test');
const source = fs.readFileSync(require('node:path').join(__dirname, '..', 'x-gallery-mode.user.js'), 'utf8');

function harness() {
  const start = source.indexOf('  function translationLanguage(');
  assert.ok(start >= 0, 'Shared post translation exists');
  const end = source.indexOf('  const LIKE_CACHE_MS', start);
  let session = { viewer: 'test' };
  const calls = [];
  const ctx = vm.createContext({
    TextDecoder, AbortController, AbortSignal, URL, setTimeout, clearTimeout,
    document: { documentElement: { lang: 'ru' }, cookie: '', querySelectorAll: () => [], getElementById: () => null },
    navigator: { language: 'en-US' }, LANG: 'ru', BEARER: 'test', csrfToken: () => 'test',
    T: new Proxy({}, { get: (_, key) => key }),
    ViewerSession: { current: () => session },
    XWebApi: { get: async () => ({}), transaction: async () => 'test-transaction' },
    ApiError: class extends Error { constructor(message, options) { super(message); Object.assign(this, options); } },
    ApiStatus: { record: () => ({ retryAt: Date.now() + 60000 }) },
    userErrorMessage: e => e.message, showLikeNotice() {},
    cleanText: text => text.trim(), escapeHtml: text => String(text).replaceAll('<', '&lt;'),
    postBodyMarkup: text => `<div>${text}</div>`,
    fetch: async (...args) => { calls.push(args); return ctx.response; },
  });
  vm.runInContext(source.slice(start, end) + '\nObject.assign(globalThis, {readPostTranslation, fetchPostTranslation, PostTranslations, translationLanguage, translationMarkup, translatePostAction});', ctx);
  return { ctx, calls, switchSession() { session = { viewer: 'other' }; ctx.PostTranslations.syncSession(); } };
}
function stream(lines, chunkSize = 7) {
  const bytes = new TextEncoder().encode(lines);
  let offset = 0;
  return { body: new ReadableStream({ pull(controller) {
    if (offset >= bytes.length) controller.close();
    else { controller.enqueue(bytes.slice(offset, offset + chunkSize)); offset += chunkSize; }
  } }) };
}
const line = (text, content_type = 'POST') => JSON.stringify({ result: { content_type, text } });

test('translation reads fragmented UTF-8, blank lines and a final line without newline; ignores poll text', async () => {
  const { ctx } = harness();
  const result = await ctx.readPostTranslation(stream(`\n${line('Привет ')}\r\n${line('choice', 'POLL')}\n${line('мир')}`, 1));
  assert.equal(result, 'Привет мир');
});

test('translation rejects empty, malformed, oversized and server-error streams', async () => {
  const { ctx } = harness();
  for (const payload of ['', '{}\n', 'not json\n', line('x'.repeat(1048577)), `${line('partial')}\n{"error":{"code":1,"message":"private detail"}}`]) {
    await assert.rejects(ctx.readPostTranslation(stream(payload, 65536)), e => !e.message.includes('private detail'));
  }
});

test('translation request uses the post ID, target language and existing session; HTTP failure is not parsed as text', async () => {
  const h = harness();
  h.ctx.response = { ...stream(line('translated')), ok: true, status: 200 };
  assert.equal(await h.ctx.fetchPostTranslation('123', 'ru'), 'translated');
  const [url, options] = h.calls[0];
  assert.equal(url, 'https://api.x.com/2/grok/translation.json');
  assert.equal(options.credentials, 'include');
  assert.deepEqual(JSON.parse(options.body), { content_type: 'POST', id: '123', dst_lang: 'ru' });
  assert.equal(options.headers['x-client-transaction-id'], 'test-transaction');
  h.ctx.response = { ok: false, status: 429 };
  await assert.rejects(h.ctx.fetchPostTranslation('123', 'ru'), e => e.status === 429 && e.retryAt > Date.now());
});

test('translation deduplicates pending actions, caches toggles and leaves originals untouched', async () => {
  const h = harness(), tweet = { id: '123', text: 'original' };
  let finish;
  h.ctx.fetchPostTranslation = () => new Promise(resolve => { finish = resolve; h.calls.push('request'); });
  const state = h.ctx.PostTranslations.get(tweet);
  const first = h.ctx.PostTranslations.toggle(state);
  await h.ctx.PostTranslations.toggle(state);
  assert.equal(h.calls.length, 1);
  finish('translated'); await first;
  assert.equal(state.translated, 'translated'); assert.equal(state.show, true);
  await h.ctx.PostTranslations.toggle(state); assert.equal(state.show, false);
  await h.ctx.PostTranslations.toggle(state); assert.equal(state.show, true);
  assert.equal(h.calls.length, 1); assert.equal(tweet.text, 'original');
});

test('translation failures are retryable and account switches discard stale responses', async () => {
  const h = harness(), tweet = { id: '123', text: 'original' };
  h.ctx.fetchPostTranslation = async () => { throw new Error('failed'); };
  const state = h.ctx.PostTranslations.get(tweet);
  await h.ctx.PostTranslations.toggle(state);
  assert.equal(state.show, false); assert.ok(state.error); assert.equal(state.busy, false);
  let finish;
  h.ctx.fetchPostTranslation = () => new Promise(resolve => { finish = resolve; });
  const pending = h.ctx.PostTranslations.toggle(state);
  h.switchSession(); finish('stale'); await pending;
  assert.equal(state.translated, '');
  const fresh = h.ctx.PostTranslations.get(tweet);
  assert.notEqual(fresh, state); assert.equal(fresh.show, false);
});

test('translation language follows X display language, preserving regional language tags', () => {
  const { ctx } = harness();
  ctx.document.documentElement.lang = 'zh-Hant';
  assert.equal(ctx.translationLanguage(), 'zh-Hant');
  ctx.document.documentElement.lang = 'invalid value';
  assert.equal(ctx.translationLanguage(), 'en-US');
});

test('translation shortcut follows selection even when focus remains on another post; a quote in the selection stays independent', () => {
  const { ctx } = harness();
  const a = {id:'1',text:'a'}, b = {id:'2',text:'b'}, quote = {id:'3',text:'quote'};
  const aState = ctx.PostTranslations.get(a), bState = ctx.PostTranslations.get(b), quoteState = ctx.PostTranslations.get(quote);
  const actions=[]; ctx.PostTranslations.toggle = state => actions.push(state.id);
  const host={dataset:{translationKey:aState.key}};
  const target={closest: selector=>selector === '.xg-translation' ? host : null};
  const event={type:'keydown',target,preventDefault(){},stopPropagation(){}};
  ctx.translatePostAction(event,b);
  assert.deepEqual(actions,['2']);
  b.quote=quote; host.dataset.translationKey=quoteState.key;
  ctx.translatePostAction(event,b);
  assert.deepEqual(actions,['2','3']);
});

test('aborting a stalled translation releases the stream without returning partial text', async () => {
  const { ctx } = harness(), controller = new AbortController();
  let cancelled=false;
  const response={body:new ReadableStream({start(c){c.enqueue(new TextEncoder().encode(line('partial')+'\n'));},cancel(){cancelled=true;}})};
  const pending=ctx.readPostTranslation(response,controller.signal);
  await new Promise(resolve=>setImmediate(resolve)); controller.abort();
  await assert.rejects(pending, {name:'AbortError'}); assert.equal(cancelled,true);
});
