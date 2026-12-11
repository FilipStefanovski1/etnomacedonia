import crypto from 'node:crypto';
import { Hono } from 'hono';
import { getSignedCookie, setSignedCookie, deleteCookie } from 'hono/cookie';
import { db, now } from '../db.js';
import { config } from '../config.js';
import { escapeHtml as h, rateLimit } from '../lib/http.js';
import { fetchPage, readEvent } from '../lib/fetchpage.js';
import { checkAll, checkOne } from '../lib/watch.js';
import { mailEnabled, sendMail } from '../lib/mail.js';
import { EV_CATS, EV_ST } from '../../web/src/data/events.js';

/** Editors' panel: messages, dictionary reports, event review, newsletter list. */
export const admin = new Hono();

const COOKIE = 'em_admin';
const SESSION_DAYS = 14;

function samePassword(a, b) {
  const x = crypto.createHash('sha256').update(a).digest();
  const y = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(x, y);
}

const NAV = [
  ['/admin', 'Преглед'],
  ['/admin/events', 'Настани'],
  ['/admin/watch', 'Следење'],
  ['/admin/messages', 'Пораки'],
  ['/admin/reports', 'Речник'],
  ['/admin/subscribers', 'Билтен'],
];
const SECTION = { Преглед: '/admin', Настани: '/admin/events', 'Нов настан': '/admin/events', 'Уреди настан': '/admin/events', Настан: '/admin/events', Следење: '/admin/watch', Пораки: '/admin/messages', Речник: '/admin/reports', Билтен: '/admin/subscribers' };
const page = (title, body, show = true) => pageWith(title, body, show && (SECTION[title] || true));
const pageWith = (title, body, nav) => `<!doctype html><html lang="mk"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${h(title)} · Етно Македонија</title>
<style>
:root{--wine:#8e1520;--ink:#2b1d14;--muted:#6f6158;--line:#e6dccb;--bg:#f7f1e6}
*{box-sizing:border-box}body{margin:0;font:15px/1.5 system-ui,sans-serif;background:var(--bg);color:var(--ink)}
header{background:var(--wine);color:#fff}
header .in{max-width:1100px;margin:0 auto;padding:10px 16px;display:flex;gap:4px;flex-wrap:wrap;align-items:center}
header b{font-family:Georgia,serif;font-size:18px;font-weight:600;margin-right:auto;padding:6px 0}header b span{opacity:.7;font-weight:400}
header a{color:#fff;text-decoration:none;opacity:.8;padding:7px 11px;border-radius:999px}header a:hover{opacity:1;background:rgba(255,255,255,.1)}
header a[aria-current]{opacity:1;background:rgba(255,255,255,.16)}
@media(max-width:700px){header .in{flex-wrap:nowrap;overflow-x:auto;padding:8px 12px}header b{display:none}header a,header form button{white-space:nowrap}}
header form button{background:none;border:0;color:#fff;opacity:.7;padding:7px 11px;margin-left:6px}header form button:hover{opacity:1;text-decoration:underline}
main{max-width:1100px;margin:0 auto;padding:28px 16px 60px}h1{font-family:Georgia,serif;color:var(--wine);margin:0 0 20px;font-size:32px}
h2{font-family:Georgia,serif;font-size:20px;margin:0 0 12px;color:var(--ink)}
.card{background:#fff;border:1px solid var(--line);border-radius:10px;padding:14px 16px;margin:0 0 12px}
.card.dim{opacity:.6}.meta{color:var(--muted);font-size:13px}.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
pre{white-space:pre-wrap;font:inherit;margin:8px 0}button,.btn{font:inherit;border:1px solid var(--wine);background:#fff;color:var(--wine);border-radius:6px;padding:5px 12px;cursor:pointer;text-decoration:none}
button.primary{background:var(--wine);color:#fff}form.inline{display:inline}
.tabs{display:flex;gap:6px;margin:0 0 14px}.tabs a{padding:4px 10px;border-radius:999px;border:1px solid var(--line);text-decoration:none;color:var(--ink);background:#fff}.tabs a[aria-current]{background:var(--ink);color:#fff}
.ov{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:20px;align-items:start}@media(max-width:820px){.ov{grid-template-columns:minmax(0,1fr)}}
.todo{background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden;margin:0 0 20px}
.todo a{display:flex;align-items:center;gap:14px;padding:14px 18px;text-decoration:none;color:var(--ink);border-top:1px solid var(--line)}.todo a:first-child{border-top:0}
.todo a:hover{background:#fcf8f1}.todo .n{min-width:34px;height:34px;border-radius:999px;display:grid;place-items:center;font-weight:700;background:var(--bg);color:var(--muted)}
.todo a.on .n{background:var(--wine);color:#fff}.todo .l{flex:1}.todo .go{color:var(--muted)}.todo a:not(.on) .l{color:var(--muted)}
.done{background:#fff;border:1px solid var(--line);border-radius:12px;padding:16px 18px;margin:0 0 20px;color:var(--muted)}.done b{color:var(--ink)}
.recent{list-style:none;margin:0;padding:0}.recent li{padding:12px 0;border-top:1px solid var(--line)}.recent li:first-child{border-top:0;padding-top:0}
.recent .who{font-weight:600}.recent .snip{color:var(--muted);font-size:14px;margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.side .card{padding:16px 18px}.big{font:700 34px/1 Georgia,serif;color:var(--wine);margin:2px 0 4px}
.dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:7px;vertical-align:1px;background:#c9a227}.dot.ok{background:#2f8a4a}
input[type=password]{font:inherit;padding:8px 10px;border:1px solid var(--line);border-radius:6px;width:100%;margin:8px 0 12px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px 14px}.grid .w{grid-column:1/-1}
label{display:block;font-size:13px;color:var(--muted)}label input,label select,label textarea{display:block;width:100%;margin-top:3px;font:15px/1.4 system-ui,sans-serif;color:var(--ink);padding:7px 9px;border:1px solid var(--line);border-radius:6px;background:#fff}
textarea{min-height:90px;resize:vertical}.note{background:#fff8e6;border:1px solid #ecd9a8;border-radius:8px;padding:8px 12px;margin:0 0 12px;font-size:14px}.note ul{margin:4px 0 0;padding-left:18px}
.warn{background:#fdecec;border-color:#e7b4b4;color:#7a1414}.import{display:flex;gap:8px}.import input{flex:1;font:inherit;padding:8px 10px;border:1px solid var(--line);border-radius:6px}
.added{margin:8px 0 0;padding-left:18px}.added li{margin:2px 0}.badge{display:inline-block;font-size:12px;padding:1px 8px;border-radius:999px;background:var(--line)}.badge.changed{background:var(--wine);color:#fff}.badge.error{background:#f3c1c1;color:#7a1414}
table{border-collapse:collapse;width:100%;background:#fff}td,th{border-bottom:1px solid var(--line);padding:6px 8px;text-align:left;font-size:14px}
</style></head><body>
${nav ? `<header><div class="in"><b>Етно Македонија <span>· админ</span></b>${NAV.map(([u, l]) => `<a href="${u}"${u === nav ? ' aria-current="page"' : ''}>${l}</a>`).join('')}<form class="inline" method="post" action="/admin/logout"><button>Одјава</button></form></div></header>` : ''}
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
  const todo = [
    ['/admin/events?s=pending', await count("SELECT count(*) n FROM events WHERE status='pending'"), 'настан чека одобрување', 'настани чекаат одобрување'],
    ['/admin/messages', await count('SELECT count(*) n FROM messages WHERE is_read=0'), 'непрочитана порака', 'непрочитани пораки'],
    ['/admin/reports', await count('SELECT count(*) n FROM reports WHERE resolved=0'), 'пријава за речникот', 'пријави за речникот'],
    ['/admin/watch', await count("SELECT count(*) n FROM watch WHERE status='changed'"), 'организација има нова објава', 'организации имаат нови објави'],
  ];
  const subs = await count("SELECT count(*) n FROM subscribers WHERE status='active'");
  const open = todo.filter((t) => t[1] > 0);
  const recent = await db.all('SELECT first_name, last_name, body, created_at, is_read FROM messages ORDER BY id DESC LIMIT 4');
  const todoHtml = open.length
    ? `<div class="todo">${open
        .map(([u, n, one, many]) => `<a class="on" href="${u}"><span class="n">${n}</span><span class="l">${n === 1 ? one : many}</span><span class="go">→</span></a>`)
        .join('')}</div>`
    : '<div class="done"><b>Сè е средено.</b> Нема настани за одобрување, непрочитани пораки ни отворени пријави.</div>';
  const recentHtml = recent.length
    ? `<ul class="recent">${recent
        .map((m) => `<li><span class="who">${h(m.first_name)} ${h(m.last_name)}</span>${m.is_read ? '' : ' <span class="badge changed">нова</span>'} <span class="meta">· ${h(String(m.created_at).slice(0, 10))}</span><div class="snip">${h(m.body)}</div></li>`)
        .join('')}</ul><p style="margin:12px 0 0"><a href="/admin/messages">Сите пораки →</a></p>`
    : '<p class="meta" style="margin:0">Сè уште нема пораки од формата за контакт.</p>';
  return c.html(
    page(
      'Преглед',
      `<h1>Преглед</h1><div class="ov"><div><h2>За средување</h2>${todoHtml}<div class="card"><h2>Последни пораки</h2>${recentHtml}</div></div>
      <div class="side"><div class="card"><a href="/admin/subscribers" style="text-decoration:none;color:inherit"><div class="big">${subs}</div>${subs === 1 ? 'претплатник на билтенот' : 'претплатници на билтенот'}</a></div>
      ${mailCard(c.req.query('m'), c.req.query('err'))}</div></div>`,
    ),
  );
});

/** Where editor emails go, and a button that proves they arrive. */
function mailCard(msg, err) {
  const { mail } = config;
  const ok = mailEnabled && mail.notify;
  const state = !mailEnabled
    ? 'Сајтот уште не праќа е-пошта. Пораките и пријавите се зачувуваат тука, па проверувајте ги во Пораки.'
    : !mail.notify
      ? 'Е-поштата е поставена, но не е одредено кому да стигнуваат известувањата.'
      : `Известувањата стигнуваат на <b>${h(mail.notify)}</b>.`;
  return `<div class="card"><h2><span class="dot${ok ? ' ok' : ''}"></span>Е-пошта</h2><p class="meta" style="margin:0 0 10px">${state}</p>
  ${msg ? `<div class="note">${h(msg)}</div>` : ''}${err ? `<div class="note warn">${h(err)}</div>` : ''}
  ${ok ? '<form method="post" action="/admin/test-mail"><button>Испрати пробна порака</button></form>' : ''}</div>`;
}

admin.post('/test-mail', rateLimit({ windowMs: 60_000, max: 3 }), async (c) => {
  const to = config.mail.notify;
  if (!mailEnabled || !to) return c.redirect('/admin');
  try {
    await sendMail({
      to,
      subject: '[Etno Macedonia] Пробна порака',
      text: `Е-поштата на сајтот работи. Вака ќе пристигнуваат известувањата за нови настани, пораки и промени кај организациите.\n\n${config.siteUrl}/admin`,
    });
    return c.redirect(`/admin?m=${encodeURIComponent(`Испратено на ${to}. Проверете го сандачето (и спам).`)}`);
  } catch (e) {
    return c.redirect(`/admin?err=${encodeURIComponent(`Не успеа: ${String(e.message).slice(0, 160)}`)}`);
  }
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
        <div class="row" style="margin-top:8px"><a class="btn" href="/admin/events/${encodeURIComponent(r.id)}/edit">Уреди</a>${s !== 'approved' ? act('approved', 'Објави', true) : ''}${s !== 'rejected' ? act('rejected', 'Одбиј') : ''}${act('delete', 'Избриши')}</div></div>`;
    })
    .join('');
  return c.html(
    page(
      'Настани',
      `<h1>Настани</h1>${importBox()}<nav class="tabs">${tabs}</nav>${list || '<p class="meta">Нема настани тука.</p>'}`,
    ),
  );
});

/* ---------- import from a link, and the event editor ---------- */

const importBox = (val = '') => `<form class="card import" method="post" action="/admin/import">
  <input type="url" name="url" required placeholder="Залепете линк: TryBooking, Humanitix, Eventbrite, Facebook, сајт на клуб или црква…" value="${h(val)}" aria-label="Линк до настанот">
  <button class="primary">Увези</button><a class="btn" href="/admin/events/new">Внеси рачно</a></form>`;

const T = (v, k = 'mk') => (typeof v === 'string' ? v : v?.[k] || '');

function eventForm(e = {}, { id = '', notes = [], warn = '', error = '', dupe = '' } = {}) {
  const sel = (name, opts, cur) =>
    `<select name="${name}">${opts.map(([v, l]) => `<option value="${h(v)}"${v === cur ? ' selected' : ''}>${h(l)}</option>`).join('')}</select>`;
  const inp = (name, label, val, attrs = '') =>
    `<label>${label}<input name="${name}" value="${h(val ?? '')}" ${attrs}></label>`;
  return `${error ? `<div class="note warn">${h(error)}</div>` : ''}
  ${warn ? `<div class="note warn"><b>Внимание.</b> ${h(warn)}</div>` : ''}
  ${dupe ? `<div class="note warn">Настан со истиот линк веќе постои: <a href="/admin/events/${encodeURIComponent(dupe)}/edit">отвори го</a>.</div>` : ''}
  ${notes.length ? `<div class="note"><b>Проверете пред да зачувате:</b><ul>${notes.map((n) => `<li>${h(n)}</li>`).join('')}</ul></div>` : ''}
  <form class="card" method="post" action="/admin/save-event"><input type="hidden" name="id" value="${h(id)}">
  <div class="grid">
    ${inp('t_mk', 'Наслов (македонски)', T(e.t), 'class="w" maxlength="140"')}
    ${inp('t_en', 'Наслов (англиски)', T(e.t, 'en'), 'maxlength="140"')}
    ${inp('d', 'Датум', e.d, 'type="date" required')}
    ${inp('from', 'Почеток', e.from, 'type="time"')}
    ${inp('to', 'Крај', e.to, 'type="time"')}
    <label>Држава / сојуз${sel('st', [['', '—'], ...Object.keys(EV_ST).map((k) => [k, k])], e.st || '')}</label>
    <label>Категорија${sel(
      'cat',
      Object.entries(EV_CATS).map(([k, v]) => [k, v.mk]),
      (e.cats || [])[0] || 'zaednica',
    )}</label>
    ${inp('venue', 'Место', T(e.venue), 'maxlength="140"')}
    ${inp('addr', 'Адреса', e.addr, 'maxlength="200"')}
    ${inp('city_mk', 'Град (македонски)', T(e.city), 'maxlength="80"')}
    ${inp('city_en', 'Град (англиски)', T(e.city, 'en'), 'maxlength="80"')}
    ${inp('org', 'Организатор', e.org, 'maxlength="140"')}
    ${inp('url', 'Линк', e.url, 'type="url" maxlength="300"')}
    <label class="w">Опис (македонски)<textarea name="desc_mk" maxlength="1000">${h(T(e.desc))}</textarea></label>
    <label class="w">Опис (англиски)<textarea name="desc_en" maxlength="1000">${h(T(e.desc, 'en'))}</textarea></label>
  </div>
  <div class="row" style="margin-top:12px"><button class="primary" name="status" value="approved">Објави</button>
  <button name="status" value="pending">Зачувај како нацрт</button><a class="btn" href="/admin/events">Откажи</a></div></form>`;
}

admin.post('/import', rateLimit({ windowMs: 60_000, max: 20 }), async (c) => {
  const { url } = await c.req.parseBody();
  let draft;
  let error = '';
  try {
    const page = await fetchPage(url);
    draft = readEvent(page.html, page.url);
  } catch (err) {
    error = `Не успеав да ја прочитам страницата (${err.name === 'TimeoutError' ? 'не одговори навреме' : err.message}). Многу сајтови, како Facebook, не дозволуваат автоматско читање: пополнете ги полињата рачно.`;
    draft = { url: String(url || ''), notes: [] };
  }
  const dupe =
    draft.url &&
    (await db.get('SELECT id FROM events WHERE data LIKE ?', `%"url":"${draft.url.replace(/[%_"]/g, '')}"%`))
      ?.id;
  const e = {
    t: { mk: draft.title || '', en: draft.title || '' },
    desc: { mk: draft.desc || '', en: draft.desc || '' },
    d: draft.date,
    from: draft.from,
    to: draft.to,
    st: draft.st,
    cats: [draft.cat || 'zaednica'],
    venue: draft.venue,
    addr: draft.addr,
    city: { mk: draft.city || '', en: draft.city || '' },
    org: draft.org,
    url: draft.url,
  };
  const notes = [
    ...(draft.notes || []),
    ...(draft.title ? ['Насловот и описот се копирани од страницата: преведете ги на македонски.'] : []),
  ];
  return c.html(
    page(
      'Увоз',
      `<h1>Нов настан од линк</h1>${importBox(draft.url)}${eventForm(e, { notes, warn: draft.warn, error, dupe })}`,
    ),
  );
});

admin.get('/events/new', (c) =>
  c.html(page('Нов настан', `<h1>Нов настан</h1>${eventForm({ cats: ['zaednica'] })}`)),
);

admin.get('/events/:id/edit', async (c) => {
  const row = await db.get('SELECT * FROM events WHERE id = ?', c.req.param('id'));
  if (!row) return c.redirect('/admin/events');
  return c.html(
    page('Уреди настан', `<h1>Уреди настан</h1>${eventForm(JSON.parse(row.data), { id: row.id })}`),
  );
});

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

admin.post('/save-event', async (c) => {
  const b = await c.req.parseBody();
  const f = (k, max = 300) => (typeof b[k] === 'string' ? b[k].trim().slice(0, max) : '');
  const pair = (mk, en, max) => {
    const m = f(mk, max);
    const e = f(en, max);
    return m || e ? { mk: m || e, en: e || m } : undefined;
  };
  const t = pair('t_mk', 't_en', 140);
  const d = f('d', 10);
  const from = f('from', 5);
  const to = f('to', 5);
  const url = f('url');
  const errors = [
    !t && 'Внесете наслов.',
    !DATE_RE.test(d) && 'Внесете датум.',
    ((from && !TIME_RE.test(from)) || (to && !TIME_RE.test(to))) && 'Времето не е во ред.',
    url && !/^https?:\/\//i.test(url) && 'Линкот мора да почнува со http:// или https://.',
  ].filter(Boolean);
  let id = f('id', 120);
  const existing = id ? await db.get('SELECT id FROM events WHERE id = ?', id) : null;
  if (!existing) {
    const slug = (t?.en || t?.mk || 'event')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[^\p{L}\p{N}]+/gu, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 40);
    id = `${slug || 'event'}-${d}-${crypto.randomBytes(3).toString('hex')}`;
  }
  const ev = {
    id,
    d,
    from: from || undefined,
    to: to || undefined,
    st: EV_ST[f('st', 5)] ? f('st', 5) : undefined,
    cats: EV_CATS[f('cat', 30)] ? [f('cat', 30)] : ['zaednica'],
    t,
    desc: pair('desc_mk', 'desc_en', 1000),
    venue: f('venue', 140) || undefined,
    addr: f('addr', 200) || undefined,
    city: pair('city_mk', 'city_en', 80),
    org: f('org', 140) || undefined,
    url: url || undefined,
  };
  if (errors.length)
    return c.html(
      page('Настан', `<h1>Настан</h1>${eventForm(ev, { id: existing ? id : '', error: errors.join(' ') })}`),
      400,
    );
  const status = b.status === 'approved' ? 'approved' : 'pending';
  if (existing)
    await db.run(
      'UPDATE events SET day = ?, data = ?, status = ? WHERE id = ?',
      d,
      JSON.stringify(ev),
      status,
      id,
    );
  else
    await db.run(
      'INSERT INTO events (id, day, data, status, created_at) VALUES (?, ?, ?, ?, ?)',
      id,
      d,
      JSON.stringify(ev),
      status,
      now(),
    );
  return c.redirect(`/admin/events?s=${status}`);
});

admin.post('/events/:id', async (c) => {
  const id = c.req.param('id');
  const { status } = await c.req.parseBody();
  if (status === 'delete') await db.run('DELETE FROM events WHERE id = ?', id);
  else if (STATUS[status]) await db.run('UPDATE events SET status = ? WHERE id = ?', status, id);
  return c.redirect(c.req.header('referer') || '/admin/events');
});

/* ---------- watchlist ---------- */

const W_STATUS = { new: 'уште непроверена', ok: 'без промени', changed: 'нови објави', error: 'грешка' };

admin.get('/watch', async (c) => {
  const rows = await db.all(
    "SELECT id, url, label, added, status, error, checked_at, changed_at FROM watch ORDER BY CASE status WHEN 'changed' THEN 0 WHEN 'error' THEN 1 ELSE 2 END, label",
  );
  const list = rows
    .map((r) => {
      const added = r.status === 'changed' && r.added ? JSON.parse(r.added) : [];
      return `<div class="card${r.status === 'ok' ? '' : ''}">
      <div class="row"><b>${h(r.label)}</b><span class="badge ${r.status}">${W_STATUS[r.status]}</span></div>
      <div class="meta"><a href="${h(r.url)}" target="_blank" rel="noopener">${h(r.url)}</a>${r.checked_at ? ' · проверено ' + h(r.checked_at) + ' UTC' : ''}${r.error ? ' · ' + h(r.error) : ''}</div>
      ${added.length ? `<div class="meta" style="margin-top:8px">Нов текст на страницата:</div><ul class="added">${added.map((l) => `<li>${h(l.slice(0, 220))}</li>`).join('')}</ul>` : ''}
      <div class="row" style="margin-top:8px">
        ${r.status === 'changed' ? `<form class="inline" method="post" action="/admin/import"><input type="hidden" name="url" value="${h(r.url)}"><button class="primary">Увези настан од страницата</button></form><form class="inline" method="post" action="/admin/watch/${r.id}/seen"><button>Прегледано</button></form>` : ''}
        <form class="inline" method="post" action="/admin/watch/${r.id}/check"><button>Провери сега</button></form>
        <form class="inline" method="post" action="/admin/watch/${r.id}/delete" onsubmit="return confirm('Да се отстрани од следење?')"><button>Отстрани</button></form>
      </div></div>`;
    })
    .join('');
  const msg = c.req.query('m');
  return c.html(
    page(
      'Следење',
      `<h1>Следење на организации</h1>
      <p class="meta">Секоја недела ги проверуваме овие страници. Кога ќе се појави нов текст, ја означуваме страницата и ви го покажуваме новото, за да го увезете настанот.</p>
      ${msg ? `<div class="note">${h(msg)}</div>` : ''}
      <form class="card import" method="post" action="/admin/watch"><input type="url" name="url" required placeholder="Линк до страница со настани на клуб, црква, училиште…" aria-label="Линк"><input name="label" required placeholder="Име на организацијата" aria-label="Име" style="max-width:260px"><button class="primary">Додај</button></form>
      <form method="post" action="/admin/watch/run" style="margin:0 0 14px"><button>Провери ги сите сега</button></form>
      ${list || '<p class="meta">Нема страници за следење.</p>'}`,
    ),
  );
});

admin.post('/watch', async (c) => {
  const b = await c.req.parseBody();
  const url = typeof b.url === 'string' ? b.url.trim().slice(0, 300) : '';
  const label = typeof b.label === 'string' ? b.label.trim().slice(0, 120) : '';
  if (!/^https?:\/\//i.test(url) || !label)
    return c.redirect('/admin/watch?m=' + encodeURIComponent('Внесете линк и име.'));
  await db.run(
    'INSERT INTO watch (url, label, created_at) VALUES (?, ?, ?) ON CONFLICT (url) DO NOTHING',
    url,
    label,
    now(),
  );
  const row = await db.get('SELECT * FROM watch WHERE url = ?', url);
  const r = await checkOne(row);
  return c.redirect(
    '/admin/watch?m=' +
      encodeURIComponent(
        r === 'error'
          ? 'Додадено, но страницата не се отвора засега.'
          : 'Додадено. Од следната проверка ќе ги гледаме промените.',
      ),
  );
});

admin.post('/watch/run', rateLimit({ windowMs: 60_000, max: 3 }), async (c) => {
  const r = await checkAll();
  return c.redirect(
    '/admin/watch?m=' +
      encodeURIComponent(
        `Проверено: ${r.changed} со нови објави, ${r.unchanged + r.first} без промени, ${r.error} со грешка.`,
      ),
  );
});

admin.post('/watch/:id/check', async (c) => {
  const row = await db.get('SELECT * FROM watch WHERE id = ?', Number(c.req.param('id')));
  if (row) await checkOne(row);
  return c.redirect('/admin/watch');
});

admin.post('/watch/:id/seen', async (c) => {
  await db.run("UPDATE watch SET status='ok', added=NULL WHERE id = ?", Number(c.req.param('id')));
  return c.redirect('/admin/watch');
});

admin.post('/watch/:id/delete', async (c) => {
  await db.run('DELETE FROM watch WHERE id = ?', Number(c.req.param('id')));
  return c.redirect('/admin/watch');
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
  const rows = await db.all(
    'SELECT email, lang, status, created_at, confirmed_at FROM subscribers ORDER BY id DESC',
  );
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
  const rows = await db.all(
    "SELECT email, lang, confirmed_at FROM subscribers WHERE status = 'active' ORDER BY email",
  );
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
