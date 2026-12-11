import './styles/main.css';
import { applyLang, lang, setLang } from './lib/i18n.js';
import { toast } from './lib/util.js';
import { route } from './router.js';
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
  applyLang();
  renderFooter();
  route();
};

document.getElementById('lang-en').onclick = () => {
  setLang('en');
  try {
    localStorage.setItem('em-lang', lang);
  } catch (e) {}
  applyLang();
  renderFooter();
  route();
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
      active: ["You're on the list. The next letter comes at the start of the month.", 'Пријавени сте. Следното писмо стигнува на почетокот на месецот.'],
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

// A hash that names an element on the current page (e.g. #predlog) scrolls to it instead of
// being treated as a page; the address bar keeps the page's own hash so reload and share still work.
let pageHash = location.hash || '#home';
window.addEventListener('hashchange', () => {
  const id = decodeURIComponent(location.hash.slice(1));
  const el = id && document.getElementById(id);
  if (el && document.getElementById('view').contains(el)) {
    history.replaceState(null, '', pageHash);
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const focusable = el.querySelector('input, select, textarea, button');
    if (focusable) setTimeout(() => focusable.focus({ preventScroll: true }), 400);
    return;
  }
  pageHash = location.hash || '#home';
  route();
});

applyLang();
renderFooter();

route();

loadEvents();

(function () {
  const b = document.createElement('button');
  b.id = 'totop';
  b.type = 'button';
  b.innerHTML = '<svg aria-hidden="true" style="width:20px;height:20px;transform:rotate(-90deg)"><use href="#i-arr"/></svg>';
  const lab = () => {
    const s = lang === 'en' ? 'Back to top' : 'Назад на врвот';
    b.setAttribute('aria-label', s);
    b.title = s;
  };
  lab();
  b.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.appendChild(b);
  const upd = () => {
    b.classList.toggle('on', window.scrollY > 600);
    lab();
  };
  window.addEventListener('scroll', upd, { passive: true });
  window.addEventListener('hashchange', () => setTimeout(upd, 50));
  upd();
})();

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
      lb.classList.add('on');
      document.body.style.overflow = 'hidden';
      return;
    }
    const li = e.target.closest('.ing li,.steps li');
    if (li && !e.target.closest('a')) {
      li.classList.toggle('done');
      return;
    }
    if (e.target.closest('[data-rprint]')) {
      let pr = document.getElementById('rprint');
      if (pr) pr.remove();
      pr = document.createElement('div');
      pr.id = 'rprint';
      const h = document.querySelector('.rhead'),
        rc = document.querySelector('.recipe');
      if (h) pr.appendChild(h.cloneNode(true));
      if (rc) pr.appendChild(rc.cloneNode(true));
      pr.insertAdjacentHTML('beforeend', '<p style="margin-top:18px;font-size:12px">etnomacedonia.com</p>');
      document.body.appendChild(pr);
      document.body.classList.add('print-rec');
      const done = () => {
        document.body.classList.remove('print-rec');
        pr.remove();
        window.removeEventListener('afterprint', done);
      };
      window.addEventListener('afterprint', done);
      try {
        window.print();
      } catch (err) {
        done();
      }
    }
  });
})();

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
