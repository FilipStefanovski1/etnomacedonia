import { INT } from '../data/articles.js';
import { HEROES } from '../data/kids.js';
import { REC } from '../data/recipes.js';
import { S } from '../data/sections.js';
import { L, lang, t } from '../lib/i18n.js';
import { svg } from '../lib/util.js';

export function navSubs(id) {
  const en = lang === 'en',
    M = (mk, e, h) => ({ t: en ? e : mk, h });
  if (id === 'lugje')
    return [
      M('Сите интервјуа и приказни', 'All interviews and stories', '#lugje'),
      ...INT.filter((x) => x.id).map((x) => M(x.t.mk, x.t.en, '#int-' + x.id)),
      M('Амбасада и конзулати', 'Embassy and consulates', '#ambasada'),
    ];
  if (id === 'kultura')
    return [
      M('Уметност', 'Art', '#umetnost'),
      M('Занаети', 'Crafts', '#zanaeti'),
      M('Фолклор и ора', 'Folklore and dances', '#ora'),
    ];
  if (id === 'zivot')
    return [M('Сите рецепти', 'All recipes', '#zivot'), ...REC.map((r) => M(r.t.mk, r.t.en, '#' + r.id))];
  if (id === 'religija')
    return [
      M('Црковен календар', 'Church calendar', '#kalendar'),
      M('Молитвеник', 'Prayer book', '#molitvenik'),
      M('Парохии и манастири', 'Parishes and monasteries', '#parohii'),
    ];
  if (id === 'detsko')
    return [
      ...HEROES.map((h) => M(h.name.mk + ': ' + h.role.mk, h.name.en + ': ' + h.role.en, '#' + h.id)),
      M('Боенки', 'Colouring pages', '#boenki'),
    ];
  return [];
}

export function renderNav(cur) {
  document.getElementById('navlist').innerHTML = S.filter((s) => s.nav)
    .map((s) => {
      const on = s.id === cur ? ' class="on" aria-current="page"' : '';
      const icon = s.id === 'home' ? svg('home') : s.id === 'nastani' ? svg('cal') : '';
      const nm = s.navmk ? (lang === 'en' ? s.naven : s.navmk) : L(s);
      const label = s.id === 'home' ? `<span>${nm}</span>` : nm;
      const subs = navSubs(s.id);
      if (!subs.length) return `<li><a href="#${s.id}"${on}>${icon}${label}</a></li>`;
      return `<li class="has-sub"><a href="#${s.id}"${on} aria-haspopup="true">${icon}${label}<i class="caret" aria-hidden="true"></i></a><ul class="sub">${subs.map((x) => `<li><a href="${x.h}">${x.t}</a></li>`).join('')}</ul></li>`;
    })
    .join('');
}

export function crumb(s) {
  return `<div class="crumb"><a href="#home">${t('home')}</a> / ${L(s)}</div>`;
}

export const lk = (u, t) => `<a class="lnk" href="${u}" target="_blank" rel="noopener">${t}</a>`;

export function srcLine(items) {
  return `<p class="srcl">${lang === 'en' ? 'Information taken from' : 'Информациите се преземени од'}: ${items.join(' · ')}</p>`;
}

export function drawer(open) {
  const d = document.getElementById('drawer');
  d.hidden = !open;
  document.getElementById('scrim').hidden = !open;
  document.getElementById('btn-menu').setAttribute('aria-expanded', open);
  if (open) {
    document.getElementById('dh-t').textContent = lang === 'en' ? 'Site map' : 'Структура на страниците';
    document.getElementById('drawerlist').innerHTML = S.map(
      (s) =>
        `<a href="#${s.id}"><b>${L(s)}</b>${s.d ? `<span>${s.id === 'organizacija' ? (lang === 'en' ? 'Cultural Bridge to the Homeland' : 'Културен мост кон татковината') : L(s.d)}</span>` : ''}</a>` +
        navSubs(s.id)
          .filter((x) => x.h !== '#' + s.id)
          .map((x) => `<a class="dsub" href="${x.h}">${x.t}</a>`)
          .join(''),
    ).join('');
    document.getElementById('btn-close').focus();
  }
}
