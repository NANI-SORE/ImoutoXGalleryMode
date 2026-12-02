const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { test } = require('node:test');
const source = fs.readFileSync(
  require('node:path').join(__dirname, '..', 'x-gallery-mode.user.js'),
  'utf8',
);
function section(a, b) {
  const i = source.indexOf(a),
    j = source.indexOf(b, i);
  assert.ok(i >= 0 && j > i);
  return source.slice(i, j);
}
function node(tag = 'div', name = '', html = '') {
  const n = {
    tag,
    tagName: tag.toUpperCase(),
    className: name,
    innerHTML: html,
    children: [],
    dataset: {},
    attrs: {},
    events: {},
    style: {
      setProperty(k, v) {
        this[k] = v;
      },
    },
    hidden: false,
    scrollHeight: 600,
    clientHeight: 800,
    classes: new Set((name || '').split(' ')),
    query: new Map(),
    append(...xs) {
      this.children.push(...xs);
      for (const x of xs) x.parentElement = this;
    },
    insertBefore(child, before) {
      const index = this.children.indexOf(before);
      this.children.splice(index < 0 ? this.children.length : index, 0, child);
      child.parentElement = this;
    },
    contains(child) {
      return child === this || this.children.some(n => n.contains?.(child));
    },
    getBoundingClientRect() { return { top: 0, bottom: 200, left: 0, width: 300, height: 200 }; },
    get firstElementChild() { return this.children[0] || node(); },
    play() {
      this.playCount = (this.playCount || 0) + 1;
      this.playedAt = this.currentTime;
      return Promise.resolve();
    },
    pause() { this.paused = true; },
    load() {},
    prepend(...xs) {
      this.children.unshift(...xs);
    },
    remove() {
      this.removed = true;
    },
    addEventListener(k, f) {
      this.events[k] = f;
    },
    setAttribute(k, v) {
      this.attrs[k] = v;
    },
    getAttribute(k) {
      return this.attrs[k] ?? null;
    },
    removeAttribute(k) {
      delete this.attrs[k];
    },
    focus() {
      this.focused = true;
    },
    scrollIntoView() {},
    querySelector(k) {
      if (!this.query.has(k)) this.query.set(k, node(k === '.xg-lb-video' ? 'video' : 'button', k.slice(1)));
      return this.query.get(k);
    },
    querySelectorAll() {
      return [];
    },
    closest() {
      return null;
    },
  };
  if (tag === 'video') Object.assign(n, { currentTime: 0, duration: NaN, readyState: 0 });
  n.classList = {
    add: k => n.classes.add(k),
    remove: k => n.classes.delete(k),
    contains: k => n.classes.has(k),
    toggle(k, v) {
      if (v ?? !n.classes.has(k)) n.classes.add(k);
      else n.classes.delete(k);
    },
  };
  return n;
}
const esc = s =>
  String(s).replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
function harness() {
  const settings = {
      columns: 2,
      layout: 'rows',
      showText: true,
      multiMedia: 'all',
      showVideos: true,
      sound: true,
      volume: 0.4,
      hideDuplicates: true,
      replies: 'all',
    },
    writes = [],
    likeTargets = [],
    opened = [],
    measures = [];
  const doc = {
    cookie: '', documentElement: { lang: 'en' },
    createDocumentFragment: () => node(),
    createElement: () => node(),
    createElementNS: () => node(),
    activeElement: null,
  };
  const ctx = vm.createContext({
    ViewerSession: { current: () => 'test-viewer' },
    URL,
    URLSearchParams,
    document: doc,
    navigator: { language: 'en' },
    window: { getSelection: () => '' },
    location: { href: 'https://x.com/home', pathname: '/home' },
    settings,
    decodeEntities: x => x,
    escapeHtml: esc,
    dateLocale: 'en',
    debounce: fn => fn,
    setTimeout: () => 1,
    clearTimeout() {},
    clearInterval() {},
    requestAnimationFrame: () => 1,
    cancelAnimationFrame() {},
    el: (tag, name, html) => {
      const n = node(tag, name, html);
      if (name === 'xg-post-measure') measures.push(n);
      return n;
    },
    T: new Proxy({}, { get: (_, key) => key }),
    ICONS: { copies: 'copies', quote: 'quote', play: 'play' },
    mediaUrl: (m, v) => m.objectUrl || `${m.base}?format=${m.ext}&name=${v}`,
    formatCount: String,
    formatDate: () => 'date',
    formatDuration: () => '00:01',
    createLikeButton: tweet => {
      likeTargets.push(tweet.id);
      return node('button', 'xg-like-button');
    },
    commentCountMarkup: () => '',
    downloadTarget: item => ({ url: `https://pbs.twimg.com/${item.media.key}` }),
    openInBackground: url => opened.push(url),
    clamp: (n, a, b) => Math.max(a, Math.min(b, n)),
    saveSettings: () => writes.push('settings'),
    GRID_GAP: 10,
    COMPACT_BELOW: 150,
    NARROW_BELOW: 235,
    TINY_BELOW: 110,
    META_HEIGHT: 36,
    META_HEIGHT_COMPACT: 28,
    ROW_MAX_RATIO: 1.5,
    MAX_EMPTY_PAGES: 6,
    VARIANT_RANK: {},
    Image: class {},
    console,
  });
  vm.runInContext(
    section('  class ApiError', '  const ApiStatus') +
      section('  function parseHomeTimeline(', '  const HomeFeed =') +
      section(
        '  function parseMediaUrl(',
        '  /* ═══════════════════════════════════════════════════════════════════════\n     Post likes',
      ) +
      section('  function postOutlineContours(', '  const gallery = new Gallery();') +
      section('  function positionCount(', '  class CommentsViewer {') +
      '\nObject.assign(globalThis,{Gallery,normalizeTweet,parseHomeTimeline,postMarkup,postBodyMarkup,togglePostExpansion,refreshPostExpansion});',
    ctx,
  );
  const g = new ctx.Gallery();
  Object.assign(g, {
    isOpen: true,
    isHome: true,
    root: node(),
    grid: node(),
    status: node(),
    palette: { key: 'dark' },
  });
  g.grid.clientWidth = 610;
  g.root.scrollTop = 0;
  for (const k of [
    'renderHeading',
    'renderDupButton',
    'renderRepliesButton',
    'renderPostOutlines',
    'measureNavigationViewport',
    'ensureVariant',
  ])
    g[k] = () => {};
  return { ctx, g, settings, writes, likeTargets, opened, measures };
}
function raw(id = '1', text = 'Post', quote = null, photos = 1) {
  return {
    rest_id: id,
    legacy: {
      id_str: id,
      user_id_str: 'author',
      full_text: text,
      created_at: '2026-11-27T12:00:00Z',
      favorited: true,
      reply_count: 2,
      extended_entities: {
        media: Array.from({ length: photos }, (_, i) => ({
          media_key: `${id}-${i}`,
          type: 'photo',
          media_url_https: `https://pbs.twimg.com/media/${id}-${i}.jpg`,
          original_info: { width: 300, height: 200 },
        })),
      },
    },
    core: {
      user_results: {
        result: {
          legacy: {
            screen_name: 'artist',
            name: 'Artist',
            profile_image_url_https: 'https://pbs.twimg.com/a.jpg',
          },
        },
      },
    },
    ...(quote ? { quoted_status_result: { result: quote } } : {}),
  };
}
const textTweet = (h, id = 'text') =>
  h.ctx.normalizeTweet(raw(id, 'word '.repeat(250), raw('quote', 'Quoted text', null, 0), 0));

test('full note text, quote identity, author and counts survive normalization', () => {
  const { ctx } = harness(),
    r = raw();
  r.note_tweet = {
    note_tweet_results: {
      result: {
        text: 'Full note https://t.co/a',
        entity_set: { urls: [{ url: 'https://t.co/a', expanded_url: 'https://example.com/full' }] },
      },
    },
  };
  r.quoted_status_result = {
    result: { __typename: 'TweetWithVisibilityResults', tweet: raw('q', 'Quote') },
  };
  const t = ctx.normalizeTweet(r);
  assert.equal(t.text, 'Full note https://example.com/full');
  assert.equal(t.authorName, 'Artist');
  assert.equal(t.hasQuote, true);
  assert.equal(t.quote.id, 'q');
  assert.equal(t.quote.screenName, 'artist');
  assert.equal(t.liked, true);
});
test('unavailable and recursively nested quotes stay bounded with a visible fallback', () => {
  const { ctx } = harness(),
    r = raw();
  r.legacy.is_quote_status = true;
  r.legacy.quoted_status_id_str = '42';
  r.quoted_status_result = { result: { __typename: 'TweetTombstone' } };
  const t = ctx.normalizeTweet(r),
    html = ctx.postMarkup(t);
  assert.equal(t.quote, null);
  assert.match(html, /quoteUnavailable/);
  assert.match(html, /https:\/\/x.com\/i\/status\/42/);
  const loop = raw();
  loop.quoted_status_result = { result: loop };
  const bounded = ctx.normalizeTweet(loop);
  assert.equal(bounded.quote.quote.quote, null);
  assert.equal(bounded.quote.quote.quoteLimited, true);
});
test('REST quotes resolve through globalObjects instead of being lost on text-only feed posts', () => {
  const { ctx } = harness(),
    a = raw('1', 'Parent', null, 0),
    b = raw('2', 'Quote', null, 0);
  a.legacy.quoted_status_id_str = '2';
  const out = ctx.parseHomeTimeline({
    globalObjects: {
      tweets: { 1: a.legacy, 2: b.legacy },
      users: { author: { screen_name: 'artist' } },
    },
    timeline: {
      instructions: [
        { addEntries: { entries: [{ content: { item: { content: { tweet: { id: '1' } } } } }] } },
      ],
    },
  });
  assert.equal(out.tweets[0].quote.text, 'Quote');
  assert.equal(out.tweets[0].media.length, 0);
});
test('post markup escapes text and names, refuses executable links, and keeps legitimate links clickable', () => {
  const { ctx } = harness(),
    t = ctx.normalizeTweet(raw('1', '<img src=x onerror=alert(1)> https://example.com/a'));
  t.authorName = '<script>alert(1)</script>';
  t.avatar = 'javascript:alert(1)';
  t.url = 'javascript:alert(1)';
  const html = ctx.postMarkup(t);
  assert.doesNotMatch(html, /<script>|<img src=x|src="javascript:|href="javascript:/);
  assert.match(html, /&lt;script&gt;/);
  assert.match(html, /href="https:\/\/example.com\/a"/);
});
test('post and quote have independent collapsed bodies; grid text previews contain full text', () => {
  const { ctx } = harness(),
    t = ctx.normalizeTweet(
      raw('1', 'Long '.repeat(200), raw('2', 'Quote '.repeat(100), null, 0), 0),
    );
  const viewer = ctx.postMarkup(t),
    grid = ctx.postMarkup(t, { collapse: false });
  assert.equal((viewer.match(/data-collapsed="true"/g) || []).length, 2);
  assert.equal((viewer.match(/class="xg-expand"/g) || []).length, 2);
  assert.doesNotMatch(grid, /class="xg-expand"|data-collapsed/);
  assert.match(grid, /Long Long Long/);
  assert.match(grid, /Quote Quote Quote/);
});

test('quote media reserves its original aspect ratio and uses a finite fallback', () => {
  const { ctx } = harness();
  const tweet = ctx.normalizeTweet(raw('post', 'Post', raw('quoted', 'Quote', null, 2), 0));
  Object.assign(tweet.quote.media[0], { w: 900, h: 1600 });
  Object.assign(tweet.quote.media[1], { w: 0, h: NaN });
  const html = ctx.postMarkup(tweet);
  assert.match(html, /aspect-ratio:900\/1600/);
  assert.match(html, /aspect-ratio:1\/1/);
  assert.match(html, /name=large/);
  assert.doesNotMatch(html, /aspect-ratio:(?:NaN|Infinity|0\/)/);
});

function quotedVideos(h, kinds = ['video', 'gif']) {
  const tweet = h.ctx.normalizeTweet(raw('post', 'Post', raw('quote', 'Quote', null, kinds.length), 0));
  tweet.quote.media.forEach((media, index) => Object.assign(media, { kind: kinds[index], videoUrl: `${index}.mp4` }));
  h.g.addTweets([tweet, h.ctx.normalizeTweet(raw('next'))]);
  const item = h.g.items[0];
  const links = tweet.quote.media.map((media, index) => {
    const link = node('a');
    Object.assign(link.dataset, { xgQuoteDepth: '1', xgQuoteIndex: String(index) });
    const img = node('img'); img.src = 'poster.jpg';
    link.query.set('img', img);
    link.query.set('.xg-play-center', node('span', 'xg-play-center'));
    link.append(img); item.el.append(link);
    return link;
  });
  item.el.querySelectorAll = () => links;
  item.quotePreviews = h.g.bindQuoteMedia(item.el, tweet, item);
  return { item, links };
}

test('selecting a quote card plays its video once and leaving the selection cleans up playback', () => {
  const h = harness(), { item, links } = quotedVideos(h);
  h.g.selectGridItem(item, { activate: true });
  const video = h.g.preview?.video;
  assert.ok(video, 'Keyboard selection must start the quoted video');
  assert.equal(video.src, '0.mp4');
  assert.equal(video.poster, 'poster.jpg');
  assert.equal(video.muted, false);
  assert.equal(video.volume, 0.4);
  h.g.selectGridItem(item, { activate: true });
  assert.equal(video.playCount, 1);
  links[0].events.mouseleave();
  assert.equal(h.g.preview.video, video, 'Keyboard selection owns playback until pointer input');
  video.events.playing();
  assert.equal(h.g.preview.seek.el.hidden, false);
  const seek = h.g.preview.seek.el;
  video.duration = 100;
  const pointer = { button: 0, clientX: 150, pointerId: 1, preventDefault() {}, stopPropagation() {} };
  seek.events.pointerdown(pointer);
  assert.equal(video.currentTime, 50);
  seek.events.pointermove({ ...pointer, clientX: 225 });
  assert.equal(video.currentTime, 75);
  h.ctx.document.elementFromPoint = () => links[0];
  seek.events.pointerup(pointer);
  assert.equal(h.g.preview.seeking, false);
  assert.equal(video.playCount, 1, 'Seeking must not restart playback');
  h.g.selectGridItem(h.g.items[1], { activate: true });
  assert.equal(h.g.preview, null);
  assert.equal(video.paused, true);
  assert.equal(video.removed, true);
});

test('focusing another quoted attachment switches playback and keeps quoted GIFs silent', () => {
  const h = harness(), { item, links } = quotedVideos(h);
  links[0].events.mouseenter();
  const first = h.g.preview.video;
  links[1].events.focus();
  item.el.events.focusin();
  const gif = h.g.preview.video;
  assert.equal(first.removed, true);
  assert.equal(gif.src, '1.mp4');
  assert.equal(gif.muted, true);
  h.settings.volume = 0.7;
  h.g.applySound();
  assert.equal(gif.volume, 0.7);
  assert.equal(gif.muted, true);
  h.g.pointGridItem(h.g.items[1]);
  assert.equal(gif.removed, true);
});

test('card selection does not start a quoted video hidden below clipped text', () => {
  const h = harness(), { item, links } = quotedVideos(h);
  for (const link of links) link.getBoundingClientRect = () => ({ top: 500, bottom: 800 });
  h.g.selectGridItem(item, { activate: true });
  assert.ok(!h.g.preview, 'Hidden quote media must not play audibly without a visible player');
});

test('quoted videos play in the viewer and stop when the post drawer is hidden', () => {
  const h = harness(), { item, links } = quotedVideos(h, ['video']);
  const lb = node(), host = lb.querySelector('.xg-lb-text');
  lb.append(host); host.append(links[0]); host.querySelectorAll = () => links;
  h.g.lb = lb; h.g.lightboxIndex = 0;
  h.g.bindQuoteMedia(host, item.tweet);
  links[0].events.click({ button: 0, preventDefault() {}, stopPropagation() {} });
  const video = h.g.preview?.video;
  assert.ok(video, 'Quoted media must remain playable inside the viewer');
  assert.equal(video.src, '0.mp4');
  h.settings.showViewerPost = false;
  h.g.renderPostDrawer();
  assert.equal(h.g.preview, null);
  assert.equal(video.removed, true);
});
test('show-more availability follows actual overflow; each expansion changes only its own body', () => {
  const { ctx } = harness(),
    first = node(),
    second = node(),
    a = node('button'),
    b = node('button');
  first.dataset.collapsed = second.dataset.collapsed = 'true';
  first.query.set('.xg-expand', a);
  second.query.set('.xg-expand', b);
  first.query.set('.xg-post-copy', { clientHeight: 80, scrollHeight: 220 });
  second.query.set('.xg-post-copy', { clientHeight: 80, scrollHeight: 80 });
  ctx.refreshPostExpansion({ querySelectorAll: () => [first, second] });
  assert.equal(a.hidden, false);
  assert.equal(b.hidden, true);
  a.closest = () => first;
  ctx.togglePostExpansion({
    target: { closest: () => a },
    preventDefault() {},
    stopPropagation() {},
  });
  assert.equal(first.dataset.collapsed, 'false');
  assert.equal(second.dataset.collapsed, 'true');
  assert.equal(a.attrs['aria-expanded'], 'true');
});
test('home renders text cards with quotes and likes without image/download setup, deduping only identical posts', () => {
  const h = harness();
  h.g.addTweets([textTweet(h, 'a'), textTweet(h, 'b')]);
  h.g.addTweets([textTweet(h, 'a')]);
  assert.equal(h.g.items.length, 2);
  assert.deepEqual(h.likeTargets, ['a', 'b']);
  for (const item of h.g.items) {
    assert.equal(item.media.kind, 'text');
    assert.equal(item.img, null);
    assert.equal(item.el.dataset.xgDownloadUrl, undefined);
    assert.equal(item.dupOf, null);
    assert.match(item.postHTML, /Quoted text/);
    assert.ok(item.el.children.some(n => n.className === 'xg-quote-indicator'));
  }
  h.settings.showVideos = false;
  assert.equal(h.g.isHidden(h.g.items[0]), false);
  const profile = harness();
  profile.g.isHome = false;
  profile.g.user = { id: 'author' };
  profile.g.addTweets([textTweet(profile)]);
  assert.equal(profile.g.items.length, 0);
});
test('media cards show first nonempty text line, quote indicator and an index button outside the media link', () => {
  const h = harness();
  h.g.addTweets([h.ctx.normalizeTweet(raw('1', '\nFirst line\nSecond line', raw('q'), 2))]);
  for (const item of h.g.items) {
    assert.equal(
      item.el.children
        .find(n => n.classes.has('xg-card-text'))
        .children.find(n => n.className === 'xg-card-text-line').textContent,
      'First line',
    );
    assert.ok(item.el.contains(item.countBadge));
    assert.ok(!item.el.children.find(n => n.className === 'xg-media').contains(item.countBadge));
    assert.equal(item.countBadge.tag, 'button');
    assert.equal(item.countBadge.attrs['aria-expanded'], 'true');
    assert.ok(item.el.children.some(n => n.className === 'xg-quote-indicator'));
  }
});
test('index badge collapses to the first visible attachment, selects it, and expands only that post again', () => {
  const h = harness();
  h.g.selectGridItem = item => (h.g.selectedItem = item);
  h.g.addTweets([
    h.ctx.normalizeTweet(raw('1', 'Post', null, 3)),
    h.ctx.normalizeTweet(raw('2', 'Other', null, 2)),
  ]);
  const [first, second, clicked] = h.g.items;
  h.g.cardSelections.set(clicked.tweet.id, clicked.id);
  h.g.togglePostGroup(clicked);
  assert.equal(h.g.cardStacks(h.g.items).length, 3);
  assert.equal(first.el.hidden, false);
  assert.equal(clicked.el.hidden, true);
  assert.equal(h.g.selectedItem, first);
  assert.equal(first.countBadge.attrs['aria-expanded'], 'false');
  assert.equal(first.countBadge.focused, true);
  assert.equal(h.g.cardSelections.get(first.tweet.id), first.id);
  h.g.togglePostGroup(first);
  assert.equal(h.g.cardStacks(h.g.items).length, 5);
  assert.equal(h.settings.multiMedia, 'all');
  assert.deepEqual(h.writes, []);
  first.el.dataset.xgHide = 'saved';
  h.g.togglePostGroup(clicked);
  assert.equal(first.el.hidden, true);
  assert.equal(second.el.hidden, false);
  assert.equal(clicked.el.hidden, true);
  assert.equal(h.g.selectedItem, second);
  assert.equal(second.countBadge.focused, true);
});

test('stitch action belongs to the first displayed photo and never appears on mixed groups', () => {
  const h = harness();
  const photos = h.ctx.normalizeTweet(raw('photos', 'Post', null, 3));
  const video = h.ctx.normalizeTweet(raw('video', 'Post', null, 2));
  video.media[1].kind = 'video';
  const gif = h.ctx.normalizeTweet(raw('gif', 'Post', null, 2));
  gif.media[1].kind = 'gif';
  h.g.addTweets([photos, video, gif, h.ctx.normalizeTweet(raw('single'))]);
  const [first, second, third] = h.g.items;
  assert.ok(first.stitchButton);
  assert.equal(first.stitchButton.hidden, false);
  assert.equal(second.stitchButton.hidden, true);
  assert.equal(third.stitchButton.hidden, true);
  assert.ok(first.countBadge.parentElement.contains(first.stitchButton));
  assert.ok(h.g.items.slice(3).every(item => !item.stitchButton));
  h.settings.showVideos = false;
  first.el.dataset.xgHide = 'saved';
  h.g.layout();
  assert.equal(second.stitchButton.hidden, false);
  assert.ok(h.g.items.slice(3).every(item => !item.stitchButton));
  h.settings.multiMedia = 'collapse';
  h.g.cardSelections.set(photos.id, third.id);
  h.g.layout();
  assert.equal(third.stitchButton.hidden, false);
  let stitched = null;
  h.g.stitchPostGroup = item => { stitched = item; };
  third.stitchButton.events.click({ preventDefault() {}, stopPropagation() {} });
  assert.equal(stitched, third);
  assert.equal(h.g.cardSelections.get(photos.id), third.id);
});

function stitchViewer() {
  const h = harness(), revoked = [], copies = [], downloads = [], synced = [], notices = [];
  const blob = new Blob(['PNG'], { type: 'image/png' });
  h.ctx.URL = { createObjectURL: () => 'blob:stitched', revokeObjectURL: url => revoked.push(url) };
  h.ctx.LightboxZoom = class { setMedia(w, height) { this.size = [w, height]; } reset() {} };
  h.ctx.stitchPhotos = async () => ({ blob, w: 300, h: 400 });
  h.ctx.photoPng = async media => media.blob;
  h.ctx.ClipboardItem = class { constructor(data) { this.data = data; } };
  h.ctx.navigator = { clipboard: { write: async items => copies.push(await items[0].data['image/png']) } };
  h.ctx.downloadItem = item => downloads.push(item);
  h.ctx.showLikeNotice = message => notices.push(message);
  h.g.syncGridToViewer = item => synced.push(item);
  h.g.addTweets([h.ctx.normalizeTweet(raw('photos', 'Post', null, 2))]);
  h.g.maybeLoad = () => {};
  return { ...h, blob, revoked, copies, downloads, synced, notices };
}

test('unusable video, GIF or photo attachments prevent stitching a partial group', async () => {
  for (const type of ['video', 'animated_gif', 'photo']) {
    const h = stitchViewer();
    const post = raw(`missing-${type}`, 'Post', null, 3);
    const missing = post.legacy.extended_entities.media[2];
    missing.type = type;
    if (type === 'photo') delete missing.media_url_https;
    const tweet = h.ctx.normalizeTweet(post);
    assert.equal(tweet.media.length, 2, 'The unusable attachment is omitted by the existing parser');
    h.g.addTweets([tweet]);
    const first = h.g.items.find(item => item.tweet === tweet);
    assert.ok(!first.stitchButton);
    await h.g.stitchPostGroup(first);
    assert.equal(h.g.lightboxIndex, -1);
  }
});

test('collapsed viewer navigation keeps the stitch action on the newly displayed card after closing', () => {
  const h = stitchViewer(), [first, second] = h.g.items;
  delete h.g.syncGridToViewer;
  h.settings.multiMedia = 'collapse';
  h.g.layout();
  h.g.openLightbox(first);
  h.g.stepLightbox(1);
  h.g.closeLightbox();
  assert.equal(first.el.hidden, true);
  assert.equal(second.el.hidden, false);
  assert.equal(second.stitchButton.hidden, false);
});

test('stitched viewer displays the generated PNG, copies and downloads it, and restores ordinary photos on navigation', async () => {
  const h = stitchViewer(), first = h.g.items[0];
  await h.g.stitchPostGroup(first);
  assert.equal(h.g.lightboxItem().media.blob, h.blob);
  assert.equal(h.g.lb.querySelector('.xg-lb-img').src, 'blob:stitched');
  assert.equal(h.g.lb.querySelector('.xg-lb-search').hidden, true);
  assert.equal(h.g.lb.querySelector('.xg-lb-copy').hidden, false);
  assert.equal(h.g.lb.querySelector('.xg-lb-dl').hidden, false);
  assert.equal(h.g.lb.querySelector('.xg-lb-group-counter').attrs['aria-label'], 'stitched');
  assert.deepEqual(h.g.zoom.size, [300, 400]);
  assert.equal(h.synced.at(-1), first);
  assert.equal(h.g.visibleItems().length, 2);
  h.g.loadLightboxOriginal();
  assert.equal(h.g.lb.querySelector('.xg-lb-img').src, 'blob:stitched');
  await h.g.copyLightboxPhoto();
  assert.deepEqual(h.copies, [h.blob]);
  const download = h.g.lb.querySelector('.xg-lb-dl');
  download.events.click({ currentTarget: download });
  assert.equal(h.downloads[0].media.blob, h.blob);
  h.g.stepLightbox(1);
  assert.equal(h.g.lightboxItem(), h.g.items[1]);
  assert.deepEqual(h.revoked, ['blob:stitched']);
  assert.equal(h.g.lb.querySelector('.xg-lb-search').hidden, false);
  assert.ok(!h.g.lb.querySelector('.xg-lb-img').src.startsWith('blob:'));
});

test('closing a stitched viewer releases its image and returns focus to the original card', async () => {
  const h = stitchViewer(), first = h.g.items[0];
  await h.g.stitchPostGroup(first);
  let selected;
  h.g.selectGridItem = item => { selected = item; };
  h.g.closeLightbox();
  assert.equal(h.g.lbStitchedItem, null);
  assert.deepEqual(h.revoked, ['blob:stitched']);
  assert.equal(selected, first);
});

test('navigation, closing, a new gallery session, or another stitch request cancels a pending stitch', async () => {
  for (const action of ['open', 'close', 'session', 'replace']) {
    const h = stitchViewer(), first = h.g.items[0];
    let finish, current;
    h.ctx.stitchPhotos = (media, isCurrent) => {
      assert.equal(media, first.tweet.media);
      current = isCurrent;
      return new Promise(resolve => { finish = resolve; });
    };
    const pending = h.g.stitchPostGroup(first);
    assert.equal(first.stitchButton.disabled, true);
    assert.equal(current(), true);
    if (action === 'open') h.g.openLightbox(h.g.items[1]);
    if (action === 'close') h.g.closeLightbox();
    if (action === 'session') h.g.session++;
    if (action === 'replace') h.g.stitchRequest = {};
    assert.equal(current(), false);
    finish({ blob: h.blob, w: 300, h: 400 });
    await pending;
    assert.ok(!h.g.lbStitchedItem);
    assert.equal(first.stitchButton.disabled, false);
    assert.deepEqual(h.revoked, [], 'Cancelled work must not allocate a viewer URL');
  }
});

test('failed composition resets the badge and offers a localized retry message', async () => {
  const h = stitchViewer(), first = h.g.items[0];
  h.ctx.stitchPhotos = async () => { throw new Error('Image failed'); };
  await h.g.stitchPostGroup(first);
  assert.deepEqual(h.notices, ['stitchFailed']);
  assert.equal(first.stitchButton.disabled, false);
  assert.equal(first.stitchButton.attrs['aria-busy'], undefined);
  assert.equal(h.g.lightboxIndex, -1);
});
test('T toggles captions on physical key including Russian layout and ignores typing and repeat', () => {
  const h = harness();
  let layouts = 0;
  h.g.layout = () => layouts++;
  h.g.selectedGridItem = () => null;
  const press = (extra = {}) =>
    h.g.onKeyDown({
      key: 'е',
      code: 'KeyT',
      target: { tagName: 'DIV' },
      preventDefault() {},
      stopPropagation() {},
      ...extra,
    });
  press();
  assert.equal(h.settings.showText, false);
  assert.equal(layouts, 1);
  press({ repeat: true });
  assert.equal(layouts, 1);
  press({ target: { tagName: 'INPUT' } });
  assert.equal(layouts, 1);
  press();
  assert.equal(h.settings.showText, true);
});
test('text row height uses the larger of half the screen and neighboring media row; short rows do not expand unnecessarily', () => {
  const h = harness();
  h.g.addTweets([textTweet(h), h.ctx.normalizeTweet(raw('photo'))]);
  const [text, image] = h.g.items;
  text.textHeight = 2000;
  h.g.layout();
  assert.equal(text.layoutRect.height, 400);
  assert.equal(image.layoutRect.height, 400);
  image.media.h = 600;
  h.g.layout();
  assert.equal(text.layoutRect.height, 510);
  assert.equal(image.layoutRect.height, 510);
  text.textHeight = 90;
  image.media.h = 80;
  h.g.layout();
  assert.ok(text.layoutRect.height < 200);
});
test('masonry text cap follows the taller neighboring card and measurements stay cached during navigation/layout', () => {
  const h = harness();
  h.settings.layout = 'masonry';
  const photo = h.ctx.normalizeTweet(raw('photo'));
  photo.media[0].h = 700;
  h.g.addTweets([textTweet(h), photo]);
  const count = h.measures.length;
  h.g.items[0].textHeight = 2000;
  h.g.layout();
  assert.equal(h.g.items[0].layoutRect.height, 760);
  h.g.layout();
  assert.equal(h.measures.length, count);
  h.g.grid.clientWidth = 810;
  h.g.layout();
  assert.equal(h.measures.length, count + 1);
});
test('text-only viewer hides media tools and renders the full post, then restores photo controls on navigation', () => {
  const h = harness(),
    text = textTweet(h),
    photo = h.ctx.normalizeTweet(raw('photo'));
  h.g.addTweets([text, photo]);
  const lb = node(),
    img = lb.querySelector('.xg-lb-img'),
    video = lb.querySelector('.xg-lb-video');
  video.pause = () => {};
  video.load = () => {};
  h.g.lb = lb;
  h.g.lightboxIndex = 0;
  h.g.syncGridToViewer = () => {};
  h.g.zoom = { setMedia() {} };
  h.g.showLightboxPhoto = () => {};
  h.g.stopVideo = () => {
    video.removeAttribute('src');
  };
  h.g.setLightboxLoading = () => {};
  h.g.renderLightbox();
  assert.equal(img.hidden, true);
  assert.equal(video.hidden, true);
  assert.equal(lb.querySelector('.xg-lb-dl').hidden, true);
  assert.equal(lb.querySelector('.xg-lb-search').hidden, true);
  assert.match(lb.querySelector('.xg-lb-text').innerHTML, /Quoted text/);
  h.g.lightboxIndex = 1;
  h.g.renderLightbox();
  assert.equal(img.hidden, false);
  assert.equal(lb.querySelector('.xg-lb-dl').hidden, false);
  assert.equal(lb.querySelector('.xg-lb-copy').hidden, false);
  assert.equal(lb.classes.has('xg-lb-text-only'), false);
});

test('artist feed displays repost icons and attribution while liking the original post; ordinary media gallery still filters them', () => {
  const h = harness();
  h.g.isHome = false;
  h.g.user = { id: 'artist' };
  h.settings.source = 'feed';
  const original = raw('original', 'Other artist');
  original.legacy.user_id_str = 'other';
  const wrapper = raw('wrapper');
  wrapper.legacy.user_id_str = 'artist';
  wrapper.legacy.retweeted_status_result = { result: original };
  const tweet = h.ctx.parseHomeTimeline({
    data: {
      home: {
        home_timeline_urt: {
          instructions: [
            {
              type: 'TimelineAddEntries',
              entries: [{ content: { itemContent: { tweet_results: { result: wrapper } } } }],
            },
          ],
        },
      },
    },
  }).tweets[0];
  h.g.addTweets([tweet, textTweet(h)]);
  assert.equal(h.g.items.length, 2);
  assert.equal(h.likeTargets[0], 'original');
  const meta = h.g.items[0].el.children.find(n => n.className === 'xg-meta');
  assert.match(meta.innerHTML, /xg-repost-indicator/);
  assert.match(h.ctx.postMarkup(tweet), /xg-repost-label/);
  assert.match(h.ctx.postMarkup(tweet), /@artist/);
  const media = harness();
  media.g.isHome = false;
  media.g.user = { id: 'artist' };
  media.settings.source = 'media';
  media.g.addTweets([tweet]);
  assert.equal(media.g.items.length, 0);
});

test('opening a grid video resumes its position in the viewer before playback', () => {
  const h = harness();
  h.ctx.LightboxZoom = class { setMedia() {} reset() {} };
  h.g.maybeLoad = () => {};
  const tweet = h.ctx.normalizeTweet(raw('video', 'Video', null, 2));
  tweet.media.forEach((media, i) => Object.assign(media, { kind: 'video', videoUrl: `clip-${i}.mp4` }));
  h.g.addTweets([tweet]);
  const [first] = h.g.items;
  h.g.startPreview(first, first.el.querySelector('.xg-media'));
  const gridVideo = h.g.preview.video;
  gridVideo.currentTime = 23.5;
  h.g.openLightbox(first);
  const player = h.g.lb.querySelector('.xg-lb-video');
  assert.equal(player.src, 'clip-0.mp4');
  assert.equal(player.currentTime, 23.5);
  assert.equal(player.playedAt, 23.5, 'resume position is set before playback begins');
  assert.equal(player.playCount, 1);
  assert.equal(gridVideo.paused, true);
  assert.equal(gridVideo.removed, true);
  h.g.stepLightbox(1);
  assert.equal(player.src, 'clip-1.mp4');
  assert.equal(player.currentTime, 0, 'the next video starts fresh');
  h.g.closeLightbox();
  h.g.preview.video.currentTime = 42;
  h.g.openLightbox(first);
  assert.equal(player.currentTime, 0, 'a different grid video cannot supply the resume position');
  assert.equal(h.g.lightboxItem(), first);
});

test('profile empty-page pause explains Load more and can continue to older media', async () => {
  const h = harness();
  h.g.isHome = false;
  h.g.user = { id: 'author' };
  h.settings.source = 'originals';
  h.settings.sort = 'recent';
  let pages = 0;
  h.ctx.fetchTimelinePage = async () => ({
    tweets: ++pages <= 6 ? [] : [h.ctx.normalizeTweet(raw('older'))],
    cursor: `page-${pages}`,
  });
  for (let page = 0; page < 6; page++) await h.g.loadMore();
  assert.equal(h.g.paused, true);
  assert.equal(h.g.ended, false);
  assert.equal(h.g.status.dataset.state, 'more');
  assert.ok(h.g.status.children.some(child => child.innerHTML === 'profileSparse'));
  const more = h.g.status.children.at(-1);
  assert.equal(more.innerHTML, 'loadMore');
  more.events.click();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(h.g.items.length, 1);
  assert.equal(h.g.paused, false);
  assert.equal(h.g.emptyPages, 0);
  h.g.status.children = [];
  h.g.resumePaused = true;
  h.g.setStatus('more');
  assert.ok(!h.g.status.children.some(child => child.innerHTML === 'profileSparse'), 'saved-position pauses have a different cause');
});

test('empty Media history offers an explicit Posts restart without carrying its cursor or scanning ahead', async () => {
  for (const sourceChoice of ['auto', 'media']) {
    const h = harness(), calls = [];
    h.g.isHome = false;
    h.g.user = { id: 'author' };
    h.settings.source = sourceChoice;
    h.settings.sort = 'recent';
    for (const method of ['renderSourceButton', 'toggleSourceMenu', 'toggleMenu', 'renderSortButton'])
      h.g[method] = () => {};
    Object.defineProperty(h.g.status, 'innerHTML', { set() { this.children = []; this.textContent = ''; } });
    h.ctx.fetchTimelinePage = async (sort, source, userId, cursor) => {
      calls.push({ sort, source, cursor });
      if (source === 'originals') return { tweets: [h.ctx.normalizeTweet(raw('posts'))], cursor: 'posts-next' };
      return { tweets: calls.length === 1 ? [h.ctx.normalizeTweet(raw('media'))] : [], cursor: `media-${calls.length}` };
    };
    await h.g.loadMore();
    h.g.sentinelVisible = true;
    await h.g.loadMore();
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(calls.length, 7, 'six empty pages stop automatic loading');
    assert.equal(h.g.paused, true);
    assert.equal(h.g.emptyMediaPages, 6);
    assert.equal(h.g.items.length, 1, 'existing media remains visible until the user switches');
    assert.equal(h.settings.source, sourceChoice, 'Media does not silently change sources');
    assert.ok(h.g.status.children.some(child => child.innerHTML === 'mediaHistoryLimited'));
    assert.ok(!h.g.status.children.some(child => child.innerHTML === 'profileSparse'));
    const restart = h.g.status.children.find(child => child.innerHTML === 'restartWithPosts');
    assert.ok(restart);
    h.g.sentinelVisible = false;
    restart.events.click();
    await new Promise(resolve => setImmediate(resolve));
    assert.deepEqual(calls.at(-1), { sort: 'recent', source: 'originals', cursor: null });
    assert.equal(calls.length, 8, 'switching loads one normal page, with no history scan');
    assert.equal(h.g.items.length, 1);
    assert.equal(h.g.items[0].tweet.id, 'posts');
    assert.equal(h.g.emptyMediaPages, 0);
    assert.equal(h.g.paused, false);
    assert.equal(h.settings.source, 'originals');
  }
});

test('Media history notice handles terminal empty pages but not filtered posts or a restored-position pause', async () => {
  for (const kind of ['empty', 'filtered', 'restored']) {
    const h = harness();
    h.g.isHome = false;
    h.g.user = { id: 'author' };
    h.settings.source = 'media';
    h.settings.sort = 'recent';
    Object.defineProperty(h.g.status, 'innerHTML', { set() { this.children = []; this.textContent = ''; } });
    let count = 0;
    h.ctx.fetchTimelinePage = async () => ({
      tweets: kind === 'filtered' ? [h.ctx.normalizeTweet(raw(`text-${++count}`, 'Text only', null, 0))] : [],
      cursor: kind === 'filtered' ? `next-${count}` : null,
    });
    for (let i = 0; i < (kind === 'filtered' ? 6 : 1); i++) await h.g.loadMore();
    if (kind === 'restored') {
      h.g.resumePaused = true;
      h.g.setStatus('more');
    }
    const notice = h.g.status.children.some(child => child.innerHTML === 'mediaHistoryLimited')
      || h.g.status.textContent === 'mediaHistoryLimited';
    assert.equal(notice, kind === 'empty', kind);
    assert.equal(h.g.status.children.some(child => child.innerHTML === 'restartWithPosts'), kind === 'empty', kind);
    if (kind === 'filtered') assert.ok(h.g.status.children.some(child => child.innerHTML === 'profileSparse'));
  }
});

test('viewer progress follows video time and seeking and clears for photos and closing', () => {
  const h = harness();
  h.ctx.LightboxZoom = class { setMedia() {} reset() {} };
  h.g.maybeLoad = () => {};
  const tweet = h.ctx.normalizeTweet(raw('movie', 'Movie', null, 2));
  Object.assign(tweet.media[0], { kind: 'video', videoUrl: 'movie.mp4' });
  h.g.addTweets([tweet]);
  h.g.openLightbox(h.g.items[0]);
  const video = h.g.lb.querySelector('.xg-lb-video');
  const progress = h.g.lb.querySelector('.xg-lb-progress');
  const fill = progress.querySelector('.xg-lb-progress-fill');
  assert.equal(progress.hidden, true, 'unknown duration has no misleading progress');
  video.duration = 80;
  video.readyState = 1;
  video.currentTime = 20;
  video.events.timeupdate();
  assert.equal(progress.hidden, false);
  assert.equal(fill.style.transform, 'scaleX(0.25)');
  assert.equal(progress.attrs['aria-valuenow'], '25');
  video.currentTime = 60;
  video.events.seeking();
  assert.equal(fill.style.transform, 'scaleX(0.75)');
  h.g.stepLightbox(1);
  assert.equal(progress.hidden, true, 'a photo hides the video indicator');
  assert.equal(fill.style.transform, 'scaleX(0)');
  h.g.closeLightbox();
  video.events.timeupdate();
  assert.equal(progress.hidden, true, 'late media events cannot revive the closed viewer bar');
});

test('opening a video does not use the playback position of its quoted video', () => {
  const h = harness();
  h.ctx.LightboxZoom = class { setMedia() {} reset() {} };
  const tweet = h.ctx.normalizeTweet(raw('video'));
  Object.assign(tweet.media[0], { kind: 'video', videoUrl: 'original.mp4' });
  h.g.addTweets([tweet]);
  const item = h.g.items[0];
  const quotedMedia = { kind: 'video', videoUrl: 'quote.mp4' };
  h.g.startPreview(item, item.el.querySelector('.quote'), quotedMedia);
  h.g.preview.video.currentTime = 17;
  h.g.openLightbox(item);
  assert.equal(h.g.lb.querySelector('.xg-lb-video').currentTime, 0);
});

test('I toggles the external drawer handle, remembers preference and resizes zoom without reloading media', () => {
  const h = harness();
  h.g.lb = node();
  h.g.lightboxIndex = 0;
  let renders = 0;
  h.g.zoom = {
    render() {
      renders++;
    },
  };
  const panel = h.g.lb.querySelector('.xg-lb-bottom'),
    button = h.g.lb.querySelector('.xg-lb-drawer-toggle');
  h.g.renderPostDrawer();
  assert.equal(panel.hidden, false);
  assert.equal(button.textContent, '>>');
  assert.equal(button.attrs['aria-expanded'], 'true');
  const press = (extra = {}) =>
    h.g.onKeyDown({
      key: 'ш',
      code: 'KeyI',
      target: { tagName: 'DIV' },
      preventDefault() {},
      stopPropagation() {},
      ...extra,
    });
  press();
  assert.equal(panel.hidden, true);
  assert.equal(button.hidden, false);
  assert.equal(button.textContent, '<<');
  assert.equal(button.attrs['aria-expanded'], 'false');
  assert.equal(h.settings.showViewerPost, false);
  assert.equal(renders, 1);
  assert.equal(h.writes.length, 1);
  press({ repeat: true });
  press({ ctrlKey: true });
  press({ target: { tagName: 'INPUT' } });
  assert.equal(panel.hidden, true);
  assert.equal(h.writes.length, 1);
  h.g.renderPostDrawer();
  assert.equal(panel.hidden, true);
  press();
  assert.equal(panel.hidden, false);
  assert.equal(h.settings.showViewerPost, true);
  assert.equal(renders, 2);
});

test('text-only viewer keeps its content readable without losing the hidden-drawer preference for subsequent media', () => {
  const h = harness();
  h.g.lb = node();
  h.g.lightboxIndex = 0;
  h.settings.showViewerPost = false;
  h.g.lb.classList.add('xg-lb-text-only');
  h.g.renderPostDrawer();
  assert.equal(h.g.lb.querySelector('.xg-lb-bottom').hidden, false);
  assert.equal(h.g.lb.querySelector('.xg-lb-drawer-toggle').hidden, true);
  h.g.togglePostDrawer();
  assert.equal(h.settings.showViewerPost, false);
  assert.equal(h.writes.length, 0);
  h.g.lb.classList.remove('xg-lb-text-only');
  h.g.renderPostDrawer();
  assert.equal(h.g.lb.querySelector('.xg-lb-bottom').hidden, true);
  assert.equal(h.g.lb.querySelector('.xg-lb-drawer-toggle').hidden, false);
});

test('collapsed viewer keeps a like control for the current post and removes it when the drawer returns', () => {
  const h = harness();
  h.g.lb = node();
  h.g.lightboxIndex = 0;
  h.settings.showViewerPost = false;
  const a = { tweet: { id: 'a' }, media: { kind: 'photo' } },
    b = { tweet: { id: 'b' }, media: { kind: 'photo' } };
  h.g.ordered = [a, b];
  const quick = h.g.lb.querySelector('.xg-lb-quick-like');
  quick.querySelector = () => quick.children[0] || null;
  Object.defineProperty(quick, 'innerHTML', {
    set() {
      quick.children = [];
    },
  });
  const created = [];
  h.ctx.createLikeButton = tweet => {
    const b = node('button');
    b.dataset.tweetId = tweet.id;
    created.push(tweet.id);
    return b;
  };
  h.g.renderPostDrawer();
  assert.equal(quick.hidden, false);
  assert.equal(quick.children[0].dataset.tweetId, 'a');
  assert.equal(h.g.lb.querySelector('.xg-lb-bottom').hidden, true);
  h.g.renderPostDrawer();
  assert.equal(created.length, 1, 'same post keeps its existing hover/focus handlers');
  h.g.lightboxIndex = 1;
  h.g.renderPostDrawer();
  assert.equal(quick.children.length, 1);
  assert.equal(quick.children[0].dataset.tweetId, 'b');
  h.settings.showViewerPost = true;
  h.g.renderPostDrawer();
  assert.equal(quick.hidden, true);
  assert.equal(quick.children.length, 0);
});

test('viewer Show more follows 75% of viewport height for post and quote, including expanded text after resize', () => {
  const h = harness();
  h.ctx.window.innerHeight = 800;
  const host = node(),
    bodies = [node(), node(), node()],
    heights = [600, 601, 900];
  host.querySelectorAll = () => bodies;
  for (let i = 0; i < bodies.length; i++) {
    const body = bodies[i];
    body.dataset.collapsed = i === 2 ? 'false' : 'true';
    body.query.set('.xg-post-copy', {
      clientHeight: Math.min(600, heights[i]),
      scrollHeight: heights[i],
    });
  }
  // Integer CSS geometry tolerates a one-pixel rounding difference at the threshold.
  bodies[1].query.get('.xg-post-copy').scrollHeight = 620;
  h.ctx.refreshPostExpansion(host);
  assert.equal(host.style['--xg-text-max-height'], '600px');
  assert.equal(bodies[0].querySelector('.xg-expand').hidden, true);
  assert.equal(bodies[1].querySelector('.xg-expand').hidden, false);
  assert.equal(bodies[2].querySelector('.xg-expand').textContent, 'showLess');
  h.ctx.window.innerHeight = 1400;
  h.ctx.refreshPostExpansion(host);
  assert.equal(bodies[2].querySelector('.xg-expand').hidden, true);
  h.ctx.window.innerHeight = 800;
  h.ctx.refreshPostExpansion(host);
  assert.equal(bodies[2].querySelector('.xg-expand').hidden, false);
  assert.equal(bodies[2].dataset.collapsed, 'false');
  assert.match(
    h.ctx.postBodyMarkup('A'.repeat(1000)),
    /aria-expanded="false" hidden/,
    'length alone must not show a toggle before measurement',
  );
});

test('caption hover grows only the hovered overlay, respects half-card cap, and never relays out the grid', () => {
  const h = harness();
  h.g.addTweets([
    h.ctx.normalizeTweet(raw('a', 'First line\nLong text')),
    h.ctx.normalizeTweet(raw('b', 'Other text')),
  ]);
  const [a, b] = h.g.items;
  a.layoutRect = { x: 0, y: 0, width: 200, height: 240 };
  b.layoutRect = { x: 210, y: 0, width: 200, height: 400 };
  a.captionCopy.scrollHeight = 800;
  b.captionCopy.scrollHeight = 60;
  const rect = { ...a.layoutRect };
  let layouts = 0;
  h.g.layout = () => layouts++;
  a.caption.events.pointerenter();
  assert.equal(a.caption.style['--xg-caption-height'], '120px');
  assert.equal(a.captionPanel.attrs['aria-hidden'], 'false');
  assert.deepEqual(a.layoutRect, rect);
  assert.equal(layouts, 0);
  b.caption.events.pointerenter();
  assert.equal(a.captionPanel.attrs['aria-hidden'], 'true');
  assert.equal(b.caption.style['--xg-caption-height'], '92px');
  assert.equal(h.g.expandedCaption, b);
  h.g.toggleCardText();
  assert.equal(b.captionPanel.attrs['aria-hidden'], 'true');
  assert.equal(h.g.expandedCaption, null);
});

test('page markers follow the first visible post of each page and survive collapsed attachment changes', () => {
  const h = harness();
  h.g.addTweets([h.ctx.normalizeTweet(raw('a')), h.ctx.normalizeTweet(raw('b'))], { number: 2 });
  h.g.addTweets([h.ctx.normalizeTweet(raw('c'))], { number: 3 });
  const [a, b, c] = h.g.items;
  h.g.renderPageStarts([a, b, c]);
  assert.equal(a.pageLabel.hidden, false); assert.equal(a.pageLabel.textContent, 'page 2');
  assert.equal(b.pageLabel.hidden, true); assert.equal(c.pageLabel.textContent, 'page 3');
  h.g.renderPageStarts([b, c]);
  assert.equal(a.pageLabel.hidden, true); assert.equal(b.pageLabel.hidden, false);
  b.stack = [b, a]; h.g.renderPageStarts([b, c]);
  assert.equal(a.pageLabel.hidden, false); assert.equal(a.pageLabel.textContent, 'page 2');
});

test('Home feed uses both avatars on reposts and marks the reposting account, with safe links and a missing-avatar fallback', () => {
  const h = harness(),
    original = raw('original'),
    wrapper = raw('wrapper');
  original.core.user_results.result.legacy = {
    screen_name: 'original_user',
    name: 'Original',
    profile_image_url_https: 'https://pbs.twimg.com/original.jpg',
  };
  wrapper.core.user_results.result.legacy = {
    screen_name: 'reposter',
    name: 'Reposter',
    profile_image_url_https: 'https://pbs.twimg.com/reposter.jpg',
  };
  wrapper.legacy.retweeted_status_result = { result: original };
  const tweet = h.ctx.parseHomeTimeline({
    data: {
      home: {
        home_timeline_urt: {
          instructions: [
            { entries: [{ content: { itemContent: { tweet_results: { result: wrapper } } } }] },
          ],
        },
      },
    },
  }).tweets[0];
  const html = h.ctx.feedAuthorsMarkup(tweet);
  assert.match(html, /original\.jpg/);
  assert.match(html, /reposter\.jpg/);
  assert.match(html, /href="https:\/\/x.com\/original_user"/);
  assert.equal((html.match(/class="xg-feed-avatar"/g) || []).length, 2);
  assert.equal((html.match(/class="xg-feed-repost"/g) || []).length, 1);
  assert.match(html, /Reposted|reposted/);
  assert.ok(html.indexOf('reposter.jpg') < html.indexOf('xg-feed-repost'));
  const fallback = h.ctx.feedAuthorsMarkup({
    screenName: 'bad"><script>',
    authorName: '<script>',
    avatar: 'javascript:alert(1)',
  });
  assert.doesNotMatch(fallback, /javascript:|<script>/);
  assert.match(fallback, /xg-feed-avatar-fallback/);
  tweet.media = [];
  h.g.addTweets([tweet]);
  assert.equal((h.g.items[0].postHTML.match(/class="xg-feed-avatar"/g) || []).length, 2);
});
