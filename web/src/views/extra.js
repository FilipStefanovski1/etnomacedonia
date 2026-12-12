// Pages that the first version of the site only listed as titles: customs, costumes, sayings and
// old words, and the monasteries of Macedonia. Same page frame as the culture subpages; content in data/.
import { COST_GLOSS, COST_INTRO, COST_SRC, COST_TYPES, COSTUMES } from '../data/costumes.js';
import { CUSTOMS, CUSTOMS_INTRO, CUSTOMS_SRC } from '../data/customs.js';
import { MON_INTRO, MON_SRC, MONAST } from '../data/monasteries.js';
import { OLDWORDS, SAY_INTRO, SAY_SRC, SAYINGS } from '../data/sayings.js';
import { L, lang } from '../lib/i18n.js';
import { esc, svg } from '../lib/util.js';
import { pascha } from './calendar.js';
import { lk, srcLine } from './layout.js';
import { karta } from './karta.js';

const en = () => lang === 'en';
const src = (list) => srcLine(list.map(([u, t]) => lk(u, t)));

// Photo with its credit underneath (credits live with the photo, never on top of it).
function photo(img, alt) {
  if (!img) return '';
  return `<figure class="xp-fig"><img src="${img.src}" alt="${esc(alt)}" loading="lazy">
    <figcaption>${en() ? 'Photo' : 'Фото'}: <a href="${img.u}" target="_blank" rel="noopener">${esc(img.by)}</a>, ${esc(img.lic)}, ${en() ? 'Wikimedia Commons' : 'Викимедија Комонс'}</figcaption></figure>`;
}

const MON_MK = ['јануари', 'февруари', 'март', 'април', 'мај', 'јуни', 'јули', 'август', 'септември', 'октомври', 'ноември', 'декември'];
const MON_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// For feasts that move with Easter, add this year's date so the page is useful today.
function movableDate(m) {
  if (!m || m.from !== 'easter') return '';
  // The next time it falls: this year's date, or next year's once it has passed.
  const now = Date.now();
  let y = new Date().getUTCFullYear();
  let d = new Date(pascha(y) + (m.days || 0) * 864e5);
  if (d.getTime() + 864e5 < now) d = new Date(pascha(++y) + (m.days || 0) * 864e5);
  return en() ? `${d.getUTCDate()} ${MON_EN[d.getUTCMonth()]} ${y}` : `${d.getUTCDate()} ${MON_MK[d.getUTCMonth()]} ${y}`;
}

function customs() {
  return `<ol class="xp-time">${CUSTOMS.map((c) => {
    const md = movableDate(c.movable);
    return `<li class="xp-row has-img" id="ob-${c.id}">
      <div class="xp-when"><b>${L(c.when)}</b>${md ? `<span>${en() ? 'Next' : 'Следно'}: ${md}</span>` : ''}</div>
      <div class="xp-tx"><h2>${L(c.t)}</h2><p>${L(c.p)}</p></div>
      ${c.img ? photo(c.img, L(c.t)) : `<div class="xp-tile" aria-hidden="true"><span>${svg('church')}</span><b>${L(c.when).replace(/\s*\(.*\)/, "")}</b></div>`}
    </li>`;
  }).join('')}</ol>`;
}

function costumes() {
  // Grouped by type and variety (COST_TYPES); a variety with no costume yet is left out,
  // and a costume that is not in any variety still shows, at the end.
  const byId = Object.fromEntries(COSTUMES.map((c) => [c.id, c]));
  const placed = new Set();
  const row = (c) => `<section class="xp-row${c.img ? ' has-img' : ''}" id="no-${c.id}">
      ${photo(c.img, L(c.t))}
      <div class="xp-tx"><p class="xp-meta">${L(c.region)}</p><h4>${L(c.t)}</h4><p>${L(c.p)}</p></div>
    </section>`;
  const types = (COST_TYPES || [])
    .map((ty) => {
      const groups = ty.groups
        .map((g) => {
          const items = g.ids.map((id) => byId[id]).filter(Boolean);
          if (!items.length) return '';
          items.forEach((c) => placed.add(c.id));
          return `<div class="cost-var"><h3 class="cx-h">${L(g.g)}</h3>${g.note ? `<p class="xp-lead">${L(g.note)}</p>` : ''}
          <div class="xp-list">${items.map(row).join('')}</div></div>`;
        })
        .join('');
      return groups ? `<section class="cost-type"><h2 class="xp-h2">${L(ty.type)}</h2>${groups}</section>` : '';
    })
    .join('');
  const rest = COSTUMES.filter((c) => !placed.has(c.id));
  return `${types}${rest.length ? `<div class="xp-list">${rest.map(row).join('')}</div>` : ''}
  ${COST_GLOSS && COST_GLOSS.length ? `<section class="cx"><h3 class="cx-h">${en() ? 'Words for the garments' : 'Зборови за деловите од носијата'}</h3>
    <dl class="defs">${COST_GLOSS.map((g) => `<div><dt>${L(g.w)}</dt><dd>${L(g.d)}</dd></div>`).join('')}</dl></section>` : ''}`;
}

const THEMES = {
  family: { mk: 'Семејство', en: 'Family' },
  home: { mk: 'Дом', en: 'Home' },
  work: { mk: 'Работа', en: 'Work' },
  friends: { mk: 'Пријателство', en: 'Friendship' },
  food: { mk: 'Трпеза', en: 'At the table' },
  patience: { mk: 'Трпение', en: 'Patience' },
  humour: { mk: 'Со насмевка', en: 'With a smile' },
};

// One saying at a time, large, at the top of the page. Starts on the day's saying; the button deals another.
function sayCard(x) {
  return `<p class="sod-q" lang="mk">${esc(x.mk)}</p>${en() && x.lit ? `<p class="sod-lit">“${esc(x.lit)}”</p>` : ''}<p class="sod-m">${L(x.mean)}</p>`;
}

function sayings() {
  const order = Object.keys(THEMES).filter((k) => SAYINGS.some((s) => s.theme === k));
  const rest = SAYINGS.filter((s) => !THEMES[s.theme]);
  const day = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 864e5);
  const today = SAYINGS[day % SAYINGS.length];
  const card = (s) =>
    `<li class="sc"><p class="sc-q" lang="mk">${esc(s.mk)}</p>${en() && s.lit ? `<p class="sc-lit">“${esc(s.lit)}”</p>` : ''}<p class="sc-m">${L(s.mean)}</p></li>`;
  const group = (id, title, list) =>
    `<section class="say-g" id="say-${id}"><h3 class="say-h">${title}<span>${list.length}</span></h3><ul class="say">${list.map(card).join('')}</ul></section>`;
  const nav = [...order.map((k) => [k, L(THEMES[k])]), ...(rest.length ? [['more', en() ? 'More' : 'Уште']] : []), ['stari-zborovi', en() ? 'Old words' : 'Стари зборови']];
  return `<section class="sod" aria-labelledby="sod-h">
      <h2 class="sod-h" id="sod-h">${en() ? 'Saying of the day' : 'Поговорка за денес'}</h2>
      <div class="sod-b" aria-live="polite" data-i="${SAYINGS.indexOf(today)}">${sayCard(today)}</div>
      <button class="btn ghost sod-n" type="button">${svg('swap')} ${en() ? 'Another one' : 'Друга поговорка'}</button>
    </section>
    <nav class="say-nav" aria-label="${en() ? 'Themes' : 'Теми'}">${nav.map(([k, l]) => `<a class="tchip" href="#izrazi" data-to="${k === 'stari-zborovi' ? k : 'say-' + k}">${l}</a>`).join('')}</nav>
    <h2 class="xp-h2">${en() ? 'Sayings and proverbs' : 'Изрази и поговорки'}</h2>
    ${order.map((k) => group(k, L(THEMES[k]), SAYINGS.filter((s) => s.theme === k))).join('')}
    ${rest.length ? group('more', en() ? 'More sayings' : 'Уште изреки', rest) : ''}
    <h2 class="xp-h2" id="stari-zborovi">${en() ? 'Old words' : 'Стари зборови'}</h2>
    <p class="xp-lead">${en() ? 'Words our grandparents use that you may not hear anymore. Tap a word to look it up in the dictionary.' : 'Зборови што ги користат бабите и дедовците, а денес поретко се слушаат. Допрете збор за да го побарате во речникот.'}</p>
    <div class="ow">${OLDWORDS.map(
      (w) => `<a class="ow-i" href="#recnik" data-dq="${esc(w.w)}"><b lang="mk">${esc(w.w)}</b><span>${L(w.mean)}</span>${w.note ? `<span class="xp-note">${L(w.note)}</span>` : ''}</a>`,
    ).join('')}</div>`;
}

/** Shuffle button and theme links on the sayings page. */
export function bindSayings() {
  const box = document.querySelector('.sod-b');
  document.querySelector('.sod-n')?.addEventListener('click', () => {
    let i = Number(box.dataset.i);
    let n = i;
    while (n === i && SAYINGS.length > 1) n = Math.floor(Math.random() * SAYINGS.length);
    box.dataset.i = n;
    box.innerHTML = sayCard(SAYINGS[n]);
  });
  document.querySelectorAll('.say-nav [data-to]').forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById(a.dataset.to)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }),
  );
}

function monasteries() {
  return `<div class="xp-list">${MONAST.map((m) => {
    const meta = [L(m.place), m.built ? L(m.built) : '', m.feast ? `${en() ? 'Feast' : 'Храмовен празник'}: ${L(m.feast)}` : ''].filter(Boolean);
    const map = m.ll ? `<a class="lnk" href="https://www.google.com/maps/search/?api=1&query=${m.ll[0]},${m.ll[1]}" target="_blank" rel="noopener">${en() ? 'Show on the map' : 'Види на мапа'}</a>` : '';
    return `<section class="xp-row${m.img ? ' has-img' : ''}" id="mn-${m.id}">
      ${photo(m.img, L(m.t))}
      <div class="xp-tx"><h2>${L(m.t)}</h2><p class="xp-meta">${meta.map(esc).join(' · ')}</p><p>${L(m.p)}</p>${map}</div>
    </section>`;
  }).join('')}</div>`;
}

export const EXTRA = {
  karta: {
    parent: 'kultura',
    t: { mk: 'Карта на краевите', en: 'Map of the regions' },
    intro: {
      mk: 'Ората, носиите, занаетите и везот на страницата, поставени таму од каде што потекнуваат.',
      en: 'The dances, costumes, crafts and embroidery on this site, placed where they come from.',
    },
    body: karta,
  },
  obicai: {
    parent: 'kultura',
    t: { mk: 'Обичаи низ годината', en: 'Customs through the year' },
    intro: CUSTOMS_INTRO,
    body: customs,
    src: () => src(CUSTOMS_SRC),
  },
  nosii: {
    parent: 'kultura',
    t: { mk: 'Народни носии', en: 'Folk costumes' },
    intro: COST_INTRO,
    body: costumes,
    src: () => src(COST_SRC),
  },
  izrazi: {
    parent: 'recnik',
    t: { mk: 'Изрази, поговорки и стари зборови', en: 'Sayings and old words' },
    intro: SAY_INTRO,
    body: sayings,
    src: () => src(SAY_SRC),
  },
  manastiri: {
    parent: 'religija',
    t: { mk: 'Манастирите на Македонија', en: 'Monasteries of Macedonia' },
    intro: MON_INTRO,
    body: monasteries,
    src: () => src(MON_SRC),
  },
};
