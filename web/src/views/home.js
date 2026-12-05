import { INT } from '../data/articles.js';
import { FASTL, KMON } from '../data/church.js';
import { cr } from '../data/credits.js';
import { WOTDG } from '../data/dictionary.js';
import { IMG } from '../data/images.js';
import { HEROES } from '../data/kids.js';
import { REC } from '../data/recipes.js';
import { L, lang, t } from '../lib/i18n.js';
import { bg, esc, svg } from '../lib/util.js';
import { DAY, dayRows, fastOf, homeFeastLine, shortFeast, todayUTC } from './calendar.js';
import { wotd } from './dictionary.js';
import { evMon, evNext, evT, LS } from './events.js';
import { sayBtn } from './flashcards.js';
import { HERO_C } from './kids.js';

export function intCard(x, withMeta) {
  const badge = x.type === 'interview' ? t('interview') : t('story');
  // Stories that are announced but not written yet: not a link, and no publish date.
  const soon = !x.id;
  const when = soon
    ? `<span class="soon-tag">${lang === 'en' ? 'Coming soon' : 'Наскоро'}</span>`
    : `${withMeta ? '' : svg('cal')}${lang === 'en' ? x.dateEn : x.date}`;
  const tag = soon ? 'div' : 'a';
  return `<${tag} class="card${soon ? ' is-soon' : ''}"${soon ? '' : ` href="#int-${x.id}"`}><div class="ph" style="${bg(x.img)}"><span class="badge${withMeta ? ' lt' : ''}">${badge}</span>${cr(x.img)}</div>
   <div class="tx"><h3>${L(x.t)}</h3>${withMeta ? `<div class="meta"><span>${svg('pin')}${t(x.loc)}</span><span>${when}</span></div>` : `<div class="sub">${L(x.s)}</div><div class="meta" style="margin-top:6px"><span>${when}</span></div>`}${soon ? '' : `<span class="go">${svg('arr')}</span>`}</div></${tag}>`;
}

export function radioBar() {
  const bars = Array.from({ length: 40 }, (_, i) => {
    const h = 8 + Math.round(Math.abs(Math.sin(i * 1.7) * 22) + (i % 5) * 2);
    return `<i style="--h:${Math.min(h, 32)}px;--d:${(i % 7) * -0.13}s"></i>`;
  }).join('');
  return `<div class="wrap radio"><div class="bar" id="radio">
    <div class="ttl">${svg('phones')}<span>${t('radio')}</span></div>
    <div class="links"><a href="#radio">${t('r1')}</a><a href="#radio">${t('r2')}</a><a href="#radio">${t('r3')}</a></div>
    <span class="play soon" aria-hidden="true">${svg('play')}</span>
    <div class="wave soon" aria-hidden="true">${bars}</div>
    <a class="live" href="#radio">${t('radioSoon')} ${svg('arr', 'arr')}</a>
  </div></div>`;
}

/* ---------- home: a daily dashboard ---------- */

const DOW = {
  mk: ['Недела', 'Понеделник', 'Вторник', 'Среда', 'Четврток', 'Петок', 'Сабота'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
};

function greeting(en) {
  const h = new Date().getHours();
  if (h < 11) return en ? 'Good morning' : 'Добро утро';
  if (h < 18) return en ? 'Good afternoon' : 'Добар ден';
  return en ? 'Good evening' : 'Добра вечер';
}

const monthName = (m) => L(KMON)[m].toLowerCase();

function todayHead(en) {
  const td = todayUTC(),
    d = new Date(td),
    jul = new Date(td - 13 * DAY),
    { fs } = dayRows(td),
    main = fs.find((f) => f.lvl === 'great' || f.lvl === 'red') || fs.find((f) => f.lvl === 'saint' || f.lvl === 'zad'),
    fast = fastOf(td);
  const date = `${DOW[en ? 'en' : 'mk'][d.getUTCDay()]}, ${d.getUTCDate()} ${monthName(d.getUTCMonth())} ${d.getUTCFullYear()}`;
  const church = `${en ? 'Church calendar' : 'Црковен календар'}: ${jul.getUTCDate()} ${monthName(jul.getUTCMonth())}`;
  const chips = [
    main ? `<a class="tchip feast" href="#kalendar">${svg('church')}${esc(shortFeast(L(main)))}</a>` : '',
    `<a class="tchip ${fast === 'fast' ? 'fast' : ''}" href="#kalendar">${svg('cal')}${L(FASTL[fast] || FASTL.free)}</a>`,
  ].join('');
  const quick = [
    ['#kalendar', 'cal', en ? 'Calendar' : 'Календар'],
    ['#recnik', 'abc', en ? 'Dictionary' : 'Речник'],
    ['#zivot', 'pot', en ? 'Recipes' : 'Рецепти'],
    ['#nastani', 'people', en ? 'Events' : 'Настани'],
    ['#detsko', 'heart', en ? "Kids' corner" : 'Детско катче'],
  ];
  return `<section class="today-head"><div class="wrap th-in">
    <div class="th-tx">
      <p class="th-date">${date}<span>${church}</span></p>
      <h1 class="th-h">${greeting(en)}</h1>
      <p class="th-lead">${en ? 'Culture, people and stories of Macedonians in Australia and around the world, close to home every day.' : 'Култура, луѓе и приказни на Македонците во Австралија и светот, секој ден блиску до дома.'}</p>
      <div class="th-chips">${chips}</div>
      <button type="button" class="th-search" data-open-search>${svg('search')}<span>${en ? 'What are you looking for? A recipe, a word, a feast…' : 'Што барате? Рецепт, збор, празник…'}</span><kbd>/</kbd></button>
      <nav class="th-quick" aria-label="${en ? 'Quick links' : 'Брзи врски'}">${quick.map(([h, i, l]) => `<a href="${h}">${svg(i)}<span>${l}</span></a>`).join('')}</nav>
    </div>
    <figure class="th-ph"><img src="${IMG.h_kaneo_full}" alt="${en ? 'The church of St John at Kaneo above Lake Ohrid' : 'Црквата Св. Јован Канео над Охридското Езеро'}" fetchpriority="high"><figcaption>${en ? 'St John at Kaneo, Ohrid' : 'Св. Јован Канео, Охрид'}<span>${en ? 'Photo: kallerna, CC BY-SA 4.0' : 'Фото: Калерна, CC BY-SA 4.0'}</span></figcaption></figure>
  </div></section>`;
}

function widgets(en) {
  const w = wotd(),
    g = WOTDG[w];
  const r = REC.find((x) => x.id === 'tavche-gravche') || REC[0];
  const ev = evNext();
  const evCard = ev
    ? (() => {
        const t = evT(ev);
        return `<a class="wg wg-ev" href="#nastani"><div class="wg-top"><span class="wg-k">${svg('people')}${en ? 'Next event' : 'Следен настан'}</span></div>
          <div class="ev-row"><span class="ev-date"><b>${new Date(t).getUTCDate()}</b><i>${evMon(t, 1)}</i></span><p class="wg-t">${esc(LS(ev.t))}</p></div>
          <p class="wg-s">${esc(LS(ev.city))}</p><span class="wg-go">${en ? 'All events' : 'Сите настани'} ${svg('arr')}</span></a>`;
      })()
    : `<a class="wg wg-ev" href="#nastani"><div class="wg-top"><span class="wg-k">${svg('people')}${en ? 'Events' : 'Настани'}</span></div>
        <p class="wg-t">${en ? 'Know of a dance, dinner or church fête?' : 'Знаете забава, вечера или црковен собир?'}</p>
        <p class="wg-s">${en ? 'Suggest it and we will add it to the calendar for the whole community.' : 'Предложете го и ќе го додадеме во календарот за целата заедница.'}</p>
        <span class="wg-go">${en ? 'Suggest an event' : 'Предложи настан'} ${svg('arr')}</span></a>`;
  return `<section class="wrap blk dash" aria-labelledby="dash-h">
    <div class="shead"><h2 id="dash-h">${en ? 'Today for you' : 'Денес за вас'}</h2><span class="rule"></span></div>
    <div class="wgrid">
      <a class="wg wg-feast" href="#kalendar"><div class="wg-ic" style="${bg('saint')}" role="img" aria-label="${en ? 'Icon of St Clement of Ohrid' : 'Икона на Св. Климент Охридски'}"></div>
        <div><span class="wg-k">${svg('church')}${en ? 'Church calendar' : 'Црковен календар'}</span><p class="wg-t">${homeFeastLine()}</p><span class="wg-go">${en ? 'Open the calendar' : 'Отвори го календарот'} ${svg('arr')}</span></div></a>
      <div class="wg wg-word"><div class="wg-top"><span class="wg-k">${svg('abc')}${en ? 'Word of the day' : 'Збор на денот'}</span></div>
        <p class="ww" lang="mk">${esc(w)}</p><p class="wg-s">${esc(g[0])}</p>
        <div class="ww-act">${sayBtn(w)}</div>
        <a class="wg-go" href="#recnik">${en ? 'Open the dictionary' : 'Отвори го речникот'} ${svg('arr')}</a></div>
      <a class="wg wg-rec" href="#recept-${r.id}"><div class="wg-ph" style="${bg('c_food')}">${cr('c_food')}</div>
        <div class="wg-body"><span class="wg-k">${svg('pot')}${en ? 'Recipe of the week' : 'Рецепт на неделата'}</span><p class="wg-t">${esc(L(r.t))}</p><p class="wg-s">${esc(L(r.region))}</p></div></a>
      ${evCard}
    </div></section>`;
}

function explore(en) {
  const sp = [
    ['#lugje', 'book', 'c_people', en ? 'Stories' : 'Приказни', en ? 'Interviews, life stories, culture and tradition' : 'Интервјуа, животни приказни, култура и традиција'],
    ['#zivot', 'pot', 'c_food', en ? 'Kitchen' : 'Кујна', en ? `${REC.length} family recipes, step by step` : `${REC.length} семејни рецепти, чекор по чекор`],
    ['#religija', 'church', 'c_church', en ? 'Faith' : 'Вера', en ? 'Church calendar, prayer book and parishes' : 'Црковен календар, молитвеник и парохии'],
    ['#recnik', 'abc', 'c_kids', en ? 'Learn' : 'Учи', en ? 'Dictionary with sound, kids’ corner and cards' : 'Речник со изговор, детско катче и картички'],
    ['#nastani', 'people', 'dancers', en ? 'Community' : 'Заедница', en ? 'Events, embassy and consulates, radio' : 'Настани, амбасада и конзулати, радио'],
  ];
  return `<section class="wrap blk" aria-labelledby="ex-h">
    <div class="shead"><h2 id="ex-h">${en ? 'Explore' : 'Истражи'}</h2><span class="rule"></span></div>
    <div class="xgrid">${sp
      .map(
        ([h, ic, im, t, d]) =>
          `<a class="xt" href="${h}"><div class="xt-ph" style="${bg(im)}">${cr(im)}</div><div class="xt-tx"><span class="itile">${svg(ic)}</span><span class="xt-w"><b>${t}</b><span>${d}</span></span>${svg('chev', 'xt-c')}</div></a>`,
      )
      .join('')}</div></section>`;
}

function kidsBand(en) {
  return `<section class="wrap blk"><a class="kband" href="#detsko">
    <div class="kb-tx"><h2>${en ? 'For the little ones' : 'За најмалите'}</h2>
      <p>${en ? 'Four heroes from Australia teach Macedonian words, the alphabet and stories to read together.' : 'Четири херои од Австралија учат македонски зборови, азбука и приказни за читање заедно.'}</p>
      <span class="kb-go">${en ? "Open the kids' corner" : 'Отвори го детското катче'} ${svg('arr')}</span></div>
    <div class="kb-heroes">${HEROES.map((h) => `<span class="kb-h" style="--kc:${HERO_C[h.id]}"><span class="kb-av" style="${bg(h.img)}"></span><b>${L(h.name)}</b></span>`).join('')}</div>
  </a></section>`;
}

export function home() {
  const en = lang === 'en';
  return `${todayHead(en)}
  ${widgets(en)}
  ${explore(en)}
  <section class="blk wrap">
    <div class="shead"><h2>${en ? 'Stories from our community' : 'Приказни од нашата заедница'}</h2><span class="rule"></span><a class="more" href="#lugje">${t('all')} ${svg('arr', 'arr')}</a></div>
    <div class="grid3">${INT.slice(0, 3)
      .map((x) => intCard({ ...x, type: 'interview' }, false))
      .join('')}</div>
  </section>
  ${kidsBand(en)}
`;
}

export function shareBand() {
  return `<div class="share"><div class="ph" style="${bg('share')}">${cr('share')}</div><div><h2>${t('shareT')}</h2><p>${t('shareP')}</p></div><a class="btn ghost" href="#kontakt">${t('contactUs')} ${svg('arr', 'arr')}</a></div>`;
}
