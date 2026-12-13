// Story corner for kids: a shelf of hero stories (#prikazni) and a page-by-page reader (#prikazna-<id>).
// Progress, the chosen reading language and passport stamps live in this browser only (localStorage),
// so a child can pick up where they left off without an account.
import { HEROES, STORY } from '../data/kids.js';
import { ORDER, STORY_X } from '../data/stories.js';
import { VOICE } from '../data/voice.js';
import { L, lang, sec, t } from '../lib/i18n.js';
import { bg } from '../lib/util.js';
import { HERO_C } from './kids.js';

const X = (mk, en) => (lang === 'en' ? en : mk);
const hero = (id) => HEROES.find((h) => h.id === id);
const paras = (id, l) => STORY[id][l].split('\n');
export const minutes = (id) => Math.max(1, Math.round(STORY[id].mk.split(/\s+/).length / 70));

/* ---------- saved progress ---------- */
const KEY = 'em-stories';
export function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch (_) {
    return {};
  }
}
function save(p) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch (_) {}
}
function mode() {
  try {
    return localStorage.getItem('em-story-lang') || 'both';
  } catch (_) {
    return 'both';
  }
}

/** The story of the week turns over every Monday, so there is always a reason to look again. */
export function weekly() {
  const d = new Date(),
    mon = new Date(d.getFullYear(), 0, 1);
  const wk = Math.floor((d - mon) / 6048e5);
  return ORDER[wk % ORDER.length];
}

const fig = (h, cls = 'hero-st') =>
  `<div class="${cls}"><img src="/assets/img/hero-${h.id}.webp" alt="" loading="lazy" decoding="async"></div>`;

function status(id, p) {
  const s = p[id];
  const n = paras(id, 'mk').length;
  if (s && s.stamp) return `<span class="sl-chip done">✓ ${X('Прочитана', 'Read')}</span>`;
  if (s && s.p > 0) return `<span class="sl-chip go">${X('Продолжи', 'Continue')} · ${Math.min(s.p + 1, n)}/${n}</span>`;
  return `<span class="sl-chip new">${X('Нова за тебе', 'New for you')}</span>`;
}

function stamp(id, on) {
  const h = hero(id);
  return `<li class="ps${on ? ' on' : ''}" style="--kc:${HERO_C[id]}"><span class="ps-ring">${on ? `<span class="ps-av" style="${bg(h.img)}"></span>` : '<span class="ps-q">?</span>'}</span><b>${L(h.name)}</b></li>`;
}

/* ---------- shelf ---------- */
export function storiesPage() {
  const p = load(),
    s = sec('detsko'),
    wk = weekly(),
    wh = hero(wk),
    got = ORDER.filter((id) => p[id] && p[id].stamp).length,
    cont = ORDER.find((id) => p[id] && p[id].p > 0 && !p[id].done);
  return `<div class="wrap kids sl">
    <div class="crumb" style="margin-top:24px"><a href="#home">${t('home')}</a> / <a href="#detsko">${L(s)}</a> / ${X('Приказни', 'Stories')}</div>
    <header class="sl-head"><h1>${X('Приказни со нашите херои', 'Stories with our heroes')}</h1>
      <p class="intro">${X('Кратки приказни за пред спиење, на македонски и на англиски. Прочитај, научи нови зборови и собери печат во својот пасош.', 'Short bedtime stories in Macedonian and English. Read one, learn new words and collect a stamp in your passport.')}</p></header>

    ${
      cont
        ? `<a class="sl-cont" href="#prikazna-${cont}" style="--kc:${HERO_C[cont]}"><span class="sl-cont-av" style="${bg(hero(cont).img)}"></span><span><small>${X('Продолжи каде што застана', 'Pick up where you left off')}</small><b>${L(STORY[cont].t)}</b></span><span class="sl-cont-go" aria-hidden="true">→</span></a>`
        : ''
    }

    <section class="sl-week" style="--kc:${HERO_C[wk]}" aria-labelledby="sl-week-h">
      ${fig(wh, 'hero-st sl-week-fig')}
      <div class="sl-week-tx"><p class="sl-eye">★ ${X('Приказна на неделата', 'Story of the week')}</p>
        <h2 id="sl-week-h">${L(STORY[wk].t)}</h2>
        <p>${paras(wk, lang === 'en' ? 'en' : 'mk')[0]}</p>
        <p class="sl-meta">${minutes(wk)} ${X('мин. читање', 'min read')} · ${STORY[wk].w.length} ${X('нови збора', 'new words')}</p>
        <a class="btn" href="#prikazna-${wk}">${X('Читај ја', 'Read it')} →</a></div>
    </section>

    <section class="pass" aria-labelledby="pass-h">
      <div class="pass-tx"><h2 id="pass-h">${X('Мојот пасош на приказни', 'My story passport')}</h2>
        <p>${
          got === ORDER.length
            ? X('Браво! Ги собра сите печати. Наскоро нови приказни.', 'Well done! You collected every stamp. New stories are on the way.')
            : X('Прочитај приказна до крај и одговори на две прашања за да добиеш печат.', 'Finish a story and answer two questions to earn a stamp.')
        }</p>
        <p class="pass-n"><b>${got}</b> / ${ORDER.length} ${X('печати', 'stamps')}</p></div>
      <ul class="pass-st">${ORDER.map((id) => stamp(id, p[id] && p[id].stamp)).join('')}</ul>
    </section>

    <div class="shead" style="margin-top:30px"><h2>${X('Сите приказни', 'All stories')}</h2><span class="rule"></span></div>
    <div class="sl-grid">${ORDER.map((id) => {
      const h = hero(id);
      return `<a class="sl-card" href="#prikazna-${id}" style="--kc:${HERO_C[id]}">${fig(h)}
        <div class="sl-card-tx">${status(id, p)}<p class="hero-vals">${L(h.name)}</p><h3>${L(STORY[id].t)}</h3>
        <p class="sl-meta">${minutes(id)} ${X('мин.', 'min')} · ${STORY[id].w.length} ${X('збора', 'words')}</p></div></a>`;
    }).join('')}</div>

    <aside class="sl-par">
      <h2>${X('За родителите', 'For parents')}</h2>
      <ol>
        <li>${X('Читајте на македонски, а англискиот нека биде само помош.', 'Read in Macedonian and let the English be a helper.')}</li>
        <li>${X('Допрете ги обоените зборови: ќе го слушнете зборот и ќе го видите значењето.', 'Tap the coloured words to hear them and see what they mean.')}</li>
        <li>${X('На крајот прашајте го детето прашањето од приказната. Разговорот е најважниот дел.', 'At the end, ask your child the question from the story. The conversation is the best part.')}</li>
      </ol>
      <button class="btn ghost" type="button" id="sl-news">${X('Известете ме за нови приказни', 'Tell me when new stories arrive')}</button>
    </aside>
    <div style="height:30px"></div></div>`;
}

/* ---------- reader ---------- */
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const stemOf = (w) => (w.length > 3 && /[аеиоу]$/.test(w) ? w.slice(0, -1) : w);

/** Wraps each story word (and its endings, e.g. топка → топката) in a button the child can tap. */
function markWords(text, id) {
  const gl = STORY_X[id].gl;
  let out = text;
  for (const w of Object.keys(gl)) {
    const re = new RegExp(`(^|[^\\p{L}])(${esc(stemOf(w))}\\p{L}*)`, 'giu');
    out = out.replace(re, (m, pre, word) => `${pre}<button type="button" class="rd-w" data-w="${w}">${word}</button>`);
  }
  return out;
}

function pageHtml(id, i) {
  const mk = paras(id, 'mk'),
    en = paras(id, 'en'),
    m = mode();
  if (i < mk.length) {
    return `<div class="rd-p${m === 'en' ? ' en' : ''}">
      ${m !== 'en' ? `<p class="rd-mk" lang="mk">${markWords(mk[i], id)}</p>` : ''}
      ${m !== 'mk' ? `<p class="rd-en" lang="en">${en[i]}</p>` : ''}</div>`;
  }
  const x = STORY_X[id],
    p = load(),
    has = p[id] && p[id].stamp;
  return `<div class="rd-end">
    <p class="rd-fin">${X('Крај', 'The end')}</p>
    <div class="rd-quiz" id="rd-quiz">${x.quiz
      .map(
        (q, qi) => `<fieldset class="rq" data-q="${qi}"><legend>${qi + 1}. ${L(q.q)}</legend>
        <div class="rq-a">${q.a.map((a, ai) => `<button type="button" class="rq-b" data-q="${qi}" data-a="${ai}">${L(a)}</button>`).join('')}</div></fieldset>`,
      )
      .join('')}</div>
    <div class="rd-stamp${has ? ' on' : ''}" id="rd-stamp" ${has ? '' : 'hidden'}>
      <span class="ps-ring big"><span class="ps-av" style="${bg(hero(id).img)}"></span></span>
      <p><b>${X('Доби печат во пасошот!', 'You earned a passport stamp!')}</b></p></div>
    <div class="rd-talk"><p class="sl-eye">${X('Разговарајте', 'Talk about it')}</p><p lang="mk">${x.talk.mk}</p><p class="rd-en" lang="en">${x.talk.en}</p></div>
  </div>`;
}

export function storyPage(id) {
  const h = hero(id),
    s = sec('detsko'),
    n = paras(id, 'mk').length,
    m = mode(),
    i = ORDER.indexOf(id),
    nx = ORDER[(i + 1) % ORDER.length];
  return `<div class="wrap kids rd" style="--kc:${HERO_C[id]}" data-story="${id}">
    <div class="crumb" style="margin-top:24px"><a href="#home">${t('home')}</a> / <a href="#detsko">${L(s)}</a> / <a href="#prikazni">${X('Приказни', 'Stories')}</a> / ${L(STORY[id].t)}</div>
    <header class="rd-head">${fig(h, 'hero-st rd-fig')}
      <div><p class="hero-vals">${L(h.name)} · ${L(h.role)}</p>
        <h1 lang="mk">${STORY[id].t.mk}</h1><p class="rd-sub" lang="en">${STORY[id].t.en}</p>
        <p class="sl-meta">${minutes(id)} ${X('мин. читање', 'min read')} · ${n} ${X('страници', 'pages')}</p>
        <div class="rd-lang" role="group" aria-label="${X('Јазик на приказната', 'Story language')}">
          ${[
            ['mk', 'МК'],
            ['both', 'МК + EN'],
            ['en', 'EN'],
          ]
            .map(([k, lb]) => `<button type="button" data-m="${k}" aria-pressed="${m === k}">${lb}</button>`)
            .join('')}</div></div></header>
    <section class="rd-book" aria-label="${X('Приказна', 'Story')}">
      <div class="rd-bar"><span id="rd-bar"></span></div>
      <div class="rd-page" id="rd-page" aria-live="polite"></div>
      <p class="rd-gloss" id="rd-gloss" role="status"></p>
      <nav class="rd-nav"><button type="button" class="btn ghost" id="rd-prev">← ${X('Назад', 'Back')}</button>
        <span class="rd-dots" id="rd-dots"></span>
        <button type="button" class="btn" id="rd-next">${X('Напред', 'Next')} →</button></nav>
    </section>
    <p class="rd-help">${X('Допри ги обоените зборови за да ги слушнеш. Со стрелките ← → ги менуваш страниците.', 'Tap the coloured words to hear them. Use the ← → keys to turn pages.')}</p>
    <div class="rd-more"><a class="btn ghost" href="#prikazni">${X('Сите приказни', 'All stories')}</a>
      <a class="btn ghost" href="#prikazna-${nx}">${X('Следна приказна', 'Next story')}: ${L(STORY[nx].t)} →</a></div>
    <div style="height:30px"></div></div>`;
}

let keyOff = null;

export function bindStory(id) {
  const root = document.querySelector('.rd');
  if (!root) return;
  const n = paras(id, 'mk').length,
    last = n; // the end page comes after the last paragraph
  const prog = load();
  let i = Math.min((prog[id] && prog[id].p) || 0, last);
  if (prog[id] && prog[id].done) i = 0; // a finished story starts again from the top
  const page = document.getElementById('rd-page'),
    gloss = document.getElementById('rd-gloss');
  let audio = null;

  function draw(focus) {
    page.innerHTML = pageHtml(id, i);
    document.getElementById('rd-bar').style.width = `${(i / last) * 100}%`;
    document.getElementById('rd-dots').innerHTML = Array.from(
      { length: last + 1 },
      (_, k) => `<i class="${k === i ? 'on' : k < i ? 'past' : ''}"></i>`,
    ).join('');
    document.getElementById('rd-prev').disabled = i === 0;
    const nb = document.getElementById('rd-next');
    nb.hidden = i === last;
    gloss.textContent = '';
    const p = load();
    p[id] = { ...(p[id] || {}), p: i, ...(i === last ? { done: 1 } : {}) };
    save(p);
    if (focus) page.focus({ preventScroll: true });
  }
  function go(d) {
    const j = Math.max(0, Math.min(last, i + d));
    if (j === i) return;
    i = j;
    draw(true);
    const top = root.querySelector('.rd-book').getBoundingClientRect().top;
    if (top < 60) window.scrollBy({ top: top - 90, behavior: 'smooth' });
  }
  page.tabIndex = -1;
  document.getElementById('rd-prev').onclick = () => go(-1);
  document.getElementById('rd-next').onclick = () => go(1);

  root.querySelectorAll('.rd-lang button').forEach(
    (b) =>
      (b.onclick = () => {
        try {
          localStorage.setItem('em-story-lang', b.dataset.m);
        } catch (_) {}
        root.querySelectorAll('.rd-lang button').forEach((x) => x.setAttribute('aria-pressed', x === b));
        draw(false);
      }),
  );

  const answered = {};
  page.addEventListener('click', (e) => {
    const w = e.target.closest('.rd-w');
    if (w) {
      const word = w.dataset.w,
        src = VOICE[word];
      gloss.innerHTML = `<b lang="mk">${word}</b> = ${STORY_X[id].gl[word]}${src ? ' 🔊' : ''}`;
      if (src) {
        try {
          if (audio) audio.pause();
          audio = new Audio(src);
          audio.play().catch(() => {});
        } catch (_) {}
      }
      return;
    }
    const b = e.target.closest('.rq-b');
    if (!b) return;
    const q = +b.dataset.q,
      a = +b.dataset.a,
      ok = STORY_X[id].quiz[q].ok === a;
    b.classList.add(ok ? 'right' : 'wrong');
    b.setAttribute('aria-label', `${b.textContent}: ${ok ? X('точно', 'correct') : X('обиди се повторно', 'try again')}`);
    if (!ok) return;
    page.querySelectorAll(`.rq-b[data-q="${q}"]`).forEach((x) => (x.disabled = true));
    answered[q] = 1;
    if (Object.keys(answered).length === STORY_X[id].quiz.length) {
      const p = load();
      p[id] = { ...(p[id] || {}), stamp: 1, done: 1 };
      save(p);
      const sEl = document.getElementById('rd-stamp');
      sEl.hidden = false;
      requestAnimationFrame(() => sEl.classList.add('on'));
    }
  });

  let sx = null;
  page.addEventListener('touchstart', (e) => (sx = e.touches[0].clientX), { passive: true });
  page.addEventListener(
    'touchend',
    (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
      sx = null;
    },
    { passive: true },
  );

  if (keyOff) document.removeEventListener('keydown', keyOff);
  keyOff = (e) => {
    if (!document.querySelector('.rd') || e.target.closest('input,textarea,select')) return;
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  };
  document.addEventListener('keydown', keyOff);
  draw(false);
}

export function bindShelf() {
  const b = document.getElementById('sl-news');
  if (b)
    b.onclick = () => {
      const e = document.getElementById('news-e');
      if (!e) return;
      e.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => e.focus({ preventScroll: true }), 500);
    };
}

export const storyById = (id) => (id.startsWith('prikazna-') && STORY[id.slice(9)] ? id.slice(9) : null);
