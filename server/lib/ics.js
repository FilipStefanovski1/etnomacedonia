import { EV_ST } from '../../web/src/data/events.js';
import { DAY, churchYear, fastPeriods, ymd } from '../../web/src/lib/church-year.js';

/** Builds iCalendar (RFC 5545) files for events. Times are local to the event's state (TZID). */

const pick = (v) => (v == null ? '' : typeof v === 'string' ? v : v.en || v.mk || '');
const esc = (s) =>
  pick(s)
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/([,;])/g, '\\$1');
const compact = (d, hm) => d.replace(/-/g, '') + (hm ? 'T' + hm.replace(':', '') + '00' : '');

/** Folds long lines at 75 octets as the spec asks. */
function fold(line) {
  const out = [];
  let cur = '';
  for (const ch of line) {
    if (Buffer.byteLength(cur + ch) > 74) {
      out.push(cur);
      cur = ' ' + ch;
    } else cur += ch;
  }
  out.push(cur);
  return out.join('\r\n');
}

function nextDay(d) {
  const t = new Date(d + 'T00:00:00Z');
  t.setUTCDate(t.getUTCDate() + 1);
  return t.toISOString().slice(0, 10);
}

function vevent(e, siteUrl) {
  const tz = EV_ST[e.st] || 'Australia/Melbourne';
  const lines = [
    'BEGIN:VEVENT',
    `UID:${e.id}@etnomacedonia`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
  ];
  if (e.from) {
    lines.push(`DTSTART;TZID=${tz}:${compact(e.d, e.from)}`);
    lines.push(`DTEND;TZID=${tz}:${compact(e.d, e.to || e.from)}`);
  } else {
    lines.push(`DTSTART;VALUE=DATE:${compact(e.d)}`, `DTEND;VALUE=DATE:${compact(nextDay(e.d2 || e.d))}`);
  }
  lines.push(`SUMMARY:${esc(e.t)}`);
  const desc = [pick(e.desc), e.org ? `Organiser: ${e.org}` : '', e.url || `${siteUrl}/nastani`]
    .filter(Boolean)
    .join('\n');
  lines.push(`DESCRIPTION:${esc(desc)}`);
  const loc = [pick(e.venue), e.addr].filter(Boolean).join(', ');
  if (loc) lines.push(`LOCATION:${esc(loc)}`);
  if (e.url) lines.push(`URL:${e.url}`);
  lines.push('END:VEVENT');
  return lines.map(fold).join('\r\n');
}

export function calendar(events, siteUrl, name = 'Etno Macedonia') {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Etno Macedonia//Events//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${esc(name)}`,
    ...events.map((e) => vevent(e, siteUrl)),
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}

/* ---------- Church calendar feed (subscribe once, updates itself) ---------- */

const LEVELS = { great: '✦ ', red: '', zad: '' };
const stamp = () => new Date().toISOString().replace(/[-:]|\.\d+/g, '');
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);

function allDay(uid, from, to, summary, desc) {
  return [
    'BEGIN:VEVENT',
    `UID:${uid}@etnomacedonia-church`,
    `DTSTAMP:${stamp()}`,
    `DTSTART;VALUE=DATE:${ymd(from).replace(/-/g, '')}`,
    `DTEND;VALUE=DATE:${ymd(to + DAY).replace(/-/g, '')}`,
    `SUMMARY:${esc(summary)}`,
    desc ? `DESCRIPTION:${esc(desc)}` : '',
    'TRANSP:TRANSPARENT',
    'END:VEVENT',
  ]
    .filter(Boolean)
    .map(fold)
    .join('\r\n');
}

/** Great feasts, red-letter days, memorial Saturdays and the four long fasts, this year and the next two. */
export function churchCalendar(lang, siteUrl, from = new Date().getUTCFullYear()) {
  const en = lang === 'en';
  const page = `${siteUrl}${en ? '/en' : ''}/kalendar`;
  const out = [];
  for (let y = from; y <= from + 2; y++) {
    const { days } = churchYear(y);
    for (const [d, list] of Object.entries(days)) {
      for (const f of list) {
        if (!(f.lvl in LEVELS)) continue;
        const t = Date.parse(d + 'T00:00:00Z');
        out.push(allDay(`${d}-${slug(f.en)}`, t, t, LEVELS[f.lvl] + (en ? f.en : f.mk), page));
      }
    }
    for (const p of fastPeriods(y)) {
      if (y === from + 2 && p.to > Date.UTC(y, 11, 31)) continue;
      out.push(allDay(`${ymd(p.from)}-fast-${slug(p.en)}`, p.from, p.to, (en ? p.en : p.mk), page));
    }
  }
  const name = en ? 'Macedonian Orthodox church calendar' : 'Македонски православен црковен календар';
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Etno Macedonia//Church calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${esc(name)}`,
    `X-WR-CALDESC:${esc(en ? 'Feasts, holy days, memorial Saturdays and fasts, from etnomacedonia.com' : 'Празници, црвени букви, задушници и пости, од etnomacedonia.com')}`,
    'REFRESH-INTERVAL;VALUE=DURATION:P7D',
    'X-PUBLISHED-TTL:P7D',
    ...out,
    'END:VCALENDAR',
    '',
  ]
    .map((l) => (l.includes('\r\n') ? l : fold(l)))
    .join('\r\n');
}
