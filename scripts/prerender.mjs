// Writes a ready-made HTML file for every page after `vite build`, so Google (and anything else that
// reads the page without running it) gets the page's own title, description, menu, text and links:
//   dist/ora.html → /ora      dist/en/ora.html → /en/ora      dist/index.html → /      dist/en.html → /en
// The browser then takes over as usual and draws the same page. Also writes dist/sitemap.xml.
// Run after the build: node scripts/prerender.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const SITE = 'https://etnomacedonia.com';
process.env.SITE_URL ||= SITE;

/* ---- A stand-in for the browser, just enough for the page code to draw a page into a string. ---- */
const F = new Proxy(function () {}, {
  get: (t, k) =>
    k === Symbol.iterator ? function* () {} : k === Symbol.toPrimitive ? () => '' : k === 'length' ? 0 : k === 'then' ? undefined : F,
  apply: () => F,
  construct: () => F,
  set: () => true,
});
const html = {}; // innerHTML written to each element id
const el = (id) =>
  new Proxy({}, { get: (t, k) => (k === 'innerHTML' ? (html[id] ?? '') : F), set: (t, k, v) => (k === 'innerHTML' && (html[id] = v), true) });
const store = {};
const loc = { pathname: '/', hash: '', search: '', origin: SITE, host: 'etnomacedonia.com', href: SITE + '/' };
Object.assign(globalThis, {
  localStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => (store[k] = String(v)) },
  location: loc,
  history: { replaceState() {}, pushState() {} },
  window: new Proxy({}, { get: (t, k) => (k === 'innerWidth' ? 1200 : F) }),
  addEventListener() {},
  removeEventListener() {},
  getComputedStyle: () => F,
  requestAnimationFrame: () => 0,
  matchMedia: () => ({ matches: false, addEventListener() {} }),
  IntersectionObserver: class {
    observe() {}
    disconnect() {}
  },
  fetch: () => new Promise(() => {}),
});
Object.defineProperty(globalThis, 'navigator', { value: { userAgent: 'prerender', clipboard: {} }, configurable: true });
const doc = { title: '' };
globalThis.document = new Proxy(doc, {
  get: (t, k) => (k === 'getElementById' ? el : k === 'title' ? t.title : F),
  set: (t, k, v) => ((t[k] = v), true),
});

const src = (p) => path.join(root, p);
const { route, isPage, MOVED } = await import(src('web/src/router.js'));
const { setLang, t } = await import(src('web/src/lib/i18n.js'));
const { pathFor } = await import(src('web/src/lib/paths.js'));
const { renderFooter } = await import(src('web/src/views/layout.js'));
const { MORE } = await import(src('web/src/views/more.js'));
const { SUBPAGES } = await import(src('web/src/data/culture.js'));
const { EXTRA } = await import(src('web/src/views/extra.js'));
const { S } = await import(src('web/src/data/sections.js'));
const { meta, shareIds, DEFAULT_IMG, abs } = await import(src('server/routes/share.js'));
const OG = JSON.parse(fs.readFileSync(src('server/og-ids.json'), 'utf8'));

/* ---- Every page of the site. ---- */
const ids = [
  ...new Set([
    'home',
    ...shareIds(),
    ...S.map((s) => s.id),
    ...Object.keys(MORE),
    ...Object.keys(SUBPAGES),
    ...Object.keys(EXTRA),
    'kalendar',
    'molitvenik',
    'parohii',
    'boenki',
    'prikazni',
    'detsko',
  ]),
].filter((id) => isPage(id) && !MOVED[id] && !(S.find((s) => s.id === id)?.hidden));

/* ---- Helpers. ---- */
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
let onPage = ''; // the page being written; #ids that are sections of it stay in-page anchors
const links = (s, l) =>
  s.replace(/href="#([^"]+)"/g, (m, id) => {
    const d = decodeURIComponent(id);
    return isPage(d) && !onPage.includes(`id="${d}"`) ? `href="${pathFor(d, l)}"` : m;
  });
const fill = (page, id, inner) => page.replace(new RegExp(`(<([a-z]+)[^>]*\\bid="${id}"[^>]*>)(</\\2>)`), (m, open, tag, close) => open + inner + close);
const attr = (page, re, val) => page.replace(re, (m, a) => m.replace(a, esc(val)));

const tpl = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const home = { mk: null, en: null };
const urls = [];
let n = 0;

for (const id of ids) {
  for (const l of ['mk', 'en']) {
    const en = l === 'en';
    setLang(l);
    loc.pathname = pathFor(id, l);
    loc.href = SITE + loc.pathname;
    for (const k in html) delete html[k];
    doc.title = '';
    try {
      renderFooter();
    } catch {}
    try {
      await route();
    } catch {
      /* page binders reach for real elements after the page is drawn; the drawing is what we keep */
    }
    const view = html.view;
    if (!view) {
      console.warn('  no content for', l, id);
      continue;
    }
    onPage = view;
    const m = meta(id, en) || meta('home', en);
    const card = OG.includes(id) ? `${SITE}/og/${id}${en ? '-en' : ''}.jpg` : null;
    const url = SITE + pathFor(id, l);
    let p = tpl;
    if (en) p = p.replace('<html lang="mk">', '<html lang="en">');
    p = p.replace(/<title>[^<]*<\/title>/, `<title>${esc(doc.title)}</title>`);
    p = attr(p, /<meta name="description" content="([^"]*)"/, m.d);
    p = p.replace(
      /<link rel="canonical" href="[^"]*">/,
      `<link rel="canonical" href="${url}">\n` +
        `<link rel="alternate" hreflang="mk" href="${SITE + pathFor(id, 'mk')}">\n` +
        `<link rel="alternate" hreflang="en" href="${SITE + pathFor(id, 'en')}">\n` +
        `<link rel="alternate" hreflang="x-default" href="${SITE + pathFor(id, 'mk')}">`,
    );
    p = attr(p, /<meta property="og:title" content="([^"]*)"/, m.t);
    p = attr(p, /<meta property="og:description" content="([^"]*)"/, m.d);
    p = attr(p, /<meta property="og:url" content="([^"]*)"/, url);
    p = attr(p, /<meta property="og:image" content="([^"]*)"/, card || m.i || abs(DEFAULT_IMG));
    if (!card) p = p.replace(/\n<meta property="og:image:(width|height)" content="\d+">/g, '');
    if (id.startsWith('int-')) p = p.replace('<meta property="og:type" content="website">', '<meta property="og:type" content="article">');
    if (en) {
      p = p.replace('content="Етно Македонија">', 'content="Etno Macedonia">');
      p = p.replace('<meta property="og:locale" content="mk_MK">\n<meta property="og:locale:alternate" content="en_AU">', '<meta property="og:locale" content="en_AU">\n<meta property="og:locale:alternate" content="mk_MK">');
      p = p.replace(/(data-i18n="([a-zA-Z]+)"[^>]*>)[^<]*</g, (mm, open, k) => `${open}${esc(t(k))}<`);
      p = p.replace(/data-i18n-ph="([a-zA-Z]+)" placeholder="[^"]*"/g, (mm, k) => `data-i18n-ph="${k}" placeholder="${esc(t(k))}"`);
      // English labels, keeping the Macedonian ones where the language switch looks for them.
      p = p.replace(/aria-label="([^"]*)" data-al-en="([^"]*)"/g, (mm, mk, v) => `aria-label="${v}" data-al-mk="${mk}" data-al-en="${v}"`);
      p = p.replace(/data-al-en="([^"]*)" title="[^"]*"/g, (mm, v) => `data-al-en="${v}" title="${v}"`);
      p = p.replace(/data-tx-en="([^"]*)">([^<]*)</g, (mm, v, mk) => `data-tx-mk="${mk}" data-tx-en="${v}">${v}<`);
      p = p.replace('id="lang-mk" type="button" aria-pressed="true"', 'id="lang-mk" type="button" aria-pressed="false"');
      p = p.replace('id="lang-en" type="button" aria-pressed="false"', 'id="lang-en" type="button" aria-pressed="true"');
    }
    // The big homepage photo is only worth fetching early on the homepage.
    if (id !== 'home') p = p.replace(/<link rel="preload" as="image" href="\/assets\/img\/img-29\.jpg"[^>]*>\n?/, '');
    p = links(p, l);
    p = fill(p, 'spaces', links(html.spaces || '', l));
    p = fill(p, 'view', links(view, l));
    p = fill(p, 'foot', links(html.foot || '', l));

    const file = id === 'home' ? (en ? 'en.html' : 'index.html') : (en ? 'en/' : '') + id + '.html';
    if (id === 'home') home[l] = p;
    else {
      fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true });
      fs.writeFileSync(path.join(dist, file), p);
    }
    urls.push({ id, l, url });
    n++;
  }
}
// The homepage files last: index.html is the template every other page was made from.
fs.writeFileSync(path.join(dist, 'en.html'), home.en);
fs.writeFileSync(path.join(dist, 'index.html'), home.mk);

/* ---- Sitemap with both languages of every page. ---- */
const today = new Date().toISOString().slice(0, 10);
const alt = (id) =>
  ['mk', 'en'].map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE + pathFor(id, l)}"/>`).join('') +
  `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE + pathFor(id, 'mk')}"/>`;
const sm =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
  urls.map((u) => `  <url><loc>${u.url}</loc><lastmod>${today}</lastmod>${alt(u.id)}</url>`).join('\n') +
  '\n</urlset>\n';
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sm);
/* ---- Offline support: dist/sw.js with the files every phone saves on its first visit. ---- */
const keep = ['home', 'kalendar', 'molitvenik', 'zivot', ...ids.filter((id) => id.startsWith('recept-'))];
const precache = [
  ...keep.flatMap((id) => ['mk', 'en'].map((l) => pathFor(id, l))),
  ...fs.readdirSync(path.join(dist, 'static')).map((f) => '/static/' + f),
  '/data/molitvenik.json',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
];
const version = (await import('node:crypto')).createHash('sha1').update(precache.join() + Date.now()).digest('hex').slice(0, 10);
fs.writeFileSync(
  path.join(dist, 'sw.js'),
  fs.readFileSync(path.join(root, 'scripts/sw.js'), 'utf8').replace("'__VERSION__'", `'${version}'`).replace('__PRECACHE__', JSON.stringify(precache)),
);

console.log(`prerendered ${n} pages (${ids.length} × 2 languages), sitemap.xml and sw.js (${precache.length} files saved for offline)`);
process.exit(0);
