// Traditional crafts: the list with category chips and search (#zanaeti), one page per craft
// (#zanaet-<id>), and the embroidery page (#vez). Content in data/zanaeti.js and data/vez.js.
import { CRAFT_MEDIA } from '../data/culture-media.js';
import { VEZ_PAGE, VEZ_REG, VEZ_SRC } from '../data/vez.js';
import { ZAN, ZAN_CAT, ZAN_CHK, ZAN_SRC, ZAN_ST, zanPub } from '../data/zanaeti.js';
import { L, lang, sec, t } from '../lib/i18n.js';
import { clip, esc, norm } from '../lib/util.js';
import { lk, shareRow, srcLine } from './layout.js';

const en = () => lang === 'en';
const X = (mk, e) => (en() ? e : mk);

/** Address prefix of a craft page: #zanaet-<id> (as in the prototype). */
export const ZAN_PREFIX = 'zanaet-';
const href = (z) => z.link || `#${ZAN_PREFIX}${z.id}`;
const media = (z) => (z.img ? CRAFT_MEDIA[z.img] || null : null);

// Filter state lives here so it survives a language switch.
let zanC = 'all';
let zanQ = '';

// Photo with its credit underneath, as on the other culture pages.
function figure(m, cls) {
  if (!m) return '';
  return `<figure class="${cls}"><img src="${m.src}" alt="${esc(L(m.alt))}" loading="lazy">
    <figcaption>${X('Фото', 'Photo')}: <a href="${m.u}" target="_blank" rel="noopener">${esc(m.by)}</a>, ${esc(m.lic)}, ${X('Викимедија Комонс', 'Wikimedia Commons')}</figcaption></figure>`;
}

const firstPlace = (z) => (z.reg ? L(z.reg).split(/[;,]/)[0].trim() : '');

/** One row of the crafts list: thumbnail when there is a real photo, name, category and place, one line of story. */
export function zanCard(z) {
  const m = media(z);
  const other = en() ? z.n.mk : z.n.en;
  const meta = [L(ZAN_CAT[z.cat]), firstPlace(z)].filter(Boolean).map(esc).join(' · ');
  return `<li class="zan-row${m ? ' has-img' : ''}">
    ${m ? `<img class="zan-th" src="${m.src}" alt="" loading="lazy">` : ''}
    <div class="zan-tx">
      <h3><a href="${href(z)}">${esc(L(z.n))}</a></h3>
      <p class="zan-other" lang="${en() ? 'mk' : 'en'}">${esc(other)}</p>
      <p class="zan-meta">${meta}${z.st ? ` · <span class="zan-st zan-st-${z.st}">${L(ZAN_ST[z.st])}</span>` : ''}</p>
      ${z.hist ? `<p class="zan-hist">${clip(L(z.hist), 150)}</p>` : ''}
    </div></li>`;
}

// Text the search box looks through, in both languages.
const hay = (z) =>
  norm(
    [z.n, z.reg, z.mat, z.see, z.prod, z.tech, ZAN_CAT[z.cat], z.st ? ZAN_ST[z.st] : null]
      .filter(Boolean)
      .map((o) => `${o.mk} ${o.en}`)
      .join(' '),
  );

/** The list for the current category and search. */
export function zanList() {
  const q = norm(zanQ);
  const l = zanPub().filter((z) => (zanC === 'all' || z.cat === zanC) && (!q || hay(z).includes(q)));
  if (!l.length) return `<p class="zan-none">${X('Нема занаети што одговараат на пребарувањето.', 'No crafts match this search.')}</p>`;
  return `<ul class="zan-list">${l.map(zanCard).join('')}</ul>`;
}

/** Body of the crafts page (#zanaeti); the page frame (crumb, title, intro) comes from the subpage. */
export function zanMain() {
  // Only categories that have at least one published craft get a chip.
  const cats = Object.keys(ZAN_CAT).filter((k) => zanPub().some((z) => z.cat === k));
  return `<div class="zan-intro">
    <p class="zan-lead">${X(
      'Традиционалните македонски занаети претставуваат драгоцено сведоштво за умешноста, креативноста и културниот идентитет на генерации македонски мајстори.',
      'Traditional Macedonian crafts are a precious testimony to the skill, creativity and cultural identity of generations of Macedonian masters.',
    )}</p>
    <p>${X(
      'Од префинетата мијачка дрворезба и филигранскиот накит, до охридскиот бисер, грнчарството, ткаењето и традиционалната обработка на металот, секој занает носи своја приказна за начинот на живот, естетиката и духовното наследство на македонскиот народ.',
      'From the refined Mijak woodcarving and filigree jewellery to the Ohrid pearl, pottery, weaving and traditional metalwork, every craft tells its own story about the way of life, the aesthetics and the spiritual heritage of the Macedonian people.',
    )}</p>
    <p>${X(
      'Многу од овие занаети денес се соочуваат со постепено исчезнување. Нивното документирање, дигитално зачувување и пренесување на младите генерации е важен дел од мисијата на „Етно Македонија“.',
      'Many of these crafts are gradually disappearing. Documenting them, preserving them digitally and passing them on to young generations is an important part of Etno Macedonia’s mission.',
    )}</p></div>
  <div class="zan-tools">
    <div class="zan-chips" role="group" aria-label="${X('Филтер по вид занает', 'Filter by craft type')}">
      <button type="button" class="chip" data-zc="all" aria-pressed="${zanC === 'all'}">${X('Сите занаети', 'All crafts')}</button>
      ${cats.map((k) => `<button type="button" class="chip" data-zc="${k}" aria-pressed="${zanC === k}">${L(ZAN_CAT[k])}</button>`).join('')}
    </div>
    <div class="zan-q"><label for="zan-q">${X('Пребарај занаети', 'Search crafts')}</label>
      <input id="zan-q" type="search" autocomplete="off" value="${esc(zanQ)}" placeholder="${X('Регион, место, материјал, состојба', 'Region, place, material, status')}"></div>
  </div>
  <div id="zan-list" aria-live="polite">${zanList()}</div>
  <p class="zan-chk">${X(
    'Состојбата се означува само кога ја потврдува веродостоен извор. Изворите последно проверени',
    'Status is shown only where a reliable source supports it. Sources last checked',
  )}: ${ZAN_CHK}.</p>`;
}

/** Sources line for the whole crafts page. */
export const zanSrc = () => srcLine(Object.values(ZAN_SRC).map(([u, tt]) => lk(u, tt)));

/** Hook up the chips and the search box; only the list is re-rendered. Call after zanMain() is in the DOM. */
export function bindZan() {
  const box = document.getElementById('zan-list');
  if (!box) return;
  const draw = () => (box.innerHTML = zanList());
  document.querySelectorAll('[data-zc]').forEach(
    (b) =>
      (b.onclick = () => {
        zanC = b.dataset.zc;
        document.querySelectorAll('[data-zc]').forEach((x) => x.setAttribute('aria-pressed', x === b));
        draw();
      }),
  );
  const q = document.getElementById('zan-q');
  if (q)
    q.oninput = () => {
      zanQ = q.value;
      draw();
    };
}

/** Address (with or without '#', e.g. 'zanaet-filigran') or bare id → published craft that has its own page, or null. */
export function zanById(id) {
  if (!id) return null;
  const k = String(id).replace(/^#/, '');
  const bare = k.startsWith(ZAN_PREFIX) ? k.slice(ZAN_PREFIX.length) : k;
  return zanPub().find((z) => z.id === bare && !z.link) || null;
}

/** Full page for one craft (#zanaet-<id>). Returns '' when the craft is unknown or a draft. */
export function zanPage(id) {
  const z = zanById(id);
  if (!z) return '';
  const name = L(z.n);
  const s = sec('kultura');
  const row = (k, v) => (v ? `<div><dt>${k}</dt><dd>${L(v)}</dd></div>` : '');
  const facts = [
    row(X('Локални називи', 'Local names'), z.loc),
    row(X('Категорија', 'Category'), ZAN_CAT[z.cat]),
    row(X('Регион и центри', 'Region and centres'), z.reg),
    row(X('Материјали', 'Materials'), z.mat),
    row(X('Алати', 'Tools'), z.tools),
    row(X('Техники', 'Techniques'), z.tech),
    row(X('Карактеристични производи', 'Typical products'), z.prod),
    row(X('Мајстори и семејни традиции', 'Masters and family traditions'), z.mast),
    row(X('Каде може да се видат', 'Where to see authentic pieces'), z.see),
    row(X('Состојба денес', 'Status today'), z.st ? ZAN_ST[z.st] : null),
  ].join('');
  // Parts of a craft: a heading and paragraph where there is a story, a name where there is only a name.
  const told = (z.subs || []).filter((x) => x.d);
  const named = (z.subs || []).filter((x) => !x.d);
  const subs = z.subs
    ? `<section class="zan-subs"><h2>${X('Занаети во групата', 'Crafts in this group')}</h2>
      ${told.map((x) => `<div class="zan-sub"><h3>${L(x.n)}</h3><p>${L(x.d)}</p></div>`).join('')}
      ${named.length ? `<ul class="names">${named.map((x) => `<li>${L(x.n)}</li>`).join('')}</ul>` : ''}</section>`
    : '';
  const rel = [
    ...(z.rel || []).map((r) => ZAN.find((y) => y.id === r && y.status !== 'draft')).filter(Boolean).map((x) => `<a class="lnk" href="${href(x)}">${L(x.n)}</a>`),
    z.relCostumes ? `<a class="lnk" href="#nosii">${X('Народни носии', 'Folk costumes')}</a>` : '',
    z.rel2 ? `<a class="lnk" href="${z.rel2}">${X('Религија: манастири и црковен живот', 'Faith: monasteries and church life')}</a>` : '',
  ].filter(Boolean);
  const m = media(z);
  return `<div class="wrap zan-page"><div class="phead"><div>
    <div class="crumb"><a href="#home">${t('home')}</a> / <a href="#kultura">${L(s)}</a> / <a href="#zanaeti">${X('Занаети', 'Crafts')}</a> / ${esc(name)}</div>
    <h1>${esc(name)}</h1><p class="intro"><span lang="${en() ? 'mk' : 'en'}">${esc(en() ? z.n.mk : z.n.en)}</span> · ${L(ZAN_CAT[z.cat])}</p></div>
    <div></div></div>
    <div class="zan-top${m ? ' has-img' : ''}">
      <div class="zan-story">
        ${z.hist ? `<p class="zan-lead">${L(z.hist)}</p>` : ''}
        ${z.diff ? `<p class="zan-note">${L(z.diff)}</p>` : ''}
      </div>
      ${figure(m, 'zan-fig')}
    </div>
    ${facts ? `<dl class="zan-facts">${facts}</dl>` : ''}
    ${subs}
    ${z.note ? `<p class="zan-note">${L(z.note)}</p>` : ''}
    ${rel.length ? `<p class="zan-rel">${X('Поврзано', 'Related')}: ${rel.join(' · ')}</p>` : ''}
    ${z.src && z.src.length ? srcLine(z.src.map((k) => ZAN_SRC[k]).filter(Boolean).map(([u, tt]) => lk(u, tt))) : ''}
    <p class="zan-chk">${X('Последна проверка', 'Last checked')}: ${ZAN_CHK}</p>
    ${shareRow(ZAN_PREFIX + z.id, name)}
    <p class="zan-back"><a class="lnk" href="#zanaeti">${X('Сите занаети', 'All crafts')}</a></p></div>`;
}

/* ---------- Embroidery (#vez) ---------- */

function vezBody() {
  const p = VEZ_PAGE;
  const h2 = (mk, e) => `<h2 class="vez-h2">${X(mk, e)}</h2>`;
  return `<div class="zan-top has-img vez-top">
      <div class="zan-story">${p.history.map((x, i) => `<p${i ? '' : ' class="zan-lead"'}>${L(x)}</p>`).join('')}</div>
      ${figure(CRAFT_MEDIA.embroidery, 'zan-fig')}
    </div>
    ${h2('Каде се везе на кошулата', 'Where the shirt is embroidered')}
    <p class="vez-p">${L(p.where)}</p>
    ${h2('Бои и материјали', 'Colours and materials')}
    <dl class="defs">${p.materials.map((x) => `<div><dt>${L(x.n)}</dt><dd>${L(x.d)}</dd></div>`).join('')}</dl>
    ${h2('Техники', 'Techniques')}
    <p class="vez-p">${L(p.techniques)}</p>
    ${h2('Бои и шари по краеви', 'Colours and motifs by region')}
    <ul class="vez-reg">${VEZ_REG.map(
      (x) => `<li><h3>${L(x.r)}</h3><dl>
        <div><dt>${X('Бои', 'Colours')}</dt><dd>${L(x.c)}</dd></div>
        <div><dt>${X('Шари', 'Motifs')}</dt><dd>${L(x.m)}</dd></div></dl></li>`,
    ).join('')}</ul>
    <p class="zan-chk">${L(p.regNote)}</p>
    ${h2('Везот и носијата', 'Embroidery and the costume')}
    <p class="vez-p">${L(p.costume)}</p>
    <p class="zan-rel"><a class="lnk" href="#nosii">${X('Народните носии по краеви', 'Folk costumes by region')}</a> · <a class="lnk" href="#zanaeti">${X('Традиционални занаети', 'Traditional crafts')}</a></p>
    <p class="zan-chk">${X('Изворите последно проверени', 'Sources last checked')}: ${ZAN_CHK}.</p>`;
}

/** Embroidery page in the shape of the other subpages: { t, intro, body() }. */
export function vezPage() {
  return { t: VEZ_PAGE.t, intro: VEZ_PAGE.intro, body: vezBody };
}

/** Embroidery page in the EXTRA shape (views/extra.js), ready to register as #vez. */
export const VEZ = {
  parent: 'kultura',
  t: VEZ_PAGE.t,
  intro: VEZ_PAGE.intro,
  body: vezBody,
  src: () => srcLine(VEZ_SRC.map(([u, tt]) => lk(u, tt))),
};

/** Crafts page in the EXTRA shape too, if you prefer it over SUBPAGES.zanaeti. Call bindZan() after render. */
export const ZANAETI = {
  parent: 'kultura',
  t: { mk: 'Традиционални македонски занаети', en: 'Traditional Macedonian Crafts' },
  intro: { mk: 'Наследство создадено со раце, зачувано низ генерации.', en: 'Heritage crafted by hand, preserved through generations.' },
  body: zanMain,
  src: zanSrc,
};
