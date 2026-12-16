import { withTransition } from './lib/motion.js';
import './styles/main.css';
import { applyLang, lang, setLang } from './lib/i18n.js';
import { toast } from './lib/util.js';
import { isPage, linkify, route } from './router.js';
import { currentId, isPageUrl, pathFor, pathLang } from './lib/paths.js';
import { st } from './state.js';
import { loadEvents } from './views/events.js';
import { renderFooter } from './views/layout.js';
import { bindNav, drawer } from './views/nav.js';
import { bindSearchKeys, openSearch, runSearch } from './views/search.js';

document.getElementById('lang-mk').onclick = () => {
  setLang('mk');
  try {
    localStorage.setItem('em-lang', lang);
  } catch (e) {}
  history.replaceState(null, '', pathFor(currentId()));
  applyLang();
  renderFooter();
  route();
};

document.getElementById('lang-en').onclick = () => {
  setLang('en');
  try {
    localStorage.setItem('em-lang', lang);
  } catch (e) {}
  history.replaceState(null, '', pathFor(currentId()));
  applyLang();
  renderFooter();
  route();
};

// Larger text: one tap makes the page text bigger and the choice is remembered.
const textBtn = document.getElementById('btn-text');
const syncText = () => textBtn.setAttribute('aria-pressed', String(document.documentElement.classList.contains('big')));
syncText();
textBtn.onclick = () => {
  const big = document.documentElement.classList.toggle('big');
  try {
    localStorage.setItem('em-text', big ? 'big' : '');
  } catch (e) {}
  syncText();
  toast(big ? (lang === 'en' ? 'Larger text is on' : 'Поголем текст е вклучен') : lang === 'en' ? 'Normal text size' : 'Нормална големина на текстот');
};

bindNav();
bindSearchKeys();

document.getElementById('btn-menu').onclick = () => drawer(true);

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-open-search]')) {
    drawer(false);
    openSearch(true);
  }
});
document.getElementById('drawerlist').addEventListener('click', (e) => {
  if (e.target.closest('a')) drawer(false);
});

document.getElementById('btn-close').onclick = () => drawer(false);

document.getElementById('scrim').onclick = () => {
  drawer(false);
  openSearch(false);
};

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    drawer(false);
    openSearch(false);
    return;
  }
  const typing = e.target.closest?.('input, textarea, select, [contenteditable="true"]');
  if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing)) {
    e.preventDefault();
    openSearch(true);
  }
});

document.getElementById('btn-search').onclick = () => openSearch(true);

document.getElementById('gs-close').onclick = () => openSearch(false);

document.getElementById('gs-q').addEventListener('input', (e) => runSearch(e.target.value));

document.getElementById('gs-res').addEventListener('click', (e) => {
  if (e.target.closest('a')) openSearch(false);
});

document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-topic]');
  if (a) st.cTopic = a.dataset.topic;
});

// The footer newsletter and the "coming soon" waitlist on the People page share one sign-up.
document.addEventListener('submit', async (e) => {
  const f = e.target.closest('form.news-f, form.wl-f');
  if (!f) return;
  e.preventDefault();
  const em = f.querySelector('input[type=email]'),
    ok = f.querySelector('input[type=checkbox]');
  if (!em.value || !em.checkValidity()) {
    toast(lang === 'en' ? 'Please enter a valid email address.' : 'Внесете важечка е-пошта.');
    em.focus();
    return;
  }
  if (!ok.checked) {
    toast(lang === 'en' ? 'Please tick the consent box.' : 'Означете ја согласноста.');
    return;
  }
  try {
    const r = await fetch('/api/subscribe', {
      method: 'POST',
      body: new URLSearchParams({ email: em.value, lang }),
    });
    const j = await r.json();
    if (!j.ok) throw j.error || 0;
    const msg = {
      pending: [
        'Almost done: please confirm via the link we sent to your email.',
        'Уште еден чекор: потврдете преку врската што ви ја испративме на е-пошта.',
      ],
      active: ["You're on the list. The next newsletter arrives at the start of the month.", 'Пријавени сте. Следното писмо стигнува на почетокот на месецот.'],
      already: ['This address is already subscribed.', 'Оваа адреса е веќе пријавена.'],
    }[j.status] || ['Thank you!', 'Ви благодариме!'];
    toast(lang === 'en' ? msg[0] : msg[1]);
    e.target.reset();
  } catch (err) {
    toast(
      err === 'invalid_email'
        ? lang === 'en'
          ? 'Please enter a valid email address.'
          : 'Внесете важечка е-пошта.'
        : lang === 'en'
          ? 'Something went wrong on our side. Please try again in a few minutes.'
          : 'Нешто не тргна од наша страна. Обидете се повторно за неколку минути.',
    );
  }
});

/** Opens a page by address without reloading; `push` adds a Back-button step. */
function go(url, push = true) {
  // A new page never opens under the search panel or the phone menu.
  if (!document.getElementById('gs').hidden) openSearch(false);
  if (!document.getElementById('drawer').hidden) drawer(false);
  if (push) history.pushState(null, '', url);
  const l = pathLang() || 'mk';
  if (l !== lang) {
    setLang(l);
    applyLang();
    renderFooter();
  }
  withTransition(route);
}

// Links to pages of the site open here instead of reloading the whole site.
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest('a[href]');
  if (!a || a.target || a.hasAttribute('download')) return;
  const href = a.getAttribute('href');
  if (href.startsWith('#')) {
    // #page links rendered after the page was drawn; in-page anchors are handled by hashchange below.
    const id = decodeURIComponent(href.slice(1));
    if (id && !document.getElementById(id) && isPage(id)) {
      e.preventDefault();
      go(pathFor(id));
    }
    return;
  }
  const u = new URL(a.href);
  if (!isPageUrl(u)) return;
  e.preventDefault();
  if (u.pathname === location.pathname && u.hash) {
    location.hash = u.hash;
    return;
  }
  go(u.pathname + u.search + u.hash);
});

window.addEventListener('popstate', () => go(location.href, false));

// A #hash that names an element on the current page (e.g. #predlog) scrolls to it; one that names a
// page (old links such as /#kultura, or a link not yet turned into an address) opens that page.
function onHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id) return;
  const el = document.getElementById(id);
  if (el && document.getElementById('view').contains(el)) {
    history.replaceState(null, '', location.pathname + location.search);
    if (!document.getElementById('gs').hidden) openSearch(false);
    if (!document.getElementById('drawer').hidden) drawer(false);
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const focusable = el.querySelector('input, select, textarea, button');
    if (focusable) setTimeout(() => focusable.focus({ preventScroll: true }), 400);
    return;
  }
  if (isPage(id)) {
    history.replaceState(null, '', pathFor(id));
    go(pathFor(id), false);
  }
}
window.addEventListener('hashchange', onHash);

// An old #address arriving from outside (bookmark, shared link) becomes the page's real address.
{
  const h = decodeURIComponent(location.hash.slice(1));
  if (h && (location.pathname === '/' || location.pathname === '/en') && isPage(h)) history.replaceState(null, '', pathFor(h));
  else if (!pathLang() && lang === 'en') history.replaceState(null, '', pathFor(currentId()) + location.hash);
}

applyLang();
renderFooter();

route().then(onHash);

loadEvents();



(function () {
  const pg = document.createElement('div');
  pg.id = 'rprog';
  pg.setAttribute('aria-hidden', 'true');
  document.body.appendChild(pg);
  const prog = () => {
    const el = document.querySelector('.art-body') || document.querySelector('.recipe');
    if (!el) {
      pg.classList.add('off');
      pg.style.transform = 'scaleX(0)';
      return;
    }
    pg.classList.remove('off');
    const r = el.getBoundingClientRect(),
      tot = r.height - window.innerHeight * 0.6,
      done = -r.top + window.innerHeight * 0.2;
    pg.style.transform = 'scaleX(' + Math.max(0, Math.min(1, tot > 0 ? done / tot : 1)) + ')';
  };
  window.addEventListener('scroll', prog, { passive: true });
  window.addEventListener('resize', prog);
  window.addEventListener('hashchange', () => setTimeout(prog, 60));
  window.addEventListener('popstate', () => setTimeout(prog, 60));
  document.addEventListener('em:route', () => setTimeout(prog, 60));
  setTimeout(prog, 60);
  const lb = document.createElement('div');
  lb.id = 'lbx';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.innerHTML =
    '<button type="button" aria-label="Затвори">&times;</button><figure><img alt=""><figcaption></figcaption></figure>';
  document.body.appendChild(lb);
  const closeLb = () => {
    lb.classList.remove('on');
    document.body.style.overflow = '';
  };
  lb.addEventListener('click', closeLb);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lb.classList.contains('on')) closeLb();
  });
  document.addEventListener('click', (e) => {
    const im = e.target.closest('.art-fig img,.rfig img');
    if (im) {
      const fc = im.closest('figure').querySelector('figcaption');
      lb.querySelector('img').src = im.currentSrc || im.src;
      lb.querySelector('img').alt = im.alt;
      lb.querySelector('figcaption').textContent = fc ? fc.textContent : '';
      lb.querySelector('button').setAttribute('aria-label', lang === 'en' ? 'Close' : 'Затвори');
      lb.classList.add('on');
      document.body.style.overflow = 'hidden';
      return;
    }
    const li = e.target.closest('.ing li,.steps li');
    if (li && !e.target.closest('a')) {
      li.classList.toggle('done');
      return;
    }
    const pb = e.target.closest('[data-rprint]');
    if (pb) {
      // The print style (styles/print.css) leaves only the page itself: no menu, footer or buttons.
      // data-rprint="pr" / "ch" narrows the prayer book to the three prayers or the open chapter.
      document.body.dataset.print = pb.dataset.rprint || '';
      window.print();
    }
  });
})();

// Printed pages end with their address, so a printout can be found again.
window.addEventListener('afterprint', () => delete document.body.dataset.print);
window.addEventListener('beforeprint', () => {
  document.getElementById('view').dataset.url = location.host + decodeURIComponent(location.pathname);
});

// Copy-link buttons in share rows.
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-copy]');
  if (!b) return;
  const u = b.dataset.copy;
  const done = () => toast(lang === 'en' ? 'Link copied' : 'Линкот е копиран');
  try {
    navigator.clipboard.writeText(u).then(done, () => toast(u));
  } catch (_) {
    toast(u);
  }
});


// Offline support (dist/sw.js is written by scripts/prerender.mjs; not used in development).
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
