// About us (#organizacija) and Support us (#poddrska). Every claim here is something the site
// itself shows (counts are computed from the data), and every button leads somewhere that works.
import { INT } from '../data/articles.js';
import { L, lang, sec, t } from '../lib/i18n.js';
import { svg } from '../lib/util.js';
import { crumb } from './layout.js';

const X = (mk, en) => (lang === 'en' ? en : mk);

export function about() {
  const s = sec('organizacija');
  const pub = INT.filter((x) => x.id).length;
  return `<div class="wrap org">
    <div class="phead"><div>${crumb(s)}<h1>${L(s)}</h1>
      <p class="intro">${X(
        'Etno Macedonia е културната и медиумска платформа на непрофитната асоцијација Cultural Bridge to the Homeland Incorporated („Културен мост кон татковината“), регистрирана во Нов Јужен Велс, Австралија.',
        'Etno Macedonia is the cultural and media platform of the not-for-profit association Cultural Bridge to the Homeland Incorporated, registered in New South Wales, Australia.',
      )}</p></div><div></div></div>

    <section class="org-mis" aria-labelledby="org-mis-h">
      <h2 id="org-mis-h">${X('Ги чуваме корените. Го пренесуваме знаењето. Градиме мостови на хуманоста.', 'Preserving heritage. Sharing knowledge. Building bridges of humanity.')}</h2>
      <p class="org-mis-alt" lang="${lang === 'en' ? 'mk' : 'en'}">${X('Preserving heritage. Sharing knowledge. Building bridges of humanity.', 'Ги чуваме корените. Го пренесуваме знаењето. Градиме мостови на хуманоста.')}</p>
      <p class="org-mis-by">${X('Официјална мисија на Cultural Bridge to the Homeland Incorporated', 'Official mission of Cultural Bridge to the Homeland Incorporated')}</p>
      <ul class="org-mis-p">
        <li><a href="#kultura">${X('Култура', 'Culture')}</a></li>
        <li><a href="#recnik">${X('Образование', 'Education')}</a></li>
        <li><a href="#humanost">${X('Хуманост', 'Humanity')}</a></li>
      </ul>
    </section>

    <section class="org-why">
      <h2>${X('Зошто постоиме', 'Why we exist')}</h2>
      <p>${X(
        'Многу македонски семејства во Австралија живеат далеку од дома, а децата растат на англиски. Сакаме јазикот, верата, кујната и обичаите да останат живи во секој дом, на начин што е лесен за родителите и забавен за децата.',
        'Many Macedonian families in Australia live far from home, and their children grow up in English. We want the language, faith, food and customs to stay alive in every home, in a way that is easy for parents and fun for children.',
      )}</p>
    </section>

    <section aria-labelledby="org-what"><div class="shead"><h2 id="org-what">${X('Што ќе најдете тука', 'What you will find here')}</h2><span class="rule"></span></div>
      <div class="org-grid">
        <a class="org-c" href="#lugje"><b>${X('Луѓе и приказни', 'People and stories')}</b><span>${X(`Интервјуа со Македонци во Австралија и светот (објавени: ${pub}).`, `Interviews with Macedonians in Australia and the world (published so far: ${pub}).`)}</span></a>
        <a class="org-c" href="#kultura"><b>${X('Култура и традиција', 'Culture and tradition')}</b><span>${X('Носии, народни инструменти, занаети и ора од сите краеви.', 'Costumes, folk instruments, crafts and dances from every region.')}</span></a>
        <a class="org-c" href="#zivot"><b>${X('Кујна', 'Kitchen')}</b><span>${X('Регионални рецепти на шеф Бобан Билбиловски, на македонски и англиски.', 'Regional recipes by chef Boban Bilbilovski, in Macedonian and English.')}</span></a>
        <a class="org-c" href="#religija"><b>${X('Вера', 'Faith')}</b><span>${X('Црковен календар со пости, молитвеник и сите парохии во Австралија.', 'Church calendar with fasts, a prayer book and every parish in Australia.')}</span></a>
        <a class="org-c" href="#recnik"><b>${X('Речник', 'Dictionary')}</b><span>${X('Македонско-англиски речник со изговор.', 'A Macedonian–English dictionary with pronunciation.')}</span></a>
        <a class="org-c" href="#detsko"><b>${X('Детско катче', "Kids' corner")}</b><span>${X('Четири херои, приказни со пасош, азбука и боенки.', 'Four heroes, stories with a passport, the alphabet and colouring pages.')}</span></a>
      </div></section>


    <section class="org-two">
      <div class="org-box"><h2>${X('Кој стои зад сајтот', 'Who is behind it')}</h2>
        <p>${X('Главен и одговорен уредник е Маја Вукиќевиќ. Рецептите ги пишува шеф Бобан Билбиловски, а за верските содржини соработува отец Игор Младеновски.', 'The editor-in-chief is Maja Vukicevic. Chef Boban Bilbilovski writes the recipes, and Father Igor Mladenovski contributes the faith content.')}</p>
        <a class="lnk" href="#redakcija">${X('Целиот импресум', 'Full masthead')} →</a></div>
      <div class="org-box"><h2>${X('Поддршка', 'Supported by')}</h2>
        <p>${t('support')}</p>
        <a class="lnk" href="https://www.mfa.gov.mk/" target="_blank" rel="noopener">mfa.gov.mk ↗</a></div>
    </section>

    <section class="org-cta"><h2>${X('Бидете дел од ова', 'Be part of it')}</h2>
      <p>${X('Испратете ни приказна, предложете настан или помогнете со вашето време.', 'Send us a story, suggest an event or lend a hand.')}</p>
      <div class="org-btns"><a class="btn" href="#poddrska">${X('Како да помогнете', 'How to help')} ${svg('arr', 'arr')}</a><a class="btn ghost" href="#kontakt">${X('Пишете ни', 'Write to us')}</a></div></section>
    <div style="height:30px"></div></div>`;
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
        <p>${X('Испратете го сајтот на роднини и пријатели, или пријавете се на месечното писмо.', 'Send the site to family and friends, or sign up for the monthly letter.')}</p>
        <div class="way-share"><a class="btn ghost" href="https://wa.me/?text=${encodeURIComponent('Etno Macedonia: ' + location.origin)}" target="_blank" rel="noopener">WhatsApp</a><a class="btn ghost" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(location.origin)}" target="_blank" rel="noopener">Facebook</a><button type="button" class="btn ghost" id="sup-news">${X('Месечно писмо', 'Monthly letter')}</button></div></div>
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
