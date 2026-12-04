import { INT } from '../data/articles.js';
import { HEROES } from '../data/kids.js';
import { REC } from '../data/recipes.js';
import { S } from '../data/sections.js';
import { L, lang, sec, t } from '../lib/i18n.js';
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

/* ---------- footer: the arrival home ---------- */

// Ohrid at dusk: the flag's sun behind Galičica, the lake, and Kaneo on its cliff.
const LANDSCAPE = `<svg class="fl-land" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <path class="fl-far" d="M0 120V70L80 62L150 50L210 56L290 40L360 52L430 34L500 44L560 22L620 34L700 18L780 36L850 28L930 46L1010 20L1080 32L1150 14L1230 30L1300 24L1380 40L1440 34V120Z"/>
  <path class="fl-mid" d="M0 120V84C140 80 260 70 400 74C520 78 600 62 700 64C800 66 860 80 960 76C1060 72 1140 56 1250 58C1340 60 1400 70 1440 68V120Z"/>
  <path class="fl-near" d="M0 120V60C70 54 130 42 190 36L300 34C332 36 352 58 384 86H770C840 82 900 64 980 58C1060 52 1120 68 1200 60C1290 51 1370 64 1440 58V120Z"/>
  <g class="fl-lake"><path d="M420 93H560M600 93H700M450 100H520M560 100H680M480 107H620"/></g>
</svg>`;

const CHURCH = `<svg class="fl-church" viewBox="0 -9 60 57" aria-hidden="true" focusable="false">
  <path d="M30-9v7M27-6h6" class="fl-cross"/>
  <path d="M22 9Q30-3 38 9Z"/><rect x="23.5" y="8" width="13" height="10"/>
  <path d="M15 24 L19 17H41L45 24Z"/><rect x="16" y="23" width="28" height="6"/>
  <path d="M3 32 L11 25H49L57 32Z"/><rect x="5" y="31" width="50" height="17"/>
  <path class="fl-win" d="M28.5 16v-4.5a1.5 1.5 0 0 1 3 0V16Z M28 46v-7a2 2 0 0 1 4 0v7Z M13 44v-5a1.5 1.5 0 0 1 3 0v5Z M44 44v-5a1.5 1.5 0 0 1 3 0v5Z"/>
</svg>`;

export function renderFooter() {
  const en = lang === 'en';
  const link = (id, label) => `<li><a href="#${id}">${label || L(sec(id))}</a></li>`;
  const col = (title, items) => `<nav class="fcol" aria-label="${title}"><h2>${title}</h2><ul>${items.join('')}</ul></nav>`;
  document.getElementById('foot').innerHTML = `
  <div class="fl-scene"><span class="fl-sun" aria-hidden="true"></span>${LANDSCAPE}${CHURCH}</div>
  <div class="fl-body"><div class="wrap">
    <div class="fl-top">
      <div class="fl-brand">
        <a class="fl-mark" href="#organizacija" aria-label="${t('org')}"><img src="assets/img/img-02.png" alt="" width="368" height="106"></a>
        <p class="fl-motto">${t('motto')}</p>
        <p class="fl-about">${
          en
            ? 'Etno Macedonia is the cultural and media platform of Cultural Bridge to the Homeland Inc., a not-for-profit association in New South Wales, Australia.'
            : 'Etno Macedonia е културната и медиумска платформа на Cultural Bridge to the Homeland Inc., непрофитна асоцијација од Нов Јужен Велс, Австралија.'
        }</p>
        <div class="social">
          <a href="https://www.facebook.com/share/1CK4R6xrP3/" target="_blank" rel="noopener" aria-label="${en ? 'Etno Macedonia on Facebook' : 'Етно Македонија на Facebook'}">${svg('fb')}</a>
          <a href="https://www.instagram.com/etnomacedonia" target="_blank" rel="noopener" aria-label="Instagram @etnomacedonia">${svg('ig')}</a>
        </div>
      </div>
      ${col(en ? 'Sections' : 'Рубрики', ['lugje', 'kultura', 'zivot', 'religija', 'recnik', 'detsko'].map((id) => link(id)))}
      ${col(en ? 'Community' : 'Заедница', [
        link('nastani'),
        link('kalendar', en ? 'Church calendar' : 'Црковен календар'),
        link('ambasada', en ? 'Embassy and consulates' : 'Амбасада и конзулати'),
        link('radio', t('radio')),
      ])}
      ${col(en ? 'Organisation' : 'Организација', [link('organizacija'), link('redakcija'), link('poddrska'), link('kontakt')])}
    </div>
    <div class="fl-plaque">
      <span class="fl-seal"><img src="assets/brand/emblem-mk.svg" alt="${en ? 'Coat of arms of the Republic of North Macedonia' : 'Грб на Република Северна Македонија'}" width="54" height="58"></span>
      <p>${t('support')}</p>
      <a class="fl-mfa" href="https://www.mfa.gov.mk/" target="_blank" rel="noopener">mfa.gov.mk ${svg('arr', 'arr')}</a>
    </div>
    <div class="fl-base">
      <p>© 2026 Etno Macedonia · Cultural Bridge to the Homeland Inc. ${t('rights')}</p>
      <p>${en ? 'Photographs: Wikimedia Commons, free licences, credited on each photo.' : 'Фотографии: Викимедија Комонс, слободни лиценци, наведени на секоја фотографија.'}</p>
    </div>
  </div></div>
  <div class="orn" aria-hidden="true"></div>`;
}
