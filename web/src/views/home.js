import { HERO, INT } from '../data/articles.js';
import { IMG } from '../data/images.js';
import { L, lang, sec, t } from '../lib/i18n.js';
import { bg, svg } from '../lib/util.js';
import { homeFeastLine } from './calendar.js';
import { wotdLine } from './dictionary.js';
import { homeEventTile } from './events.js';

export function intCard(x, withMeta) {
  const badge = x.type === 'interview' ? t('interview') : t('story');
  // Stories that are announced but not written yet: not a link, and no publish date.
  const soon = !x.id;
  const when = soon
    ? `<span class="soon-tag">${lang === 'en' ? 'Coming soon' : 'Наскоро'}</span>`
    : `${withMeta ? '' : svg('cal')}${lang === 'en' ? x.dateEn : x.date}`;
  const tag = soon ? 'div' : 'a';
  return `<${tag} class="card${soon ? ' is-soon' : ''}"${soon ? '' : ` href="#int-${x.id}"`}><div class="ph" style="${bg(x.img)}"><span class="badge${withMeta ? ' lt' : ''}">${badge}</span></div>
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

export function home() {
  const cats = [
    [
      'kultura',
      'c_costume',
      { mk: 'Приказната зад македонските носии', en: 'The story behind Macedonian costumes' },
    ],
    [
      'lugje',
      'c_people',
      { mk: 'Наши луѓе во Австралија: животни приказни', en: 'Our people in Australia: life stories' },
    ],
    ['zivot', 'c_food', { mk: 'Рецепт на неделата: тавче гравче', en: 'Recipe of the week: tavče gravče' }],
    [
      'religija',
      'c_church',
      {
        mk: 'Манастирите во Македонија',
        en: 'The monasteries of Macedonia',
      },
    ],
    ['recnik', 'c_dict', null],
    ['detsko', 'c_kids', { mk: 'Нови авантури со нашите херои', en: 'New adventures with our heroes' }],
  ];
  return `
  <section class="hero">
    ${HERO.slice(0, 1)
      .map(
        (
          h,
          i,
        ) => `<div class="slide" data-slide="${i}">${h.fit ? `<div class="bg fit"><img src="${IMG[h.img]}" alt=""></div>` : `<div class="bg" style="${bg(h.img)}"></div>`}${h.credit ? `<span class="hcredit">${L(h.credit)}</span>` : ''}
      <div class="wrap"><div class="eyebrow">${t('main')}</div><h1>${L(h.h)}</h1><p class="lead">${L(h.p)}</p>
      <a class="btn" href="${h.href}">${t('more')} ${svg('arr', 'arr')}</a></div></div>`,
      )
      .join('')}
  </section>
  ${radioBar()}
  <section class="blk wrap">
    <div class="shead"><h2>${t('interviews')}</h2><span class="rule"></span><a class="more" href="#lugje">${t('all')} ${svg('arr', 'arr')}</a></div>
    <div class="grid3">${INT.slice(0, 3)
      .map((x) => intCard({ ...x, type: 'interview' }, false))
      .join('')}</div>
  </section>
  <div class="wrap homeorn" aria-hidden="true"><div class="divorn">${svg('orn')}</div></div>
  <section class="blk wrap">
    <div class="shead"><h2>${lang === 'en' ? 'Sections' : 'Рубрики'}</h2><span class="rule"></span></div>
    <div class="grid6">${cats.map(([id, im, p]) => `<a class="cat" href="#${id}"><div class="ph" style="${bg(im)}"></div><div class="tx"><h3>${L(sec(id))} ${svg('arr')}</h3><p${p ? '' : ' class="wotd"'}>${p ? L(p) : wotdLine()}</p></div></a>`).join('')}</div>
  </section>
  <div class="wrap shead" style="margin:60px auto 24px"><h2>${lang === 'en' ? 'Current' : 'Тековно'}</h2><span class="rule"></span></div>
  <div class="wrap strip" style="padding-top:0">
    <a class="tile" href="#kalendar">${svg('cal')}<div class="tx"><h3>${lang === 'en' ? 'Church calendar' : 'Црковен календар'}</h3><p>${homeFeastLine()}</p></div><img src="${IMG.saint}" alt=""></a>
    ${homeEventTile()}
    <a class="tile" href="#ambasada">${svg('embassy')}<div class="tx"><h3>${lang === 'en' ? 'Embassy and consulates' : 'Амбасада и конзулати'}</h3><p>${lang === 'en' ? 'Canberra, Melbourne, Sydney and Perth: contacts and consular services' : 'Канбера, Мелбурн, Сиднеј и Перт: контакти и конзуларни услуги'}</p></div>${svg('arr', 'arr')}</a>
  </div>`;
}

export function shareBand() {
  return `<div class="share"><div class="ph" style="${bg('share')}"></div><div><h2>${t('shareT')}</h2><p>${t('shareP')}</p></div><a class="btn ghost" href="#kontakt">${t('contactUs')} ${svg('arr', 'arr')}</a></div>`;
}
