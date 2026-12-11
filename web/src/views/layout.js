import { L, lang, sec, t } from '../lib/i18n.js';
import { svg } from '../lib/util.js';

export function crumb(s) {
  return `<div class="crumb"><a href="#home">${t('home')}</a> / ${L(s)}</div>`;
}

export const lk = (u, t) => `<a class="lnk" href="${u}" target="_blank" rel="noopener">${t}</a>`;

export function srcLine(items) {
  return `<p class="srcl">${lang === 'en' ? 'Information taken from' : 'Информациите се преземени од'}: ${items.join(' · ')}</p>`;
}

/** Link for sharing a page: /s/<id> carries that page's own title and photo for Facebook and WhatsApp. */
export const shareUrl = (id) => `${location.origin}/s/${id}${lang === 'en' ? '?l=en' : ''}`;

/** Facebook, WhatsApp, email and copy-link row for one page. */
export function shareRow(id, title) {
  const u = shareUrl(id),
    enc = encodeURIComponent(u),
    en = lang === 'en';
  return `<div class="art-share"><span>${en ? 'Share' : 'Сподели'}</span>
    <a href="https://www.facebook.com/sharer/sharer.php?u=${enc}" target="_blank" rel="noopener">Facebook</a>
    <a href="https://wa.me/?text=${encodeURIComponent(title + ': ')}${enc}" target="_blank" rel="noopener">WhatsApp</a>
    <a href="mailto:?subject=${encodeURIComponent(title)}&body=${enc}">Email</a>
    <button type="button" data-copy="${u}">${en ? 'Copy link' : 'Копирај линк'}</button></div>`;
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
  <path d="M30-9V4.5M26.6-5.2h6.8" class="fl-cross"/>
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
        link('prikazni', en ? "Children's stories" : 'Приказни за деца'),
      ])}
      ${col(en ? 'Organisation' : 'Организација', [link('organizacija'), link('redakcija'), link('poddrska'), link('kontakt')])}
    </div>
    <div class="fl-plaque">
      <span class="fl-seal"><img src="assets/brand/emblem-mk.svg" alt="${en ? 'Coat of arms of the Republic of Macedonia' : 'Грб на Република Македонија'}" width="54" height="58"></span>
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
