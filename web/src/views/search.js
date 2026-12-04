import { INT } from '../data/articles.js';
import { CRAFTS, INSTR, ORA } from '../data/culture.js';
import { GS_G } from '../data/dictionary.js';
import { MIS } from '../data/embassy.js';
import { PAR } from '../data/parishes.js';
import { REC } from '../data/recipes.js';
import { S } from '../data/sections.js';
import { L, lang } from '../lib/i18n.js';
import { esc, isLat, norm, toCyr } from '../lib/util.js';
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

export const fold2 = (x) => norm(x).normalize('NFD').replace(/[̀-ͯ]/g, '');

export async function runSearch(v) {
  const my = ++st.gsSeq,
    q = fold2(v),
    box = document.getElementById('gs-res');
  if (q.length < 2) {
    box.innerHTML = `<p class="muted">${lang === 'en' ? 'Search interviews, recipes, dances, instruments, crafts and the dictionary.' : 'Пребарувај интервјуа, рецепти, ора, инструменти, занаети и речник.'}</p>`;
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
          `<div class="gs-g"><h3>${L(GS_G[g])}</h3>${groups[g]
            .slice(0, 6)
            .map(
              (h) =>
                `<a href="${h.href}"${h.q ? ` data-dq="${esc(h.q)}" data-dd="${h.dd || 'mk'}"` : ''}><b>${esc(h.title)}</b><span>${esc(h.sub).slice(0, 110)}</span></a>`,
            )
            .join('')}</div>`,
      )
      .join('') ||
    `<p class="muted">${lang === 'en' ? `Nothing found for “${esc(v)}”.` : `Нема резултати за „${esc(v)}“.`}</p>`;
  box.querySelectorAll('[data-dq]').forEach((a) =>
    a.addEventListener('click', () => {
      st.dQuery = a.dataset.dq;
      st.dDir = a.dataset.dd || 'mk';
      if (location.hash === '#recnik') route();
    }),
  );
}

export function openSearch(open) {
  const g = document.getElementById('gs');
  g.hidden = !open;
  document.getElementById('scrim').hidden = !open;
  if (open) {
    const q = document.getElementById('gs-q');
    q.placeholder = lang === 'en' ? 'Search Etno Macedonia…' : 'Пребарај низ Етно Македонија…';
    q.value = '';
    runSearch('');
    setTimeout(() => q.focus(), 30);
  }
}
