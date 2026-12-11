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
import { STORY } from '../data/kids.js';
import { ORDER } from '../data/stories.js';
import { UPDATES, UPD_K } from '../data/updates.js';
import { load as storyProgress, minutes, weekly } from './stories.js';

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
    `<a class="tchip ${fast === 'fast' ? 'fast' : ''}" href="#kalendar">${svg('cal')}${en ? 'Today: ' : 'Денес: '}${L(FASTL[fast] || FASTL.free)}</a>`,
  ].join('');
  const quick = [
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
    ['#lugje', 'book', 'c_people', en ? 'People' : 'Луѓе', en ? 'Interviews and life stories' : 'Интервјуа и животни приказни'],
    ['#kultura', 'brush', 'c_costume', en ? 'Culture' : 'Култура', en ? 'Dances, instruments and crafts from every region' : 'Ора, инструменти и занаети од секој крај'],
    ['#zivot', 'pot', 'c_food', en ? 'Kitchen' : 'Кујна', en ? `${REC.length} family recipes, step by step` : `${REC.length} семејни рецепти, чекор по чекор`],
    ['#religija', 'church', 'c_church', en ? 'Faith' : 'Вера', en ? 'Church calendar, prayer book and parishes' : 'Црковен календар, молитвеник и парохии'],
    ['#recnik', 'abc', 'c_kids', en ? 'Learn' : 'Учи', en ? 'Dictionary with sound, kids’ corner and cards' : 'Речник со изговор, детско катче и картички'],
    ['#nastani', 'people', 'dancers', en ? 'Community' : 'Заедница', en ? 'Gatherings in Australia and Macedonia' : 'Собири во Австралија и Македонија'],
  ];
  return `<section class="wrap blk" aria-labelledby="ex-h">
    <div class="shead"><h2 id="ex-h">${en ? 'Explore' : 'Истражи'}</h2><span class="rule"></span></div>
    <div class="xgrid">${sp
      .map(
        ([h, ic, im, t, d]) =>
          `<a class="xt" href="${h}"><div class="xt-ph" style="${bg(im)}">${cr(im)}</div><div class="xt-tx"><span class="itile">${svg(ic)}</span><span class="xt-w"><b>${t}</b><span>${d}</span></span>${svg('chev', 'xt-c')}</div></a>`,
      )
      .join('')}</div>
    <a class="emb-row" href="#ambasada"><span class="itile">${svg('embassy')}</span><span class="emb-tx"><b>${en ? 'Embassy and consulates' : 'Амбасада и конзулати'}</b><span>${en ? 'Canberra, Melbourne, Sydney and Perth: contacts and consular services' : 'Канбера, Мелбурн, Сиднеј и Перт: контакти и конзуларни услуги'}</span></span>${svg('arr', 'arr')}</a>
  </section>`;
}

/** Dated list of what was added lately, so a returning visitor sees at once what is new. */
function newStrip(en) {
  const fmt = (d) => {
    const x = new Date(d + 'T00:00:00Z');
    return `${x.getUTCDate()} ${L(KMON)[x.getUTCMonth()].slice(0, 3).toLowerCase()}.`;
  };
  const ph = (u) =>
    u.img.startsWith('hero-')
      ? `<div class="nw-ph hero-st"><img src="assets/img/${u.img}.webp" alt="" loading="lazy"></div>`
      : `<div class="nw-ph" style="${bg(u.img)}"></div>`;
  return `<section class="wrap blk" aria-labelledby="nw-h">
    <div class="shead"><h2 id="nw-h">${en ? 'New on the site' : 'Ново на сајтот'}</h2><span class="rule"></span></div>
    <div class="nw">${UPDATES.slice(0, 4)
      .map(
        (u) => `<a class="nw-c" href="${u.h}">${ph(u)}<div class="nw-tx"><p class="nw-k"><span>${L(UPD_K[u.k])}</span><time datetime="${u.d}">${fmt(u.d)}</time></p><h3>${L(u.t)}</h3><p>${L(u.s)}</p></div></a>`,
      )
      .join('')}</div></section>`;
}

/** The kids' story corner, with this browser's own stamp count so a child has a reason to come back. */
function storyBand(en) {
  const p = storyProgress(),
    wk = weekly(),
    got = ORDER.filter((id) => p[id] && p[id].stamp).length,
    h = HEROES.find((x) => x.id === wk);
  return `<section class="wrap blk"><div class="sb" style="--kc:${HERO_C[wk]}">
    <div class="sb-fig hero-st"><img src="assets/img/hero-${wk}.webp" alt="${L(h.name)}" loading="lazy"></div>
    <div class="sb-tx"><p class="sl-eye">★ ${en ? 'Story of the week for kids' : 'Приказна на неделата за децата'}</p>
      <h2>${L(STORY[wk].t)}</h2>
      <p>${en ? `A ${minutes(wk)}-minute bedtime story in Macedonian and English. Tap the coloured words to hear them, answer two questions and earn a passport stamp.` : `Приказна за пред спиење од ${minutes(wk)} мин., на македонски и англиски. Допри ги обоените зборови, одговори на две прашања и добиј печат во пасошот.`}</p>
      <div class="sb-row"><a class="btn" href="#prikazna-${wk}">${en ? 'Read it together' : 'Читајте заедно'} ${svg('arr', 'arr')}</a>
        <a class="sb-pass" href="#prikazni" aria-label="${en ? 'Story passport' : 'Пасош на приказни'}">${ORDER.map((id) => `<span class="sb-st${p[id] && p[id].stamp ? ' on' : ''}" style="--kc:${HERO_C[id]}"></span>`).join('')}<b>${got}/${ORDER.length}</b> ${en ? 'stamps' : 'печати'}</a></div>
    </div>
    <div class="sb-heroes" aria-hidden="true">${HEROES.filter((x) => x.id !== wk)
      .map((x) => `<img src="assets/img/hero-${x.id}.webp" alt="" loading="lazy">`)
      .join('')}</div>
  </div></section>`;
}

/** The newest interview large, the next one beside it, then an invitation to suggest the next person. */
function people(en) {
  const pubs = INT.filter((x) => x.id);
  const [f, g] = pubs;
  if (!f) return '';
  const meta = (x) => `${en ? x.dateEn : x.date} · ${en ? 'in Macedonian and English' : 'на македонски и англиски'}`;
  const ask = `<a class="ask" href="#kontakt" data-topic="story"><span class="itile">${svg('mic')}</span><span><b>${en ? 'Who should we talk to next?' : 'Со кого да разговараме следно?'}</b><span>${en ? 'A grandparent who still sings the old songs, a teacher, a priest, a young dancer. Tell us whose story should be heard.' : 'Баба што уште ги пее старите песни, учител, свештеник, млад играорец. Кажете ни чија приказна треба да се слушне.'}</span></span>${svg('arr', 'arr')}</a>`;
  return `<section class="blk wrap" aria-labelledby="pp-h">
    <div class="shead"><h2 id="pp-h">${en ? 'Stories from our community' : 'Приказни од нашата заедница'}</h2><span class="rule"></span><a class="more" href="#lugje">${t('all')} ${svg('arr', 'arr')}</a></div>
    <div class="pp${g ? '' : ' solo'}">
      <a class="pp-main" href="#int-${f.id}"><div class="pp-ph" style="${bg(f.fimg || f.img)}">${cr(f.fimg || f.img)}</div>
        <div class="pp-tx"><span class="badge">${t('interview')}</span><h3>${L(f.t)}</h3><p>${L(f.s)}</p><span class="pp-m">${meta(f)}</span></div></a>
      ${g ? `<a class="pp-main pp-side" href="#int-${g.id}"><div class="pp-ph" style="${bg(g.img)}">${cr(g.img)}</div>
        <div class="pp-tx"><span class="badge">${t('interview')}</span><h3>${L(g.t)}</h3><p>${L(g.s)}</p><span class="pp-m">${meta(g)}</span></div></a>` : ''}
    </div>
    ${ask}</section>`;
}

export function home() {
  const en = lang === 'en';
  return `${todayHead(en)}
  ${widgets(en)}
  ${newStrip(en)}
  ${storyBand(en)}
  ${people(en)}
  ${explore(en)}
`;
}

export function shareBand() {
  return `<div class="share"><div class="ph" style="${bg('share')}">${cr('share')}</div><div><h2>${t('shareT')}</h2><p>${t('shareP')}</p></div><a class="btn ghost" href="#kontakt">${t('contactUs')} ${svg('arr', 'arr')}</a></div>`;
}
