// Humanity (#humanost): "Bridge of Humanity", the charitable initiative of Cultural Bridge to the
// Homeland Incorporated. Donations stay closed until registrations are confirmed (HUM_DONATE), and
// the campaign list renders only once there is a campaign in it.
import { L, lang, sec } from '../lib/i18n.js';
import { svg } from '../lib/util.js';
import { crumb, shareRow } from './layout.js';

const X = (mk, en) => (lang === 'en' ? en : mk);

/** Flip to true only once donations are legally open; it adds the donate button. */
const HUM_DONATE = false;

const HUM_AREAS = [
  {
    t: { mk: 'Деца и образование', en: 'Children and Education' },
    d: {
      mk: 'Поддршка на образовни можности, пристап до културни и едукативни ресурси и иницијативи за деца од ранливи категории.',
      en: 'Supporting educational opportunities, access to cultural and learning resources, and initiatives for children in vulnerable circumstances.',
    },
  },
  {
    t: { mk: 'Грижа и достоинство', en: 'Care and Dignity' },
    d: {
      mk: 'Иницијативи за повозрасните лица, социјалната вклученост и намалувањето на осаменоста.',
      en: 'Initiatives for older people, social inclusion and reducing loneliness.',
    },
  },
  {
    t: { mk: 'Хуманитарна солидарност', en: 'Humanitarian Solidarity' },
    d: {
      mk: 'Планирани активности за поддршка на лица и семејства во тешки животни околности, преку соработка со проверени институции и хуманитарни организации.',
      en: 'Planned activities to support individuals and families facing hardship, in cooperation with verified institutions and humanitarian organisations.',
    },
  },
  {
    t: { mk: 'Култура за сите', en: 'Culture for Everyone' },
    d: {
      mk: 'Бесплатен пристап до културни, јазични и образовни содржини, со посебен акцент на младите генерации.',
      en: 'Free access to cultural, language and educational content, with a special focus on younger generations.',
    },
  },
  {
    t: { mk: 'Волонтерство', en: 'Volunteering' },
    d: {
      mk: 'Можности за вклучување на поединци кои сакаат да придонесат со своето време, знаење, професионални способности и креативност.',
      en: 'Opportunities for people who wish to contribute their time, knowledge, professional skills and creativity.',
    },
  },
  {
    t: { mk: 'Мост кон татковината', en: 'A Bridge to the Homeland' },
    d: {
      mk: 'Партнерства и иницијативи кои ја поврзуваат македонската дијаспора со проверени хуманитарни и општествено корисни проекти во Македонија.',
      en: 'Partnerships and initiatives connecting the Macedonian diaspora with verified humanitarian and socially beneficial projects in Macedonia.',
    },
  },
];

/* Future campaigns: { id, t:{mk,en}, goal:{mk,en}, from, to, status: 'planned'|'active'|'done', report: url }.
   The list is hidden while this is empty. */
const HUM_CAMPAIGNS = [];

const STATUS = {
  planned: ['Планирана', 'Planned'],
  active: ['Активна', 'Active'],
  done: ['Завршена', 'Completed'],
};

function campaigns() {
  if (!HUM_CAMPAIGNS.length) return '';
  return `<section class="hm-camp" aria-labelledby="hm-camp-h"><h2 id="hm-camp-h">${X('Кампањи', 'Campaigns')}</h2>
    <dl class="defs">${HUM_CAMPAIGNS.map(
      (c) => `<div><dt>${L(c.t)}</dt><dd>${c.goal ? L(c.goal) : ''}${
        c.from || c.to ? `<span class="hm-when">${[c.from, c.to].filter(Boolean).join(' / ')}${c.status ? ` · ${X(...STATUS[c.status])}` : ''}</span>` : ''
      }${c.report ? ` <a class="lnk" href="${c.report}" target="_blank" rel="noopener">${X('Извештај', 'Report')} ↗</a>` : ''}</dd></div>`,
    ).join('')}</dl></section>`;
}

export function humanost() {
  const s = sec('humanost');
  const title = L(s);
  return `<div class="wrap hm">
    <div class="phead"><div>${crumb(s)}<h1>${title}</h1>
      <p class="intro">${L(s.d)}</p></div><div></div></div>

    <section class="hm-mis" aria-labelledby="hm-mis-h">
      <div><h2 id="hm-mis-h">${X('Нашата мисија', 'Our mission')}</h2>
        <p class="hm-q">${X('Од Австралија до Македонија, градиме мостови кои не познаваат географски граници.', 'From Australia to Macedonia, we build bridges beyond geographical borders.')}</p></div>
      <div class="hm-txt">${X(
        `<p>Веруваме дека вистинската вредност на една заедница не се мери само преку зачувувањето на нејзината култура и традиција, туку и преку нејзината способност да покаже човечност, солидарност и грижа за другите.</p>
        <p>„Мост на хуманоста“ е создаден со цел да ги поврзе луѓето со можностите да направат позитивна промена.</p>
        <p>Нашата мисија е да придонесуваме кон создавање похумано, поинклузивно и посолидарно општество, преку образование, култура, волонтерство и поддршка на луѓето кои се соочуваат со тешки животни околности.</p>
        <p>Од Австралија до Македонија, градиме мостови кои не познаваат географски граници, со почитување на достоинството на секој човек, без оглед на неговата национална, верска, културна или социјална припадност.</p>`,
        `<p>We believe that the true value of a community is reflected not only in the preservation of its culture and traditions, but also in its capacity to demonstrate compassion, solidarity and care for others.</p>
        <p>Bridge of Humanity is an initiative dedicated to connecting people with opportunities to make a positive difference.</p>
        <p>Our mission is to contribute to a more compassionate, inclusive and supportive society through education, culture, volunteering and support for people experiencing hardship.</p>
        <p>From Australia to Macedonia, we aim to build bridges beyond geographical borders, respecting the dignity of every individual, regardless of their nationality, religion, cultural background or social circumstances.</p>`,
      )}</div>
    </section>

    <section class="hm-areas" aria-labelledby="hm-areas-h">
      <h2 id="hm-areas-h">${X('Нашите области на дејствување', 'Our areas of work')}</h2>
      <dl class="defs">${HUM_AREAS.map((a) => `<div><dt>${L(a.t)}</dt><dd>${L(a.d)}</dd></div>`).join('')}</dl>
    </section>

    <section class="hm-help" aria-labelledby="hm-help-h">
      <h2 id="hm-help-h">${X('Како да помогнете', 'How to help')}</h2>
      <p>${X('Сакате да волонтирате или да станете партнер? Пишете ни.', 'Would you like to volunteer or become a partner? Write to us.')}</p>
      ${
        HUM_DONATE
          ? ''
          : `<p class="hm-fine">${X(
              'Донациите сè уште не се отворени. Ќе ги отвориме дури откако ќе бидат потврдени сите потребни регистрации и законски услови.',
              'Donations are not open yet. We will open them only once all required registrations and legal conditions have been confirmed.',
            )}</p>`
      }
      <div class="hm-btns">
        <a class="btn" href="#kontakt" data-topic="volunteer">${X('Волонтирај', 'Volunteer')} ${svg('arr', 'arr')}</a>
        <a class="btn ghost" href="#kontakt" data-topic="other">${X('Стани партнер', 'Become a partner')}</a>
        ${HUM_DONATE ? `<a class="btn ghost" href="#kontakt" data-topic="donate">${X('Донирај', 'Donate')}</a>` : ''}
      </div>
    </section>

    <section class="hm-tr" aria-labelledby="hm-tr-h">
      <h2 id="hm-tr-h">${X('Транспарентност и отчетност', 'Transparency and accountability')}</h2>
      <p>${X('Секоја идна хуманитарна кампања ќе има:', 'Every future humanitarian campaign will:')}</p>
      <ul>
        <li>${X('јасно дефинирана цел, проверени корисници, временска рамка и финансиска евиденција', 'have a clearly defined goal, verified beneficiaries, a timeframe and financial records')}</li>
        <li>${X('јавен извештај за собраните средства, нивната намена и постигнатите резултати', 'be followed by a public report on the funds raised, how they were used and what was achieved')}</li>
        <li>${X(
          'почитување на приватноста, достоинството и безбедноста на корисниците на помошта: без лични податоци, медицинска документација или фотографии од ранливи лица без соодветна согласност',
          'respect the privacy, dignity and safety of the people receiving help: no personal details, medical records or photos of vulnerable people are published without proper consent',
        )}</li>
      </ul>
    </section>

    ${campaigns()}

    <p class="hm-sig"><b>${X('Мост на хуманоста', 'Bridge of Humanity')}</b>
      <i>${X('Културата нè поврзува. Хуманоста нè обединува.', 'Culture connects us. Humanity unites us.')}</i>
      ${X('Иницијатива на', 'An initiative of')} Cultural Bridge to the Homeland Incorporated, ${X('непрофитно здружение · Сиднеј, Австралија', 'not-for-profit association · Sydney, Australia')}</p>

    ${shareRow('humanost', title)}
  </div>`;
}
