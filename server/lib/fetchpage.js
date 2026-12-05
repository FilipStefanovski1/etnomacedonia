/**
 * Fetches public web pages for the editors' tools (link importer, watchlist) and reads them.
 *
 *   fetchPage(url)         -> { url, html }   public http(s) pages only, size- and time-capped
 *   readEvent(html, url)   -> draft event fields plus notes on what could not be found
 *   pageText(html)         -> visible text, one block per line, for change detection
 */
import dns from 'node:dns/promises';
import net from 'node:net';

const UA = 'Mozilla/5.0 (compatible; EtnoMacedoniaBot/1.0; community events listing)';
const MAX_BYTES = 2_000_000;
const TIMEOUT_MS = 12_000;
const MAX_REDIRECTS = 4;

/* ---------- fetching ---------- */

/** True for loopback, private, link-local, CGNAT and other non-public addresses. */
function isPrivate(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split('.').map(Number);
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 198 && (b === 18 || b === 19)) ||
      a >= 224
    );
  }
  const v = ip.toLowerCase();
  if (v.startsWith('::ffff:')) return isPrivate(v.slice(7));
  return v === '::' || v === '::1' || /^f[cd]/.test(v) || /^fe[89ab]/.test(v) || v.startsWith('ff');
}

async function assertPublic(u) {
  if (!/^https?:$/.test(u.protocol)) throw new Error('Само http и https линкови.');
  if (u.username || u.password) throw new Error('Линкот не смее да содржи корисничко име.');
  if (u.port && !['80', '443'].includes(u.port)) throw new Error('Линкот користи необична порта.');
  const host = u.hostname.replace(/^\[|\]$/g, '');
  const ips = net.isIP(host) ? [host] : (await dns.lookup(host, { all: true })).map((r) => r.address);
  if (!ips.length || ips.some(isPrivate)) throw new Error('Оваа адреса не е јавна страница.');
}

/** GETs a public page, following redirects by hand so every hop is checked. */
export async function fetchPage(raw) {
  let u;
  try {
    u = new URL(String(raw).trim());
  } catch {
    throw new Error('Ова не е валиден линк.');
  }
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    await assertPublic(u);
    const res = await fetch(u, {
      redirect: 'manual',
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: {
        'User-Agent': UA,
        Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.5',
        'Accept-Language': 'mk,en;q=0.8',
      },
    });
    if (res.status >= 300 && res.status < 400 && res.headers.get('location')) {
      u = new URL(res.headers.get('location'), u);
      continue;
    }
    if (!res.ok) throw new Error(`Страницата одговори со ${res.status}.`);
    const type = res.headers.get('content-type') || '';
    if (type && !/html|xml|text\/plain/i.test(type)) throw new Error('Линкот не води до веб-страница.');
    // Read at most MAX_BYTES.
    const reader = res.body.getReader();
    const chunks = [];
    let size = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      chunks.push(value);
      if (size >= MAX_BYTES) {
        await reader.cancel();
        break;
      }
    }
    const html = new TextDecoder('utf-8', { fatal: false }).decode(Buffer.concat(chunks));
    return { url: u.toString(), html };
  }
  throw new Error('Премногу пренасочувања.');
}

/* ---------- reading ---------- */

const ENT = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  ndash: '–',
  mdash: '—',
  rsquo: '’',
  lsquo: '‘',
  hellip: '…',
};
export const decode = (s) =>
  String(s ?? '')
    .replace(/&#x([0-9a-f]+);/gi, (_, x) => String.fromCodePoint(parseInt(x, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m);

const clean = (s) => decode(s).replace(/\s+/g, ' ').trim();

/** Visible text of a page, one block per line. */
export function pageText(html) {
  return decode(
    String(html)
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<(script|style|noscript|svg|template|iframe|head)\b[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<(br|\/p|\/div|\/li|\/h\d|\/tr|\/section|\/article|\/header|\/footer|hr)\b[^>]*>/gi, '\n')
      .replace(/<[^>]+>/g, ' '),
  )
    .split('\n')
    .map((l) => l.replace(/\s+/g, ' ').trim())
    .filter((l) => l.length > 1)
    .join('\n');
}

function meta(html, key) {
  const re = new RegExp(`<meta[^>]+(?:property|name)=["']${key}["'][^>]*>`, 'i');
  const tag = html.match(re)?.[0];
  return tag ? clean(tag.match(/content=["']([^"']*)["']/i)?.[1] || '') : '';
}

/** Every schema.org object of an Event type in the page's JSON-LD blocks. */
function jsonLdEvents(html) {
  const out = [];
  const walk = (n) => {
    if (!n || typeof n !== 'object') return;
    if (Array.isArray(n)) return n.forEach(walk);
    const t = [].concat(n['@type'] || []);
    if (t.some((x) => /Event$/.test(String(x)))) out.push(n);
    if (n['@graph']) walk(n['@graph']);
  };
  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      walk(JSON.parse(m[1].trim()));
    } catch {
      /* broken JSON-LD is common; skip it */
    }
  }
  return out;
}

const MONTHS = {
  jan: 1,
  feb: 2,
  mar: 3,
  apr: 4,
  may: 5,
  jun: 6,
  jul: 7,
  aug: 8,
  sep: 9,
  oct: 10,
  nov: 11,
  dec: 12,
  јан: 1,
  фев: 2,
  мар: 3,
  апр: 4,
  мај: 5,
  јун: 6,
  јул: 7,
  авг: 8,
  сеп: 9,
  окт: 10,
  ное: 11,
  дек: 12,
};
const pad = (n) => String(n).padStart(2, '0');
const iso = (y, m, d) =>
  m >= 1 && m <= 12 && d >= 1 && d <= 31 && y >= 2000 && y < 2100 ? `${y}-${pad(m)}-${pad(d)}` : '';

/** Dates written out in page text, in the order they appear: "20 June 2026", "June 20, 2026", "20.06.2026", "2026-06-20". */
export function findDates(text) {
  const found = [];
  const add = (i, v) => v && found.push([i, v]);
  const mon = (w) => MONTHS[w.slice(0, 3).toLowerCase()];
  for (const m of text.matchAll(
    /\b(\d{1,2})(?:st|nd|rd|th)?\s+(?:of\s+)?([A-Za-zА-Яа-яЃЌЉЊЏЅЈѓќљњџѕј]{3,})\.?,?\s+(20\d\d)\b/g,
  ))
    if (mon(m[2])) add(m.index, iso(+m[3], mon(m[2]), +m[1]));
  for (const m of text.matchAll(/\b([A-Za-z]{3,})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(20\d\d)\b/g))
    if (mon(m[1])) add(m.index, iso(+m[3], mon(m[1]), +m[2]));
  for (const m of text.matchAll(/\b(\d{1,2})[./](\d{1,2})[./](20\d\d)\b/g))
    add(m.index, iso(+m[3], +m[2], +m[1]));
  for (const m of text.matchAll(/\b(20\d\d)-(\d\d)-(\d\d)\b/g)) add(m.index, iso(+m[1], +m[2], +m[3]));
  return found.sort((a, b) => a[0] - b[0]).map((x) => x[1]);
}

/** "7pm", "7:30 pm", "19:00" -> "19:00". */
export function findTimes(text) {
  const out = [];
  for (const m of text.matchAll(
    /\b(\d{1,2})(?:[:.](\d\d))?\s*(am|pm|a\.m\.|p\.m\.)|\b([01]?\d|2[0-3]):([0-5]\d)\b/gi,
  )) {
    let hh, mm;
    if (m[3]) {
      hh = (+m[1] % 12) + (/^p/i.test(m[3]) ? 12 : 0);
      mm = +(m[2] || 0);
      if (+m[1] > 12) continue;
    } else {
      hh = +m[4];
      mm = +m[5];
    }
    out.push(`${pad(hh)}:${pad(mm)}`);
  }
  return out;
}

const STATES = ['NSW', 'VIC', 'QLD', 'WA', 'SA', 'TAS', 'ACT', 'NT'];
const CITY_ST = {
  melbourne: 'VIC',
  geelong: 'VIC',
  thomastown: 'VIC',
  epping: 'VIC',
  'mill park': 'VIC',
  richmond: 'VIC',
  preston: 'VIC',
  kinglake: 'VIC',
  sydney: 'NSW',
  rockdale: 'NSW',
  wollongong: 'NSW',
  'port kembla': 'NSW',
  newcastle: 'NSW',
  queanbeyan: 'NSW',
  brisbane: 'QLD',
  'gold coast': 'QLD',
  perth: 'WA',
  adelaide: 'SA',
  hobart: 'TAS',
  canberra: 'ACT',
  darwin: 'NT',
  auckland: 'NZ',
  wellington: 'NZ',
};

function guessState(text) {
  const st = text.match(new RegExp(`\\b(${STATES.join('|')})\\b\\s*\\d{0,4}`))?.[1];
  if (st) return st;
  const low = text.toLowerCase();
  for (const [city, s] of Object.entries(CITY_ST)) if (low.includes(city)) return s;
  return '';
}

/**
 * Greek "Pan-Macedonian" associations use the word Macedonian for a different community.
 * Their events must never be imported by mistake, so the importer warns loudly.
 */
const NOT_OURS = /pan-?macedonian|pammakedon|παμμακεδον|greek macedonian|ελληνικ|dimitria festival|μακεδον/i;

const CATS = [
  ['vera', /church|liturg|slava|patron|orthodox|црк|литург|слава|богослуж|манастир/i],
  ['deca', /kids|children|деца|детск/i],
  ['mladi', /youth|young|student|млади|студент/i],
  [
    'kultura',
    /dance|folk|concert|music|festival|film|book|exhibit|танц|концерт|музик|фестивал|изложб|кукд|kud/i,
  ],
];

/** Reads a page into a draft event. Fields it is unsure of are left empty and listed in `notes`. */
export function readEvent(html, url) {
  const ld = jsonLdEvents(html)[0];
  const text = pageText(html);
  const notes = [];

  const ldPlace = [].concat(ld?.location || [])[0] || {};
  const ldAddr = typeof ldPlace.address === 'string' ? ldPlace.address : ldPlace.address || {};
  const title = clean(
    ld?.name ||
      meta(html, 'og:title') ||
      meta(html, 'twitter:title') ||
      html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ||
      '',
  );
  const desc = clean(
    ld?.description || meta(html, 'og:description') || meta(html, 'description') || '',
  ).slice(0, 1000);
  const site = meta(html, 'og:site_name');

  let date = '';
  let from = '';
  let to = '';
  if (ld?.startDate) {
    const s = String(ld.startDate);
    date = s.slice(0, 10);
    from = s.match(/T(\d\d:\d\d)/)?.[1] || '';
    to = String(ld.endDate || '').match(/T(\d\d:\d\d)/)?.[1] || '';
    notes.push('Датумот е од податоците на страницата (schema.org).');
  } else {
    const timeTag = html.match(/<time[^>]+datetime=["'](20\d\d-\d\d-\d\d)(?:T(\d\d:\d\d))?/i);
    // Prefer dates in the title and description, then the body.
    const dates = [...findDates(`${title} ${desc}`), ...findDates(text)];
    const today = new Date().toISOString().slice(0, 10);
    date = timeTag?.[1] || dates.find((d) => d >= today) || dates[0] || '';
    const times = findTimes(`${title} ${desc}\n${text.slice(0, 6000)}`);
    from = timeTag?.[2] || times[0] || '';
    to = times[1] && times[1] > from ? times[1] : '';
    if (date) notes.push('Датумот е пронајден во текстот: проверете го.');
    else notes.push('Не најдов датум: внесете го рачно.');
    if (date && date < today) notes.push('Пронајдениот датум е во минатото.');
  }
  if (!from) notes.push('Не најдов време.');

  const venue = clean(ldPlace.name || '');
  const addr = clean(
    typeof ldAddr === 'string'
      ? ldAddr
      : [ldAddr.streetAddress, ldAddr.addressLocality, ldAddr.addressRegion, ldAddr.postalCode]
          .filter(Boolean)
          .join(', '),
  );
  const city = clean(typeof ldAddr === 'object' ? ldAddr.addressLocality || '' : '');
  if (!venue && !addr) notes.push('Не најдов место: внесете го рачно.');

  const org = clean([].concat(ld?.organizer || [])[0]?.name || site || '');
  const all = `${title}\n${desc}\n${text.slice(0, 20000)}`;
  const st = guessState(`${addr} ${venue} ${city} ${title} ${desc}`) || guessState(text.slice(0, 20000));
  const cat = CATS.find(([, re]) => re.test(`${title} ${desc}`))?.[0] || 'zaednica';

  const warn = NOT_OURS.test(all)
    ? 'Страницата спомнува грчки „Пан-македонски“ здруженија. Проверете дали настанот е навистина од македонската заедница.'
    : '';

  return { title, desc, date, from, to, venue, addr, city, st, cat, org, url, notes, warn };
}
