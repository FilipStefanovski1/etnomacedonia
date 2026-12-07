import { AZB_AUDIO, FC } from '../data/flashcards.js';
import { ABC } from '../data/kids.js';
import { VOICE, VOICE_NAME } from '../data/voice.js';
import { L, lang } from '../lib/i18n.js';
import { esc, svg } from '../lib/util.js';
import { st } from '../state.js';

export function fcDecks() {
  if (!FC.azbuka)
    FC.azbuka = {
      mk: 'Азбука',
      en: 'Alphabet',
      abc: true,
      w: ABC.map(([l, w, en]) => [l, w, en, AZB_AUDIO[l] || null]),
    };
  return FC;
}

export function fcVoice(word) {
  for (const [k, d] of Object.entries(FC)) {
    if (d.abc) continue;
    const i = d.w.findIndex((x) => x[0] === word);
    if (i >= 0 && d.w[i][3]) return { k, i, src: d.w[i][3] };
  }
  return null;
}

/** A recorded pronunciation if a flashcard has one, otherwise the AI voice clip, if any. */
export const sayUrl = (word) => fcVoice(word)?.src || VOICE[word] || null;

export function sayBtn(word, { card = true } = {}) {
  const src = sayUrl(word);
  if (!src) return '';
  const ai = !fcVoice(word);
  const play = `<button class="hw-play" data-say="${esc(word)}" aria-label="${lang === 'en' ? 'Play pronunciation' : 'Слушни изговор'}">${svg('play')}</button>`;
  if (ai)
    return `${play}${VOICE_NAME ? `<span class="hw-voice">${lang === 'en' ? `voice: ${esc(VOICE_NAME)} (AI)` : `глас: ${esc(VOICE_NAME)} (ВИ)`}</span>` : ''}`;
  return `${play}${card ? `<button class="lnk hw-fc" data-fcgo="${esc(word)}">${lang === 'en' ? 'practise on a card' : 'вежбај на картичка'}</button>` : ''}`;
}

export function fcGo(word) {
  const v = fcVoice(word);
  if (!v) return;
  st.fcDeck = v.k;
  st.fcOrder = FC[v.k].w.map((_, i) => i);
  st.fcI = v.i;
  st.fcFlip = false;
  document.querySelectorAll('[data-fd]').forEach((y) => y.setAttribute('aria-pressed', y.dataset.fd === v.k));
  fcDraw(false);
  const el = document.getElementById('fc');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.addEventListener('click', (e) => {
  const s = e.target.closest('[data-say]');
  if (s) {
    const src = sayUrl(s.dataset.say);
    if (src) {
      try {
        if (st.fcAudio) st.fcAudio.pause();
        st.fcAudio = new Audio(src);
        st.fcAudio.play().catch(() => {});
      } catch (_) {}
    }
    return;
  }
  const g = e.target.closest('[data-fcgo]');
  if (g) fcGo(g.dataset.fcgo);
});

export function fcKnown() {
  try {
    return new Set(JSON.parse(localStorage.getItem('fc-' + st.fcDeck) || '[]'));
  } catch (_) {
    return new Set();
  }
}

export function fcSave(k) {
  try {
    localStorage.setItem('fc-' + st.fcDeck, JSON.stringify([...k]));
  } catch (_) {}
}

export function fcSection(only, kid) {
  fcDecks();
  const keys = only || Object.keys(FC).filter((k) => !FC[k].abc);
  if (!keys.includes(st.fcDeck)) {
    st.fcDeck = keys[0];
    st.fcI = 0;
    st.fcOrder = null;
    st.fcFlip = false;
  }
  if (kid)
    return `<section class="fc kid" id="fc"><div class="fc-h"><div><h2 style="font-size:26px">${lang === 'en' ? 'Alphabet cards' : 'Картички со азбуката'}</h2>
    <p class="muted">${lang === 'en' ? 'Look at the letter, say the word, turn the card.' : 'Погледни ја буквата, кажи го зборот, сврти ја картичката.'}</p></div></div><div id="fc-body"></div></section>`;
  return `<section class="fc" id="fc"><div class="fc-h"><div><p class="ksl">${lang === 'en' ? 'Learn with sound' : 'Учи со звук'}</p><h2>${lang === 'en' ? 'Flashcards with pronunciation' : 'Картички со изговор'}</h2>
    <p class="muted">${lang === 'en' ? 'Listen, repeat, turn the card. Voice: Maja Vukicevic.' : 'Слушни, повтори, сврти ја картичката. Глас: Маја Вукиќевиќ.'}</p></div>
    <div class="filters fc-decks">${keys
      .map((k) => [k, FC[k]])
      .map(
        ([k, d]) =>
          `<button class="chip" data-fd="${k}" aria-pressed="${k === st.fcDeck}">${L(d)} · ${d.w.length}</button>`,
      )
      .join('')}</div></div>
    <div id="fc-body"></div></section>`;
}

export function fcPlay() {
  const d = FC[st.fcDeck],
    w = d.w[st.fcOrder[st.fcI]];
  if (!w[3]) return;
  try {
    if (st.fcAudio) {
      st.fcAudio.pause();
    }
    st.fcAudio = new Audio(w[3]);
    st.fcAudio.play().catch(() => {});
  } catch (_) {}
}

export function fcDraw(play) {
  const b = document.getElementById('fc-body');
  if (!b) return;
  const d = FC[st.fcDeck];
  if (!st.fcOrder) st.fcOrder = d.w.map((_, i) => i);
  const w = d.w[st.fcOrder[st.fcI]],
    k = fcKnown(),
    kn = d.w.filter((x) => k.has(x[0])).length;
  b.innerHTML = `<div class="fc-stage">
    <button class="fc-nav" id="fc-prev" aria-label="${lang === 'en' ? 'Previous' : 'Претходна'}">‹</button>
    <div class="fc-card${st.fcFlip ? ' flip' : ''}" id="fc-card" role="button" tabindex="0" aria-label="${lang === 'en' ? 'Turn card' : 'Сврти ја картичката'}">
      <div class="fc-in"><div class="fc-face fc-front">${k.has(w[0]) ? `<span class="fc-ok">✓</span>` : ''}
        ${d.abc ? `<div class="fc-w fc-abc">${w[0]} <span>${w[0].toLowerCase()}</span></div><div class="fc-word">${w[1]}</div><div class="fc-tr">${esc(w[2])}</div>` : `<div class="fc-w">${w[0]}</div><div class="fc-l">${w[1]}</div><div class="fc-tr">${esc(w[2])}</div>`}
        ${w[3] ? `<button class="fc-play" id="fc-play" aria-label="${lang === 'en' ? 'Play pronunciation' : 'Слушни изговор'}">${svg('play')}</button>` : ''}
        <div class="fc-tip">${lang === 'en' ? 'Tap the card to see the meaning' : 'Допри ја картичката за значењето'}</div></div>
      <div class="fc-face fc-back"><div class="fc-en">${esc(w[2])}</div><div class="fc-l">${d.abc ? `${w[0]}: ${w[1]}` : `${w[0]} · ${w[1]}`}</div></div></div>
    </div>
    <button class="fc-nav" id="fc-next" aria-label="${lang === 'en' ? 'Next' : 'Следна'}">›</button></div>
    <div class="fc-ctl"><span class="fc-n">${st.fcI + 1} / ${d.w.length}</span>
      <button class="evbtn" id="fc-again">${lang === 'en' ? 'Again' : 'Повтори'}</button>
      <button class="evbtn more" id="fc-know">${lang === 'en' ? 'I know it' : 'Знам'} ✓</button>
      <button class="evbtn" id="fc-shuf">${lang === 'en' ? 'Shuffle' : 'Измешај'}</button>${!d.abc && document.getElementById('d-q') ? `<button class="evbtn" id="fc-dict">${svg('search')}${lang === 'en' ? 'In the dictionary' : 'Во речникот'}</button>` : ''}</div>
    <div class="fc-prog"><i style="transform:scaleX(${(kn / d.w.length).toFixed(3)})"></i></div>
    <p class="fc-pl">${d.abc ? (lang === 'en' ? `You know ${kn} of ${d.w.length} letters` : `Знаеш ${kn} од ${d.w.length} букви`) : lang === 'en' ? `You know ${kn} of ${d.w.length} words` : `Знаеш ${kn} од ${d.w.length} збора`}${kn ? ` · <button class="lnk" id="fc-reset" style="font:inherit">${lang === 'en' ? 'start over' : 'почни одново'}</button>` : ''}</p>`;
  const go = (n) => {
    st.fcI = (st.fcI + n + d.w.length) % d.w.length;
    st.fcFlip = false;
    fcDraw(true);
  };
  document.getElementById('fc-prev').onclick = () => go(-1);
  document.getElementById('fc-next').onclick = () => go(1);
  const card = document.getElementById('fc-card');
  card.onclick = (e) => {
    if (e.target.closest('#fc-play')) return;
    st.fcFlip = !st.fcFlip;
    card.classList.toggle('flip', st.fcFlip);
  };
  card.onkeydown = (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      card.click();
    }
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  };
  const pb = document.getElementById('fc-play');
  if (pb)
    pb.onclick = (e) => {
      e.stopPropagation();
      fcPlay();
    };
  document.getElementById('fc-know').onclick = () => {
    const s = fcKnown();
    s.add(w[0]);
    fcSave(s);
    go(1);
  };
  document.getElementById('fc-again').onclick = () => {
    const s = fcKnown();
    s.delete(w[0]);
    fcSave(s);
    go(1);
  };
  document.getElementById('fc-shuf').onclick = () => {
    for (let i = st.fcOrder.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [st.fcOrder[i], st.fcOrder[j]] = [st.fcOrder[j], st.fcOrder[i]];
    }
    st.fcI = 0;
    st.fcFlip = false;
    fcDraw(true);
  };
  const fd = document.getElementById('fc-dict');
  if (fd)
    fd.onclick = () => {
      if (window.dictOpen) window.dictOpen(w[0]);
    };
  const r = document.getElementById('fc-reset');
  if (r)
    r.onclick = () => {
      fcSave(new Set());
      fcDraw(false);
    };
  if (play) fcPlay();
}

export function bindFc() {
  document.querySelectorAll('[data-fd]').forEach(
    (x) =>
      (x.onclick = () => {
        st.fcDeck = x.dataset.fd;
        st.fcI = 0;
        st.fcOrder = null;
        st.fcFlip = false;
        document.querySelectorAll('[data-fd]').forEach((y) => y.setAttribute('aria-pressed', y === x));
        fcDraw(false);
      }),
  );
  fcDraw(false);
}
