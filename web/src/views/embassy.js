import { MIS } from '../data/embassy.js';
import { L, lang, sec, t } from '../lib/i18n.js';
import { svg } from '../lib/util.js';
import { lk, srcLine } from './layout.js';

export function ambasada() {
  const s = sec('ambasada'),
    tel = (n) => `<a href="tel:${n.replace(/[^\d+]/g, '')}">${n}</a>`;
  const card = (
    m,
  ) => `<article class="mis ${m.k}"><p class="ksl">${L(m.t)}</p><h2>${L(m.city)}</h2><p class="mis-h">${L(m.head)}</p>
    <dl><div><dt>${svg('pin')}</dt><dd>${m.addr}${m.post ? `<br><span class="muted">${lang === 'en' ? 'Postal' : 'Поштенска'}: ${m.post}</span>` : ''}</dd></div>
    <div><dt>${svg('tel')}</dt><dd>${m.ph.map(tel).join(' · ')}</dd></div>
    <div><dt>${svg('clock')}</dt><dd>${L(m.hrs)}</dd></div>
    <div><dt>${svg('people')}</dt><dd>${L(m.area)}</dd></div></dl>
    <div class="eva"><a class="evbtn" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(m.addr)}" target="_blank" rel="noopener">${svg('pin')}${lang === 'en' ? 'Map' : 'Мапа'}</a>${m.web ? `<a class="evbtn more" href="${m.web}" target="_blank" rel="noopener">${lang === 'en' ? 'Official website' : 'Официјална страница'} ${svg('arr', 'arr')}</a>` : ''}</div></article>`;
  return `<div class="wrap"><div class="crumb" style="margin-top:24px"><a href="#home">${t('home')}</a> / ${L(s)}</div>
    <h1 style="font-size:clamp(32px,4.2vw,46px)">${lang === 'en' ? 'Embassy and consulates' : 'Амбасада и конзулати'}</h1>
    <p class="intro" style="max-width:68ch">${lang === 'en' ? 'Diplomatic and consular missions of the Republic of North Macedonia in Australia. There is no separate mission in New Zealand; the Embassy in Canberra is responsible.' : 'Дипломатски и конзуларни претставништва на Република Северна Македонија во Австралија. Во Нов Зеланд нема посебно претставништво; надлежна е Амбасадата во Канбера.'}</p>
    <div class="divorn">${svg('orn')}</div>
    <div class="misg">${MIS.map(card).join('')}</div>
    <div class="dyk"><h2>${lang === 'en' ? 'Consular services' : 'Конзуларни услуги'}</h2><p style="margin:6px 0 0">${lang === 'en' ? 'For passports, certificates, document certification and other consular matters, contact the Embassy or the Consulate-General in advance and check the required documents on the official website. Honorary consuls work by appointment.' : 'За пасоши, изводи, заверки на документи и други конзуларни работи, претходно контактирајте ја Амбасадата или Генералниот конзулат и проверете кои документи се потребни на официјалната страница. Почесните конзули работат со претходен договор.'}</p></div>
    <div class="dyk"><h2>${lang === 'en' ? 'Announcements' : 'Соопштенија'}</h2><p style="margin:6px 0 0">${lang === 'en' ? 'Official announcements are published by the Ministry of Foreign Affairs. We share the most important ones here.' : 'Официјалните соопштенија ги објавува Министерството за надворешни работи. Најважните ќе ги пренесуваме и тука.'} ${lk(MIS[0].web, lang === 'en' ? 'Ministry website' : 'Страница на Министерството')}</p></div>
    ${srcLine([lk('https://protocol.dfat.gov.au/Public/Missions/70', 'DFAT: Protocol Guidelines'), lk('https://protocol.dfat.gov.au/Public/ConsulatesInAustralia', 'DFAT: Consulates in Australia'), lk('https://www.mfat.govt.nz/en/countries-and-regions/europe/north-macedonia/embassy-of-the-republic-of-north-macedonia', 'MFAT New Zealand')])}
    <p class="muted" style="font-size:13.5px;margin:6px 0 36px">${lang === 'en' ? 'Last checked: November 2026.' : 'Последна проверка: ноември 2026.'}</p></div>`;
}
