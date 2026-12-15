import { MOL_CHAPTERS, MOL_CHAPTERS_EN, PRAYERS } from '../data/prayers.js';
import { L, lang, sec, t } from '../lib/i18n.js';
import { esc, svg } from '../lib/util.js';
import { lk, srcLine } from './layout.js';

// The full Macedonian prayer book (12 chapters) lives in public/data/molitvenik.json.
// It is fetched once, on the first visit to the page, and kept for the rest of the session.
let book = null;
let loading = null;
let cur = 1;

function loadBook() {
  if (book) return Promise.resolve(book);
  loading ??= fetch('/data/molitvenik.json')
    .then((r) => {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    })
    .then((d) => (book = d))
    .catch((e) => {
      loading = null; // let a later visit try again
      throw e;
    });
  return loading;
}

// Tone markings ("Глас четврти:") in bold, rubrics in brackets set apart.
const fmt = (s) =>
  esc(s)
    .replace(/^((?:Кондак, )?[Гг]лас [^:]{2,20}:)/, '<b class="mb-glas">$1</b>')
    .replace(/\([^()]{1,60}\)/g, (m) => `<span class="mb-rub">${m}</span>`);

function block([k, s]) {
  if (k === 'h') return `<h3>${esc(s)}</h3>`;
  if (k === 'm') return `<p class="mb-meta">${esc(s)}</p>`;
  if (k === 'a') return `<p class="mb-attr">${esc(s)}</p>`;
  if (k === 'n') return `<p class="mb-num">${esc(s)}</p>`;
  return `<p>${fmt(s)}</p>`;
}

function chapterHtml(n) {
  const N = book.ch.length;
  const c = book.ch.find((x) => x.n === n) || book.ch[0];
  cur = c.n;
  const prev = c.n > 1 ? MOL_CHAPTERS[c.n - 2] : null;
  const next = c.n < N ? MOL_CHAPTERS[c.n] : null;
  const en = lang === 'en';
  return `<h2 class="mb-ct" tabindex="-1"><span>${c.n}.</span> ${esc(c.t)}</h2>
    <div class="rp-tools" lang="${en ? 'en' : 'mk'}"><button type="button" class="rp-btn" data-rprint="ch">⎙ ${en ? 'Print this chapter' : 'Печати го поглавјето'}</button></div>${c.b.map(block).join('')}
    <nav class="mb-nav" aria-label="${en ? 'Chapters' : 'Поглавја'}">${
      prev
        ? `<button type="button" class="mb-btn" data-ch="${c.n - 1}"><span class="mb-dir">${en ? 'Previous' : 'Претходно'}</span>${esc(prev)}</button>`
        : ''
    }${
      next
        ? `<button type="button" class="mb-btn mb-next" data-ch="${c.n + 1}"><span class="mb-dir">${en ? 'Next' : 'Следно'}</span>${esc(next)}</button>`
        : ''
    }</nav>`;
}

function showChapter(n, move) {
  const box = document.getElementById('molbook');
  if (!box || !book) return;
  box.innerHTML = chapterHtml(n);
  document.querySelectorAll('.mb-toc [data-ch]').forEach((a) => {
    if (+a.dataset.ch === cur) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
  if (move) {
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    box.querySelector('.mb-ct')?.focus({ preventScroll: true });
  }
}

function bookHtml() {
  const en = lang === 'en';
  return `<nav class="mb-toc-w" aria-label="${en ? 'Contents' : 'Содржина'}" lang="mk"><ol class="mb-toc">${MOL_CHAPTERS.map(
    (c, i) =>
      `<li><a href="#molitvenik" data-ch="${i + 1}"><b>${i + 1}.</b> <span>${esc(c)}${en ? `<span class="mb-toc-en" lang="en">${MOL_CHAPTERS_EN[i]}</span>` : ''}</span></a></li>`,
  ).join('')}</ol></nav>
    <section id="molbook" class="mb-read" lang="mk" aria-live="polite"><p class="mb-wait">${en ? 'Loading…' : 'Се вчитува…'}</p></section>`;
}

function head() {
  const s = sec('religija');
  const en = lang === 'en';
  return `<div class="crumb"><a href="#home">${t('home')}</a> / <a href="#religija">${L(s)}</a> / ${en ? 'Prayer book' : 'Молитвеник'}</div>
    <h1>${en ? 'Prayer book' : 'Молитвеник'}</h1>
    <p class="intro">${en ? 'Everyday Orthodox prayers in Macedonian, with an English translation.' : 'Молитвеник на македонски јазик во 12 поглавја: од основните и утринските молитви до акатистот и тропарите на празниците.'}</p>
    <div class="divorn">${svg('orn')}</div>
    ${en ? `<div class="rp-tools"><button type="button" class="rp-btn" data-rprint="pr">⎙ Print the three prayers</button><span class="rp-hint">Fits on one page. Each chapter of the full prayer book has its own print button.</span></div>` : ''}`;
}

const sources = () => srcLine([lk('https://preminportal.mk/polezno-i-potrebno/309-molitvenik', 'Молитвеник (preminportal.mk)')]);

export function molitvenik() {
  if (lang !== 'en') return `<div class="wrap mol-page">${head()}${bookHtml()}${sources()}</div>`;
  return `<div class="wrap mol-page">${head()}
    <nav class="mol-toc">${PRAYERS.map((p) => `<a href="#molitvenik" data-p="${p.id}">${L(p.t)}</a>`).join('')}</nav>
    ${PRAYERS.map(
      (p) => `<article class="prayer" id="pr-${p.id}"><h2>${L(p.t)} <span class="pr-mkt" lang="mk">${p.t.mk}</span></h2><p class="pr-sub">${L(p.sub)}</p><p class="pr-mk" lang="mk">${p.mk}</p>
      <details open><summary>English</summary><p class="pr-en" lang="en">${p.en}</p></details></article>`,
    ).join('')}
    <div class="shead mb-shead"><h2>Full prayer book (in Macedonian)</h2><span class="rule"></span></div>
    <p class="mb-lead">The complete Orthodox prayer book in twelve chapters: morning and evening prayers, prayers for every day, before and after Holy Communion, the Akathist and the troparia of the great feasts.</p>
    ${bookHtml()}${sources()}</div>`;
}

// Call after molitvenik() is in the page.
export function bindPrayers() {
  const box = document.getElementById('molbook');
  if (!box) return;
  document.querySelectorAll('.mb-toc [data-ch]').forEach(
    (a) =>
      (a.onclick = (e) => {
        e.preventDefault();
        showChapter(+a.dataset.ch, true);
      }),
  );
  box.onclick = (e) => {
    const b = e.target.closest('.mb-nav [data-ch]');
    if (b) showChapter(+b.dataset.ch, true);
  };
  if (book) return showChapter(cur, false);
  loadBook()
    .then(() => showChapter(cur, false))
    .catch(() => {
      const b = document.getElementById('molbook');
      if (b)
        b.innerHTML = `<p class="mb-wait">${
          lang === 'en'
            ? 'The prayer book could not be loaded. Please refresh the page.'
            : 'Молитвеникот не можеше да се вчита. Освежете ја страницата.'
        }</p>`;
    });
}
