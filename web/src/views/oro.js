// Folk dance database (ора): the #ora list with region chips and search, and one page per dance at #oro-<id>.
// Data: data/oros.js. Sourced rhythms, reference videos and region photos: data/dance-media.js.
import { ORA } from '../data/culture.js';
import { DANCE_METER, DANCE_VIDEO, REGION_IMG } from '../data/dance-media.js';
import { ORO_CHK, ORO_REG, ORO_SRC, ORO_VK, oroPub } from '../data/oros.js';
import { L, lang, sec, t } from '../lib/i18n.js';
import { esc, fold, svg } from '../lib/util.js';
import { lk, shareRow, srcLine } from './layout.js';

let oroR = 'all';
let oroQ = '';

const X = (mk, en) => (lang === 'en' ? en : mk);

/* ---------- rhythm (same markup as the regional overview, styled by .rhy in culture.css) ---------- */

const dKey = (n) =>
  n.en.replace(/[Ǵǵ]/g, 'gj').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim().replace(/\s+/g, '-');
// Maško oro: the only sourced meter is for the Voden dance, which may not be the one meant in the overview.
const meterOf = (key) => (key && key !== 'masko-oro' ? DANCE_METER[key] : null);

function rhythm(key) {
  const m = meterOf(key);
  if (!m) return '';
  const label = X(
    `Ритам ${m.meter}, се брои ${m.groups.join('+')}`,
    `Rhythm ${m.meter}, counted ${m.groups.join('+')}`,
  );
  return `<span class="rhy" role="img" aria-label="${label}" title="${label}"><b>${m.meter}</b>${m.groups.map((g) => `<i style="flex:${g}" class="${g > 2 ? 'l' : ''}"></i>`).join('')}</span>`;
}

/* ---------- videos: a link card with the YouTube thumbnail, never an iframe ---------- */

const ytU = (id) => 'https://www.youtube.com/watch?v=' + id;
const ytId = (u) => (u && u.match(/[?&]v=([\w-]{11})/)?.[1]) || null;

// Reference videos already on the site (dance-media.js), added to a dance's page when it has a YouTube link.
const DV_KIND = { teskoto: 'stage', nevestinsko: 'stage', kopacka: 'dance' };
function videosOf(o) {
  const v = [...o.v];
  const dv = o.dm && DANCE_VIDEO[o.dm];
  const id = dv && (ytId(dv.yt) || ytId(dv.url));
  if (id && !v.some((x) => x.id === id))
    v.push({ id, k: DV_KIND[o.dm] || 'dance', t: { mk: dv.title, en: dv.title }, by: dv.by });
  return v;
}

function ytCard(x, fallbackT) {
  const T = x.t ? L(x.t) : fallbackT;
  return `<li><a class="ovid" href="${ytU(x.id)}" target="_blank" rel="noopener">
    <span class="ov-ph"><img src="https://i.ytimg.com/vi/${x.id}/hqdefault.jpg" alt="" loading="lazy"><span class="ov-pl">${svg('play')}</span></span>
    <span class="ov-k">${L(ORO_VK[x.k])}</span>
    <span class="ov-t">${esc(T)}</span>
    ${x.by ? `<span class="ov-by">${esc(x.by)}</span>` : ''}
    <span class="vh">${X('(се отвора на YouTube, во нов прозорец)', '(opens on YouTube in a new tab)')}</span></a></li>`;
}

/* ---------- the list ---------- */

const regOf = (o) =>
  o.reg.length ? o.reg.map((r) => L(ORO_REG[r])).join(' · ') : X('Повеќе краеви', 'Several regions');

function oroItem(o) {
  const n = videosOf(o).length;
  const meta = [regOf(o), o.kind ? L(o.kind).split(' (')[0] : '', o.unesco ? 'UNESCO' : '']
    .filter(Boolean)
    .join(' · ');
  return `<li class="oitem">
    <h3><a href="#oro-${o.id}">${L(o.n)}</a></h3>
    <p class="oi-meta">${meta}</p>
    <p class="oi-d">${L(o.d)}</p>
    ${rhythm(o.dm)}
    ${n ? `<p class="oi-v">${svg('play')} ${n} ${n === 1 ? X('изведба', 'performance') : X('изведби', 'performances')}</p>` : ''}
  </li>`;
}

function haystack(o) {
  return fold(
    [
      o.n.mk,
      o.n.en,
      o.lat,
      o.kind?.mk,
      o.kind?.en,
      o.use?.mk,
      o.use?.en,
      o.rhy?.mk,
      o.rhy?.en,
      o.place?.mk,
      o.place?.en,
      meterOf(o.dm)?.meter,
      ...o.reg.map((r) => ORO_REG[r].mk + ' ' + ORO_REG[r].en),
    ]
      .filter(Boolean)
      .join(' '),
  );
}

function oroList() {
  const q = fold(oroQ.trim());
  const l = oroPub().filter(
    (o) => (oroR === 'all' || o.reg.includes(oroR)) && (!q || haystack(o).includes(q)),
  );
  return l.length
    ? `<ul class="olist">${l.map(oroItem).join('')}</ul>`
    : `<p class="o-empty">${X('Нема ора што одговараат на пребарувањето.', 'No dances match this search.')}</p>`;
}

/* ---------- regional overview: every dance we know by region, linking to its page where there is one ---------- */

const REG_IMG_KEY = ['west', 'southwest', 'south', 'north', 'east'];

function regFig(i) {
  const im = REGION_IMG[REG_IMG_KEY[i]];
  if (!im) return '';
  return `<figure class="reg-fig"><img src="${im.src}" alt="${L(im.alt)}" loading="lazy"><figcaption>${X('Фото', 'Photo')}: <a href="${im.u}" target="_blank" rel="noopener">${im.by}</a>, ${im.lic}, ${X('Викимедија Комонс', 'Wikimedia Commons')}</figcaption></figure>`;
}

function overview() {
  const byKey = Object.fromEntries(
    oroPub()
      .filter((o) => o.dm)
      .map((o) => [o.dm, o]),
  );
  return `<section class="o-regs">
    <h2 class="o-h2">${X('Ора по краеви', 'Dances by region')}</h2>
    <p class="o-lead">${X('Ората што се играат во секој крај, со ритамот каде што е потврден од извор.', 'The dances of each region, with the rhythm where a source confirms it.')}</p>
    ${ORA.map((g, gi) => {
      const items = g.d
        .map(([n, d]) => {
          const k = dKey(n);
          const o = byKey[k];
          const name = o ? `<a href="#oro-${o.id}">${L(n)}</a>` : L(n);
          const short = d && L(d).length <= 40 ? ` <span>${L(d).replace(/\.$/, '')}</span>` : '';
          return `<li>${name}${short}${rhythm(k)}</li>`;
        })
        .join('');
      return `<section class="reg">
      <header class="reg-h"><h3>${L(g.r)}</h3><p class="reg-t">${L(g.towns)}</p><p class="reg-c">${L(g.c)}</p>${regFig(gi)}</header>
      <div class="reg-d"><ul class="names">${items}</ul></div>
    </section>`;
    }).join('')}
  </section>`;
}

/* ---------- #ora ---------- */

export function oroMain() {
  return `<div class="oro">
  <p class="o-lead">${X(
    'Македонските народни ора претставуваат еден од најпрепознатливите облици на македонското нематеријално културно наследство. Преку нивните ритми, движења, симболика и регионални особености се пренесуваат историјата, обичаите, духовноста и секојдневниот живот на македонскиот народ.',
    'Macedonian folk dances are among the most recognisable forms of Macedonian intangible cultural heritage. Through their rhythms, movements, symbolism and regional character they carry the history, customs, spirituality and everyday life of the Macedonian people.',
  )}</p>
  <p class="o-p">${X(
    'Македонската орска традиција се карактеризира со исклучително ритмичко богатство, разновидност на чекорите и специфични стилови на изведба.',
    'The Macedonian dance tradition is marked by exceptional rhythmic richness, a wide variety of steps and distinctive styles of performance.',
  )}</p>

  <div class="o-tools">
    <div class="o-chips" role="group" aria-label="${X('Филтер по регион', 'Filter by region')}">
      <button type="button" class="chip" data-or="all" aria-pressed="${oroR === 'all'}">${X('Сите ора', 'All Folk Dances')}</button>
      ${Object.keys(ORO_REG)
        .map(
          (k) =>
            `<button type="button" class="chip" data-or="${k}" aria-pressed="${oroR === k}">${L(ORO_REG[k])}</button>`,
        )
        .join('')}
    </div>
    <div class="o-search">
      <label for="oro-q">${X('Пребарај ора', 'Search dances')}</label>
      <input id="oro-q" type="search" autocomplete="off" value="${esc(oroQ)}" placeholder="${X('Име, регион, вид или ритам', 'Name, region, type or rhythm')}">
    </div>
  </div>
  <p class="o-cap">${X(
    'Регионите се етнографски, а не административни. Ората што се играат во повеќе краеви се под „Сите ора“.',
    'Regions follow ethnographic, not administrative, divisions. Dances known across several regions appear under “All Folk Dances”.',
  )}</p>
  <div id="oro-list" aria-live="polite">${oroList()}</div>

  <section class="o-tanec">
    <div>
      <h2 class="o-h2">${X('„Танец“ – чувар на македонското фолклорно наследство', 'Tanec – keeper of Macedonian folk heritage')}</h2>
      <p>${X(
        'Националниот ансамбл за народни игри и песни „Танец“, основан во 1949 година, има значајна улога во зачувувањето, сценската презентација и меѓународната афирмација на македонскиот фолклор. Во 1956 година „Танец“ настапил во Карнеги Хол во Њујорк.',
        'The National Ensemble of Folk Dances and Songs “Tanec”, founded in 1949, has played a major role in preserving Macedonian folklore, presenting it on stage and bringing it to the world. In 1956 Tanec performed at Carnegie Hall in New York.',
      )}</p>
      <p class="o-cap">${X(
        'Изведбите на „Танец“ се сценски обработки на народните ора и се означени како такви.',
        'Tanec’s performances are stage arrangements of folk dances and are marked as such.',
      )}</p>
    </div>
    <ul class="ovids">${ytCard({ id: 'uVwp6zXM0N0', k: 'stage', by: 'МРТ 1, 2024' }, X('75 години „Танец“ – јубилеен концерт', '75 years of Tanec – anniversary concert'))}</ul>
  </section>

  ${overview()}

  <p class="o-chk">${X('Изворите последно проверени', 'Sources last checked')}: ${ORO_CHK}. ${X(
    'Видеата се на YouTube и остануваат сопственост на нивните автори.',
    'Videos are hosted on YouTube and remain the property of their authors.',
  )}</p>
</div>`;
}

/* ---------- #oro-<id> ---------- */

export function oroById(addr) {
  const id = String(addr || '').replace(/^#?oro-/, '');
  return oroPub().find((o) => o.id === id) || null;
}

function srcOf(o) {
  return o.src
    .map((k) => ORO_SRC[k])
    .map(([u, title]) => (u ? lk(u, title) : X(title, 'Etno Macedonia editorial material')));
}

export function oroPage(id) {
  const o = oroById(id);
  if (!o) return null;
  const s = sec('kultura');
  const name = L(o.n);
  const intro = lang === 'en' ? o.n.en : o.lat;
  const regs = o.reg.map((r) => L(ORO_REG[r])).join(', ');
  const row = (k, v) =>
    v ? `<div><dt>${k}</dt><dd>${typeof v === 'string' ? esc(v) : L(v)}</dd></div>` : '';
  const bars = rhythm(o.dm);
  const rhyRow =
    o.rhy || bars
      ? `<div><dt>${X('Ритам', 'Rhythm')}</dt><dd>${o.rhy ? L(o.rhy) : ''}${bars}</dd></div>`
      : '';
  const vids = videosOf(o);
  const srcs = srcOf(o);
  return `<div class="wrap oro"><div class="phead"><div>
    <div class="crumb"><a href="#home">${t('home')}</a> / <a href="#kultura">${L(s)}</a> / <a href="#ora">${X('Ора', 'Dances')}</a> / ${name}</div>
    <h1>${name}</h1><p class="intro">${intro}${regs ? ' · ' + regs : ''}</p></div>
    <div></div></div>
  ${o.unesco ? `<p class="o-note">UNESCO · ${X('Впишана во 2014 година на Репрезентативната листа на нематеријалното културно наследство на човештвото.', 'Inscribed in 2014 on the Representative List of the Intangible Cultural Heritage of Humanity.')} ${lk(ORO_SRC.unesco[0], X('Официјална страница', 'Official page'))}</p>` : ''}
  <p class="o-lead">${L(o.d)}</p>
  <dl class="o-facts">
    ${row(X('Македонско име', 'Macedonian name'), o.n.mk)}
    ${row(X('Англиско име / транслитерација', 'English name / transliteration'), o.n.en + ' · ' + o.lat)}
    ${row(X('Етнографски регион', 'Ethnographic region'), regs)}
    ${row(X('Место на потекло', 'Place of origin'), o.place)}
    ${row(X('Вид', 'Type'), o.kind)}
    ${row(X('Намена', 'Occasion'), o.use)}
    ${rhyRow}
    ${row(X('Карактеристични движења', 'Characteristic movements'), o.moves)}
    ${row(X('Инструменти', 'Instruments'), o.instr)}
    ${row(X('Целини', 'Sections'), o.parts)}
  </dl>
  ${o.note ? `<p class="o-note">${L(o.note)}</p>` : ''}
  ${vids.length ? `<section class="o-vsec"><h2 class="o-h2">${X('Изведби', 'Performances')}</h2><ul class="ovids">${vids.map((x) => ytCard(x, name)).join('')}</ul></section>` : ''}
  ${srcLine(srcs)}
  <p class="o-chk">${X('Последна проверка', 'Last checked')}: ${ORO_CHK}</p>
  <p class="o-back"><a class="lnk" href="#ora">${X('Сите ора', 'All folk dances')}</a></p>
  ${shareRow('oro-' + o.id, name)}
</div>`;
}

/* ---------- handlers ---------- */

function rerender() {
  const l = document.getElementById('oro-list');
  if (l) l.innerHTML = oroList();
}

// A missing YouTube video still answers with a 120px grey placeholder: drop the image and keep the tinted frame.
function checkThumb(img) {
  if (img.complete && img.naturalWidth > 0 && img.naturalWidth <= 120) img.remove();
}

/** Attach the region chips, the search field and the thumbnail check. Safe to call on #ora and on #oro-<id>. */
export function bindOro() {
  document.querySelectorAll('[data-or]').forEach((b) =>
    b.addEventListener('click', () => {
      oroR = b.dataset.or;
      document.querySelectorAll('[data-or]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      rerender();
    }),
  );
  const q = document.getElementById('oro-q');
  if (q)
    q.addEventListener('input', () => {
      oroQ = q.value;
      rerender();
    });
  document.querySelectorAll('.ov-ph img').forEach((img) => {
    checkThumb(img);
    img.addEventListener('load', () => checkThumb(img));
    img.addEventListener('error', () => img.remove());
  });
}
