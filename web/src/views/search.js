import { currentId } from '../lib/paths.js';
import { INT } from '../data/articles.js';
import { CRAFTS, INSTR, ORA } from '../data/culture.js';
import { GS_G } from '../data/dictionary.js';
import { MIS } from '../data/embassy.js';
import { PAR } from '../data/parishes.js';
import { REC } from '../data/recipes.js';
import { S } from '../data/sections.js';
import { L, lang } from '../lib/i18n.js';
import { esc, isLat, norm, svg, toCyr } from '../lib/util.js';
import { homeFeastLine } from './calendar.js';
import { route } from '../router.js';
import { st } from '../state.js';
import { lemma, loadDict, resolve, shortGloss } from './dictionary.js';
import { LS } from './events.js';

export function siteItems() {
  const it = [];
  const add = (g, title, href, sub) => it.push({ g, title, href, sub: sub || '' });
  S.forEach((s) => add('sec', L(s), '#' + s.id, L(s.d)));
  INT.forEach((x) => add('int', L(x.t), '#lugje', L(x.s)));
  REC.forEach((r) => add('rec', L(r.t), '#recept-' + r.id, L(r.region)));
  INSTR.forEach((gr) => gr.items.forEach(([n, d]) => add('kul', L(n), '#umetnost', L(d))));
  CRAFTS.forEach(([n, d]) => add('kul', L(n), '#zanaeti', L(d)));
  MIS.forEach((m) => add('sec', L(m.t) + ', ' + L(m.city), '#ambasada', m.addr));
  PAR.forEach((p) =>
    add('sec', (p.mon ? '' : 'Црква ') + p.mk + ', ' + p.cmk, '#parohii', p.city + ' · ' + p.addr),
  );
  st.EVENTS.forEach((e) =>
    add('sec', LS(e.t), '#nastani', e.d.split('-').reverse().join('.') + ' · ' + LS(e.city)),
  );
  ORA.forEach((g) => g.d.forEach(([n, d]) => add('kul', L(n), '#ora', L(g.r) + (d ? ' · ' + L(d) : ''))));
  return it;
}

const GICON = { dict: 'abc', int: 'mic', rec: 'pot', kul: 'brush', sec: 'pin' };

export const fold2 = (x) => norm(x).normalize('NFD').replace(/[̀-ͯ]/g, '');

export async function runSearch(v) {
  const my = ++st.gsSeq,
    q = fold2(v),
    box = document.getElementById('gs-res');
  if (q.length < 2) {
    const en = lang === 'en';
    const qa = [
      ['#kalendar', 'cal', en ? 'Church calendar' : 'Црковен календар', homeFeastLine()],
      ['#recnik', 'abc', en ? 'Dictionary' : 'Речник', en ? 'Macedonian and English, with sound' : 'Македонски и англиски, со изговор'],
      ['#zivot', 'pot', en ? 'Recipes' : 'Рецепти', en ? `${REC.length} recipes from every region` : `${REC.length} рецепти од сите краеви`],
      ['#nastani', 'people', en ? 'Events' : 'Настани', en ? 'Gatherings across Australia' : 'Собири низ Австралија'],
      ['#ambasada', 'embassy', en ? 'Embassy and consulates' : 'Амбасада и конзулати', en ? 'Contacts and consular services' : 'Контакти и конзуларни услуги'],
    ];
    box.innerHTML = `<div class="pal-g"><h3>${en ? 'Go to' : 'Оди на'}</h3>${qa
      .map(([h, ic, t, d]) => `<a href="${h}"><span class="itile">${svg(ic)}</span><span class="pal-t"><b>${t}</b><span>${d}</span></span></a>`)
      .join('')}</div><p class="pal-hint">${
      en
        ? 'Type a recipe, a word in Macedonian or English, a dance, a saint or a town.'
        : 'Напишете рецепт, збор на македонски или англиски, оро, светец или град.'
    }</p>`;
    return;
  }
  const qc = isLat(v) ? fold2(toCyr(v)) : q;
  const hits = siteItems().filter((x) => {
    const h = fold2(x.title + ' ' + x.sub);
    return h.includes(q) || h.includes(qc);
  });
  let dict = null;
  const prev = st.dDir;
  try {
    await loadDict();
    st.dDir = 'mk';
    const r = await resolve(v);
    if (r && r.k) {
      const g = await lemma(r.k);
      if (g) dict = { title: g[0].w, sub: shortGloss(g) };
    }
    if (!dict && isLat(v)) {
      st.dDir = 'en';
      const e = await resolve(v);
      if (e && e.rows)
        dict = {
          title:
            e.en +
            ' → ' +
            e.rows
              .filter((x) => x[1] !== 'name')
              .slice(0, 4)
              .map((x) => x[0])
              .join(', '),
          sub: lang === 'en' ? 'English → Macedonian' : 'Англиски → македонски',
          q: e.en,
          dd: 'en',
        };
    }
  } catch (e) {
  } finally {
    st.dDir = prev;
  }
  if (my !== st.gsSeq) return;
  const groups = {};
  if (dict)
    groups.dict = [
      { title: dict.title, href: '#recnik', sub: dict.sub, q: dict.q || dict.title, dd: dict.dd || 'mk' },
    ];
  hits.forEach((h) => (groups[h.g] = groups[h.g] || []).push(h));
  const order = ['dict', 'int', 'rec', 'kul', 'sec'];
  box.innerHTML =
    order
      .filter((g) => groups[g])
      .map(
        (g) =>
          `<div class="pal-g"><h3>${L(GS_G[g])}</h3>${groups[g]
            .slice(0, 6)
            .map(
              (h) =>
                `<a href="${h.href}"${h.q ? ` data-dq="${esc(h.q)}" data-dd="${h.dd || 'mk'}"` : ''}><span class="itile">${svg(GICON[g])}</span><span class="pal-t"><b>${esc(h.title)}</b><span>${esc(h.sub).slice(0, 110)}</span></span></a>`,
            )
            .join('')}</div>`,
      )
      .join('') ||
    `<p class="pal-empty">${lang === 'en' ? `Nothing found for “${esc(v)}”. Try a shorter word, or the English spelling.` : `Нема резултати за „${esc(v)}“. Обидете се со пократок збор или на англиски.`}</p>`;
  activate(0);
  box.querySelectorAll('[data-dq]').forEach((a) =>
    a.addEventListener('click', () => {
      st.dQuery = a.dataset.dq;
      st.dDir = a.dataset.dd || 'mk';
      if (currentId() === 'recnik') route();
    }),
  );
}

export function openSearch(open) {
  const g = document.getElementById('gs');
  g.hidden = !open;
  document.getElementById('scrim').hidden = !open;
  if (open) {
    const q = document.getElementById('gs-q');
    const narrow = innerWidth < 560;
    q.placeholder =
      lang === 'en'
        ? narrow
          ? 'Recipes, words, feasts…'
          : 'Search recipes, words, feasts, dances…'
        : narrow
          ? 'Рецепти, зборови, празници…'
          : 'Пребарај рецепти, зборови, празници, ора…';
    document.getElementById('gs-close').setAttribute('aria-label', lang === 'en' ? 'Close' : 'Затвори');
    q.value = '';
    runSearch('');
    setTimeout(() => q.focus(), 30);
  }
}

/* keyboard: arrows move through results, Enter opens the highlighted one */
let act = -1;
function activate(i) {
  const items = [...document.querySelectorAll('#gs-res a')];
  items.forEach((a) => a.classList.remove('act'));
  if (!items.length) return (act = -1);
  act = (i + items.length) % items.length;
  items[act].classList.add('act');
  items[act].scrollIntoView({ block: 'nearest' });
}

export function bindSearchKeys() {
  document.getElementById('gs-q').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      activate(act + (e.key === 'ArrowDown' ? 1 : -1));
    } else if (e.key === 'Enter') {
      const a = document.querySelectorAll('#gs-res a')[Math.max(act, 0)];
      if (a) {
        e.preventDefault();
        a.click();
      }
    }
  });
  document.getElementById('gs').addEventListener('click', (e) => {
    if (e.target.id === 'gs') openSearch(false);
  });
  document.getElementById('gs-res').addEventListener('click', (e) => {
    if (e.target.closest('a')) openSearch(false);
  });
}
