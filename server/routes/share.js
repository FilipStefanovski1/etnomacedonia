import { Hono } from 'hono';
import { config } from '../config.js';
import { ARTS, INT } from '../../web/src/data/articles.js';
import { COSTUMES, COST_INTRO } from '../../web/src/data/costumes.js';
import { CUSTOMS, CUSTOMS_INTRO } from '../../web/src/data/customs.js';
import { IMG } from '../../web/src/data/images.js';
import { HEROES, STORY } from '../../web/src/data/kids.js';
import { MONAST, MON_INTRO } from '../../web/src/data/monasteries.js';
import { OROS } from '../../web/src/data/oros.js';
import { REGION_IMG } from '../../web/src/data/dance-media.js';
import { VEZ_PAGE } from '../../web/src/data/vez.js';
import { ZAN } from '../../web/src/data/zanaeti.js';
import { CRAFT_MEDIA } from '../../web/src/data/culture-media.js';
import { REC, RPH } from '../../web/src/data/recipes.js';
import { REC_EN } from '../../web/src/data/recipes-en.js';
import { SAY_INTRO } from '../../web/src/data/sayings.js';
import { S } from '../../web/src/data/sections.js';
import OG from '../og-ids.json' with { type: 'json' };

/**
 * Share links: /s/<page>. The site uses #addresses, which Facebook, WhatsApp and Messenger never see,
 * so every shared link used to show the homepage. These pages carry the right title, text and photo
 * for the crawler, and send people straight on to the page itself.
 */
export const share = new Hono();

const X = (mk, en) => ({ mk, en });
export const SITE = X('Етно Македонија', 'Etno Macedonia');
export const DEFAULT_IMG = 'assets/img/img-29.jpg';

// Pages whose text lives in view code rather than data.
const PAGES = {
  home: [X('Етно Македонија · Културен мост кон татковината', 'Etno Macedonia · A cultural bridge to the homeland'), X('Култура, луѓе и приказни за Македонците ширум светот.', 'Culture, people and stories for Macedonians around the world.'), 'h_kaneo_full'],
  kalendar: [X('Црковен календар 2026 и 2027', 'Church calendar 2026 and 2027'), X('Празници, црвени букви, задушници и пости на Македонската православна црква.', 'Feasts, red-letter days, all souls’ days and fasts of the Macedonian Orthodox Church.'), 'saint'],
  molitvenik: [X('Молитвеник', 'Prayer book'), X('Оче наш и други молитви, на македонски и англиски.', 'Our Father and other prayers, in Macedonian and English.'), 'rel_t0'],
  parohii: [X('Македонски парохии во Австралија', 'Macedonian parishes in Australia'), X('Цркви и манастири на Македонската православна црква низ Австралија.', 'Macedonian Orthodox churches and monasteries across Australia.'), 'rel_t1'],
  boenki: [X('Боенки за деца', 'Colouring pages for kids'), X('Букви, бројки и шари од македонскиот вез, за печатење или боење на екран.', 'Letters, numbers and embroidery patterns to print or colour on screen.'), 'c_kids'],
  prikazni: [X('Приказни за деца', 'Stories for kids'), X('Читај со хероите, учи македонски зборови и собирај печати.', 'Read with the heroes, learn Macedonian words and collect stamps.'), 'h3_stefan'],
  umetnost: [X('Традиционални македонски инструменти', 'Traditional Macedonian instruments'), X('Гајда, кавал, зурла, тапан и други: какви се и како звучат.', 'Gajda, kaval, zurla, tapan and more: what they are and how they sound.'), 'c_costume'],
  zanaeti: [X('Традиционални занаети', 'Traditional crafts'), X('Филигран, охридски бисер, копаничарство и други занаети од колено на колено.', 'Filigree, Ohrid pearls, woodcarving and other crafts passed down the generations.'), 'c_costume'],
  ora: [X('Ора од сите краеви на Македонија', 'Dances from every region of Macedonia'), X('Тешкото, Копачка и ората на секој крај, со нивниот ритам и карактер.', 'Teškoto, Kopačka and the dances of every region, with their rhythm and character.'), 'dancers'],
  obicai: [X('Обичаи низ годината', 'Customs through the year'), CUSTOMS_INTRO, null, () => CUSTOMS.find((c) => c.img)?.img?.src],
  nosii: [X('Народни носии', 'Folk costumes'), COST_INTRO, null, () => COSTUMES.find((c) => c.img)?.img?.src],
  izrazi: [X('Изрази, поговорки и стари зборови', 'Sayings and old words'), SAY_INTRO, 'c_dict'],
  vez: [VEZ_PAGE.t, VEZ_PAGE.intro, null, () => CRAFT_MEDIA.embroidery?.src],
  humanost: [X('Хуманост', 'Humanity'), X('Мост на хуманоста: солидарност, волонтерство и добротворни иницијативи', 'Bridge of Humanity: solidarity, volunteering and charitable initiatives'), 'share'],
  karta: [X('Карта на краевите', 'Map of the regions'), X('Ората, носиите, занаетите и везот на Македонија, поставени таму од каде што потекнуваат.', 'The dances, costumes, crafts and embroidery of Macedonia, placed where they come from.'), 'c_costume'],
  manastiri: [X('Манастирите на Македонија', 'Monasteries of Macedonia'), MON_INTRO, null, () => MONAST.find((m) => m.img)?.img?.src],
};

export const abs = (p) => (!p ? null : /^https?:/.test(p) ? p : `${config.siteUrl}/${p.replace(/^\//, '')}`);
const img = (k) => abs(IMG[k] || k);
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const clip = (s, n = 180) => {
  const t = String(s || '').replace(/\s+/g, ' ').trim();
  return t.length > n ? t.slice(0, t.lastIndexOf(' ', n)) + '…' : t;
};

/** A page's own address on the site: /ora, /en/ora, / and /en for the homepage. */
export const pagePath = (id, en) => (en ? '/en' : '') + (id === 'home' ? (en ? '' : '/') : '/' + id);

/** Title, description and image for a page address, in the requested language. */
export function meta(id, en) {
  const L = (o) => (o ? (en ? o.en : o.mk) || o.mk || '' : '');
  if (id.startsWith('int-')) {
    const a = ARTS[id.slice(4)];
    const card = INT.find((x) => x.id === id.slice(4));
    if (a) return { t: en ? a.enT || a.title : a.title, d: card ? L(card.s) : a.stand, i: img(card?.fimg || a.img) };
  }
  if (id.startsWith('recept-')) {
    const r = REC.find((x) => x.id === id.slice(7));
    if (r) return { t: L(r.t), d: clip(en && REC_EN[r.id] ? REC_EN[r.id].lead : r.lead), i: abs(RPH[r.id]?.src) || null };
  }
  if (id.startsWith('heroj-')) {
    const h = HEROES.find((x) => x.id === id.slice(6));
    if (h) return { t: L(h.name), d: L(h.role) || L(SITE), i: img(h.img) };
  }
  if (id.startsWith('prikazna-')) {
    const k = id.slice(9);
    if (STORY[k]) {
      const h = HEROES.find((x) => x.id === k);
      return { t: L(STORY[k].t), d: clip(en ? STORY[k].en : STORY[k].mk), i: img(h?.img) };
    }
  }
  if (id.startsWith('oro-')) {
    const o = OROS.find((x) => x.id === id.slice(4) && x.status !== 'draft');
    if (o) return { t: L(o.n), d: clip(L(o.d)), i: REGION_IMG[{ sw: 'southwest' }[o.reg?.[0]] || o.reg?.[0]]?.src || img('dancers') };
  }
  if (id.startsWith('zanaet-')) {
    const z = ZAN.find((x) => x.id === id.slice(7) && x.status !== 'draft');
    const ph = z && CRAFT_MEDIA[z.img]?.src;
    if (z) return { t: L(z.n), d: clip(L(z.hist) || L(z.loc)), i: ph || img('c_costume') };
  }
  const p = PAGES[id];
  if (p) return { t: L(p[0]), d: L(p[1]), i: (p[3] && abs(p[3]())) || img(p[2]) };
  const s = S.find((x) => x.id === id);
  if (s) return { t: en ? s.en : s.mk, d: L(s.d), i: img(s.img) };
  return null;
}

/** Every address that has its own share card (used to draw the preview images). */
export function shareIds() {
  return [
    'home',
    ...Object.keys(PAGES),
    ...S.map((s) => s.id),
    ...INT.filter((x) => ARTS[x.id]).map((x) => 'int-' + x.id),
    ...REC.map((r) => 'recept-' + r.id),
    ...OROS.filter((o) => o.status !== 'draft').map((o) => 'oro-' + o.id),
    ...ZAN.filter((z) => z.status !== 'draft').map((z) => 'zanaet-' + z.id),
    ...HEROES.map((h) => 'heroj-' + h.id),
    ...Object.keys(STORY).map((k) => 'prikazna-' + k),
  ].filter((id, i, all) => all.indexOf(id) === i && meta(id, false));
}

share.get('/:id', (c) => {
  const id = c.req.param('id').replace(/[^a-z0-9-]/gi, '').slice(0, 80);
  const en = c.req.query('l') === 'en';
  const m = meta(id, en) || meta('home', en);
  const to = `${config.siteUrl}${pagePath(meta(id, en) ? id : 'home', en)}`;
  const site = en ? SITE.en : SITE.mk;
  const title = m.t === site || m.t.startsWith(site) ? m.t : `${m.t} · ${site}`;
  const card = OG.includes(id) ? `${config.siteUrl}/og/${id}${en ? '-en' : ''}.jpg` : null;
  const image = card || m.i || abs(DEFAULT_IMG);
  c.header('Cache-Control', 'public, max-age=3600');
  return c.html(`<!doctype html>
<html lang="${en ? 'en' : 'mk'}"><head><meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="description" content="${esc(m.d)}">
<meta property="og:type" content="${id.startsWith('int-') ? 'article' : 'website'}">
<meta property="og:site_name" content="${esc(site)}">
<meta property="og:title" content="${esc(m.t)}">
<meta property="og:description" content="${esc(m.d)}">
<meta property="og:image" content="${esc(image)}">${card ? '\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">' : ''}
<meta property="og:url" content="${esc(`${config.siteUrl}/s/${id}${en ? '?l=en' : ''}`)}">
<meta property="og:locale" content="${en ? 'en_AU' : 'mk_MK'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${esc(to)}">
<meta http-equiv="refresh" content="0;url=${esc(to)}">
</head><body><script>location.replace(${JSON.stringify(to)})</script>
<p><a href="${esc(to)}">${esc(m.t)}</a></p></body></html>`);
});
