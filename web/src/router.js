import { ARTS } from './data/articles.js';
import { SUBPAGES } from './data/culture.js';
import { L, lang, sec, t } from './lib/i18n.js';
import { svg, toast } from './lib/util.js';
import { st } from './state.js';
import { drawDay, drawKal, drawMonthList, kalendar, todayUTC, wirePosti } from './views/calendar.js';
import { bindBoenki, boenki } from './views/coloring.js';
import { bindDict, recnik } from './views/dictionary.js';
import { ambasada } from './views/embassy.js';
import { bindEv, nastani } from './views/events.js';
import { bindFc } from './views/flashcards.js';
import { home } from './views/home.js';
import { detsko, heroById, heroPage, makeQuiz } from './views/kids.js';
import { drawer, renderNav } from './views/nav.js';
import { contact, generic, subpage } from './views/pages.js';
import { drawPar, parohii } from './views/parishes.js';
import { artPage, lugje } from './views/people.js';
import { molitvenik } from './views/prayers.js';
import { cuisine, rec, recipe } from './views/recipes.js';

export function route() {
  let id = (location.hash || '#home').slice(1);
  const r = rec(id);
  const um = SUBPAGES[id] ? id : id === 'umetnost-zanaeti' ? 'umetnost' : null;
  const art = id.startsWith('int-') ? ARTS[id.slice(4)] : null;
  const hr = heroById(id),
    kb = id === 'boenki',
    kl = id === 'kalendar',
    ml = id === 'molitvenik',
    pa = id === 'parohii';
  if (!sec(id) && !r && !um && !hr && !kb && !kl && !ml && !pa && !art) id = 'home';
  renderNav(
    art ? 'lugje' : r ? 'zivot' : um ? 'kultura' : hr || kb ? 'detsko' : kl || ml || pa ? 'religija' : id,
  );
  const v = document.getElementById('view');
  v.innerHTML = art
    ? artPage(art)
    : pa
      ? parohii()
      : ml
        ? molitvenik()
        : kl
          ? kalendar()
          : hr
            ? heroPage(hr)
            : kb
              ? boenki()
              : id === 'detsko'
                ? detsko()
                : um
                  ? subpage(um)
                  : r
                    ? recipe(r)
                    : id === 'home'
                      ? home()
                      : id === 'lugje'
                        ? lugje()
                        : id === 'ambasada'
                          ? ambasada()
                          : id === 'nastani'
                            ? nastani()
                            : id === 'kontakt'
                              ? contact()
                              : id === 'zivot'
                                ? cuisine(sec(id))
                                : id === 'recnik'
                                  ? recnik()
                                  : generic(sec(id));
  document.title =
    id === 'home'
      ? 'Етно Македонија'
      : art
        ? art.title + ' · Етно Македонија'
        : (pa
            ? lang === 'en'
              ? 'Parishes in Australia'
              : 'Парохии во Австралија'
            : ml
              ? lang === 'en'
                ? 'Prayer book'
                : 'Молитвеник'
              : kl
                ? lang === 'en'
                  ? 'Church calendar'
                  : 'Црковен календар'
                : hr
                  ? L(hr.name)
                  : kb
                    ? lang === 'en'
                      ? 'Colouring pages'
                      : 'Боенки'
                    : um
                      ? L(SUBPAGES[um].t)
                      : r
                        ? L(r.t)
                        : L(sec(id))) + ' · Етно Македонија';
  drawer(false);
  bind(id);
  if (hr) {
    makeQuiz(hr);
    document.querySelectorAll('.story [data-dq]').forEach(
      (a) =>
        (a.onclick = () => {
          st.dQuery = a.dataset.dq;
          st.dDir = 'mk';
        }),
    );
    document
      .querySelectorAll('.flip')
      .forEach(
        (f) => (f.onclick = () => f.setAttribute('aria-pressed', f.getAttribute('aria-pressed') !== 'true')),
      );
  }
  if (kb) bindBoenki();
  if (art) {
    const c = document.getElementById('art-copy');
    if (c)
      c.onclick = () => {
        const u = location.origin + '/#int-' + art.id;
        try {
          navigator.clipboard.writeText(u).then(
            () => toast(lang === 'en' ? 'Link copied' : 'Линкот е копиран'),
            () => toast(u),
          );
        } catch (_) {
          toast(u);
        }
      };
  }
  if (id === 'nastani') bindEv();
  if (pa) {
    drawPar();
    document.querySelectorAll('[data-st]').forEach(
      (b) =>
        (b.onclick = () => {
          st.parSt = b.dataset.st;
          document.querySelectorAll('[data-st]').forEach((x) => x.setAttribute('aria-pressed', x === b));
          drawPar();
        }),
    );
    const pq = document.getElementById('par-q');
    pq.value = st.parQ;
    pq.oninput = () => {
      st.parQ = pq.value;
      drawPar();
    };
  }
  if (ml)
    document.querySelectorAll('.mol-toc [data-p]').forEach(
      (a) =>
        (a.onclick = (e) => {
          e.preventDefault();
          document.getElementById('pr-' + a.dataset.p).scrollIntoView({ behavior: 'smooth', block: 'start' });
        }),
    );
  if (kl) {
    if (st.calSel === null) {
      const td = todayUTC();
      if (new Date(td).getUTCFullYear() === st.calY && new Date(td).getUTCMonth() === st.calM) st.calSel = td;
    }
    drawKal();
    drawDay();
    drawMonthList();
    wirePosti(() => {
      drawKal();
      drawDay();
      drawMonthList();
    });
  }
  window.scrollTo({ top: 0 });
}

export function showSlide(n) {
  st.curSlide = n;
  document.querySelectorAll('[data-slide]').forEach((el) => (el.hidden = +el.dataset.slide !== n));
  document.querySelectorAll('[data-go]').forEach((b) => b.setAttribute('aria-current', +b.dataset.go === n));
}

export function bind(id) {
  clearInterval(st.slideTimer);
  document.querySelectorAll('[data-go]').forEach(
    (b) =>
      (b.onclick = () => {
        showSlide(+b.dataset.go);
      }),
  );
  st.curSlide = 0;
  const pb = document.getElementById('btn-play');
  if (pb && pb.tagName === 'BUTTON') {
    setPlay(pb);
    pb.onclick = () => {
      st.playing = !st.playing;
      setPlay(pb);
      if (st.playing) toast(t('radioMsg'));
    };
  }
  document.querySelectorAll('[data-f]').forEach(
    (b) =>
      (b.onclick = () => {
        const f = b.dataset.f;
        document.getElementById('view').innerHTML = lugje(f);
        bind('lugje');
      }),
  );
  if (id === 'recnik') {
    bindDict();
    bindFc();
  }
  if (id === 'detsko') bindFc();
  const cf = document.getElementById('cform');
  if (cf)
    cf.addEventListener('submit', async (e) => {
      e.preventDefault();
      const bad = [...cf.querySelectorAll('[required]')].find((x) => !x.checkValidity());
      if (bad) {
        toast(lang === 'en' ? 'Please fill in the required fields.' : 'Пополнете ги задолжителните полиња.');
        bad.focus();
        return;
      }
      const body = new URLSearchParams(new FormData(cf));
      body.set('lang', lang);
      try {
        const r = await fetch('/api/contact', { method: 'POST', body });
        const j = await r.json();
        if (!r.ok || !j.ok) throw 0;
        cf.reset();
        toast(
          lang === 'en' ? 'Thank you! Your message has been sent.' : 'Ви благодариме! Пораката е испратена.',
        );
      } catch (_) {
        toast(
          lang === 'en'
            ? 'The message could not be sent right now. Please try again later.'
            : 'Пораката не можеше да се испрати во моментов. Обидете се подоцна.',
        );
      }
    });
}

export function setPlay(pb) {
  document.getElementById('radio').classList.toggle('playing', st.playing);
  pb.innerHTML = svg(st.playing ? 'pause' : 'play');
}
