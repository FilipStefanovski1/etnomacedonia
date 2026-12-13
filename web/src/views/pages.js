import { MORE } from './more.js';
import { cr, creditsBlock } from '../data/credits.js';
import { SUB, SUBPAGES, SUBSRC } from '../data/culture.js';
import { PAR } from '../data/parishes.js';
import { PRAYERS } from '../data/prayers.js';
import { L, lang, sec, t } from '../lib/i18n.js';
import { bg, svg } from '../lib/util.js';
import { radioBar, shareBand } from './home.js';
import { crumb, shareRow } from './layout.js';
import { relMosaic } from './people.js';
import { TOPICS } from './org.js';
import { st } from '../state.js';

export function generic(s) {
  let body = '';
  if (s.people)
    body = `<div class="topics">${s.people.map((x) => `<div class="topic"><h3>${L(x.n)}</h3>${x.r ? `<p>${L(x.r)}</p>` : ''}</div>`).join('')}</div>`;
  else if (s.topics)
    body = `<div class="topics">${L(s.topics)
      .map((x, i) =>
        s.id === 'religija' && i === 0
          ? `<a class="topic" href="#kalendar"><h3>${x}</h3><p>2026 · 2027 ${svg('arr', 'arr')}</p></a>`
          : s.id === 'religija' && i === 4
            ? `<a class="topic" href="#parohii"><h3>${x}</h3><p>${PAR.length} ${lang === 'en' ? 'churches and monasteries' : 'цркви и манастири'} ${svg('arr', 'arr')}</p></a>`
            : s.id === 'religija' && i === 1
              ? `<a class="topic" href="#molitvenik"><h3>${x}</h3><p>${lang === 'en' ? 'Our Father and other prayers' : 'Оче наш и други молитви'} ${svg('arr', 'arr')}</p></a>`
              : s.id === 'kultura' && SUB[i]
                ? `<a class="topic" href="#${SUB[i].id}"><h3>${x}</h3><p>${L(SUB[i].hint)} ${svg('arr', 'arr')}</p></a>`
                : '',
      )
      .join('')}</div>`;
  else body = `<div class="empty" style="margin-bottom:34px">${t('soon')}</div>`;
  if (s.id === 'religija')
    body =
      relMosaic() +
      `<section class="ochenash"><div class="on-in"><div class="divorn" aria-hidden="true">${svg('orn')}</div><h2>${L(PRAYERS[0].t)}</h2><p class="on-t" lang="mk">${PRAYERS[0].mk}</p>${lang === 'en' ? `<p class="on-en">${PRAYERS[0].en}</p>` : ''}<a class="lnk" href="#molitvenik">${lang === 'en' ? 'Open the prayer book' : 'Отвори го молитвеникот'} →</a></div></section><div class="dyk" style="margin:22px 0 22px"><h2>${lang === 'en' ? 'The Archbishopric of Ohrid' : 'Охридска архиепископија'}</h2><p style="margin:6px 0 0">${lang === 'en' ? 'The Archbishopric of Ohrid was established in 1019.' : 'Охридската архиепископија е формирана во 1019 година.'}</p></div>` +
      body;
  if (s.id === 'religija') body = body.replace(/<div class="topics">[\s\S]*$/, '');
  if (s.id === 'radio')
    body = radioBar().replace('wrap radio', 'radio') + `<div style="height:22px"></div>` + body;
  const hero = s.img
    ? `<div class="feature" style="${bg(s.img)};min-height:180px;background-position:center">${cr(s.img)}</div>`
    : `<div></div>`;
  return `<div class="wrap"><div class="phead"><div>${crumb(s)}<h1>${L(s)}</h1><p class="intro">${L(s.d)}</p></div>${hero}</div>
    ${body}${s.id === 'redakcija' ? creditsBlock() : ''}${s.id === 'poddrska' ? '' : shareBand()}</div>`;
}

export function contact() {
  const s = sec('kontakt');
  return `<div class="wrap"><div class="phead"><div>${crumb(s)}<h1>${L(s)}</h1><p class="intro">${L(s.d)}</p></div><div></div></div>
   <div class="contact">
    <form class="form cform" id="cform" novalidate>
      <fieldset class="ctopic"><legend>${lang === 'en' ? 'What is it about?' : 'За што станува збор?'}</legend>${Object.entries(TOPICS)
        .map(([k, v]) => `<label><input type="radio" name="topic" value="${k}"${(st.cTopic || 'other') === k ? ' checked' : ''}><span>${lang === 'en' ? v[1] : v[0]}</span></label>`)
        .join('')}</fieldset>
      <div class="crow"><input name="first" required maxlength="80" autocomplete="given-name" placeholder="${lang === 'en' ? 'First name' : 'Име'} *" aria-label="${lang === 'en' ? 'First name' : 'Име'}">
      <input name="last" required maxlength="80" autocomplete="family-name" placeholder="${lang === 'en' ? 'Last name' : 'Презиме'} *" aria-label="${lang === 'en' ? 'Last name' : 'Презиме'}"></div>
      <input name="email" type="email" required maxlength="190" autocomplete="email" placeholder="${lang === 'en' ? 'Email' : 'Е-пошта'} *" aria-label="${lang === 'en' ? 'Email' : 'Е-пошта'}">
      <textarea name="msg" rows="6" required maxlength="3000" placeholder="${lang === 'en' ? 'Message' : 'Порака'}" aria-label="${lang === 'en' ? 'Message' : 'Порака'}"></textarea>
      <input name="hp" tabindex="-1" autocomplete="off" aria-hidden="true" class="hp">
      <button class="btn" type="submit" style="justify-self:start">${t('send')} ${svg('arr', 'arr')}</button>
    </form>
    <aside class="cinfo">
      <div class="feature" style="${bg('share')};min-height:220px;background-position:center"></div>
      <dl>
        <div><dt>${lang === 'en' ? 'Email' : 'Е-пошта'}</dt><dd><a href="mailto:etnomacedonia@gmail.com">etnomacedonia@gmail.com</a></dd></div>
        <div><dt>${lang === 'en' ? 'Organisation' : 'Организација'}</dt><dd>Cultural Bridge to the Homeland Incorporated</dd></div>
        <div><dt>${lang === 'en' ? 'Based in' : 'Седиште'}</dt><dd>${lang === 'en' ? 'New South Wales, Australia' : 'Нов Јужен Велс, Австралија'}</dd></div>
      </dl>
    </aside>
   </div></div>`;
}

/** A culture page; pages from views/extra.js (loaded on demand) pass their entry in as `page`. */
export function subpage(id, page) {
  const p = page || MORE[id] || SUBPAGES[id],
    s = sec(p.parent || 'kultura'),
    name = L(p.t);
  return `<div class="wrap"><div class="phead"><div>
    <div class="crumb"><a href="#home">${t('home')}</a> / <a href="#${p.parent || 'kultura'}">${L(s)}</a> / ${name}</div>
    <h1>${name}</h1><p class="intro">${L(p.intro)}</p></div>
    <div></div></div>
    ${p.body()}
    ${p.src ? p.src() : SUBSRC[id] ? SUBSRC[id]() : ''}
    ${shareRow(id, name)}
    ${shareBand()}</div>`;
}
