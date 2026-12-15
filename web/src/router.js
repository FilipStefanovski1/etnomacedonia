import { resetCredits } from './data/credits.js';
import { ARTS } from './data/articles.js';
import { SUBPAGES } from './data/culture.js';
import { EXTRA_META as EXTRA } from './views/extra-meta.js';
import { MORE } from './views/more.js';
import { bindOro, oroById, oroPage } from './views/oro.js';
import { bindZan, zanById, zanPage } from './views/zanaeti.js';
import { L, lang, sec, t } from './lib/i18n.js';
import { svg, toast } from './lib/util.js';
import { reveal } from './lib/motion.js';
import { st } from './state.js';
import { currentId, pathFor } from './lib/paths.js';
import { drawDay, drawKal, drawMonthList, kalendar, todayUTC, wireNameDay, wirePosti } from './views/calendar.js';
import { bindDict, recnik } from './views/dictionary.js';
import { ambasada } from './views/embassy.js';
import { bindEv, nastani } from './views/events.js';
import { bindFc } from './views/flashcards.js';
import { home } from './views/home.js';
import { detsko, heroById, heroPage, makeQuiz } from './views/kids.js';
import { about, support, TOPICS } from './views/org.js';
import { bindShelf, bindStory, storiesPage, storyById, storyPage } from './views/stories.js';
import { STORY } from './data/kids.js';
import { drawer, renderNav } from './views/nav.js';
import { contact, generic, subpage } from './views/pages.js';
import { drawPar, parohii } from './views/parishes.js';
import { artPage, lugje } from './views/people.js';
import { bindPrayers, molitvenik } from './views/prayers.js';
import { cuisine, rec, recipe } from './views/recipes.js';

// Addresses of pages that were retired or merged; old links still land somewhere useful.
export const MOVED = { vesti: 'lugje', galerija: 'kultura', radio: 'nastani', fc: 'detsko' };

/** True when an id names a page of the site (including retired ones that now redirect). */
export function isPage(id) {
  if (!id) return false;
  if (id === 'home' || MOVED[id] || sec(id) || rec(id) || MORE[id] || SUBPAGES[id] || EXTRA[id]) return true;
  if (['umetnost-zanaeti', 'boenki', 'prikazni', 'kalendar', 'molitvenik', 'parohii', 'detsko'].includes(id)) return true;
  return !!((id.startsWith('int-') && ARTS[id.slice(4)]) || zanById(id) || (id.startsWith('oro-') && oroById(id)) || heroById(id) || storyById(id));
}

// Pages whose code loads only when they are opened (the rest of the site never needs it).
const LAZY = {
  extra: () => import('./views/extra.js'),
  boenki: () => import('./views/coloring.js'),
  humanost: () => import('./views/humanost.js'),
};
let seq = 0;

export async function route() {
  const my = ++seq;
  let id = currentId();
  if (MOVED[id]) {
    const to = MOVED[id];
    history.replaceState(null, '', pathFor(to) + location.hash);
    id = to;
    if (to === 'detsko') setTimeout(() => document.getElementById('fc')?.scrollIntoView({ behavior: 'smooth' }), 300);
  }
  const r = rec(id);
  const um = MORE[id] || SUBPAGES[id] || EXTRA[id] ? id : id === 'umetnost-zanaeti' ? 'umetnost' : null;
  const art = id.startsWith('int-') ? ARTS[id.slice(4)] : null;
  const zn = zanById(id);
  const od = id.startsWith('oro-') ? oroById(id) : null;
  const hr = heroById(id),
    kb = id === 'boenki',
    sl = id === 'prikazni',
    sr = storyById(id),
    kl = id === 'kalendar',
    ml = id === 'molitvenik',
    pa = id === 'parohii';
  if (!sec(id) && !r && !um && !hr && !kb && !sl && !sr && !kl && !ml && !pa && !art && !zn && !od) {
    // A broken or outdated link: say so instead of silently showing the homepage under a dead address.
    if (id && id !== 'home') {
      history.replaceState(null, '', pathFor('home'));
      setTimeout(() => toast(lang === 'en' ? 'That page no longer exists, so here is the homepage.' : 'Таа страница не постои, ве однесовме на почетната.'), 300);
    }
    id = 'home';
  }
  // Load the page's own code first if it has some; a newer click in the meantime wins.
  const lz = EXTRA[id] ? await LAZY.extra() : kb ? await LAZY.boenki() : id === 'humanost' ? await LAZY.humanost() : null;
  // English texts of interviews and recipes are only fetched for those pages in English.
  const tr = lang !== 'en' ? {} : art ? (await import('./data/articles-en.js')).ARTS_EN : r ? (await import('./data/recipes-en.js')).REC_EN : {};
  if (my !== seq) return;
  renderNav(
    art ? 'lugje' : r ? 'zivot' : zn || od ? 'kultura' : um ? ((MORE[um] || EXTRA[um])?.parent || 'kultura') : hr || kb || sl || sr ? 'detsko' : kl || ml || pa ? 'religija' : id,
  );
  const v = document.getElementById('view');
  resetCredits();
  const html = sr
    ? storyPage(sr)
    : sl
      ? storiesPage()
      : art
    ? artPage(art, tr)
    : pa
      ? parohii()
      : ml
        ? molitvenik()
        : kl
          ? kalendar()
          : hr
            ? heroPage(hr)
            : kb
              ? lz.boenki()
              : id === 'detsko'
                ? detsko()
                : od
                  ? oroPage(id)
                : zn
                  ? zanPage(id)
                : um
                  ? subpage(um, EXTRA[um] && lz.EXTRA[um])
                  : r
                    ? recipe(r, tr)
                    : id === 'home'
                      ? home()
                      : id === 'organizacija'
                        ? about()
                        : id === 'poddrska'
                        ? support()
                        : id === 'humanost'
                        ? lz.humanost()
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
  // Sources in Macedonian keep their titles; English readers are told which Wikipedia they lead to.
  v.innerHTML = lang === 'en' ? html.replaceAll('>Википедија: ', '>Macedonian Wikipedia: ') : html;
  document.title =
    id === 'home'
      ? 'Етно Македонија'
      : art
        ? (lang === 'en' && art.enT ? art.enT : art.title) + ' · Етно Македонија'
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
                : sr
                  ? L(STORY[sr].t)
                  : sl
                  ? lang === 'en'
                    ? 'Stories'
                    : 'Приказни'
                  : hr
                  ? L(hr.name)
                  : kb
                    ? lang === 'en'
                      ? 'Colouring pages'
                      : 'Боенки'
                    : od
                      ? L(od.n)
                    : zn
                      ? L(zn.n)
                    : um
                      ? L((MORE[um] || SUBPAGES[um] || EXTRA[um]).t)
                      : r
                        ? L(r.t)
                        : L(sec(id))) + ' · Етно Македонија';
  if (lang === 'en') document.title = document.title.replace('Етно Македонија', 'Etno Macedonia');
  setHead(id);
  drawer(false);
  bind(id);
  if (id === 'zanaeti') bindZan();
  if (id === 'izrazi') lz.bindSayings();
  if (id === 'karta') lz.bindKarta();
  if (id === 'ora' || od) bindOro();
  // Old words on the sayings page open the dictionary at that word.
  if (EXTRA[id])
    document.querySelectorAll('.defs [data-dq], .ow [data-dq]').forEach(
      (a) =>
        (a.onclick = () => {
          st.dQuery = a.dataset.dq;
          st.dDir = 'mk';
        }),
    );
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
  if (kb) lz.bindBoenki();
  if (sr) bindStory(sr);
  if (sl) bindShelf();
  const sn = document.getElementById('sup-news');
  if (sn) sn.onclick = () => document.getElementById('news-e')?.focus();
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
  if (ml) bindPrayers();
  if (kl) {
    if (st.calSel === null) {
      const td = todayUTC();
      if (new Date(td).getUTCFullYear() === st.calY && new Date(td).getUTCMonth() === st.calM) st.calSel = td;
    }
    drawKal();
    drawDay();
    drawMonthList();
    wireNameDay();
    wirePosti(() => {
      drawKal();
      drawDay();
      drawMonthList();
    });
  }
  linkify(document);
  window.scrollTo({ top: 0 });
  requestAnimationFrame(reveal);
  document.dispatchEvent(new Event('em:route'));
  // A link from the regions map can point at one item further down the page.
  if (st.jump) {
    const el = document.getElementById(st.jump);
    st.jump = null;
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
  }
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
      const tp = TOPICS[body.get('topic')];
      if (tp && body.get('topic') !== 'other') body.set('msg', `[${tp[0]} / ${tp[1]}]\n\n${body.get('msg')}`);
      body.delete('topic');
      try {
        const r = await fetch('/api/contact', { method: 'POST', body });
        const j = await r.json();
        if (!r.ok || !j.ok) throw 0;
        cf.reset();
        st.cTopic = null;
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

/** Turns #page links inside `root` into real addresses (/kultura, /en/kultura); in-page #anchors stay. */
export function linkify(root) {
  root.querySelectorAll('a[href^="#"]').forEach((a) => {
    const id = decodeURIComponent(a.getAttribute('href').slice(1));
    if (id && isPage(id) && !document.getElementById(id)) a.setAttribute('href', pathFor(id));
  });
}

/** Keeps the canonical address, language alternates and description in step with the page shown. */
function setHead(id) {
  const origin = 'https://etnomacedonia.com';
  const set = (sel, make, attr, val) => {
    let el = document.head.querySelector(sel);
    if (!el) {
      el = make();
      document.head.appendChild(el);
    }
    el.setAttribute(attr, val);
  };
  const link = (rel, hl) => () => {
    const l = document.createElement('link');
    l.rel = rel;
    if (hl) l.hreflang = hl;
    return l;
  };
  set('link[rel="canonical"]', link('canonical'), 'href', origin + pathFor(id));
  set('link[hreflang="mk"]', link('alternate', 'mk'), 'href', origin + pathFor(id, 'mk'));
  set('link[hreflang="en"]', link('alternate', 'en'), 'href', origin + pathFor(id, 'en'));
  set('link[hreflang="x-default"]', link('alternate', 'x-default'), 'href', origin + pathFor(id, 'mk'));
  const og = () => {
    const m = document.createElement('meta');
    m.setAttribute('property', 'og:url');
    return m;
  };
  set('meta[property="og:url"]', og, 'content', origin + pathFor(id));
}
