import { FAST_FROM, FAST_KIND, FAST_TO, FASTK, FASTL, FEAST_INFO, FIXED, KDOW, KMON, MOVABLE, SUNNAMES } from '../data/church.js';
// Macedonian writes month names in lower case mid-sentence; English keeps the capital.
const monthLc = (m) => (lang === 'en' ? KMON.en[m] : KMON.mk[m].toLowerCase());
import { ALL_SAINTS, NAMEDAYS } from '../data/namedays.js';
import { L, lang, sec, t } from '../lib/i18n.js';
import { esc } from '../lib/util.js';
import { st } from '../state.js';
import { lk, srcLine } from './layout.js';

import { DAY, churchYear, pascha, ymd } from '../lib/church-year.js';
export { DAY, churchYear, pascha, ymd };

export function fastOf(t) {
  const d = new Date(t),
    y = d.getUTCFullYear(),
    m = d.getUTCMonth() + 1,
    dd = d.getUTCDate(),
    P = pascha(y),
    o = Math.round((t - P) / DAY),
    dow = d.getUTCDay();
  const md = m * 100 + dd;
  if (md >= 107 && md <= 117) return md === 118 ? 'fast' : 'free';
  if (o >= -69 && o <= -64) return 'free';
  if (o >= 1 && o <= 6) return 'free';
  if (o >= 50 && o <= 56) return 'free';
  if (o >= -55 && o <= -50) return 'nomeat';
  if (o >= -48 && o <= -1) return 'fast';
  const pet = P + 57 * DAY;
  if (t >= pet && md <= 711) return 'fast';
  if (md >= 814 && md <= 827) return 'fast';
  if (md >= 1128 || md <= 106) return 'fast';
  if (md === 118 || md === 911 || md === 927) return 'fast';
  if (dow === 3 || dow === 5) return 'fast';
  return 'free';
}

export function sundayInfo(t) {
  if (new Date(t).getUTCDay() !== 0) return null;
  const y = new Date(t).getUTCFullYear(),
    P = pascha(y),
    o = Math.round((t - P) / DAY);
  let name = null;
  if (SUNNAMES[o]) name = SUNNAMES[o];
  else {
    const pent = o >= 56 ? P + 49 * DAY : pascha(y - 1) + 49 * DAY;
    const n = Math.round((t - pent) / DAY / 7);
    name = [
      `Недела ${n} по Педесетница`,
      `${n}${n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'} Sunday after Pentecost`,
    ];
  }
  let tone = null;
  if (!(o >= -7 && o <= 6)) {
    const base = o >= 7 ? P : pascha(y - 1);
    const k = Math.round((t - base) / DAY / 7);
    tone = ((((k - 1) % 8) + 8) % 8) + 1;
  }
  return { name, tone };
}

/** "Св. пророк Илија (Илинден)" -> "Илинден": the popular name, for tight spots. */
export const shortFeast = (name) => name.match(/\(([^()]+)\)$/)?.[1] ?? name;

export function nextFeast(from) {
  for (let t = from; t < from + 400 * DAY; t += DAY) {
    const y = new Date(t).getUTCFullYear(),
      f = (churchYear(y).days[ymd(t)] || []).find((x) => x.lvl === 'great' || x.lvl === 'red');
    if (f) return { t, f };
  }
  return null;
}

/** Kind of fast (strict, oil, fish) where the parish chart gives it, else null. */
export const fastKind = (t) => FAST_KIND[ymd(t)] || null;

const PI = {
  strict:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 2.5c-.9 1.2.9 2.1 0 3.4M12 2.5c-.9 1.2.9 2.1 0 3.4M15.5 2.5c-.9 1.2.9 2.1 0 3.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M2.5 10h19a9.5 8 0 0 1-19 0z" fill="currentColor"/><path d="M8 20.5h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  oil: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 1.8h4v3.4l1.9 3V21a1.2 1.2 0 0 1-1.2 1.2H9.3A1.2 1.2 0 0 1 8.1 21V8.2l1.9-3z" fill="currentColor"/><path d="M9.6 4.2h4.8" stroke="var(--pt)" stroke-width="1"/></svg>',
  fish: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.5 12c3.2-4.8 10-5.6 14.3-1.6L21.5 7v10l-5.7-3.4C11.5 17.6 4.7 16.8 1.5 12z" fill="currentColor"/><circle cx="6.6" cy="11.2" r="1.2" fill="var(--pt)"/></svg>',
  xmas: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l2.3 6.2 6.2-2.3-2.3 6.6 4.3 0-4.3 2.4 2.3 6.2-6.2-2.3L12 22.5l-2.3-6.2-6.2 2.3 2.3-6.2L1.5 12l4.3-.3-2.3-6.6 6.2 2.3z" fill="currentColor"/></svg>',
};

/** The Christmas fast as a chart, shown from a month before it starts until it ends. */
export function postiChart(td = todayUTC()) {
  const from = Date.parse(FAST_FROM + 'T00:00:00Z'),
    to = Date.parse(FAST_TO + 'T00:00:00Z'),
    xmas = to + DAY;
  if (td < from - 31 * DAY || td > xmas) return '';
  const en = lang === 'en',
    mons = [];
  for (let t = from; t <= xmas; t += DAY) {
    const d = new Date(t),
      key = d.getUTCFullYear() * 12 + d.getUTCMonth();
    if (!mons.length || mons.at(-1).key !== key) mons.push({ key, m: d.getUTCMonth(), y: d.getUTCFullYear(), days: [] });
    mons.at(-1).days.push(t);
  }
  const dows = L(KDOW).map((x) => x.slice(0, 3));
  const tile = (t) => {
    const k = t === xmas ? 'xmas' : fastKind(t),
      d = new Date(t),
      lab = t === xmas ? (en ? 'Christmas' : 'Божиќ') : L(FASTK[k]),
      full = `${d.getUTCDate()} ${monthLc(d.getUTCMonth())}: ${lab}`;
    return `<button class="pt pt-${k}${t === td ? ' is-today' : ''}${t < td ? ' is-past' : ''}" data-t="${t}" title="${full}" aria-label="${full}"><span class="pt-n">${d.getUTCDate()}</span>${PI[k]}${t === td ? `<span class="pt-td">${en ? 'today' : 'денес'}</span>` : ''}</button>`;
  };
  const months = mons
    .map(({ m, days }) => {
      const lead = (new Date(days[0]).getUTCDay() + 6) % 7;
      return `<div class="pt-mon"><span>${L(KMON)[m].toUpperCase()}</span></div>
        <div class="pt-grid">${'<span class="pt-gap"></span>'.repeat(lead)}${days.map(tile).join('')}</div>`;
    })
    .join('');
  const now = td >= from && td <= to ? fastKind(td) : null,
    todayLine = now
      ? `<p class="pt-now">${en ? 'Today' : 'Денес'}: <b>${L(FASTK[now])}</b> <span>(${L(FASTK[now].d)})</span></p>`
      : td === xmas
        ? `<p class="pt-now"><b>${en ? 'Christ is born!' : 'Христос се роди!'}</b></p>`
        : '';
  const legend = ['strict', 'oil', 'fish']
    .map((k) => `<span><i class="pt pt-${k}">${PI[k]}</i><b>${L(FASTK[k])}</b><small>${L(FASTK[k].d)}</small></span>`)
    .join('');
  return `<section class="posti" aria-labelledby="posti-h">
    <div class="pt-frame">
      <div class="pt-head">
        <h2 id="posti-h">${en ? 'Christmas fast' : 'Божиќни пости'} <span>${new Date(from).getUTCFullYear()}</span></h2>
        <p class="pt-sub">${en ? '28 November – 6 January · Christmas on 7 January' : '28 ноември – 6 јануари · Божиќ на 7 јануари'}</p>
        ${todayLine}
      </div>
      <div class="pt-paper">
        <div class="pt-grid pt-dows" aria-hidden="true">${dows.map((x) => `<span>${x}</span>`).join('')}</div>
        ${months}
      </div>
      <div class="pt-side">
        <div class="pt-legend">${legend}</div>
        <p class="pt-note">${en ? 'Tap a day to see its feast. Customs differ between parishes; your priest can advise.' : 'Допрете ден за да го видите празникот. Обичаите се разликуваат од парохија до парохија; прашајте го свештеникот.'}</p>
      </div>
    </div>
  </section>`;
}

/** Tapping a day on the fasting chart opens that day in the calendar below. */
export function wirePosti(redraw) {
  document.querySelectorAll('.posti button.pt').forEach(
    (b) =>
      (b.onclick = () => {
        const t = +b.dataset.t,
          d = new Date(t);
        st.calY = d.getUTCFullYear();
        st.calM = d.getUTCMonth();
        st.calSel = t;
        redraw();
        document.getElementById('kal-day')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }),
  );
}

export function todayUTC() {
  const n = new Date();
  return Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
}

export function fmtDate(t) {
  const d = new Date(t);
  return `${d.getUTCDate()} ${monthLc(d.getUTCMonth())}${lang === 'en' ? '' : ''}`;
}

export function kalendar() {
  const s = sec('religija'),
    td = todayUTC(),
    ty = new Date(td).getUTCFullYear();
  if (st.calY === undefined) {
    st.calY = ty < 2026 ? 2026 : ty > 2027 ? 2027 : ty;
    st.calM = ty === st.calY ? new Date(td).getUTCMonth() : 0;
  }
  return `<div class="wrap kal-page"><div class="crumb" style="margin-top:24px"><a href="#home">${t('home')}</a> / <a href="#religija">${L(s)}</a> / ${lang === 'en' ? 'Church calendar' : 'Црковен календар'}</div>
   <h1 style="font-size:clamp(32px,4.2vw,46px)">${lang === 'en' ? 'Church calendar' : 'Црковен календар'}</h1>
   <p class="intro" style="max-width:68ch">${lang === 'en' ? 'Great feasts, holy days, memorial Saturdays and fasting periods of the Macedonian Orthodox Church for 2026 and 2027. Dates follow the Julian church calendar, shown in the civil (new-style) calendar.' : 'Големите празници, црвените букви, задушниците и постите на Македонската православна црква за 2026 и 2027 година. Датумите се по Јулијанскиот црковен календар, прикажани по граѓанскиот (новиот) календар.'}</p>
   ${nameDayBox()}
   ${subscribeBox()}
   ${postiChart(td)}
   <div class="rp-tools"><button type="button" class="rp-btn" data-rprint>⎙ ${lang === 'en' ? 'Print this month' : 'Печати го месецот'}</button><span class="rp-hint">${lang === 'en' ? 'Prints the month shown below, with its feasts and fasts, on one page.' : 'Го печати месецот прикажан подолу, со празниците и постите, на една страница.'}</span></div>
   <div class="kal-wrap"><div><div class="kal" id="kal"></div>
   <div class="kal-legend"><span><i class="lg great"></i>${lang === 'en' ? 'Great feast' : 'Голем празник'}</span><span><i class="lg red"></i>${lang === 'en' ? 'Holy day (red letter)' : 'Црвена буква'}</span><span><i class="lg zad"></i>${lang === 'en' ? 'Memorial Saturday' : 'Задушница'}</span><span><i class="lg fast"></i>${lang === 'en' ? 'Fasting day' : 'Постен ден'}</span>${postiChart(td) ? ['strict', 'oil', 'fish'].map((k) => `<span><i class="lg fast k-${k}"></i>${L(FASTK[k])}</span>`).join('') : ''}</div>
   </div><div id="kal-day"></div></div>
   <div class="kal-list" id="kal-list"></div>
   ${srcLine([lk('https://www.m-p-c.org', 'Македонски празничен црковен календар (m-p-c.org)'), lk('https://pravoslavenkalendar.mk/', 'pravoslavenkalendar.mk')])}
   <p class="muted" style="font-size:13.5px;max-width:75ch;margin:14px 0 36px" id="kal-note">${lang === 'en' ? 'The type of fast (strict, with oil, with fish) differs by day; ask the priest in your parish.' : 'Видот на постот (строг, на масло, на риба) се разликува од ден до ден; прашајте го свештеникот во вашата парохија.'}</p></div>`;
}

export function drawKal() {
  const box = document.getElementById('kal');
  if (!box) return;
  const cy = churchYear(st.calY),
    first = Date.UTC(st.calY, st.calM, 1),
    nd = new Date(Date.UTC(st.calY, st.calM + 1, 0)).getUTCDate(),
    lead = (new Date(first).getUTCDay() + 6) % 7,
    td = todayUTC();
  let cells = '';
  for (let i = 0; i < lead; i++) cells += '<div class="kd empty"></div>';
  for (let d = 1; d <= nd; d++) {
    const t = Date.UTC(st.calY, st.calM, d),
      fs = cy.days[ymd(t)] || [],
      top =
        fs.find((f) => f.lvl === 'great') ||
        fs.find((f) => f.lvl === 'red') ||
        fs.find((f) => f.lvl === 'zad') ||
        fs[0],
      fa = fastOf(t),
      jul = new Date(t - 13 * DAY).getUTCDate();
    cells += `<button class="kd ${top ? top.lvl : ''} ${t === td ? 'today' : ''} ${st.calSel === t ? 'sel' : ''}" data-t="${t}"><span class="kn">${d}</span><span class="kj">${jul}</span>${fa === 'fast' ? '<i class="fd' + (fastKind(t) ? ' k-' + fastKind(t) : '') + '" title="' + (fastKind(t) ? L(FASTK[fastKind(t)]) : L(FASTL.fast)) + '"></i>' : ''}${top ? `<span class="kf">${shortFeast(L(top))}</span>` : ''}</button>`;
  }
  const canPrev = !(st.calY === 2026 && st.calM === 0),
    canNext = !(st.calY === 2027 && st.calM === 11);
  box.innerHTML = `<div class="kal-h"><button class="ico" id="k-prev" ${canPrev ? '' : 'disabled'} aria-label="‹">‹</button><h2>${L(KMON)[st.calM]} ${st.calY}</h2><button class="ico" id="k-next" ${canNext ? '' : 'disabled'} aria-label="›">›</button></div>
    <div class="kal-p">${lang === 'en' ? 'Easter' : 'Велигден'} ${st.calY}: <b>${fmtDate(cy.P)}</b></div>
    <div class="kg">${L(KDOW)
      .map((w, i) => `<div class="kw${i === 6 ? ' sun' : ''}">${w}</div>`)
      .join('')}${cells}</div>`;
  document.getElementById('k-prev').onclick = () => {
    if (!canPrev) return;
    st.calM--;
    if (st.calM < 0) {
      st.calM = 11;
      st.calY--;
    }
    st.calSel = null;
    drawKal();
    drawDay();
    drawMonthList();
  };
  document.getElementById('k-next').onclick = () => {
    if (!canNext) return;
    st.calM++;
    if (st.calM > 11) {
      st.calM = 0;
      st.calY++;
    }
    st.calSel = null;
    drawKal();
    drawDay();
    drawMonthList();
  };
  box.querySelectorAll('[data-t]').forEach(
    (b) =>
      (b.onclick = () => {
        st.calSel = +b.dataset.t;
        drawKal();
        drawDay();
        document.getElementById('kal-day').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }),
  );
}

export function dayRows(t) {
  const d = new Date(t),
    fs = churchYear(d.getUTCFullYear()).days[ymd(t)] || [],
    su = sundayInfo(t);
  const order = { great: 0, red: 1, zad: 2, sun: 3, saint: 4, civil: 5 };
  return { fs: fs.slice().sort((a, b) => (order[a.lvl] ?? 9) - (order[b.lvl] ?? 9)), su };
}

export function drawDay() {
  const box = document.getElementById('kal-day');
  if (!box) return;
  if (
    st.calSel === null ||
    new Date(st.calSel).getUTCMonth() !== st.calM ||
    new Date(st.calSel).getUTCFullYear() !== st.calY
  ) {
    const td = todayUTC();
    st.calSel =
      new Date(td).getUTCFullYear() === st.calY && new Date(td).getUTCMonth() === st.calM
        ? td
        : (() => {
            for (let d = 1; d <= 31; d++) {
              const t = Date.UTC(st.calY, st.calM, d);
              if (new Date(t).getUTCMonth() !== st.calM) break;
              if ((churchYear(st.calY).days[ymd(t)] || []).some((f) => f.lvl === 'great' || f.lvl === 'red'))
                return t;
            }
            return Date.UTC(st.calY, st.calM, 1);
          })();
    drawKal();
  }
  const t = st.calSel,
    d = new Date(t),
    j = new Date(t - 13 * DAY),
    fa = fastOf(t),
    { fs, su } = dayRows(t),
    dow = (d.getUTCDay() + 6) % 7;
  const info = fs.filter((f) => f.info && FEAST_INFO[f.info]);
  box.innerHTML = `<div class="kday">
    <div class="kday-h"><span class="dblock big"><b>${d.getUTCDate()}</b><i>${L(KMON)[d.getUTCMonth()].slice(0, 3).toUpperCase()}</i><small>${L(KDOW)[dow]}</small></span>
      <div><h3>${d.getUTCDate()} ${monthLc(d.getUTCMonth())} ${d.getUTCFullYear()}</h3><p class="muted" style="margin:2px 0 0">${lang === 'en' ? 'Old style' : 'Стар стил'}: ${j.getUTCDate()} ${monthLc(j.getUTCMonth())}</p></div></div>
    <div class="ksec"><p class="ksl">${lang === 'en' ? 'Feasts and saints' : 'Празници и светители'}</p>
      ${su ? `<div class="kfe sun"><b>${L({ mk: su.name[0], en: su.name[1] })}</b>${su.tone ? ` <span class="muted">· ${lang === 'en' ? 'Tone' : 'Глас'} ${su.tone}</span>` : ''}</div>` : ''}
      ${
        fs
          .filter((f) => !(su && f.lvl === 'sun'))
          .map((f) => `<div class="kfe ${f.lvl}"><b>${L(f)}</b></div>`)
          .join('') ||
        (su
          ? ''
          : `<p class="muted" style="margin:4px 0 0">${lang === 'en' ? 'No great feast on this day.' : 'На овој ден нема голем празник.'}</p>`)
      }</div>
    <div class="ksec"><p class="ksl">${lang === 'en' ? 'Fasting' : 'Пост'}</p><span class="tag" style="margin-left:0">${fastKind(t) ? L(FASTK[fastKind(t)]) : L(FASTL[fa])}</span>${fastKind(t) ? ` <span class="muted">· ${L(FASTK[fastKind(t)].d)}</span>` : ''}</div>
    ${info.length ? `<div class="ksec"><p class="ksl">${lang === 'en' ? 'About the feast' : 'За празникот'}</p>${info.map((f) => `<p style="margin:4px 0 0;max-width:68ch">${lang === 'en' ? FEAST_INFO[f.info][1] : FEAST_INFO[f.info][0]}</p>`).join('')}</div>` : ''}
  </div>`;
}

export function drawMonthList() {
  const box = document.getElementById('kal-list');
  if (!box) return;
  const nd = new Date(Date.UTC(st.calY, st.calM + 1, 0)).getUTCDate();
  let rows = '';
  let fastNote = '';
  const f1 = fastOf(Date.UTC(st.calY, st.calM, 1));
  for (let d = 1; d <= nd; d++) {
    const t = Date.UTC(st.calY, st.calM, d),
      { fs, su } = dayRows(t),
      dow = (new Date(t).getUTCDay() + 6) % 7;
    if (!fs.length && !su) continue;
    const items = [];
    if (su)
      items.push(
        `<span class="sun">${L({ mk: su.name[0], en: su.name[1] })}${su.tone ? ` · ${lang === 'en' ? 'Tone' : 'Гл.'} ${su.tone}` : ''}</span>`,
      );
    fs.filter((f) => !(su && f.lvl === 'sun')).forEach((f) =>
      items.push(`<span class="${f.lvl}">${L(f)}</span>`),
    );
    const top = fs.some((f) => f.lvl === 'great')
      ? 'great'
      : fs.some((f) => f.lvl === 'red') || dow === 6
        ? 'red'
        : '';
    rows += `<button class="kl-row ${top} ${dow === 6 ? 'sunday' : ''}" data-t="${t}"><span class="kl-d"><b>${d}</b><i>${L(KDOW)[dow]}</i></span><span class="kl-i">${items.join('<span class="sep">; </span>')}</span>${fastOf(t) === 'fast' ? '<i class="fd"></i>' : ''}</button>`;
  }
  box.innerHTML = `<h2 class="kl-h">${lang === 'en' ? 'Feasts in' : 'Празници во'} ${monthLc(st.calM)} ${st.calY}</h2>${rows}`;
  box.querySelectorAll('[data-t]').forEach(
    (b) =>
      (b.onclick = () => {
        st.calSel = +b.dataset.t;
        drawKal();
        drawDay();
        document.getElementById('kal-day').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }),
  );
}

export function homeFeastLine() {
  const td = todayUTC(),
    cy = churchYear(new Date(td).getUTCFullYear()),
    today = (cy.days[ymd(td)] || []).find((f) => f.lvl === 'great' || f.lvl === 'red');
  if (today) return `${lang === 'en' ? 'Today' : 'Денес'}: ${L(today)}`;
  const n = nextFeast(td + DAY);
  return n
    ? `${lang === 'en' ? 'Next feast' : 'Следен празник'}: ${shortFeast(L(n.f))}, ${fmtDate(n.t)}`
    : '';
}

// ---------- Name days (имендени) ----------
const CYR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ѓ: 'g', е: 'e', ж: 'z', з: 'z', ѕ: 'z', и: 'i', ј: 'j', к: 'k', л: 'l', љ: 'l', м: 'm', н: 'n', њ: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', ќ: 'k', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'c', џ: 'd', ш: 's' };
// One spelling for Cyrillic, Latin with or without diacritics, and digraphs: "Ѓорѓи", "Gjorgji" and "Đorđi" all become "gorgi".
const fold = (s) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[а-џ]/g, (c) => CYR[c] ?? c)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'g')
    .replace(/(g|k|d)j/g, '$1')
    .replace(/(s|c|z)h/g, '$1')
    .replace(/dz/g, 'z')
    .replace(/[^a-z]/g, '');
const ND = NAMEDAYS.flatMap((e) => [...e.mk.map((n) => ({ n, k: fold(n), e })), ...e.en.map((n) => ({ n, k: fold(n), e, en: true }))]);

// Next date (UTC ms) on or after `from` for a fixed 'MM-DD' or an Easter offset.
function nextOf(d, from) {
  const y0 = new Date(from).getUTCFullYear();
  for (const y of [y0, y0 + 1]) {
    const tt = typeof d === 'number' ? pascha(y) + d * DAY : Date.UTC(y, +d.slice(0, 2) - 1, +d.slice(3));
    if (tt >= from) return tt;
  }
}
function feastName(d) {
  const f = typeof d === 'number' ? MOVABLE.find((m) => m[0] === d) : FIXED.find((x) => x[0] === d);
  return f ? (lang === 'en' ? f[2] : f[1]) : '';
}
const longDate = (tt) => {
  const dt = new Date(tt);
  const wd = dt.toLocaleDateString(lang === 'en' ? 'en-AU' : 'mk', { weekday: 'long', timeZone: 'UTC' });
  return `${wd[0].toUpperCase() + wd.slice(1)}, ${dt.getUTCDate()} ${monthLc(dt.getUTCMonth())} ${dt.getUTCFullYear()}`;
};

function nameDayBox() {
  const en = lang === 'en';
  return `<section class="nd" id="imendeni" aria-labelledby="nd-h">
    <div class="nd-copy"><h2 id="nd-h">${en ? 'When is my name day?' : 'Кога ми е имен ден?'}</h2>
    <p>${en ? 'Type a name in Macedonian or English, like Nikola, Elena or George.' : 'Напишете име на македонски или англиски, на пример Никола, Елена или George.'}</p></div>
    <div class="nd-form"><label class="vh" for="nd-q">${en ? 'Name' : 'Име'}</label>
    <input id="nd-q" type="text" autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="${en ? 'Your name' : 'Вашето име'}" lang="${en ? 'en' : 'mk'}">
    <div class="nd-out" id="nd-out" aria-live="polite"></div></div>
  </section>`;
}

function nameDayResult(q) {
  const en = lang === 'en',
    k = fold(q);
  if (k.length < 2) return '';
  const td = todayUTC();
  const hits = ND.filter((x) => x.k === k);
  const pool = hits.length ? hits : ND.filter((x) => x.k.startsWith(k) && k.length >= 3);
  const seen = new Set(),
    list = pool.filter((x) => !seen.has(x.e) && seen.add(x.e)).slice(0, 3);
  if (!list.length) {
    const as = nextOf(ALL_SAINTS, td);
    return `<p class="nd-none">${
      en
        ? `We don’t have “${esc(q.trim())}” in our list yet. By custom, people whose name has no saint of its own celebrate on <b>All Saints’ Sunday</b>: ${longDate(as)}.`
        : `Името „${esc(q.trim())}“ сè уште го немаме во списокот. Според обичајот, оние чие име нема свој светител слават на <b>Недела на сите светии</b>: ${longDate(as)}.`
    }</p>`;
  }
  return list
    .map((x) => {
      const tt = nextOf(x.e.d, td),
        days = Math.round((tt - td) / DAY),
        when =
          days === 0
            ? en ? 'Today! Happy name day! <span lang="mk">Честит имен ден!</span>' : 'Денес! Честит имен ден!'
            : days === 1 ? (en ? 'Tomorrow' : 'Утре')
            : en ? `In ${days} days` : `За ${days} дена`;
      return `<div class="nd-hit${days === 0 ? ' today' : ''}"><div class="nd-date"><b>${new Date(tt).getUTCDate()}</b><span>${L(KMON)[new Date(tt).getUTCMonth()].slice(0, 3)}</span></div>
        <div><p class="nd-name" lang="${x.en ? 'en' : 'mk'}">${esc(x.n)}</p>
        <p class="nd-feast">${esc(feastName(x.e.d))}</p>
        <p class="nd-when">${longDate(tt)} · <b>${when}</b></p></div></div>`;
    })
    .join('');
}

export function wireNameDay() {
  const q = document.getElementById('nd-q'),
    out = document.getElementById('nd-out');
  if (!q || !out) return;
  let tm;
  q.oninput = () => {
    clearTimeout(tm);
    tm = setTimeout(() => (out.innerHTML = nameDayResult(q.value)), 120);
  };
}

// ---------- Subscribe: the church calendar in the phone's own calendar ----------
function subscribeBox() {
  const en = lang === 'en';
  const feed = `${location.host}/api/church.ics${en ? '?lang=en' : ''}`;
  const google = `https://calendar.google.com/calendar/r?cid=${encodeURIComponent('webcal://' + feed)}`;
  return `<section class="ksub" aria-labelledby="ksub-h">
    <svg aria-hidden="true"><use href="#i-calstar"/></svg>
    <div><h2 id="ksub-h">${en ? 'Put the feasts in your phone’s calendar' : 'Празниците во календарот на вашиот телефон'}</h2>
    <p>${en ? 'Great feasts, red-letter days, memorial Saturdays and fasts appear next to your own plans, three years ahead, and update by themselves.' : 'Големите празници, црвените букви, задушниците и постите се појавуваат покрај вашите обврски, три години напред, и сами се ажурираат.'}</p></div>
    <div class="ksub-b"><a class="evbtn" href="webcal://${feed}">${en ? 'iPhone, Mac, Outlook' : 'iPhone, Mac, Outlook'}</a><a class="evbtn" href="${google}" target="_blank" rel="noopener">Google ${en ? 'Calendar' : 'Календар'}</a></div>
  </section>`;
}
