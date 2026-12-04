import { FASTL, FEAST_INFO, FIXED, KDOW, KMON, MOVABLE, SUNNAMES } from '../data/church.js';
import { L, lang, sec, t } from '../lib/i18n.js';
import { st } from '../state.js';
import { lk, srcLine } from './layout.js';

export const DAY = 864e5;

export function pascha(y) {
  const a = y % 4,
    b = y % 7,
    c = y % 19,
    d = (19 * c + 15) % 30,
    e = (2 * a + 4 * b - d + 34) % 7,
    m = Math.floor((d + e + 114) / 31),
    dd = ((d + e + 114) % 31) + 1;
  return Date.UTC(y, m - 1, dd + 13);
}

export function ymd(t) {
  return new Date(t).toISOString().slice(0, 10);
}

export function churchYear(y) {
  const P = pascha(y),
    out = {};
  const add = (t, o) => {
    const k = ymd(t);
    (out[k] = out[k] || []).push(o);
  };
  FIXED.forEach((f) =>
    add(Date.UTC(y, +f[0].slice(0, 2) - 1, +f[0].slice(3)), { mk: f[1], en: f[2], lvl: f[3], info: f[4] }),
  );
  MOVABLE.forEach((m) => add(P + m[0] * DAY, { mk: m[1], en: m[2], lvl: m[3], info: m[4] }));
  const mit = Date.UTC(y, 10, 8);
  let z = mit - DAY;
  while (new Date(z).getUTCDay() !== 6) z -= DAY;
  add(z, { mk: 'Митровденска задушница', en: 'Memorial Saturday before St Demetrius', lvl: 'zad' });
  return { P, days: out };
}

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

export function todayUTC() {
  const n = new Date();
  return Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
}

export function fmtDate(t) {
  const d = new Date(t);
  return `${d.getUTCDate()} ${L(KMON)[d.getUTCMonth()].toLowerCase()}${lang === 'en' ? '' : ''}`;
}

export function kalendar() {
  const s = sec('religija'),
    td = todayUTC(),
    ty = new Date(td).getUTCFullYear();
  if (st.calY === undefined) {
    st.calY = ty < 2026 ? 2026 : ty > 2027 ? 2027 : ty;
    st.calM = ty === st.calY ? new Date(td).getUTCMonth() : 0;
  }
  return `<div class="wrap"><div class="crumb" style="margin-top:24px"><a href="#home">${t('home')}</a> / <a href="#religija">${L(s)}</a> / ${lang === 'en' ? 'Church calendar' : 'Црковен календар'}</div>
   <h1 style="font-size:clamp(32px,4.2vw,46px)">${lang === 'en' ? 'Church calendar' : 'Црковен календар'}</h1>
   <p class="intro" style="max-width:68ch">${lang === 'en' ? 'Great feasts, holy days, memorial Saturdays and fasting periods of the Macedonian Orthodox Church for 2026 and 2027. Dates follow the Julian church calendar, shown in the civil (new-style) calendar.' : 'Големите празници, црвените букви, задушниците и постите на Македонската православна црква за 2026 и 2027 година. Датумите се по Јулијанскиот црковен календар, прикажани по граѓанскиот (новиот) календар.'}</p>
   <div class="kal-wrap"><div><div class="kal" id="kal"></div>
   <div class="kal-legend"><span><i class="lg great"></i>${lang === 'en' ? 'Great feast' : 'Голем празник'}</span><span><i class="lg red"></i>${lang === 'en' ? 'Holy day (red letter)' : 'Црвена буква'}</span><span><i class="lg zad"></i>${lang === 'en' ? 'Memorial Saturday' : 'Задушница'}</span><span><i class="lg fast"></i>${lang === 'en' ? 'Fasting day' : 'Постен ден'}</span></div>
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
    cells += `<button class="kd ${top ? top.lvl : ''} ${t === td ? 'today' : ''} ${st.calSel === t ? 'sel' : ''}" data-t="${t}"><span class="kn">${d}</span><span class="kj">${jul}</span>${fa === 'fast' ? '<i class="fd" title="' + L(FASTL.fast) + '"></i>' : ''}${top ? `<span class="kf">${shortFeast(L(top))}</span>` : ''}</button>`;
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
      <div><h3>${d.getUTCDate()} ${L(KMON)[d.getUTCMonth()].toLowerCase()} ${d.getUTCFullYear()}</h3><p class="muted" style="margin:2px 0 0">${lang === 'en' ? 'Old style' : 'Стар стил'}: ${j.getUTCDate()} ${L(KMON)[j.getUTCMonth()].toLowerCase()}</p></div></div>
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
    <div class="ksec"><p class="ksl">${lang === 'en' ? 'Fasting' : 'Пост'}</p><span class="tag" style="margin-left:0">${L(FASTL[fa])}</span></div>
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
  box.innerHTML = `<h2 class="kl-h">${lang === 'en' ? 'Feasts in' : 'Празници во'} ${L(KMON)[st.calM].toLowerCase()} ${st.calY}</h2>${rows}`;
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
