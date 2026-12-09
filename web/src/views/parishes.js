import { PAR, STATES } from '../data/parishes.js';
import { L, clergyEn, lang, sec, t } from '../lib/i18n.js';
import { norm, svg } from '../lib/util.js';
import { st } from '../state.js';
import { lk, srcLine } from './layout.js';

export function parohii() {
  const s = sec('religija');
  return `<div class="wrap"><div class="crumb" style="margin-top:24px"><a href="#home">${t('home')}</a> / <a href="#religija">${L(s)}</a> / ${lang === 'en' ? 'Parishes in Australia' : 'Парохии во Австралија'}</div>
    <h1 style="font-size:clamp(32px,4.2vw,46px)">${lang === 'en' ? 'Macedonian Orthodox churches in Australia' : 'Македонски православни цркви во Австралија'}</h1>
    <p class="intro" style="max-width:66ch">${lang === 'en' ? 'Churches and monasteries with address, telephone and priest. Find your nearest parish.' : 'Цркви и манастири со адреса, телефон и свештеник. Најдете ја најблиската парохија.'}</p>
    <div class="par-bar"><div class="filters" role="group" style="padding:0">${['all', ...Object.keys(STATES)].map((k) => `<button class="chip" data-st="${k}" aria-pressed="${st.parSt === k}">${k === 'all' ? (lang === 'en' ? 'All' : 'Сите') : k}</button>`).join('')}</div>
      <div class="dfield par-q">${svg('search')}<input id="par-q" type="text" autocomplete="off" placeholder="${lang === 'en' ? 'Search by suburb or church…' : 'Барај по град, предградие или црква…'}"></div></div>
    <div id="par-list"></div>
    ${srcLine([lk('https://www.macedonianorthodoxdiocese.org.au/en/crkvi-i-manastiri/', 'macedonianorthodoxdiocese.org.au'), lk('https://orthodoxwiki.org/List_of_Macedonian_Orthodox_parishes_in_Australia', 'OrthodoxWiki') + ' (CC BY-SA 2.5)', lk('https://web.archive.org/web/20260119230045/https://www.migrationheritage.nsw.gov.au/exhibition/liverpool-heritage-trail/10-sv-bogorodicaprecista/index.html', 'Migration Heritage NSW'), 'Wikipedia'])}
    <p class="muted" style="font-size:13.5px;max-width:78ch;margin:18px 0 6px">${lang === 'en' ? 'Details are kept up to date by the Etno Macedonia editorial team. Last checked: November 2026.' : 'Податоците ги ажурира редакцијата на Етно Македонија. Последна проверка: ноември 2026.'}</p>
    <p class="muted" style="font-size:13.5px;max-width:78ch;margin:0 0 36px">${lang === 'en' ? 'Is your parish missing, or has something changed?' : 'Ја нема вашата парохија или нешто е сменето?'} <a class="lnk" href="#kontakt">${lang === 'en' ? 'Send us the details' : 'Пратете ни ги податоците'}</a>.</p></div>`;
}

export function drawPar() {
  const box = document.getElementById('par-list');
  if (!box) return;
  const q = norm(st.parQ);
  const list = PAR.filter(
    (p) =>
      (st.parSt === 'all' || p.st === st.parSt) &&
      (!q || norm(p.mk + ' ' + p.en + ' ' + p.city + ' ' + p.cmk + ' ' + p.addr + ' ' + p.pr).includes(q)),
  ).sort((a, b) => (b.v || 0) - (a.v || 0) || a.st.localeCompare(b.st) || a.city.localeCompare(b.city));
  const groups = {};
  list.forEach((p) => (groups[p.st] = groups[p.st] || []).push(p));
  const order = ['NSW', 'VIC', 'QLD', 'SA', 'WA', 'ACT'].filter((k) => groups[k]);
  box.innerHTML =
    order
      .map(
        (k) =>
          `<div class="igroup"><h3 class="gt">${L(STATES[k])}</h3><div class="pars">${groups[k]
            .map(
              (p) => `<div class="par${p.v ? ' ok' : ''}">
      <div class="par-h"><span class="par-city">${lang === 'en' ? p.city : p.cmk}</span>${p.v ? `<span class="par-v">✓ ${lang === 'en' ? 'Checked' : 'Проверено'}</span>` : ''}</div>
      <h4>${lang === 'en' ? p.en : (p.mon ? '' : 'Црква ') + p.mk}</h4><p class="muted" style="margin:0;font-size:13.5px">${lang === 'en' ? p.mk : p.en}</p>
      <dl>${p.addr ? `<dt>${lang === 'en' ? 'Address' : 'Адреса'}</dt><dd>${p.addr}</dd>` : ''}
        ${p.ph.length ? `<dt>${lang === 'en' ? 'Phone' : 'Телефон'}</dt><dd>${p.ph.map((n) => `<a href="tel:${n.replace(/[^+\d]/g, '')}">${n}</a>`).join('<br>')}</dd>` : ''}
        ${p.pr ? `<dt>${p.mon ? (lang === 'en' ? 'Abbot/Abbess' : 'Старешина') : lang === 'en' ? 'Priest' : 'Свештеник'}</dt><dd>${lang === 'en' ? clergyEn(p.pr) : p.pr}</dd>` : ''}</dl>
      ${p.addr ? `<a class="lnk" style="font-size:14px" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.addr)}" target="_blank" rel="noopener">${lang === 'en' ? 'Map' : 'Мапа'} ↗</a>` : ''}</div>`,
            )
            .join('')}</div></div>`,
      )
      .join('') ||
    `<div class="empty">${lang === 'en' ? 'No church found.' : 'Нема пронајдена црква.'}</div>`;
}
