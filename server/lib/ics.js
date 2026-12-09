import { EV_ST } from '../../web/src/data/events.js';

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
  const desc = [pick(e.desc), e.org ? `Organiser: ${e.org}` : '', e.url || `${siteUrl}/#nastani`]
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
