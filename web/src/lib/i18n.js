import { S } from '../data/sections.js';
import { T } from '../data/strings.js';

export let lang = 'mk';
export function setLang(v) {
  lang = v;
  try {
    localStorage.setItem('em-lang', v);
  } catch {}
}

// An /en/… address always opens in English; otherwise the visitor's last choice, then Macedonian.
try {
  lang = (typeof location !== 'undefined' && /^\/en(\/|$)/.test(location.pathname) && 'en') || localStorage.getItem('em-lang') || 'mk';
} catch (e) {}

export const t = (k) => T[lang][k] ?? T.mk[k] ?? k;

export const sec = (id) => S.find((s) => s.id === id);

export const L = (o) => (o ? (o[lang] ?? o.mk) : '');

export function applyLang() {
  document.documentElement.lang = lang === 'en' ? 'en' : 'mk';
  document.querySelectorAll('[data-i18n]').forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  // Fixed labels in index.html keep their Macedonian in the markup and their English in data-al-en / data-tx-en.
  document.querySelectorAll('[data-al-en]').forEach((el) => {
    el.dataset.alMk ??= el.getAttribute('aria-label');
    el.setAttribute('aria-label', lang === 'en' ? el.dataset.alEn : el.dataset.alMk);
    if (el.hasAttribute('title')) el.title = el.getAttribute('aria-label');
  });
  document.querySelectorAll('[data-tx-en]').forEach((el) => {
    el.dataset.txMk ??= el.textContent;
    el.textContent = lang === 'en' ? el.dataset.txEn : el.dataset.txMk;
  });
  document.getElementById('lang-mk').setAttribute('aria-pressed', lang === 'mk');
  document.getElementById('lang-en').setAttribute('aria-pressed', lang === 'en');
}

/* Macedonian to Latin, as in the official romanisation (Ѓ gj, Ќ kj, Ч ch, Ш sh, Ж zh, Џ dzh). */
const LAT = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ѓ: 'gj', е: 'e', ж: 'zh', з: 'z', ѕ: 'dz', и: 'i', ј: 'j', к: 'k', л: 'l', љ: 'lj', м: 'm', н: 'n', њ: 'nj', о: 'o', п: 'p', р: 'r', с: 's', т: 't', ќ: 'kj', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'ch', џ: 'dzh', ш: 'sh' };
export const latin = (s) =>
  [...(s || '')]
    .map((c) => {
      const l = LAT[c.toLowerCase()];
      if (l === undefined) return c;
      return c === c.toLowerCase() ? l : l[0].toUpperCase() + l.slice(1);
    })
    .join('');

/* Church ranks in English, then the name in Latin letters. */
const RANKS = [
  ['протојереј-ставрофор', 'Archpriest-Stavrophor'],
  ['протопрезвитер', 'Protopresbyter'],
  ['протојереј', 'Archpriest'],
  ['презвитер', 'Presbyter'],
  ['архимандрит', 'Archimandrite'],
  ['игуменија', 'Abbess'],
  ['игумен', 'Abbot'],
  ['јереј', 'Father'],
  [' и ', ' and '],
];
export const clergyEn = (s) => latin(RANKS.reduce((acc, [mk, en]) => acc.replaceAll(mk, en), s || ''));
