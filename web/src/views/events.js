import { currentId } from '../lib/paths.js';
import { KDOW, KMON } from '../data/church.js';
import { EV_CATS, EV_ST, evWhere } from '../data/events.js';
import { IMG } from '../data/images.js';
import { STATES } from '../data/parishes.js';
import { L, lang, sec, t } from '../lib/i18n.js';
import { svg, toast } from '../lib/util.js';
import { route } from '../router.js';
import { st } from '../state.js';
import { DAY, churchYear, todayUTC, ymd } from './calendar.js';
import { crumb } from './layout.js';

export const EV_STN0 = {
  TAS: { mk: 'Тасманија', en: 'Tasmania' },
  NT: { mk: 'Северна Територија', en: 'Northern Territory' },
  NZ: { mk: 'Нов Зеланд', en: 'New Zealand' },
  MK: { mk: 'Македонија', en: 'Macedonia' },
};

export const onSite = true; // the Node API serves .ics files

export const LS = (v) => (v == null ? '' : typeof v === 'string' ? v : L(v) || v.mk || '');

export const evT = (e) => Date.UTC(+e.d.slice(0, 4), +e.d.slice(5, 7) - 1, +e.d.slice(8, 10));

export const evSorted = () =>
  st.EVENTS.slice().sort((a, b) => (a.d + (a.from || '')).localeCompare(b.d + (b.from || '')));

/** Last day of an event: multi-day events (festivals, carnivals) carry an end date in d2. */
export const evEnd = (e) => (e.d2 ? evT({ d: e.d2 }) : evT(e));

export const evMatch = (e) =>
  (st.evCat === 'all' || (e.cats || []).includes(st.evCat)) &&
  (!st.evWhere || st.evWhere === 'all' || evWhere(e) === st.evWhere);

export function evUpcoming() {
  const td = todayUTC();
  return evSorted().filter((e) => evEnd(e) >= td);
}

export function evNext() {
  return evUpcoming()[0];
}

export function evMon(t, short) {
  const m = L(KMON)[new Date(t).getUTCMonth()];
  return short ? m.slice(0, 3).toUpperCase() : lang === 'en' ? m : m.toLowerCase();
}

export function evDow(t) {
  return L({
    mk: ['недела', 'понеделник', 'вторник', 'среда', 'четврток', 'петок', 'сабота'],
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  })[new Date(t).getUTCDay()];
}

/** "13 January" or "13–14 January" / "29 July – 2 August" for multi-day events. */
export function evDays(e) {
  const t = evT(e);
  if (!e.d2) return `${new Date(t).getUTCDate()} ${evMon(t)}`;
  const t2 = evEnd(e),
    a = new Date(t),
    b = new Date(t2);
  return a.getUTCMonth() === b.getUTCMonth()
    ? `${a.getUTCDate()}–${b.getUTCDate()} ${evMon(t2)}`
    : `${a.getUTCDate()} ${evMon(t)} – ${b.getUTCDate()} ${evMon(t2)}`;
}

export function evTime(e) {
  return e.from ? e.from + (e.to ? '–' + e.to : '') : lang === 'en' ? 'All day' : 'Цел ден';
}

export function evPlace(e) {
  return [LS(e.venue), LS(e.city)].filter(Boolean).join(', ');
}

export function evUTC(d, hm, tz) {
  const [y, mo, da] = d.split('-').map(Number),
    [h, mi] = (hm || '00:00').split(':').map(Number);
  let g = Date.UTC(y, mo - 1, da, h, mi);
  for (let i = 0; i < 2; i++) {
    const p = Object.fromEntries(
      new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        hourCycle: 'h23',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      })
        .formatToParts(new Date(g))
        .map((x) => [x.type, x.value]),
    );
    const seen = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute);
    g += Date.UTC(y, mo - 1, da, h, mi) - seen;
  }
  return new Date(g);
}

export const evZ = (dt) =>
  dt
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d+Z$/, 'Z');

export function evGoogle(e) {
  const tz = EV_ST[e.st] || 'Australia/Sydney',
    title = LS(e.t),
    loc = [LS(e.venue), e.addr].filter(Boolean).join(', ');
  let dates;
  if (e.from) {
    const s = evUTC(e.d, e.from, tz),
      en = e.to ? evUTC(e.d, e.to, tz) : new Date(s.getTime() + 2 * 3600e3);
    dates = evZ(s) + '/' + evZ(en);
  } else {
    const a = e.d.replace(/-/g, ''),
      b = new Date(evEnd(e) + DAY).toISOString().slice(0, 10).replace(/-/g, '');
    dates = a + '/' + b;
  }
  const det = [
    LS(e.desc),
    e.org ? (lang === 'en' ? 'Organiser: ' : 'Организатор: ') + e.org : '',
    e.url || '',
  ]
    .filter(Boolean)
    .join('\n');
  return (
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
    encodeURIComponent(title) +
    '&dates=' +
    dates +
    '&ctz=' +
    encodeURIComponent(tz) +
    '&location=' +
    encodeURIComponent(loc) +
    '&details=' +
    encodeURIComponent(det)
  );
}

export function evFeasts(t0, t1) {
  /* големи празници и црвени букви во опсегот */
  const out = [];
  for (let t = t0; t <= t1; t += DAY) {
    const y = new Date(t).getUTCFullYear();
    if (y < 2026 || y > 2027) continue;
    const f =
      (churchYear(y).days[ymd(t)] || []).find((x) => x.lvl === 'great') ||
      (churchYear(y).days[ymd(t)] || []).find((x) => x.lvl === 'red');
    if (f) out.push({ t, f });
  }
  return out;
}

export function evCatTags(e) {
  return (e.cats || [])
    .map((c) => (EV_CATS[c] ? `<span class="evcat">${L(EV_CATS[c])}</span>` : ''))
    .join('');
}

export function evActions(e) {
  return `<div class="eva">
    <a class="evbtn" href="${evGoogle(e)}" target="_blank" rel="noopener">${svg('cal')}${lang === 'en' ? 'Add to calendar' : 'Додај во календар'}</a>
    ${onSite ? `<a class="evbtn" href="/api/events/${encodeURIComponent(e.id)}.ics">${lang === 'en' ? 'Apple / Outlook' : 'Apple / Outlook'}</a>` : ''}
    ${e.url ? `<a class="evbtn more" href="${e.url}" target="_blank" rel="noopener">${lang === 'en' ? 'More' : 'Повеќе'} ${svg('arr', 'arr')}</a>` : ''}
  </div>`;
}

export function evRow(e) {
  const t = evT(e);
  return `<article class="evr" id="ev-${e.id}">
    <span class="dblock big" aria-hidden="true"><b>${new Date(t).getUTCDate()}</b><i>${evMon(t, 1)}</i><small>${evDow(t).slice(0, 3)}</small></span>
    <div class="evb"><div class="evtags">${evCatTags(e)}</div>
      <h3>${LS(e.t)}</h3>
      ${e.desc ? `<p class="evd">${LS(e.desc)}</p>` : ''}
      <p class="evm"><span>${svg('clock')}${e.d2 ? evDays(e) : `${evDow(t)}, ${evDays(e)}`} · ${evTime(e)}</span>
        <span>${svg('pin')}${[evPlace(e), e.addr && e.addr !== LS(e.venue) ? e.addr : ''].filter(Boolean).join(' · ')}</span>
        ${e.org ? `<span>${svg('people')}${e.org}</span>` : ''}</p>
      ${evActions(e)}
    </div></article>`;
}

export function evFeastRow(x) {
  return `<a class="evfe" href="#kalendar" title="${lang === 'en' ? 'Church calendar' : 'Црковен календар'}"><span class="evfe-d">${new Date(x.t).getUTCDate()} ${evMon(x.t)}</span><span class="evfe-n"><b>✦</b> ${L(x.f)}</span></a>`;
}

export function nastani() {
  const s = sec('nastani'),
    n = evNext(),
    td = todayUTC();
  if (st.evY === undefined) {
    const d = new Date(td);
    st.evY = d.getUTCFullYear();
    st.evM = d.getUTCMonth();
  }
  const nt = n ? evT(n) : 0;
  return `<div class="wrap">
    <div class="phead evhead"><div>${crumb(s)}<h1>${L(s)}</h1>
      <p class="intro">${lang === 'en' ? 'Gatherings, church feasts, dances and festivals of our community across Australia and New Zealand, plus the big celebrations back home in Macedonia.' : 'Средби, црковни слави, забави и фестивали на нашата заедница низ Австралија и Нов Зеланд, и големите празници дома, во Македонија.'}</p></div>
      ${
        n
          ? `<div class="evnext"><p class="ksl">${lang === 'en' ? 'Next event' : 'Следен настан'}</p>
        <div class="evnext-in"><span class="dblock big"><b>${new Date(nt).getUTCDate()}</b><i>${evMon(nt, 1)}</i><small>${new Date(nt).getUTCFullYear()}</small></span>
        <div><h2>${LS(n.t)}</h2><p class="evm"><span>${svg('clock')}${evDow(nt)} · ${evTime(n)}</span><span>${svg('pin')}${evPlace(n) || n.addr}</span>${n.org ? `<span>${svg('people')}${n.org}</span>` : ''}</p></div></div>
        ${evActions(n)}</div>`
          : `<div class="evnext"><p class="ksl">${lang === 'en' ? 'Next event' : 'Следен настан'}</p><p class="muted">${lang === 'en' ? 'New events will be announced soon.' : 'Наскоро нови настани.'}</p></div>`
      }
    </div>
    <div class="evbar">
      <div class="filters" role="group" aria-label="${lang === 'en' ? 'Event type' : 'Вид настан'}">
        <button class="chip" data-ec="all" aria-pressed="${st.evCat === 'all'}">${t('allf')}</button>
        ${Object.entries(EV_CATS)
          .map(
            ([k, v]) =>
              `<button class="chip" data-ec="${k}" aria-pressed="${st.evCat === k}">${L(v)}</button>`,
          )
          .join('')}
      </div>
      <div class="seg evwhere" role="group" aria-label="${lang === 'en' ? 'Where' : 'Каде'}">${[
      ['all', lang === 'en' ? 'Everywhere' : 'Насекаде'],
      ['au', lang === 'en' ? 'Australia & NZ' : 'Австралија и НЗ'],
      ['mk', lang === 'en' ? 'In Macedonia' : 'Во Македонија'],
    ]
      .map(([k, v]) => `<button data-ew="${k}" aria-pressed="${(st.evWhere || 'all') === k}">${v}</button>`)
      .join('')}</div>
    <div class="seg" role="group"><button data-ev="list" aria-pressed="${st.evView === 'list'}">${lang === 'en' ? 'List' : 'Листа'}</button><button data-ev="cal" aria-pressed="${st.evView === 'cal'}">${lang === 'en' ? 'Calendar' : 'Календар'}</button></div>
    </div>
    <div id="ev-body"></div>
    ${onSite ? `<p class="evsub">${svg('cal')}<a class="lnk" href="webcal://${location.host}/api/calendar.ics">${lang === 'en' ? 'Subscribe to the whole calendar on your phone' : 'Претплатете се на целиот календар на телефон'}</a> <span class="muted">${lang === 'en' ? '(new events appear automatically)' : '(новите настани се појавуваат сами)'}</span></p>` : ''}
    <section class="evform" id="predlog">
      <div class="evform-h"><h2>${lang === 'en' ? 'Suggest an event' : 'Предложете настан'}</h2>
        <p>${lang === 'en' ? 'Churches, associations, dance groups, clubs and schools can add their events here. Every suggestion is reviewed by the editors before it is published.' : 'Црквите, друштвата, ансамблите, клубовите и училиштата можат тука да ги додадат своите настани. Секој предлог го прегледува редакцијата пред да се објави.'}</p></div>
      <form id="ev-f" novalidate>
        <label class="full">${lang === 'en' ? 'Event name' : 'Назив на настанот'} *<input name="title" required maxlength="140"></label>
        <label>${lang === 'en' ? 'Date' : 'Датум'} *<input name="date" type="date" required></label>
        <div class="two"><label>${lang === 'en' ? 'From' : 'Од'}<input name="from" type="time"></label><label>${lang === 'en' ? 'To' : 'До'}<input name="to" type="time"></label></div>
        <label>${lang === 'en' ? 'Type' : 'Вид'} *<select name="cat" required>${Object.entries(EV_CATS)
          .map(([k, v]) => `<option value="${k}">${L(v)}</option>`)
          .join('')}</select></label>
        <label>${lang === 'en' ? 'State / country' : 'Сојузна држава'} *<select name="st" required>${Object.keys(
          EV_ST,
        )
          .map((k) => `<option value="${k}">${L(STATES[k] || EV_STN0[k])}</option>`)
          .join('')}</select></label>
        <label>${lang === 'en' ? 'City' : 'Град'} *<input name="city" required maxlength="80"></label>
        <label>${lang === 'en' ? 'Venue' : 'Место'}<input name="venue" maxlength="120" placeholder="${lang === 'en' ? 'e.g. church hall, club' : 'на пр. црковна сала, клуб'}"></label>
        <label class="full">${lang === 'en' ? 'Address' : 'Адреса'} *<input name="addr" required maxlength="160"></label>
        <label>${lang === 'en' ? 'Organiser' : 'Организатор'} *<input name="org" required maxlength="120"></label>
        <label>${lang === 'en' ? 'Link (website, Facebook)' : 'Врска (веб-страница, Фејсбук)'}<input name="url" type="url" maxlength="300" placeholder="https://"></label>
        <label class="full">${lang === 'en' ? 'Short description' : 'Краток опис'}<textarea name="desc" rows="3" maxlength="600"></textarea></label>
        <label class="full">${lang === 'en' ? 'Your email (for the editors only, not published)' : 'Ваша е-пошта (само за редакцијата, не се објавува)'} *<input name="email" type="email" required maxlength="190"></label>
        <input name="hp" tabindex="-1" autocomplete="off" aria-hidden="true" class="hp">
        <label class="chk full"><input type="checkbox" name="ok" required> ${lang === 'en' ? 'I confirm the details are correct and the organiser agrees to publication.' : 'Потврдувам дека податоците се точни и дека организаторот е согласен настанот да се објави.'}</label>
        <div class="full"><button class="btn" type="submit">${lang === 'en' ? 'Send for review' : 'Испрати на преглед'} ${svg('arr', 'arr')}</button></div>
      </form>
    </section>
  </div>`;
}

export function evList() {
  const td = todayUTC(),
    up = evUpcoming().filter(evMatch),
    past = evSorted()
      .filter((e) => evEnd(e) < td && evMatch(e))
      .reverse()
      .slice(0, 6);
  const until = up.length ? Math.max(evT(up[up.length - 1]), td + 30 * DAY) : td + 30 * DAY;
  const feasts = st.evCat === 'all' || st.evCat === 'vera' ? evFeasts(td, until) : [];
  const items = [...up.map((e) => ({ t: evT(e), e })), ...feasts.map((x) => ({ t: x.t, x }))].sort(
    (a, b) => a.t - b.t || (a.x ? -1 : 1),
  );
  let html = '',
    cur = '';
  items.forEach((it) => {
    const d = new Date(it.t),
      key = d.getUTCFullYear() + '-' + d.getUTCMonth();
    if (key !== cur) {
      cur = key;
      html += `<div class="shead evmonth"><h2>${L(KMON)[d.getUTCMonth()]} ${d.getUTCFullYear()}</h2><span class="rule"></span></div>`;
    }
    html += it.e ? evRow(it.e) : evFeastRow(it.x);
  });
  if (!up.length)
    html =
      `<div class="empty">${lang === 'en' ? 'No upcoming events in this category yet.' : 'Засега нема претстојни настани од овој вид.'} <a class="lnk" href="#predlog">${lang === 'en' ? 'Suggest one' : 'Предложете настан'}</a></div>` +
      html;
  if (past.length)
    html += `<details class="evpast"><summary>${lang === 'en' ? 'Past events' : 'Минати настани'} (${past.length})</summary>${past.map(evRow).join('')}</details>`;
  return `<div class="evlist">${html}</div>`;
}

export function evCal() {
  const first = Date.UTC(st.evY, st.evM, 1),
    nd = new Date(Date.UTC(st.evY, st.evM + 1, 0)).getUTCDate(),
    lead = (new Date(first).getUTCDay() + 6) % 7,
    td = todayUTC();
  const evs = evSorted().filter(evMatch),
    byDay = {};
  // A multi-day event (a carnival, a festival) shows on each of its days.
  evs.forEach((e) => {
    for (let t = evT(e); t <= evEnd(e); t += DAY) (byDay[ymd(t)] = byDay[ymd(t)] || []).push(e);
  });
  const fe = {};
  evFeasts(first, Date.UTC(st.evY, st.evM, nd)).forEach((x) => (fe[x.t] = x.f));
  let cells = '';
  for (let i = 0; i < lead; i++) cells += '<div class="kd empty"></div>';
  for (let d = 1; d <= nd; d++) {
    const t = Date.UTC(st.evY, st.evM, d),
      k = ymd(t),
      es = byDay[k] || [],
      f = fe[t];
    cells += `<button class="kd evd-c ${es.length ? 'has' : ''} ${t === td ? 'today' : ''} ${st.evSel === t ? 'sel' : ''}" data-et="${t}"><span class="kn">${d}</span>${f ? `<span class="kfe" title="${L(f)}">✦</span>` : ''}${es
      .slice(0, 2)
      .map((e) => `<span class="kev">${LS(e.t)}</span>`)
      .join('')}${es.length > 2 ? `<span class="kev more">+${es.length - 2}</span>` : ''}</button>`;
  }
  const sel =
    st.evSel !== null &&
    new Date(st.evSel).getUTCMonth() === st.evM &&
    new Date(st.evSel).getUTCFullYear() === st.evY
      ? st.evSel
      : null;
  let panel = '';
  if (sel !== null) {
    const es = byDay[ymd(sel)] || [],
      f = fe[sel];
    panel = `<div class="evday"><h3>${evDow(sel)}, ${new Date(sel).getUTCDate()} ${evMon(sel)}</h3>${f ? evFeastRow({ t: sel, f }) : ''}${es.length ? es.map(evRow).join('') : `<p class="muted">${lang === 'en' ? 'No events on this day.' : 'Нема настани на овој ден.'}</p>`}</div>`;
  } else {
    const mev = evs.filter((e) => evEnd(e) >= first && evT(e) <= Date.UTC(st.evY, st.evM, nd));
    panel = mev.length
      ? `<div class="evday">${mev.map(evRow).join('')}</div>`
      : `<div class="evday"><p class="muted">${lang === 'en' ? 'No events this month yet.' : 'Засега нема настани овој месец.'}</p></div>`;
  }
  return `<div class="kal evcal"><div class="kal-h"><button class="ico" id="e-prev" aria-label="${lang === 'en' ? 'Previous month' : 'Претходен месец'}">‹</button><h2>${L(KMON)[st.evM]} ${st.evY}</h2><button class="ico" id="e-next" aria-label="${lang === 'en' ? 'Next month' : 'Следен месец'}">›</button></div>
    <div class="kg">${L(KDOW)
      .map((w, i) => `<div class="kw${i === 6 ? ' sun' : ''}">${w}</div>`)
      .join('')}${cells}</div>
    <div class="kal-legend"><span><i class="lg evdot"></i>${lang === 'en' ? 'Event' : 'Настан'}</span><span><b style="color:var(--wine)">✦</b> ${lang === 'en' ? 'Church feast' : 'Црковен празник'}</span></div></div>${panel}`;
}

export function drawEv() {
  const b = document.getElementById('ev-body');
  if (!b) return;
  b.innerHTML = st.evView === 'cal' ? evCal() : evList();
  if (st.evView === 'cal') {
    document.getElementById('e-prev').onclick = () => {
      st.evM--;
      if (st.evM < 0) {
        st.evM = 11;
        st.evY--;
      }
      st.evSel = null;
      drawEv();
    };
    document.getElementById('e-next').onclick = () => {
      st.evM++;
      if (st.evM > 11) {
        st.evM = 0;
        st.evY++;
      }
      st.evSel = null;
      drawEv();
    };
    b.querySelectorAll('[data-et]').forEach(
      (x) =>
        (x.onclick = () => {
          st.evSel = +x.dataset.et;
          drawEv();
          const p = b.querySelector('.evday');
          if (p) p.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }),
    );
  }
}

export function bindEv() {
  document.querySelectorAll('[data-ew]').forEach(
    (x) =>
      (x.onclick = () => {
        st.evWhere = x.dataset.ew;
        document.querySelectorAll('[data-ew]').forEach((y) => y.setAttribute('aria-pressed', y === x));
        drawEv();
      }),
  );
  document.querySelectorAll('[data-ec]').forEach(
    (x) =>
      (x.onclick = () => {
        st.evCat = x.dataset.ec;
        document.querySelectorAll('[data-ec]').forEach((y) => y.setAttribute('aria-pressed', y === x));
        drawEv();
      }),
  );
  document.querySelectorAll('[data-ev]').forEach(
    (x) =>
      (x.onclick = () => {
        st.evView = x.dataset.ev;
        document.querySelectorAll('[data-ev]').forEach((y) => y.setAttribute('aria-pressed', y === x));
        drawEv();
      }),
  );
  drawEv();
  const f = document.getElementById('ev-f');
  if (!f) return;
  f.date.min = new Date(todayUTC()).toISOString().slice(0, 10);
  f.onsubmit = async (ev) => {
    ev.preventDefault();
    const bad = [...f.querySelectorAll('[required]')].find((x) =>
      x.type === 'checkbox' ? !x.checked : !x.checkValidity(),
    );
    if (bad) {
      toast(
        bad.type === 'checkbox'
          ? lang === 'en'
            ? 'Please confirm the details.'
            : 'Потврдете ги податоците.'
          : lang === 'en'
            ? 'Please fill in the required fields.'
            : 'Пополнете ги задолжителните полиња.',
      );
      bad.focus();
      return;
    }
    const body = new URLSearchParams(new FormData(f));
    body.set('lang', lang);
    try {
      const r = await fetch('/api/events', { method: 'POST', body });
      const j = await r.json();
      if (!r.ok || !j.ok) throw 0;
      f.reset();
      toast(
        lang === 'en'
          ? 'Thank you! Your event has been sent to the editors and will appear after review.'
          : 'Ви благодариме! Настанот е испратен на редакцијата и ќе се појави по прегледот.',
      );
    } catch (_) {
      toast(
        lang === 'en'
          ? 'The suggestion could not be sent right now. Please try again later.'
          : 'Предлогот не можеше да се испрати во моментов. Обидете се подоцна.',
      );
    }
  };
}

export function loadEvents() {
  if (st.evLoaded) return;
  st.evLoaded = true;
  fetch('/api/events')
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => {
      if (Array.isArray(j) && j.length) {
        st.EVENTS = j;
        const h = currentId();
        if (h === 'nastani' || h === 'home') route();
      }
    })
    .catch(() => {});
}

export function homeEventTile() {
  const n = evNext();
  if (!n)
    return `<a class="tile" href="#nastani"><span class="evico" aria-hidden="true">${svg('cal')}</span><div class="tx"><h3>${lang === 'en' ? 'Events' : 'Настани'}</h3><p>${lang === 'en' ? 'New events will be announced soon.' : 'Наскоро нови настани.'}</p></div><img src="${IMG.dancers}" alt=""></a>`;
  const t = evT(n);
  return `<a class="tile" href="#nastani"><span class="dblock" aria-hidden="true"><b>${new Date(t).getUTCDate()}</b><i>${evMon(t, 1)}</i></span><div class="tx"><h3>${lang === 'en' ? 'Events' : 'Настани'}</h3><p>${LS(n.t)}, ${LS(n.city)}, ${new Date(t).getUTCDate()} ${evMon(t)}</p></div><img src="${IMG.dancers}" alt=""></a>`;
}
