import { cr } from '../data/credits.js';
import { ANIMALS, DRCAT, DREAMS, DRMAIN, HDREAM, HEROES, STORY } from '../data/kids.js';
import { L, lang, sec, t } from '../lib/i18n.js';
import { bg, svg } from '../lib/util.js';
import { st } from '../state.js';
import { fcSection } from './flashcards.js';
import { shareBand } from './home.js';
import { crumb } from './layout.js';

export const heroById = (id) => HEROES.find((h) => 'heroj-' + h.id === id);

/** Each hero has an own colour, used for their card, name and story. */
export const HERO_C = { gorjan: 'var(--k-gorjan)', mila: 'var(--k-mila)', gorazd: 'var(--k-gorazd)', stefan: 'var(--k-stefan)' };

/** Full-body cut-out of each hero (transparent WebP), standing on a soft stage in their colour. */
const heroBody = (h, cls = 'hero-st') =>
  `<div class="${cls}"><img src="/assets/img/hero-${h.id}.webp" alt="${L(h.name)}, ${L(h.role)}" loading="lazy" decoding="async"></div>`;

export function heroCard(h) {
  return `<a class="hero-c" href="#heroj-${h.id}" style="--kc:${HERO_C[h.id]}">${heroBody(h)}
    <div class="hero-tx"><h3>${L(h.name)}</h3><p class="hero-role">${L(h.role)}</p><p class="hero-vals">${L(h.vals)}</p><p class="muted">${L(h.theme)}</p>
    <span class="lnk">${lang === 'en' ? 'Meet ' + L(h.name) : h.id === 'mila' ? 'Запознај ја Мила' : 'Запознај го ' + L(h.name)} →</span></div></a>`;
}

export const drLabel = (d) => (lang === 'en' ? d[3] : d[1] + (d[2] ? ' / ' + d[2] : ''));

export function drBrowse(q) {
  q = (q || '').trim().toLowerCase();
  const it = DREAMS.map((d, i) => [d, i]).filter(
    ([d]) => !q || (d[1] + ' ' + d[2] + ' ' + d[3]).toLowerCase().includes(q),
  );
  if (!it.length)
    return `<p class="dr-wait" style="margin:14px 0">${lang === 'en' ? 'Nothing found.' : 'Нема таква професија.'}</p>`;
  return Object.keys(DRCAT)
    .map((c) => {
      const g = it.filter(([d, i]) => (d[4] || DRMAIN[i]) === c);
      return g.length
        ? `<h3 class="dr-ct">${L(DRCAT[c])}</h3><div class="dr-list">${g.map(([d, i]) => `<button type="button" data-dream="${i}" aria-pressed="${i === st.drI}"><span aria-hidden="true">${d[0]}</span>${drLabel(d)}</button>`).join('')}</div>`
        : '';
    })
    .join('');
}

export function dreamOut() {
  if (st.drI < 0)
    return `<p class="dr-wait">${lang === 'en' ? 'Tap a picture!' : 'Допри една сликичка!'} 👆</p>`;
  const d = DREAMS[st.drI];
  return `<div class="dr-big" aria-live="polite"><span class="dr-em">${d[0]}</span><p class="dr-say">${lang === 'en' ? 'When I grow up, I will be' : 'Кога ќе пораснам, ќе бидам'}<br><b>${d[1]}</b>${d[2] ? ` <span>/</span> <b>${d[2]}</b>` : ''}!</p><p class="dr-en">${lang === 'en' ? 'In English' : 'На англиски'}: <i>${d[3]}</i></p><p class="dr-tip">${lang === 'en' ? 'Say it out loud in Macedonian! Then draw yourself as' : 'Кажи го гласно на македонски! Потоа нацртај се себеси како'} ${d[1]}${d[2] ? ' / ' + d[2] : ''} ✏️</p></div>`;
}

export function dreamSec() {
  return `<section class="dr">    <h2>${lang === 'en' ? 'When I grow up…' : 'Кога ќе пораснам…'} 🌟</h2>
    <p class="lead">${lang === 'en' ? 'Our heroes have big dreams. What about you?' : 'Нашите херои имаат големи соништа. А ти?'}</p>
    <div class="dr-heroes">${HEROES.map((h) => {
      const d = HDREAM[h.id];
      return `<a class="dr-h" href="#heroj-${h.id}"><div class="av" style="${bg(h.img)}"></div><b>${L(h.name)}</b><span class="dr-bub">${lang === 'en' ? 'I will be ' + d.en + '!' : 'Ќе бидам ' + d.mk + '!'} ${d.e}</span></a>`;
    }).join('')}</div>
    <p class="dr-q">${lang === 'en' ? 'And you? What do you want to be?' : 'А ти? Што сакаш да бидеш?'}</p>
    <div class="dr-grid" role="group">${DREAMS.slice(0, 12)
      .map(
        (d, i) =>
          `<button type="button" data-dream="${i}" aria-pressed="${i === st.drI}"><span aria-hidden="true">${d[0]}</span>${lang === 'en' ? d[3] : d[1] + (d[2] ? ' /<br>' + d[2] : '')}</button>`,
      )
      .join('')}</div>
    <details class="dr-all"><summary>${lang === 'en' ? 'See all professions' : 'Види ги сите професии'} (${DREAMS.length})</summary>
      <input id="dr-q" type="search" autocomplete="off" placeholder="${lang === 'en' ? 'Search a profession…' : 'Барај професија…'}">
      <div id="dr-browse">${drBrowse('')}</div></details>
    <div class="dr-out" id="dr-out">${dreamOut()}</div>
    <p class="dr-par"><b>${lang === 'en' ? 'For parents:' : 'За родителите:'}</b> ${lang === 'en' ? 'Ask your child in Macedonian: “Што сакаш да бидеш кога ќе пораснеш?” (What do you want to be when you grow up?) and help them answer with the full sentence.' : 'Прашајте го детето на македонски: „Што сакаш да бидеш кога ќе пораснеш?“ и помогнете му да одговори со цела реченица.'}</p>
  </section>`;
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-dream]');
  if (!b) return;
  st.drI = +b.dataset.dream;
  document
    .querySelectorAll('[data-dream]')
    .forEach((x) => x.setAttribute('aria-pressed', +x.dataset.dream === st.drI));
  const o = document.getElementById('dr-out');
  if (o) {
    o.innerHTML = dreamOut();
    if (b.closest('.dr-all')) o.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
});

document.addEventListener('input', (e) => {
  if (e.target.id !== 'dr-q') return;
  const bx = document.getElementById('dr-browse');
  if (bx) bx.innerHTML = drBrowse(e.target.value);
});

export function detsko() {
  const s = sec('detsko');
  return `<div class="wrap kids"><div class="phead"><div>${crumb(s)}<h1>${L(s)}</h1>
     <p class="intro">${lang === 'en' ? 'Meet our four heroes from Australia. Play, learn Macedonian words and colour letters with them.' : 'Запознајте ги нашите четири херои од Австралија. Со нив играме, учиме македонски зборови и боиме букви.'}</p></div>
     <div class="feature kids-banner" style="${bg('kbanner')}"></div></div>
    <nav class="kplay" aria-label="${lang === 'en' ? 'Play' : 'Играј'}">
      <a href="#fc" style="--kc:var(--k-gorjan)"><span class="kp-ic" aria-hidden="true">АБ</span><b>${lang === 'en' ? 'Alphabet cards' : 'Картички со азбуката'}</b><small>${lang === 'en' ? 'Listen and repeat' : 'Слушни и повтори'}</small></a>
      <a href="#boenki" style="--kc:var(--k-gorazd)"><span class="kp-ic" aria-hidden="true">${svg('brush')}</span><b>${lang === 'en' ? 'Colouring pages' : 'Боенки'}</b><small>${lang === 'en' ? 'On screen or printed' : 'На екран или испечатени'}</small></a>
      <a href="#prikazni" style="--kc:var(--k-mila)"><span class="kp-ic" aria-hidden="true">${svg('book')}</span><b>${lang === 'en' ? 'Stories' : 'Приказни'}</b><small>${lang === 'en' ? 'With our four heroes' : 'Со нашите четири херои'}</small></a>
    </nav>
    <div class="shead" style="margin-top:18px"><h2>${lang === 'en' ? 'Our heroes' : 'Нашите херои'}</h2><span class="rule"></span></div>
    <div class="heroes">${HEROES.map(heroCard).join('')}</div>
    ${dreamSec()}
    <div class="shead" style="margin-top:30px"><h2>${lang === 'en' ? 'Meet the animals of Australia' : 'Запознај ги австралиските животни'}</h2><span class="rule"></span></div>
    <p class="muted" style="margin-top:-6px;max-width:70ch">${lang === 'en' ? 'Our heroes are real Australian animals. Here is what they are like in nature.' : 'Нашите херои се вистински австралиски животни. Еве какви се во природата.'}</p>
    <div class="animals">${ANIMALS.map(
      (a) =>
        `<div class="ani"><div class="ani-ph" style="${bg(a.img)}" role="img" aria-label="${L(a.n)}">${cr(a.img)}</div><div class="ani-h"><span class="story-av" style="${bg(HEROES.find((h) => h.id === a.h).img)}"></span><div><h3>${L(a.n)}</h3><p class="muted" style="margin:0;font-size:13.5px">${lang === 'en' ? 'like' : 'како'} <a class="lnk" href="#heroj-${a.h}">${L(HEROES.find((h) => h.id === a.h).name)}</a></p></div></div><ul>${L(
          a.facts,
        )
          .map((f) => `<li>${f}</li>`)
          .join('')}</ul></div>`,
    ).join('')}</div>
    ${fcSection(['azbuka'], true)}
    <div class="shead" id="k-prikazni" style="margin-top:30px"><h2>${lang === 'en' ? 'Stories with our heroes' : 'Приказни со нашите херои'}</h2><span class="rule"></span></div>
    <div class="stories">${HEROES.map((h) => {
      const st = STORY[h.id];
      return `<a class="story-c" href="#prikazna-${h.id}" style="--kc:${HERO_C[h.id]}"><div class="story-av" style="${bg(h.img)}"></div><p class="hero-vals">${L(h.name)}</p><h3>${L(st.t)}</h3><p>${(lang === 'en' ? st.en : st.mk).split('\n')[0]}</p><span class="lnk">${lang === 'en' ? 'Read the story' : 'Прочитај ја приказната'} →</span></a>`;
    }).join('')}</div>
    <p style="margin-top:14px"><a class="btn ghost" href="#prikazni">${lang === 'en' ? 'Open the story corner: passport, quizzes and more' : 'Отвори го катчето за приказни: пасош, квизови и уште'} →</a></p>
    ${shareBand()}</div>`;
}

export function heroPage(h) {
  const s = sec('detsko'),
    others = HEROES.filter((x) => x !== h);
  return `<div class="wrap kids" style="--kc:${HERO_C[h.id]}"><div class="crumb" style="margin-top:24px"><a href="#home">${t('home')}</a> / <a href="#detsko">${L(s)}</a> / ${L(h.name)}</div>
    <div class="hero-head">${heroBody(h, 'hero-st hero-big')}
      <div><p class="eyebrow">${L(h.role)}</p><h1 class="hero-h1">${L(h.name)}</h1><p class="hero-vals big">${L(h.vals)}</p>
        <p class="intro" style="margin-top:14px" lang="mk">${h.intro.mk}</p><p class="muted" lang="en">${h.intro.en}</p>
        <p class="gram"><span class="tag" style="margin-left:0">${lang === 'en' ? 'Theme' : 'Тема'}: ${L(h.theme)}</span></p></div></div>
    ${(() => {
      const a = ANIMALS.find((x) => x.h === h.id);
      return `<div class="dyk"><h2>${lang === 'en' ? `Did you know? The ${L(a.n).toLowerCase()}` : `Дали знаеше? ${L(a.n)}`}</h2><ul>${L(
        a.facts,
      )
        .map((f) => `<li>${f}</li>`)
        .join('')}</ul></div>`;
    })()}
    <div class="shead" style="margin-top:28px"><h2>${lang === 'en' ? `Words with ${L(h.name)}` : `Зборови со ${L(h.name)}`}</h2><span class="rule"></span></div>
    <p class="muted" style="margin-top:-6px">${lang === 'en' ? 'Tap a card to see the English word.' : 'Допри ја картичката за да го видиш англискиот збор.'}</p>
    <div class="flips">${h.words.map(([m, e], i) => `<button class="flip" data-i="${i}" aria-pressed="false"><span class="fm">${m}</span><span class="fe">${e}</span></button>`).join('')}</div>
    <div class="shead" style="margin-top:28px"><h2>${lang === 'en' ? 'Little quiz' : 'Мал квиз'}</h2><span class="rule"></span></div>
    <div class="quiz" id="quiz"></div>
    <div class="shead" style="margin-top:28px"><h2>${lang === 'en' ? 'Story' : 'Приказна'}</h2><span class="rule"></span></div>
    <a class="sl-cont" href="#prikazna-${h.id}"><span class="sl-cont-av" style="${bg(h.img)}"></span><span><small>${lang === 'en' ? 'Read with ' + L(h.name) : 'Читај со ' + L(h.name)}</small><b>${L(STORY[h.id].t)}</b></span><span class="sl-cont-go" aria-hidden="true">→</span></a>
    <div class="shead" style="margin-top:28px"><h2>${lang === 'en' ? 'Other heroes' : 'Другите херои'}</h2><span class="rule"></span></div>
    <div class="heroes three">${others.map(heroCard).join('')}</div>
    <div style="height:30px"></div></div>`;
}

export function makeQuiz(h) {
  const box = document.getElementById('quiz');
  if (!box) return;
  const pool = h.words.slice();
  let n = 0,
    score = 0;
  const shuffle = (a) =>
    a
      .map((x) => [Math.random(), x])
      .sort((p, q) => p[0] - q[0])
      .map((x) => x[1]);
  const qs = shuffle(pool).slice(0, Math.min(4, pool.length));
  const ask = () => {
    if (n >= qs.length) {
      box.innerHTML = `<p class="qres">${lang === 'en' ? `Well done! ${score} of ${qs.length} correct.` : `Браво! Точни: ${score} од ${qs.length}.`}</p><button class="btn ghost" id="q-again">${lang === 'en' ? 'Play again' : 'Играј повторно'}</button>`;
      document.getElementById('q-again').onclick = () => makeQuiz(h);
      return;
    }
    const [m, e] = qs[n],
      opts = shuffle([
        m,
        ...shuffle(pool.filter((x) => x[0] !== m))
          .slice(0, 2)
          .map((x) => x[0]),
      ]);
    box.innerHTML = `<p class="qq">${lang === 'en' ? 'Which word means' : 'Кој збор значи'} <b>„${e}“</b>?</p><div class="qopts">${opts.map((o) => `<button class="qo" data-o="${o}">${o}</button>`).join('')}</div><p class="qn muted">${n + 1} / ${qs.length}</p>`;
    box.querySelectorAll('.qo').forEach(
      (b) =>
        (b.onclick = () => {
          const ok = b.dataset.o === m;
          if (ok) score++;
          box.querySelectorAll('.qo').forEach((x) => {
            x.disabled = true;
            if (x.dataset.o === m) x.classList.add('ok');
          });
          if (!ok) b.classList.add('no');
          setTimeout(() => {
            n++;
            ask();
          }, 900);
        }),
    );
  };
  ask();
}
