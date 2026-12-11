// App navigation: five spaces named for what families do here, shown as a sticky
// app bar with panels on desktop, a bottom tab bar on phones, and a menu sheet.
import { INT } from '../data/articles.js';
import { IMG } from '../data/images.js';
import { REC } from '../data/recipes.js';
import { L, lang } from '../lib/i18n.js';
import { bg, esc, svg } from '../lib/util.js';
import { homeFeastLine } from './calendar.js';
import { wotdLine } from './dictionary.js';
import { evNext, LS } from './events.js';

const X = (mk, en) => ({ mk, en });

const SPACES = [
  {
    id: 'stories',
    icon: 'book',
    name: X('Луѓе и култура', 'People & culture'),
    short: X('Култура', 'Culture'),
    href: '#lugje',
    d: X('Нашите луѓе, култура и традиција', 'Our people, culture and tradition'),
    links: [
      ['#lugje', 'mic', X('Интервјуа и животни приказни', 'Interviews and life stories'), X('Македонци во Австралија и светот', 'Macedonians in Australia and the world')],
      ['#kultura', 'brush', X('Култура и традиција', 'Culture and tradition'), X('Носии, обичаи и верувања', 'Costumes, customs and beliefs')],
      ['#umetnost', 'phones', X('Народни инструменти', 'Folk instruments'), X('Какви се и како звучат', 'What they are and how they sound')],
      ['#zanaeti', 'brush', X('Занаети', 'Crafts'), X('Од колено на колено', 'Passed down the generations')],
      ['#vez', 'brush', X('Македонски вез', 'Macedonian embroidery'), X('Шарите и боите на секој крај', 'The patterns and colours of every region')],
      ['#ora', 'people', X('Ора', 'Folk dances'), X('Од сите краеви на Македонија', 'From every region of Macedonia')],
      ['#obicai', 'cal', X('Обичаи низ годината', 'Customs through the year'), X('Од Бадник до Никољден', 'From Badnik to Nikoljden')],
      ['#nosii', 'heart', X('Народни носии', 'Folk costumes'), X('Носиите од секој крај', 'The costumes of every region')],
    ],
    feat() {
      const x = INT.find((i) => i.id);
      return x && { href: '#int-' + x.id, img: x.fimg || x.img, t: L(x.t), s: lang === 'en' ? 'Read the interview' : 'Прочитај го интервјуто' };
    },
  },
  {
    id: 'kitchen',
    icon: 'pot',
    name: X('Кујна', 'Kitchen'),
    href: '#zivot',
    d: X('Рецепти од сите краеви', 'Recipes from every region'),
    links: [['#zivot', 'pot', X('Сите рецепти', 'All recipes'), X(`${REC.length} рецепти, чекор по чекор`, `${REC.length} recipes, step by step`)]],
    recipes: true,
    // One destination only, so the top bar links straight to the recipes instead of opening a panel.
    direct: true,
    feat() {
      const r = REC.find((x) => x.id === 'tavche-gravche') || REC[0];
      return { href: '#recept-' + r.id, img: 'c_food', t: L(r.t), s: lang === 'en' ? 'Recipe of the week' : 'Рецепт на неделата' };
    },
  },
  {
    id: 'faith',
    icon: 'church',
    name: X('Вера', 'Faith'),
    href: '#religija',
    d: X('Календар, молитви и парохии', 'Calendar, prayers and parishes'),
    links: [
      ['#kalendar', 'cal', X('Црковен календар', 'Church calendar'), X('Празници и пости за 2026 и 2027', 'Feasts and fasts for 2026 and 2027')],
      ['#molitvenik', 'book', X('Молитвеник', 'Prayer book'), X('Молитви за секој ден', 'Prayers for every day')],
      ['#manastiri', 'church', X('Манастирите на Македонија', 'Monasteries of Macedonia'), X('Историја, фрески и празници', 'History, frescoes and feast days')],
      ['#parohii', 'pin', X('Парохии и манастири', 'Parishes and monasteries'), X('Македонски цркви во Австралија', 'Macedonian churches in Australia')],
      ['#religija', 'church', X('Вера и традиција', 'Faith and tradition'), X('Охридската архиепископија и поуки', 'The Archbishopric of Ohrid and teachings')],
    ],
    feat() {
      return { href: '#kalendar', img: 'saint', t: homeFeastLine(), s: lang === 'en' ? 'Open the calendar' : 'Отвори го календарот', icon: true };
    },
  },
  {
    id: 'learn',
    icon: 'abc',
    name: X('Учи', 'Learn'),
    href: '#recnik',
    d: X('Јазик за цело семејство', 'Language for the whole family'),
    links: [
      ['#recnik', 'abc', X('Речник', 'Dictionary'), X('Македонски и англиски, со изговор', 'Macedonian and English, with sound')],
      ['#izrazi', 'book', X('Изрази и стари зборови', 'Sayings and old words'), X('Поговорки и зборовите на бабите', 'Proverbs and the words of our grandparents')],
      ['#detsko', 'heart', X('Детско катче', "Kids' corner"), X('Херои, приказни и картички', 'Heroes, stories and cards')],
      ['#prikazni', 'book', X('Приказни за деца', "Children's stories"), X('Читај, учи зборови, собирај печати', 'Read, learn words, collect stamps')],
      ['#boenki', 'brush', X('Боенки', 'Colouring pages'), X('За печатење или боење на екран', 'Print them or colour on screen')],
    ],
    feat() {
      return { href: '#recnik', t: wotdLine(), s: lang === 'en' ? 'Look it up' : 'Побарај го во речникот', word: true };
    },
  },
  {
    id: 'community',
    icon: 'people',
    name: X('Заедница', 'Community'),
    href: '#nastani',
    d: X('Настани, амбасада, за нас', 'Events, embassy, about us'),
    links: [
      ['#nastani', 'cal', X('Настани', 'Events'), X('Забави, вечери и собири низ Австралија', 'Dances, dinners and gatherings across Australia')],
      ['#ambasada', 'embassy', X('Амбасада и конзулати', 'Embassy and consulates'), X('Канбера, Мелбурн, Сиднеј, Перт', 'Canberra, Melbourne, Sydney, Perth')],
      ['#organizacija', 'heart', X('За нас', 'About us'), X('Кои сме, мисија и импресум', 'Who we are, our mission and masthead')],
      ['#humanost', 'people', X('Хуманост', 'Humanity'), X('Солидарност и волонтерство', 'Solidarity and volunteering')],
      ['#kontakt', 'mic', X('Контакт', 'Contact'), X('Пишете ни или предложете приказна', 'Write to us or suggest a story')],
    ],
    feat() {
      const n = evNext();
      return n
        ? { href: '#nastani', img: 'dancers', t: `${LS(n.t)}, ${LS(n.city)}`, s: lang === 'en' ? 'Next event' : 'Следен настан' }
        : { href: '#kontakt', img: 'share', t: lang === 'en' ? 'Share your story' : 'Споделете ја вашата приказна', s: lang === 'en' ? 'Write to us' : 'Пишете ни' };
    },
  },
];

const SPACE_OF = {
  home: 'home',
  lugje: 'stories',
  kultura: 'stories',
  obicai: 'stories',
  vez: 'stories',
  nosii: 'stories',
  manastiri: 'faith',
  izrazi: 'learn',
  vesti: 'stories',
  galerija: 'stories',
  zivot: 'kitchen',
  religija: 'faith',
  recnik: 'learn',
  detsko: 'learn',
  nastani: 'community',
  ambasada: 'community',
  radio: 'community',
  organizacija: 'community',
  redakcija: 'community',
  kontakt: 'community',
  poddrska: 'community',
  humanost: 'community',
};

const HOME = { id: 'home', icon: 'home', name: X('Почетна', 'Home'), href: '#home' };
const TABS = [HOME, ...SPACES.filter((s) => s.id !== 'community')];
const en = () => lang === 'en';
let current = 'home';

/* ---------- app bar + tab bar ---------- */

export function renderNav(cur) {
  current = SPACE_OF[cur] || '';
  closeMega();
  document.getElementById('spaces').innerHTML = SPACES.map(
    (s) =>
      s.direct
        ? `<a class="sp${s.id === current ? ' on' : ''}" href="${s.href}"${s.id === current ? ' aria-current="true"' : ''}>${L(s.name)}</a>`
        : `<button type="button" class="sp${s.id === current ? ' on' : ''}" data-sp="${s.id}" aria-expanded="false" aria-controls="mega"${s.id === current ? ' aria-current="true"' : ''}>${L(s.name)}${svg('chev', 'sp-c')}</button>`,
  ).join('');
  document.getElementById('tabbar').innerHTML = TABS.map(
    (s) =>
      `<a href="${s.href}" class="tb${s.id === current ? ' on' : ''}"${s.id === current ? ' aria-current="page"' : ''}><span class="tb-i">${svg(s.icon)}</span><span class="tb-l">${L(s.short || s.name)}</span></a>`,
  ).join('');
  document.getElementById('ab-sl').textContent = en() ? 'Search' : 'Пребарај';
  document.getElementById('ab-give').textContent = en() ? 'Support' : 'Поддржи';
  document.getElementById('btn-search').setAttribute('aria-label', en() ? 'Search' : 'Пребарај');
  document.getElementById('btn-menu').setAttribute('aria-label', en() ? 'Menu' : 'Мени');
  document.getElementById('spaces').setAttribute('aria-label', en() ? 'Main navigation' : 'Главна навигација');
  document.getElementById('tabbar').setAttribute('aria-label', en() ? 'Quick navigation' : 'Брза навигација');
}

/* ---------- desktop panels ---------- */

const linkRow = ([h, ic, t, d]) =>
  `<a class="lrow" href="${h}"><span class="itile">${svg(ic)}</span><span class="lrow-t"><b>${L(t)}</b><span>${L(d)}</span></span></a>`;

function featCard(f) {
  if (!f) return '';
  const media = f.word
    ? `<div class="fc-word" aria-hidden="true">${svg('abc')}</div>`
    : `<div class="fc-ph${f.icon ? ' is-icon' : ''}" style="${bg(f.img)}"></div>`;
  return `<a class="feat" href="${f.href}">${media}<div class="feat-tx"><p class="feat-t">${f.t}</p><span class="feat-go">${f.s} ${svg('arr')}</span></div></a>`;
}

function megaHTML(s) {
  const recipes = s.recipes
    ? `<ul class="mg-list">${[...REC]
        .sort((a, b) => L(a.t).localeCompare(L(b.t), en() ? 'en' : 'mk'))
        .map((r) => `<li><a href="#recept-${r.id}">${esc(L(r.t))}</a></li>`)
        .join('')}</ul>`
    : '';
  return `<div class="wrap mg-in${s.recipes ? ' has-list' : ''}">
    <div class="mg-head"><a class="mg-h" href="${s.href}">${L(s.name)} ${svg('arr')}</a><p>${L(s.d)}</p></div>
    <div class="mg-links">${s.links.map(linkRow).join('')}</div>
    ${recipes}
    ${featCard(s.feat())}
  </div>`;
}

let openId = null;
let hoverT = 0;

function openMega(id, focusFirst) {
  const s = SPACES.find((x) => x.id === id);
  const m = document.getElementById('mega');
  if (!s) return;
  if (openId !== id) m.innerHTML = megaHTML(s);
  openId = id;
  m.hidden = false;
  document.getElementById('appbar').classList.add('mega-on');
  document.querySelectorAll('#spaces .sp').forEach((b) => b.setAttribute('aria-expanded', String(b.dataset.sp === id)));
  if (focusFirst) m.querySelector('a')?.focus();
}

export function closeMega() {
  const m = document.getElementById('mega');
  if (!m || m.hidden) return;
  m.hidden = true;
  openId = null;
  document.getElementById('appbar').classList.remove('mega-on');
  document.querySelectorAll('#spaces .sp').forEach((b) => b.setAttribute('aria-expanded', 'false'));
}

export function bindNav() {
  const bar = document.getElementById('appbar');
  const spaces = document.getElementById('spaces');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  spaces.addEventListener('click', (e) => {
    const b = e.target.closest('.sp');
    if (!b) return;
    if (!b.dataset.sp) return closeMega();
    if (openId === b.dataset.sp) closeMega();
    else openMega(b.dataset.sp, e.detail === 0);
  });
  spaces.addEventListener('pointerover', (e) => {
    const b = e.target.closest('.sp');
    if (!b || !fine.matches) return;
    clearTimeout(hoverT);
    if (!b.dataset.sp) return closeMega();
    hoverT = setTimeout(() => openMega(b.dataset.sp), openId ? 0 : 110);
  });
  bar.addEventListener('pointerleave', () => {
    if (!fine.matches) return;
    clearTimeout(hoverT);
    hoverT = setTimeout(closeMega, 220);
  });
  bar.addEventListener('pointerenter', () => clearTimeout(hoverT));
  spaces.addEventListener('pointerout', (e) => {
    if (!e.relatedTarget || !bar.contains(e.relatedTarget)) clearTimeout(hoverT);
  });
  document.getElementById('mega').addEventListener('click', (e) => {
    if (e.target.closest('a')) closeMega();
  });
  document.addEventListener('click', (e) => {
    if (openId && !bar.contains(e.target)) closeMega();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && openId) {
      const b = spaces.querySelector(`[data-sp="${openId}"]`);
      closeMega();
      b?.focus();
    }
  });
  const onScroll = () => bar.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- menu sheet ---------- */

export function drawer(open) {
  const d = document.getElementById('drawer');
  d.hidden = !open;
  document.getElementById('scrim').hidden = !open;
  document.body.classList.toggle('sheet-on', open);
  document.getElementById('btn-menu').setAttribute('aria-expanded', String(open));
  if (!open) return;
  closeMega();
  document.getElementById('dh-t').textContent = en() ? 'Menu' : 'Мени';
  const org = [
    ['#organizacija', X('За организацијата', 'About us')],
    ['#redakcija', X('Импресум', 'Masthead')],
    ['#humanost', X('Хуманост', 'Humanity')],
    ['#poddrska', X('Поддржете нè', 'Support us')],
    ['#kontakt', X('Контакт', 'Contact')],
  ];
  document.getElementById('drawerlist').innerHTML = `
    <button type="button" class="sh-search" data-open-search>${svg('search')}<span>${en() ? 'Search recipes, words…' : 'Пребарај рецепти, зборови…'}</span></button>
    <a class="sh-home${current === 'home' ? ' on' : ''}" href="#home"><span class="itile">${svg('home')}</span><b>${L(HOME.name)}</b></a>
    ${SPACES.map(
      (s) => `<details class="sh-sp"${s.id === current ? ' open' : ''}>
        <summary><span class="itile">${svg(s.icon)}</span><span class="sh-t"><b>${L(s.name)}</b><span>${L(s.d)}</span></span>${svg('chev', 'sh-c')}</summary>
        <div class="sh-links">${s.links.map(([h, , t]) => `<a href="${h}">${L(t)}</a>`).join('')}${
          s.recipes ? REC.map((r) => `<a class="sub" href="#recept-${r.id}">${esc(L(r.t))}</a>`).join('') : ''
        }</div>
      </details>`,
    ).join('')}
    <div class="sh-org">${org.map(([h, t]) => `<a href="${h}">${L(t)}</a>`).join('')}</div>
    <div class="sh-foot">
      <a class="btn sh-give" href="#poddrska">${svg('heart')} ${en() ? 'Support us' : 'Поддржете нè'}</a>
      <div class="sh-soc">
        <a href="https://www.facebook.com/share/1CK4R6xrP3/" target="_blank" rel="noopener" aria-label="Facebook">${svg('fb')}</a>
        <a href="https://www.instagram.com/etnomacedonia" target="_blank" rel="noopener" aria-label="Instagram">${svg('ig')}</a>
      </div>
    </div>`;
  document.getElementById('btn-close').focus();
}
