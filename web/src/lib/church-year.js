// Church-year dates, shared by the calendar page and the server's calendar feed (no browser code here).
import { FIXED, MOVABLE } from '../data/church.js';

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

// The four long fasts of the year, as [first day, last day] in UTC ms, with their names.
export function fastPeriods(y) {
  const P = pascha(y);
  const out = [
    { from: P - 48 * DAY, to: P - DAY, mk: 'Велигденски пост', en: 'Great Lent (until Easter)' },
    { from: Date.UTC(y, 7, 14), to: Date.UTC(y, 7, 27), mk: 'Богородичен пост', en: 'Dormition Fast' },
    { from: Date.UTC(y, 10, 28), to: Date.UTC(y + 1, 0, 6), mk: 'Божиќен пост', en: 'Nativity (Christmas) Fast' },
  ];
  // The Apostles' fast runs from the Monday after All Saints' Sunday to 11 July; some years it is very short.
  const ap = P + 57 * DAY,
    apEnd = Date.UTC(y, 6, 11);
  if (ap <= apEnd) out.push({ from: ap, to: apEnd, mk: 'Петровски пост', en: 'Apostles’ Fast (Petrovden)' });
  return out.sort((a, b) => a.from - b.from);
}
