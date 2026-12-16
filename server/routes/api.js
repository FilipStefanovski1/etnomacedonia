import crypto from 'node:crypto';
import { Hono } from 'hono';
import { db, now } from '../db.js';
import { config } from '../config.js';
import { sendMail, notifyEditors, mailEnabled } from '../lib/mail.js';
import { calendar, churchCalendar } from '../lib/ics.js';
import { field, isEmail, langOf, ok, fail, isBot, rateLimit, escapeHtml } from '../lib/http.js';
import { EV_CATS, EV_ST } from '../../web/src/data/events.js';
import { checkAll } from '../lib/watch.js';

export const api = new Hono();

const formLimit = rateLimit({ windowMs: 10 * 60_000, max: 8 });
const token = () => crypto.randomBytes(24).toString('base64url');

api.get('/health', (c) => ok(c));

/* ---------- newsletter (double opt-in) ---------- */

const NEWS = {
  mk: {
    subject: 'Потврдете ја пријавата за билтенот на Етно Македонија',
    body: (link, out) =>
      `Здраво,\n\nНекој (се надеваме вие) ја пријави оваа адреса за билтенот на Етно Македонија.\nЗа да ја потврдите пријавата, отворете ја врската:\n\n${link}\n\nАко не сте се пријавиле вие, игнорирајте ја оваа порака.\n\nОдјава во секое време: ${out}\n`,
  },
  en: {
    subject: 'Confirm your Etno Macedonia newsletter subscription',
    body: (link, out) =>
      `Hello,\n\nSomeone (hopefully you) signed this address up for the Etno Macedonia newsletter.\nTo confirm, open this link:\n\n${link}\n\nIf it was not you, ignore this email.\n\nUnsubscribe at any time: ${out}\n`,
  },
};

api.post('/subscribe', formLimit, async (c) => {
  const b = await c.req.parseBody();
  if (isBot(b)) return ok(c);
  const email = field(b.email, 190).toLowerCase();
  const lang = langOf(b.lang);
  if (!isEmail(email)) return fail(c, 'invalid_email');

  const row = await db.get('SELECT token, status FROM subscribers WHERE email = ?', email);
  if (row?.status === 'active') return ok(c, { status: 'already' });
  const tk = row?.token || token();

  // Without an email server there is no way to send the confirmation link, so the checkbox
  // consent on the form counts as the confirmation. With SMTP configured it is double opt-in.
  const status = mailEnabled ? 'pending' : 'active';
  const confirmed = mailEnabled ? null : now();
  if (row)
    await db.run(
      'UPDATE subscribers SET status = ?, lang = ?, confirmed_at = ? WHERE email = ?',
      status,
      lang,
      confirmed,
      email,
    );
  else
    await db.run(
      'INSERT INTO subscribers (email, lang, token, status, created_at, confirmed_at) VALUES (?, ?, ?, ?, ?, ?)',
      email,
      lang,
      tk,
      status,
      now(),
      confirmed,
    );
  if (!mailEnabled) return ok(c, { status: 'active' });

  const link = `${config.siteUrl}/api/subscribe/confirm?token=${tk}`;
  const out = `${config.siteUrl}/api/unsubscribe?token=${tk}`;
  try {
    await sendMail({ to: email, subject: NEWS[lang].subject, text: NEWS[lang].body(link, out) });
  } catch (err) {
    console.error('[subscribe] mail failed:', err.message);
    return fail(c, 'mail_failed', 502);
  }
  return ok(c, { status: 'pending' });
});

/** A tiny standalone page for the links people click in emails. */
const notice = (title, text) => `<!doctype html><html lang="mk"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)}</title>
<style>body{font:17px/1.6 Georgia,serif;background:#f7f1e6;color:#2b1d14;display:grid;place-items:center;min-height:100vh;margin:0;padding:16px}
main{max-width:30rem;background:#fff;border:1px solid #e6dccb;padding:28px 32px;border-radius:10px}h1{color:#8e1520;font-size:24px;margin:0 0 8px}a{color:#8e1520}</style>
<main><h1>${escapeHtml(title)}</h1><p>${text}</p><p><a href="/">Етно Македонија · Etno Macedonia</a></p></main></html>`;

api.get('/subscribe/confirm', async (c) => {
  const tk = c.req.query('token') || '';
  const r = await db.run(
    "UPDATE subscribers SET status = 'active', confirmed_at = ? WHERE token = ? AND status != 'unsubscribed'",
    now(),
    tk,
  );
  if (!r.changes) return c.html(notice('Врската не важи', 'The link is not valid or has expired.'), 404);
  return c.html(
    notice(
      'Пријавата е потврдена',
      'Благодариме! Ќе ги добивате новите приказни еднаш месечно.<br>Thank you, you are subscribed.',
    ),
  );
});

api.get('/unsubscribe', async (c) => {
  const tk = c.req.query('token') || '';
  const r = await db.run("UPDATE subscribers SET status = 'unsubscribed' WHERE token = ?", tk);
  if (!r.changes) return c.html(notice('Врската не важи', 'The link is not valid.'), 404);
  return c.html(
    notice('Одјавени сте', 'Нема повеќе да добивате билтен од нас.<br>You have been unsubscribed.'),
  );
});

/* ---------- contact form ---------- */

api.post('/contact', formLimit, async (c) => {
  const b = await c.req.parseBody();
  if (isBot(b)) return ok(c);
  const m = {
    first: field(b.first, 80),
    last: field(b.last, 80),
    email: field(b.email, 190),
    msg: field(b.msg, 3000),
    lang: langOf(b.lang),
  };
  if (!m.first || !m.last || !m.msg || !isEmail(m.email)) return fail(c, 'missing_fields');
  await db.run(
    'INSERT INTO messages (first_name, last_name, email, body, lang, created_at) VALUES (?, ?, ?, ?, ?, ?)',
    m.first,
    m.last,
    m.email,
    m.msg,
    m.lang,
    now(),
  );
  await notifyEditors(
    `Нова порака од ${m.first} ${m.last}`,
    `${m.msg}\n\n${m.first} ${m.last} <${m.email}>`,
    m.email,
  );
  return ok(c);
});

/* ---------- dictionary error reports ---------- */

api.post('/report', formLimit, async (c) => {
  const b = await c.req.parseBody();
  if (isBot(b)) return ok(c);
  const word = field(b.word, 120);
  const msg = field(b.message, 2000);
  const email = field(b.email, 190);
  if (!word || !msg) return fail(c, 'missing_fields');
  if (email && !isEmail(email)) return fail(c, 'invalid_email');
  await db.run(
    'INSERT INTO reports (word, direction, body, email, lang, created_at) VALUES (?, ?, ?, ?, ?, ?)',
    word,
    b.dir === 'en' ? 'en' : 'mk',
    msg,
    email || null,
    langOf(b.lang),
    now(),
  );
  await notifyEditors(`Пријава за грешка: ${word}`, msg, email || undefined);
  return ok(c);
});

/* ---------- events ---------- */

const approved = async () =>
  (await db.all("SELECT data FROM events WHERE status = 'approved' ORDER BY day")).map((r) =>
    JSON.parse(r.data),
  );

api.get('/events', async (c) => {
  c.header('Cache-Control', 'public, max-age=300');
  return c.json(await approved());
});

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

api.post('/events', formLimit, async (c) => {
  const b = await c.req.parseBody();
  if (isBot(b)) return ok(c);
  const title = field(b.title, 140);
  const date = field(b.date, 10);
  const from = field(b.from, 5);
  const to = field(b.to, 5);
  const email = field(b.email, 190);
  const url = field(b.url, 300);
  if (!title || !DATE_RE.test(date) || !isEmail(email)) return fail(c, 'missing_fields');
  if ((from && !TIME_RE.test(from)) || (to && !TIME_RE.test(to))) return fail(c, 'invalid_time');
  if (url && !/^https?:\/\//i.test(url)) return fail(c, 'invalid_url');

  const slug = title
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);
  const id = `${slug || 'event'}-${date}-${crypto.randomBytes(3).toString('hex')}`;
  const cat = field(b.cat, 30);
  const st = field(b.st, 5);
  const text = (v, max) => field(v, max) || undefined;
  const ev = {
    id,
    d: date,
    from: from || undefined,
    to: to || undefined,
    st: EV_ST[st] ? st : undefined,
    cats: EV_CATS[cat] ? [cat] : [],
    t: { mk: title, en: title },
    desc: b.desc ? { mk: field(b.desc, 1000), en: field(b.desc, 1000) } : undefined,
    venue: text(b.venue, 140),
    addr: text(b.addr, 200),
    city: text(b.city, 80),
    org: text(b.org, 140),
    url: url || undefined,
  };
  await db.run(
    'INSERT INTO events (id, day, data, status, submitter_email, created_at) VALUES (?, ?, ?, ?, ?, ?)',
    id,
    date,
    JSON.stringify(ev),
    'pending',
    email,
    now(),
  );
  await notifyEditors(
    `Предлог настан: ${title}`,
    `${title}\n${date} ${from}${to ? '–' + to : ''}\n${ev.venue || ''} ${ev.city || ''}\n\nОдобри во админ панелот: ${config.siteUrl}/admin/events`,
    email,
  );
  return ok(c);
});

api.get('/calendar.ics', async (c) => {
  c.header('Content-Type', 'text/calendar; charset=utf-8');
  c.header('Cache-Control', 'public, max-age=900');
  return c.body(calendar(await approved(), config.siteUrl));
});

// The church calendar to subscribe to: /api/church.ics (Macedonian) or /api/church.ics?lang=en.
api.get('/church.ics', (c) => {
  c.header('Content-Type', 'text/calendar; charset=utf-8');
  c.header('Cache-Control', 'public, max-age=86400');
  return c.body(churchCalendar(c.req.query('lang') === 'en' ? 'en' : 'mk', config.siteUrl));
});

api.get('/events/:file', async (c) => {
  const id = c.req.param('file').replace(/\.ics$/, '');
  const row = await db.get("SELECT data FROM events WHERE id = ? AND status = 'approved'", id);
  if (!row) return c.notFound();
  const e = JSON.parse(row.data);
  c.header('Content-Type', 'text/calendar; charset=utf-8');
  c.header('Content-Disposition', `attachment; filename="${id}.ics"`);
  return c.body(calendar([e], config.siteUrl));
});

/* ---------- weekly watchlist check (Vercel Cron) ---------- */

api.get('/cron/watch', async (c) => {
  const secret = process.env.CRON_SECRET;
  if (!secret) return fail(c, 'cron_disabled', 503);
  const auth = c.req.header('authorization') || '';
  const a = crypto.createHash('sha256').update(auth).digest();
  const b = crypto.createHash('sha256').update(`Bearer ${secret}`).digest();
  if (!crypto.timingSafeEqual(a, b)) return fail(c, 'unauthorized', 401);
  return ok(c, await checkAll());
});

api.notFound((c) => fail(c, 'not_found', 404));
api.onError((err, c) => {
  console.error('[api]', err);
  return fail(c, 'server_error', 500);
});
