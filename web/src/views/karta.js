// Map of the regions (#karta): every dance, costume, craft and embroidery style on the site,
// pinned to the place it comes from. Places are found by reading the item's own region text,
// so a new costume or dance from Mariovo shows up on the map without touching this file.
import { COSTUMES } from '../data/costumes.js';
import { MAP, xy } from '../data/mkmap.js';
import { oroPub } from '../data/oros.js';
import { VEZ_REG } from '../data/vez.js';
import { zanPub } from '../data/zanaeti.js';
import { L, lang } from '../lib/i18n.js';
import { esc } from '../lib/util.js';
import { st } from '../state.js';

const X = (mk, en) => (lang === 'en' ? en : mk);

// lon, lat, label side (l/r), and lower-case word stems that point to the place in Macedonian text.
const PLACES = [
  ['ohrid', 'Охрид', 'Ohrid', 20.802, 41.117, 'r', ['охрид']],
  ['struga', 'Струга', 'Struga', 20.678, 41.178, 'l', ['струга', 'струшк']],
  ['debar', 'Дебар', 'Debar', 20.524, 41.524, 'l', ['дебар']],
  ['galichnik', 'Галичник и Мала Река', 'Galičnik and Mala Reka', 20.651, 41.593, 'r', ['галичник', 'мала река', 'мијач', 'рекански']],
  ['tetovo', 'Тетово', 'Tetovo', 20.971, 42.01, 'r', ['тетов', 'полог']],
  ['kichevo', 'Кичево', 'Kičevo', 20.959, 41.512, 'l', ['кичев', 'вранештиц']],
  ['poreche', 'Порече', 'Poreče', 21.216, 41.513, 'r', ['пореч']],
  ['krushevo', 'Крушево', 'Kruševo', 21.249, 41.369, 'l', ['крушев']],
  ['smilevo', 'Смилево и Демир Хисар', 'Smilevo and Demir Hisar', 21.13, 41.159, 'r', ['смилев', 'демир']],
  ['prespa', 'Преспа', 'Prespa', 21.012, 41.06, 'l', ['преспа']],
  ['bitola', 'Битола', 'Bitola', 21.335, 41.031, 'r', ['битол', 'пелагон']],
  ['prilep', 'Прилеп', 'Prilep', 21.554, 41.346, 'r', ['прилеп', 'пелагон']],
  ['mariovo', 'Мариово', 'Mariovo', 21.78, 41.17, 'r', ['мариов']],
  ['kavadarci', 'Кавадарци', 'Kavadarci', 22.012, 41.433, 'r', ['кавадар', 'тиквеш']],
  ['veles', 'Велес', 'Veles', 21.776, 41.716, 'r', ['велес']],
  ['skopje', 'Скопје', 'Skopje', 21.431, 41.998, 'l', ['скопје']],
  ['scg', 'Скопска Црна Гора', 'Skopska Crna Gora', 21.5, 42.12, 'l', ['скопска црна гора']],
  ['kumanovo', 'Куманово', 'Kumanovo', 21.714, 42.132, 'r', ['куманов', 'жеглигов']],
  ['kratovo', 'Кратово', 'Kratovo', 22.18, 42.078, 'r', ['кратов']],
  ['ovchepole', 'Овче Поле', 'Ovče Pole', 21.942, 41.865, 'r', ['овче поле']],
  ['shtip', 'Штип', 'Štip', 22.196, 41.745, 'r', ['штип']],
  ['kochani', 'Кочани', 'Kočani', 22.412, 41.917, 'r', ['кочан']],
  ['pijanec', 'Пијанец', 'Pijanec', 22.77, 41.967, 'l', ['пијан', 'драмче']],
  ['maleshevo', 'Малешево', 'Maleševo', 22.857, 41.703, 'l', ['малешев']],
  ['strumica', 'Струмица', 'Strumica', 22.643, 41.438, 'l', ['струмиц']],
  ['gevgelija', 'Гевгелија', 'Gevgelija', 22.505, 41.141, 'l', ['гевгели']],
];

const KIND = {
  oro: { mk: 'Оро', en: 'Dance' },
  nos: { mk: 'Носија', en: 'Costume' },
  zan: { mk: 'Занает', en: 'Craft' },
  vez: { mk: 'Вез', en: 'Embroidery' },
};

const low = (x) => (x && typeof x === 'object' ? x.mk || '' : x || '').toLowerCase();

// Everything on the site that names a place: [kind, title, where, href, jump id].
function items() {
  const out = [];
  COSTUMES.forEach((c) => out.push(['nos', c.t, c.region, '#nosii', 'no-' + c.id, low(c.region)]));
  oroPub().forEach((o) => out.push(['oro', o.n, o.place, '#oro-' + o.id, null, low(o.place)]));
  zanPub().forEach((z) => {
    const subs = (z.subs || []).map((s) => low(s.reg)).join(' ');
    out.push(['zan', z.n, z.reg, '#zanaet-' + z.id, null, low(z.reg) + ' ' + subs]);
  });
  VEZ_REG.forEach((v) => out.push(['vez', v.r, v.c, '#vez', null, low(v.r)]));
  return out;
}

function placesWithItems() {
  const all = items();
  return PLACES.map(([id, mk, en, lon, lat, side, stems]) => ({
    id,
    name: X(mk, en),
    side,
    at: xy(lon, lat),
    list: all.filter((it) => stems.some((s) => it[5].includes(s))),
  })).filter((p) => p.list.length);
}

let PL = [];

function listHtml(p) {
  const order = ['oro', 'nos', 'zan', 'vez'];
  const rows = [...p.list].sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]));
  return `<h2 class="km-h">${esc(p.name)}</h2>
    <p class="km-n">${rows.length} ${X(rows.length === 1 ? 'запис' : 'записи', rows.length === 1 ? 'entry' : 'entries')}</p>
    <ul class="km-list">${rows
      .map(
        ([k, t, w, href, jump]) => `<li><a href="${href}"${jump ? ` data-jump="${jump}"` : ''}>
        <span class="km-k km-${k}">${L(KIND[k])}</span><b>${esc(L(t))}</b>${w ? `<span class="km-w">${esc(L(w))}</span>` : ''}</a></li>`,
      )
      .join('')}</ul>`;
}

export function karta() {
  PL = placesWithItems();
  const { w, h } = MAP;
  const pins = PL.map((p) => {
    const [x, y] = p.at;
    const lx = p.side === 'l' ? -14 : 14;
    return `<g class="km-pin" data-p="${p.id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" tabindex="0" role="button" aria-label="${esc(p.name)}">
      <circle class="km-hit" r="26"/><path class="km-dia" d="M0,-11L11,0L0,11L-11,0Z"/>
      <text x="${lx}" y="5" text-anchor="${p.side === 'l' ? 'end' : 'start'}">${esc(p.name.split(/ (и|and) /)[0])}</text></g>`;
  }).join('');
  return `<div class="km">
    <div class="km-map"><svg viewBox="0 0 ${w} ${h}" role="group" aria-label="${X('Карта на Македонија', 'Map of Macedonia')}">
      <defs><clipPath id="km-clip"><path d="${MAP.mk}"/></clipPath>
        <pattern id="km-vez" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M14,4L24,14L14,24L4,14Z" class="km-motif"/></pattern></defs>
      <path class="km-land" d="${MAP.mk}"/>
      <path class="km-tex" d="${MAP.mk}"/>
      <g clip-path="url(#km-clip)">${MAP.lakes.map((d) => `<path class="km-lake" d="${d}"/>`).join('')}</g>
      <path class="km-edge" d="${MAP.mk}"/>
      ${pins}
    </svg></div>
    <aside class="km-side" aria-live="polite">
      <div class="km-panel" id="km-panel">
        <h2 class="km-h">${X('Изберете крај', 'Pick a region')}</h2>
        <p class="km-n">${X('Допрете точка на картата за ората, носиите, занаетите и везот од тој крај.', 'Tap a point on the map to see the dances, costumes, crafts and embroidery from that area.')}</p>
      </div>
      <div class="km-chips">${PL.map((p) => `<button class="tchip" data-p="${p.id}">${esc(p.name)} <small>${p.list.length}</small></button>`).join('')}</div>
    </aside>
  </div>
  <p class="km-cr">${X('Податоци за картата', 'Map data')}: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> ${X('соработници', 'contributors')}, ODbL</p>`;
}

export function bindKarta() {
  const panel = document.getElementById('km-panel');
  if (!panel) return;
  const pick = (id, fromChip) => {
    const p = PL.find((x) => x.id === id);
    if (!p) return;
    panel.innerHTML = listHtml(p);
    document.querySelectorAll('.km [data-p]').forEach((el) => el.classList.toggle('on', el.dataset.p === id));
    panel.querySelectorAll('[data-jump]').forEach((a) => (a.onclick = () => (st.jump = a.dataset.jump)));
    if (fromChip || matchMedia('(max-width: 900px)').matches) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  document.querySelectorAll('.km-pin').forEach((g) => {
    g.onclick = () => pick(g.dataset.p);
    g.onkeydown = (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), pick(g.dataset.p));
  });
  document.querySelectorAll('.km-chips [data-p]').forEach((b) => (b.onclick = () => pick(b.dataset.p, true)));
}
