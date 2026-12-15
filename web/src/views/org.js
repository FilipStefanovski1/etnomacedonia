// About us (#organizacija) and Support us (#poddrska). Every claim here is something the site
// itself shows (counts are computed from the data), and every button leads somewhere that works.
import { INT } from '../data/articles.js';
import { cr } from '../data/credits.js';
import { oroPub } from '../data/oros.js';
import { PAR } from '../data/parishes.js';
import { REC } from '../data/recipes.js';
import { zanPub } from '../data/zanaeti.js';
import { L, lang, sec, t } from '../lib/i18n.js';
import { bg, svg } from '../lib/util.js';
import { crumb } from './layout.js';

const X = (mk, en) => (lang === 'en' ? en : mk);

export function about() {
  const s = sec('organizacija');
  const pub = INT.filter((x) => x.id).length;
  const team = sec('redakcija').people || [];
  // Real figures, counted from what the site holds today.
  const figs = [
    [pub, X('интервјуа', 'interviews'), '#lugje'],
    [REC.length, X('семејни рецепти', 'family recipes'), '#zivot'],
    [oroPub().length, X('народни ора', 'folk dances'), '#ora'],
    [zanPub().length, X('традиционални занаети', 'traditional crafts'), '#zanaeti'],
    [PAR.length, X('цркви и манастири во Австралија', 'churches and monasteries in Australia'), '#parohii'],
  ];
  const offer = [
    ['#lugje', 'c_people', X('Луѓе и приказни', 'People and stories'), X('Интервјуа со Македонци во Австралија и светот.', 'Interviews with Macedonians in Australia and the world.')],
    ['#kultura', 'c_costume', X('Култура и традиција', 'Culture and tradition'), X('Носии, инструменти, занаети и ора од сите краеви.', 'Costumes, instruments, crafts and dances from every region.')],
    ['#zivot', 'c_food', X('Кујна', 'Kitchen'), X('Регионални рецепти на шеф Бобан Билбиловски.', 'Regional recipes by chef Boban Bilbilovski.')],
    ['#religija', 'c_church', X('Вера', 'Faith'), X('Црковен календар, молитвеник и парохиите во Австралија.', 'Church calendar, prayer book and the parishes in Australia.')],
    ['#recnik', 'c_dict', X('Речник', 'Dictionary'), X('Македонско-англиски речник со изговор.', 'A Macedonian–English dictionary with pronunciation.')],
    ['#detsko', 'c_kids', X('Детско катче', 'Kids’ Corner'), X('Херои, приказни со пасош, азбука и боенки.', 'Heroes, stories with a passport, the alphabet and colouring pages.')],
  ];
  const pillars = [
    ['#kultura', 'brush', X('Култура', 'Culture'), X('Ги чуваме носиите, ората, занаетите и обичаите од секој крај.', 'We keep the costumes, dances, crafts and customs of every region.')],
    ['#recnik', 'abc', X('Образование', 'Education'), X('Јазикот, азбуката и приказните ги правиме лесни за децата и родителите.', 'We make the language, alphabet and stories easy for children and parents.')],
    ['#humanost', 'heart', X('Хуманост', 'Humanity'), X('Солидарност, волонтерство и добротворни иницијативи на заедницата.', 'Solidarity, volunteering and charitable work in the community.')],
  ];
  // Initials from the first and last name, skipping a title such as Шеф / Отец.
  const ini = (n) => {
    const w = L(n).split(/\s+/).filter((x) => !/^(шеф|отец|chef|father)$/i.test(x));
    return (w[0][0] + w[w.length - 1][0]).toUpperCase();
  };
  return `<div class="ab">
    <section class="ab-hero" style="${bg('youth')}">${cr('youth')}
      <div class="wrap ab-hero-in">${crumb(s)}
        <p class="ab-kick">${X('За нас', 'About us')}</p>
        <h1>${X('Културен мост<br>кон татковината', 'A cultural bridge<br>to the homeland')}</h1>
        <p class="ab-lead">${X(
          'Etno Macedonia е културната и медиумска платформа на непрофитната асоцијација Cultural Bridge to the Homeland Incorporated, регистрирана во Нов Јужен Велс, Австралија.',
          'Etno Macedonia is the cultural and media platform of the not-for-profit association Cultural Bridge to the Homeland Incorporated, registered in New South Wales, Australia.',
        )}</p>
      </div>
    </section>

    <div class="wrap">
      <section class="ab-mis" aria-labelledby="ab-mis-h">
        <div class="ab-orn" aria-hidden="true">${svg('orn')}</div>
        <h2 id="ab-mis-h">${X('Ги чуваме корените. Го пренесуваме знаењето. Градиме мостови на хуманоста.', 'Preserving heritage. Sharing knowledge. Building bridges of humanity.')}</h2>
        <p class="ab-mis-by">${X('Мисија на Cultural Bridge to the Homeland Incorporated', 'Mission of Cultural Bridge to the Homeland Incorporated')}</p>
        <div class="ab-pil">${pillars
          .map(([h, ic, tt, d]) => `<a class="ab-p" href="${h}"><span class="itile">${svg(ic)}</span><b>${tt}</b><span>${d}</span></a>`)
          .join('')}</div>
      </section>

      <section class="ab-why">
        <div class="ab-why-tx">
          <h2>${X('Зошто постоиме', 'Why we exist')}</h2>
          <p class="ab-why-big">${X('Многу македонски семејства во Австралија живеат далеку од дома, а децата растат на англиски.', 'Many Macedonian families in Australia live far from home, and their children grow up in English.')}</p>
          <p>${X(
            'Сакаме јазикот, верата, кујната и обичаите да останат живи во секој дом, на начин што е лесен за родителите и забавен за децата.',
            'We want the language, faith, food and customs to stay alive in every home, in a way that is easy for parents and fun for children.',
          )}</p>
        </div>
        <figure class="ab-why-ph" style="${bg('c_people')}" role="img" aria-label="${X('Заедницата пред македонска црква во Австралија', 'The community outside a Macedonian church in Australia')}">${cr('c_people')}</figure>
      </section>
    </div>

    <section class="ab-figs" aria-label="${X('Етно Македонија во бројки', 'Etno Macedonia in numbers')}">
      <div class="wrap ab-figs-in">${figs
        .filter(([n]) => n)
        .map(([n, lbl, h]) => `<a class="ab-fig" href="${h}"><b>${n}</b><span>${lbl}</span></a>`)
        .join('')}</div>
    </section>

    <div class="wrap">
      <section class="ab-sec" aria-labelledby="ab-off-h">
        <div class="shead"><h2 id="ab-off-h">${X('Што ќе најдете тука', 'What you will find here')}</h2><span class="rule"></span></div>
        <div class="ab-off">${offer
          .map(([h, im, tt, d]) => `<a class="ab-o" href="${h}"><div class="ab-o-ph" style="${bg(im)}">${cr(im)}</div><div class="ab-o-tx"><b>${tt}</b><span>${d}</span></div></a>`)
          .join('')}</div>
      </section>

      <section class="ab-sec" aria-labelledby="ab-team-h">
        <div class="shead"><h2 id="ab-team-h">${X('Тимот', 'The team')}</h2><span class="rule"></span><a class="more" href="#redakcija">${X('Целиот импресум', 'Full masthead')} →</a></div>
        <div class="ab-team">${team
          .map((p) => `<div class="ab-m"><span class="ab-av" aria-hidden="true">${ini(p.n)}</span><div><b>${L(p.n)}</b>${p.r ? `<span>${L(p.r)}</span>` : ''}</div></div>`)
          .join('')}</div>
      </section>

      <section class="ab-two">
        <div class="ab-card">
          <p class="ab-kick">${X('Организација', 'Organisation')}</p>
          <dl class="ab-facts">
            <div><dt>${X('Име', 'Name')}</dt><dd>Cultural Bridge to the Homeland Incorporated</dd></div>
            <div><dt>${X('Вид', 'Type')}</dt><dd>${X('Непрофитна асоцијација', 'Not-for-profit association')}</dd></div>
            <div><dt>${X('Регистрирана', 'Registered')}</dt><dd>${X('Нов Јужен Велс, Австралија', 'New South Wales, Australia')}</dd></div>
          </dl>
        </div>
        <div class="ab-card ab-sup">
          <p class="ab-kick">${X('Поддршка', 'Supported by')}</p>
          <p>${t('support')}</p>
          <a class="lnk" href="https://www.mfa.gov.mk/" target="_blank" rel="noopener">mfa.gov.mk ↗</a>
        </div>
      </section>
    </div>

    <section class="ab-cta">
      <div class="wrap ab-cta-in">
        <h2>${X('Бидете дел од ова', 'Be part of it')}</h2>
        <p>${X('Испратете ни приказна, предложете настан или помогнете со вашето време.', 'Send us a story, suggest an event or lend a hand.')}</p>
        <div class="ab-btns"><a class="btn" href="#poddrska">${X('Како да помогнете', 'How to help')} ${svg('arr', 'arr')}</a><a class="btn ghost" href="#kontakt">${X('Пишете ни', 'Write to us')}</a></div>
      </div>
    </section>
  </div>`;
}

export function support() {
  const s = sec('poddrska');
  const ways = [
    ['story', 'mic', X('Споделете приказна', 'Share a story'), X('Знаете некого чија приказна треба да се слушне? Предложете интервју, рецепт од баба или стара фотографија.', "Know someone whose story should be heard? Suggest an interview, grandma's recipe or an old photograph."), X('Предложи приказна', 'Suggest a story')],
    ['volunteer', 'people', X('Волонтирајте', 'Volunteer'), X('Ни требаат преведувачи, фотографи, луѓе што ќе снимат изговор на зборови и помош на настани.', 'We need translators, photographers, people to record word pronunciations and help at events.'), X('Сакам да помогнам', 'I want to help')],
    ['donate', 'heart', X('Донација или членство', 'Donate or become a member'), X('Онлајн донациите и членството ги подготвуваме. Пишете ни и ќе ви ги испратиме деталите за уплата и членарина.', 'We are setting up online donations and membership. Write to us and we will send you the details for giving and joining.'), X('Побарај детали', 'Ask for details')],
  ];
  return `<div class="wrap org">
    <div class="phead"><div>${crumb(s)}<h1>${L(s)}</h1>
      <p class="intro">${X('Etno Macedonia го прави мала непрофитна асоцијација и луѓе од заедницата. Секоја помош, голема или мала, оди директно во нови содржини за семејствата.', 'Etno Macedonia is made by a small not-for-profit association and people from the community. Every bit of help, big or small, goes straight into new content for families.')}</p></div><div></div></div>
    <div class="ways">${ways
      .map(
        ([k, ic, h, p, b]) =>
          `<div class="way"><span class="itile">${svg(ic)}</span><h2>${h}</h2><p>${p}</p><a class="btn ${k === 'donate' ? '' : 'ghost'}" href="#kontakt" data-topic="${k}">${b} ${svg('arr', 'arr')}</a></div>`,
      )
      .join('')}
      <div class="way"><span class="itile">${svg('swap')}</span><h2>${X('Пренесете понатаму', 'Spread the word')}</h2>
        <p>${X('Испратете го сајтот на роднини и пријатели, или пријавете се на месечното писмо.', 'Send the site to family and friends, or sign up for the monthly newsletter.')}</p>
        <div class="way-share"><a class="btn ghost" href="https://wa.me/?text=${encodeURIComponent('Etno Macedonia: ' + location.origin)}" target="_blank" rel="noopener">WhatsApp</a><a class="btn ghost" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(location.origin)}" target="_blank" rel="noopener">Facebook</a><button type="button" class="btn ghost" id="sup-news">${X('Месечно писмо', 'Monthly newsletter')}</button></div></div>
    </div>
    <div style="height:30px"></div></div>`;
}

/** Contact topics; the Support page links preselect one through data-topic. */
export const TOPICS = {
  story: ['Споделувам приказна', 'Sharing a story'],
  volunteer: ['Волонтирање', 'Volunteering'],
  donate: ['Донации и членство', 'Donations and membership'],
  other: ['Друго', 'Something else'],
};
