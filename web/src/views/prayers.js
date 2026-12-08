import { PRAYERS } from '../data/prayers.js';
import { L, lang, sec, t } from '../lib/i18n.js';
import { svg } from '../lib/util.js';
import { lk, srcLine } from './layout.js';

export function molitvenik() {
  const s = sec('religija');
  return `<div class="wrap"><div class="crumb" style="margin-top:24px"><a href="#home">${t('home')}</a> / <a href="#religija">${L(s)}</a> / ${lang === 'en' ? 'Prayer book' : 'Молитвеник'}</div>
    <h1 style="font-size:clamp(32px,4.2vw,46px)">${lang === 'en' ? 'Prayer book' : 'Молитвеник'}</h1>
    <p class="intro" style="max-width:62ch">${lang === 'en' ? 'Everyday Orthodox prayers in Macedonian, with an English translation.' : 'Секојдневни православни молитви на македонски јазик, со превод на англиски.'}</p>
    <div class="divorn">${svg('orn')}</div>
    <nav class="mol-toc">${PRAYERS.map((p) => `<a href="#molitvenik" data-p="${p.id}">${L(p.t)}</a>`).join('')}</nav>
    ${PRAYERS.map(
      (
        p,
      ) => `<article class="prayer" id="pr-${p.id}"><p class="eyebrow">${L(p.sub)}</p><h2>${L(p.t)}${lang === 'en' ? ` <span class="pr-mkt" lang="mk">${p.t.mk}</span>` : ''}</h2><p class="pr-mk" lang="mk">${p.mk}</p>
      <details${lang === 'en' ? ' open' : ''}><summary>${lang === 'en' ? 'English' : 'На англиски'}</summary><p class="pr-en" lang="en">${p.en}</p></details></article>`,
    ).join('')}
    ${srcLine([lk('https://preminportal.mk/polezno-i-potrebno/309-molitvenik', 'Молитвеник (preminportal.mk)')])}<div style="height:36px"></div></div>`;
}
