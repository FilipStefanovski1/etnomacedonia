import { S } from '../data/sections.js';
import { T } from '../data/strings.js';

export let lang = 'mk';
export function setLang(v) {
  lang = v;
  try {
    localStorage.setItem('em-lang', v);
  } catch {}
}

try {
  lang = localStorage.getItem('em-lang') || 'mk';
} catch (e) {}

export const t = (k) => T[lang][k] ?? T.mk[k] ?? k;

export const sec = (id) => S.find((s) => s.id === id);

export const L = (o) => (o ? (o[lang] ?? o.mk) : '');

export function applyLang() {
  document.documentElement.lang = lang === 'en' ? 'en' : 'mk';
  document.querySelectorAll('[data-i18n]').forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  document.getElementById('lang-mk').setAttribute('aria-pressed', lang === 'mk');
  document.getElementById('lang-en').setAttribute('aria-pressed', lang === 'en');
}
