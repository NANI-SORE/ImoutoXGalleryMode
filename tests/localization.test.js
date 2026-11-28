const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const root = path.join(__dirname, '..');
const main = fs.readFileSync(path.join(root, 'x-gallery-mode.user.js'), 'utf8');
const companion = fs.readFileSync(path.join(root, 'x-gallery-local-check.user.js'), 'utf8');
function section(source, start, end) {
  const a = source.indexOf(start),
    b = source.indexOf(end, a);
  assert.ok(a >= 0 && b > a, `Missing section: ${start}`);
  return source.slice(a, b);
}
function locale(lang, cookie = '', browser = 'en-US') {
  const ctx = vm.createContext({
    document: { documentElement: { lang }, cookie },
    navigator: { language: browser },
  });
  vm.runInContext(
    section(main, '  const LANG =', '  /* ═') + '\nglobalThis.api = { LANG, STRINGS, T };',
    ctx,
  );
  return { ctx, ...ctx.api };
}
function companionLocale(lang, cookie = '', browser = 'en-US') {
  const ctx = vm.createContext({
    document: { documentElement: { lang }, cookie },
    navigator: { language: browser },
  });
  vm.runInContext(
    section(companion, '  const ru =', '  // Incremental') + '\nglobalThis.strings = T;',
    ctx,
  );
  return ctx.strings;
}
function checkKeys(source, en, ru) {
  assert.deepEqual(Object.keys(en).sort(), Object.keys(ru).sort());
  for (const [lang, table] of Object.entries({ en, ru })) {
    for (const [key, value] of Object.entries(table)) {
      assert.equal(typeof value, 'string', `${lang}.${key}`);
      assert.ok(value.trim(), `${lang}.${key} is empty`);
      if (lang === 'ru') assert.match(value, /[а-яё]/i, `Missing Russian translation: ${key}`);
    }
    for (const match of source.matchAll(/\bT\.([A-Za-z_$][\w$]*)/g)) {
      assert.ok(Object.hasOwn(table, match[1]), `Missing ${lang}.${match[1]}`);
    }
  }
}

test('every main UI key has nonempty English and Russian translations', () => {
  const { STRINGS } = locale('en');
  checkKeys(main, STRINGS.en, STRINGS.ru);
});
test('every companion UI key has nonempty English and Russian translations', () => {
  checkKeys(companion, companionLocale('en'), companionLocale('ru'));
});
test('both scripts select X language first, then its cookie, then browser language', () => {
  for (const [lang, cookie, browser, expected] of [
    ['RU-ru', '', 'en-US', 'ru'],
    ['en', 'lang=ru', 'ru', 'en'],
    ['', 'a=1; lang=RU; b=2', 'en-US', 'ru'],
    ['', '', 'ru-RU', 'ru'],
    ['', '', 'en-GB', 'en'],
    ['de', 'lang=ru', 'ru', 'en'],
    ['', '', '', 'en'],
  ]) {
    const { T, STRINGS } = locale(lang, cookie, browser);
    assert.equal(T.tab, STRINGS[expected].tab);
    assert.equal(companionLocale(lang, cookie, browser).check, companionLocale(expected).check);
  }
});
test('metadata describes both scripts in both supported languages', () => {
  for (const source of [main, companion]) {
    for (const field of ['name', 'description']) {
      assert.match(source, new RegExp(`^// @${field}\\s+\\S.+$`, 'm'));
      assert.match(source, new RegExp(`^// @${field}:ru\\s+.*[а-яё]`, 'mi'));
    }
  }
});
for (const lang of ['en', 'ru']) {
  test(`${lang}: user-facing errors are localized while raw exceptions retain diagnostic details`, () => {
    const { ctx, T } = locale(lang);
    vm.runInContext(
      section(main, '  class ApiError', '  const ApiStatus') +
        '\nglobalThis.errors = {ApiError, userErrorMessage};',
      ctx,
    );
    const { ApiError, userErrorMessage: message } = ctx.errors;
    const external = new ApiError('Server error in an arbitrary language', {
      status: 500,
      external: true,
    });
    assert.equal(message(external), `${T.apiRejected} (HTTP 500)`);
    assert.equal(external.message, 'Server error in an arbitrary language');
    assert.equal(message(new ApiError('Private server detail', { external: true })), T.apiRejected);
    assert.equal(message(new ApiError(T.homeUnavailable)), T.homeUnavailable);
    for (const status of [401, 403])
      assert.equal(
        message(new ApiError('unauthorized', { status, external: true })),
        T.loginRequired,
      );
    for (const detail of [
      'Failed to fetch',
      'NetworkError when attempting to fetch resource',
      'Load failed',
      'offline',
    ]) {
      assert.equal(message(new Error(detail)), T.networkError);
    }
    assert.equal(message({ name: 'TimeoutError' }), T.requestTimeout);
    assert.equal(message({ name: 'AbortError' }), T.requestCancelled);
    assert.equal(message(new TypeError('Cannot read properties of undefined')), T.error);
    assert.equal(message(null), T.error);
  });
  test(`${lang}: counters and dates follow the selected interface language`, () => {
    const { ctx, T } = locale(lang);
    Object.assign(ctx, { escapeHtml: String, postLink: String, ICONS: { comment: '<svg/>' } });
    vm.runInContext(
      section(main, '  function formatCount(', '  const ICONS =') +
        '\nglobalThis.display = {formatCount, formatDate, monthLabel, commentCountMarkup};',
      ctx,
    );
    const { formatCount, formatDate, monthLabel, commentCountMarkup } = ctx.display;
    assert.equal(formatCount(0), '0');
    assert.equal(formatCount(42), '42');
    const count = formatCount(1500);
    assert.match(count, lang === 'ru' ? /1,5\s*тыс\./ : /1\.5K/);
    assert.match(formatCount(2500000), lang === 'ru' ? /2,5\s*млн/ : /2\.5M/);
    assert.match(monthLabel(new Date(2020, 0, 15)), lang === 'ru' ? /Январь 2020/ : /January 2020/);
    assert.match(formatDate(new Date(2020, 0, 15)), lang === 'ru' ? /янв/ : /Jan/);
    const html = commentCountMarkup({ replyCount: 1500, url: 'https://x.com/artist/status/1' });
    assert.ok(html.includes(T.comments));
    assert.ok(html.includes(T.viewComments));
    assert.ok(html.includes(T.commentsClickHint));
    assert.ok(html.includes(count));
    assert.equal(commentCountMarkup({ replyCount: undefined }), '');
  });
}
