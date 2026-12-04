import crypto from 'node:crypto';
import { Hono } from 'hono';
import { getSignedCookie, setSignedCookie, deleteCookie } from 'hono/cookie';
import { db } from '../db.js';
import { config } from '../config.js';
import { escapeHtml as h, rateLimit } from '../lib/http.js';

/** Editors' panel: messages, dictionary reports, event review, newsletter list. */
export const admin = new Hono();

const COOKIE = 'em_admin';
const SESSION_DAYS = 14;

function samePassword(a, b) {
  const x = crypto.createHash('sha256').update(a).digest();
  const y = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(x, y);
}

const page = (title, body, nav = true) => `<!doctype html><html lang="mk"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${h(title)} · Етно Македонија</title>
<style>
:root{--wine:#8e1520;--ink:#2b1d14;--muted:#6f6158;--line:#e6dccb;--bg:#f7f1e6}
*{box-sizing:border-box}body{margin:0;font:15px/1.5 system-ui,sans-serif;background:var(--bg);color:var(--ink)}
header{background:var(--wine);color:#fff;padding:12px 16px;display:flex;gap:18px;flex-wrap:wrap;align-items:center}
header b{font-family:Georgia,serif;font-size:18px;margin-right:auto}header a{color:#fff;text-decoration:none;opacity:.85}header a:hover{opacity:1}
main{max-width:1100px;margin:0 auto;padding:20px 16px 60px}h1{font-family:Georgia,serif;color:var(--wine);margin:0 0 16px}
.card{background:#fff;border:1px solid var(--line);border-radius:10px;padding:14px 16px;margin:0 0 12px}
.card.dim{opacity:.6}.meta{color:var(--muted);font-size:13px}.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
pre{white-space:pre-wrap;font:inherit;margin:8px 0}button,.btn{font:inherit;border:1px solid var(--wine);background:#fff;color:var(--wine);border-radius:6px;padding:5px 12px;cursor:pointer;text-decoration:none}
button.primary{background:var(--wine);color:#fff}form.inline{display:inline}
.tabs{display:flex;gap:6px;margin:0 0 14px}.tabs a{padding:4px 10px;border-radius:999px;border:1px solid var(--line);text-decoration:none;color:var(--ink);background:#fff}.tabs a[aria-current]{background:var(--ink);color:#fff}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px}.stats a{display:block;text-decoration:none;color:inherit}.stats b{display:block;font-size:30px;color:var(--wine);font-family:Georgia,serif}
input[type=password]{font:inherit;padding:8px 10px;border:1px solid var(--line);border-radius:6px;width:100%;margin:8px 0 12px}
table{border-collapse:collapse;width:100%;background:#fff}td,th{border-bottom:1px solid var(--line);padding:6px 8px;text-align:left;font-size:14px}
</style></head><body>
${nav ? `<header><b>Етно Македонија · админ</b><a href="/admin">Преглед</a><a href="/admin/events">Настани</a><a href="/admin/messages">Пораки</a><a href="/admin/reports">Речник</a><a href="/admin/subscribers">Билтен</a><form class="inline" method="post" action="/admin/logout"><button>Одјава</button></form></header>` : ''}
<main>${body}</main></body></html>`;

/* ---------- auth ---------- */

admin.use('*', async (c, next) => {
  if (!config.adminPassword)
    return c.html(
      page('Исклучено', '<h1>Админ панелот е исклучен</h1><p>Поставете ADMIN_PASSWORD во .env.</p>', false),
      503,
    );
  if (c.req.path === '/admin/login') return next();
  const until = Number(await getSignedCookie(c, config.sessionSecret, COOKIE));
  if (!until || until < Date.now()) return c.redirect('/admin/login');
  await next();
});

admin.get('/login', (c) =>
  c.html(
    page(
      'Најава',
      `<div class="card" style="max-width:380px;margin:12vh auto 0"><h1>Најава</h1>
      <form method="post" action="/admin/login"><label>Лозинка<input type="password" name="password" autofocus required></label>
      <button class="primary">Најави се</button></form>${c.req.query('e') ? '<p class="meta">Погрешна лозинка.</p>' : ''}</div>`,
      false,
    ),
  ),
);

admin.post('/login', rateLimit({ windowMs: 15 * 60_000, max: 10 }), async (c) => {
  const { password } = await c.req.parseBody();
  if (typeof password !== 'string' || !samePassword(password, config.adminPassword))
    return c.redirect('/admin/login?e=1');
  const until = Date.now() + SESSION_DAYS * 864e5;
  await setSignedCookie(c, COOKIE, String(until), config.sessionSecret, {
    path: '/admin',
    httpOnly: true,
    sameSite: 'Strict',
    secure: config.isProd,
    maxAge: SESSION_DAYS * 86400,
  });
  return c.redirect('/admin');
});

admin.post('/logout', (c) => {
  deleteCookie(c, COOKIE, { path: '/admin' });
  return c.redirect('/admin/login');
});

/* ---------- dashboard ---------- */

const count = async (sql) => Number((await db.get(sql)).n);

admin.get('/', async (c) => {
  const s = [
    [
      '/admin/events?s=pending',
      'настани чекаат одобрување',
      await count("SELECT count(*) n FROM events WHERE status='pending'"),
    ],
    ['/admin/messages', 'непрочитани пораки', await count('SELECT count(*) n FROM messages WHERE is_read=0')],
    [
      '/admin/reports',
      'отворени пријави за речникот',
      await count('SELECT count(*) n FROM reports WHERE resolved=0'),
    ],
    [
      '/admin/subscribers',
      'активни претплатници',
      await count("SELECT count(*) n FROM subscribers WHERE status='active'"),
    ],
  ];
  return c.html(
    page(
      'Преглед',
      `<h1>Преглед</h1><div class="stats">${s.map(([u, l, n]) => `<a class="card" href="${u}"><b>${n}</b>${l}</a>`).join('')}</div>`,
    ),
  );
});

/* ---------- events ---------- */

const STATUS = { pending: 'Чекаат', approved: 'Објавени', rejected: 'Одбиени' };

admin.get('/events', async (c) => {
  const s = STATUS[c.req.query('s')] ? c.req.query('s') : 'pending';
  const rows = await db.all('SELECT * FROM events WHERE status = ? ORDER BY day', s);
  const tabs = Object.entries(STATUS)
    .map(([k, l]) => `<a href="?s=${k}"${k === s ? ' aria-current="page"' : ''}>${l}</a>`)
    .join('');
  const list = rows
    .map((r) => {
      const e = JSON.parse(r.data);
      const t = (v) => (typeof v === 'string' ? v : v?.mk || v?.en || '');
      const act = (status, label, primary) =>
        `<form class="inline" method="post" action="/admin/events/${encodeURIComponent(r.id)}"><input type="hidden" name="status" value="${status}"><button${primary ? ' class="primary"' : ''}>${label}</button></form>`;
      return `<div class="card"><b>${h(t(e.t))}</b>
        <div class="meta">${h(e.d)} ${h(e.from || '')}${e.to ? '–' + h(e.to) : ''} · ${h([t(e.venue), e.addr, t(e.city), e.st].filter(Boolean).join(', '))}</div>
        ${e.desc ? `<pre>${h(t(e.desc))}</pre>` : ''}
        <div class="meta">${e.org ? 'Организатор: ' + h(e.org) + ' · ' : ''}${e.url ? `<a href="${h(e.url)}" target="_blank" rel="noopener">${h(e.url)}</a> · ` : ''}${r.submitter_email ? 'Предложил: ' + h(r.submitter_email) : 'од сајтот'}</div>
        <div class="row" style="margin-top:8px">${s !== 'approved' ? act('approved', 'Објави', true) : ''}${s !== 'rejected' ? act('rejected', 'Одбиј') : ''}${act('delete', 'Избриши')}</div></div>`;
    })
    .join('');
  return c.html(
    page(
      'Настани',
      `<h1>Настани</h1><nav class="tabs">${tabs}</nav>${list || '<p class="meta">Нема настани тука.</p>'}`,
    ),
  );
});

admin.post('/events/:id', async (c) => {
  const id = c.req.param('id');
  const { status } = await c.req.parseBody();
  if (status === 'delete') await db.run('DELETE FROM events WHERE id = ?', id);
  else if (STATUS[status]) await db.run('UPDATE events SET status = ? WHERE id = ?', status, id);
  return c.redirect(c.req.header('referer') || '/admin/events');
});

/* ---------- messages ---------- */

admin.get('/messages', async (c) => {
  const rows = await db.all('SELECT * FROM messages ORDER BY id DESC LIMIT 200');
  const list = rows
    .map(
      (
        m,
      ) => `<div class="card${m.is_read ? ' dim' : ''}"><b>${h(m.first_name)} ${h(m.last_name)}</b> · <a href="mailto:${h(m.email)}">${h(m.email)}</a>
      <div class="meta">${h(m.created_at)} UTC · ${m.lang.toUpperCase()}</div><pre>${h(m.body)}</pre>
      <form class="inline" method="post" action="/admin/messages/${m.id}"><button>${m.is_read ? 'Означи непрочитана' : 'Означи прочитана'}</button></form></div>`,
    )
    .join('');
  return c.html(page('Пораки', `<h1>Пораки</h1>${list || '<p class="meta">Нема пораки.</p>'}`));
});

admin.post('/messages/:id', async (c) => {
  await db.run('UPDATE messages SET is_read = 1 - is_read WHERE id = ?', Number(c.req.param('id')));
  return c.redirect('/admin/messages');
});

/* ---------- dictionary reports ---------- */

admin.get('/reports', async (c) => {
  const rows = await db.all('SELECT * FROM reports ORDER BY resolved, id DESC LIMIT 300');
  const list = rows
    .map(
      (
        r,
      ) => `<div class="card${r.resolved ? ' dim' : ''}"><b>${h(r.word)}</b> <span class="meta">(${r.direction === 'en' ? 'EN → MK' : 'MK'})</span>
      <div class="meta">${h(r.created_at)} UTC${r.email ? ' · ' + h(r.email) : ''}</div><pre>${h(r.body)}</pre>
      <form class="inline" method="post" action="/admin/reports/${r.id}"><button>${r.resolved ? 'Отвори пак' : 'Решено'}</button></form></div>`,
    )
    .join('');
  return c.html(page('Речник', `<h1>Пријави за речникот</h1>${list || '<p class="meta">Нема пријави.</p>'}`));
});

admin.post('/reports/:id', async (c) => {
  await db.run('UPDATE reports SET resolved = 1 - resolved WHERE id = ?', Number(c.req.param('id')));
  return c.redirect('/admin/reports');
});

/* ---------- newsletter ---------- */

admin.get('/subscribers', async (c) => {
  const rows = await db.all('SELECT email, lang, status, created_at, confirmed_at FROM subscribers ORDER BY id DESC');
  const tr = rows
    .map(
      (r) =>
        `<tr><td>${h(r.email)}</td><td>${r.lang}</td><td>${r.status}</td><td>${h(r.confirmed_at || r.created_at)}</td></tr>`,
    )
    .join('');
  return c.html(
    page(
      'Билтен',
      `<h1>Билтен</h1><p><a class="btn" href="/admin/subscribers.csv">Преземи CSV (активни)</a></p>
      <table><thead><tr><th>Е-пошта</th><th>Јазик</th><th>Статус</th><th>Датум</th></tr></thead><tbody>${tr}</tbody></table>`,
    ),
  );
});

admin.get('/subscribers.csv', async (c) => {
  const rows = await db.all("SELECT email, lang, confirmed_at FROM subscribers WHERE status = 'active' ORDER BY email");
  const csv = [
    'email,lang,confirmed_at',
    ...rows.map((r) =>
      [r.email, r.lang, r.confirmed_at].map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','),
    ),
  ].join('\n');
  c.header('Content-Type', 'text/csv; charset=utf-8');
  c.header('Content-Disposition', 'attachment; filename="subscribers.csv"');
  return c.body(csv + '\n');
});
