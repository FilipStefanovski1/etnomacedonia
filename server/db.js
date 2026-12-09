/**
 * Storage for submissions. Two backends behind one small async API:
 *   - Postgres (Neon) when DATABASE_URL is set: used on Vercel, where the disk is wiped between runs.
 *   - SQLite (node:sqlite) otherwise: local development and a plain Node host such as Hostinger.
 *
 * Queries are written once with `?` placeholders; the Postgres backend turns them into $1, $2...
 *   await db.all(sql, ...params)  -> rows
 *   await db.get(sql, ...params)  -> first row or undefined
 *   await db.run(sql, ...params)  -> { changes }
 */
import fs from 'node:fs';
import path from 'node:path';
import { config } from './config.js';
import { SEED_EVENTS } from '../web/src/data/events.js';

/** UTC timestamp as 'YYYY-MM-DD HH:MM:SS', the same text in both backends. */
export const now = () => new Date().toISOString().slice(0, 19).replace('T', ' ');

const SCHEMA = (pg) => `
  CREATE TABLE IF NOT EXISTS subscribers (
    id           ${pg ? 'SERIAL' : 'INTEGER'} PRIMARY KEY,
    email        TEXT NOT NULL UNIQUE,
    lang         TEXT NOT NULL DEFAULT 'mk',
    token        TEXT NOT NULL UNIQUE,
    status       TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','active','unsubscribed')),
    created_at   TEXT NOT NULL,
    confirmed_at TEXT
  );
  CREATE TABLE IF NOT EXISTS messages (
    id         ${pg ? 'SERIAL' : 'INTEGER'} PRIMARY KEY,
    first_name TEXT NOT NULL,
    last_name  TEXT NOT NULL,
    email      TEXT NOT NULL,
    body       TEXT NOT NULL,
    lang       TEXT NOT NULL DEFAULT 'mk',
    is_read    INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS reports (
    id         ${pg ? 'SERIAL' : 'INTEGER'} PRIMARY KEY,
    word       TEXT NOT NULL,
    direction  TEXT NOT NULL DEFAULT 'mk',
    body       TEXT NOT NULL,
    email      TEXT,
    lang       TEXT NOT NULL DEFAULT 'mk',
    resolved   INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS events (
    id              TEXT PRIMARY KEY,
    day             TEXT NOT NULL,
    data            TEXT NOT NULL,
    status          TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
    submitter_email TEXT,
    created_at      TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS events_status_day ON events(status, day);
  CREATE TABLE IF NOT EXISTS watch (
    id         ${pg ? 'SERIAL' : 'INTEGER'} PRIMARY KEY,
    url        TEXT NOT NULL UNIQUE,
    label      TEXT NOT NULL,
    hash       TEXT,
    body       TEXT,
    added      TEXT,
    status     TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','ok','changed','error')),
    error      TEXT,
    checked_at TEXT,
    changed_at TEXT,
    created_at TEXT NOT NULL
  );
`;

/** Pages of diaspora organisations that post events but publish no feed. Editors can add more. */
const SEED_WATCH = [
  ['https://moya.org.au/events/', 'MOYA, Мелбурн'],
  ['https://www.macedonia2025.com/en/events', 'Macedonia2025'],
  ['https://macedonianhistory.ca/', 'Канадско македонско историско друштво'],
  ['https://stnedela.org/', 'Црква Св. Недела, Дурам (Канада)'],
  ['https://umdiaspora.org/', 'Обединета македонска дијаспора'],
  ['https://www.sbs.com.au/language/macedonian/mk', 'СБС на македонски'],
  ['https://macedonianfootball.com/', 'Македонски фудбал (Масо куп)'],
  ['https://www.macedoniawa.com.au/events/index.php', 'Македонска заедница на ЗА, Перт'],
  ['https://www.pracc.com.au/Whats-On', 'PRACC, Мелбурн (ФОМКУД Илинден)'],
  ['https://mia.mk/', 'МИА (настани во Македонија)'],
];

async function postgres(url) {
  const { neon } = await import('@neondatabase/serverless');
  const sql = neon(url, { fullResults: true });
  const toPg = (q) => {
    let i = 0;
    return q.replace(/\?/g, () => '$' + ++i);
  };
  const exec = (q, params) => sql.query(toPg(q), params);
  return {
    kind: 'postgres',
    all: async (q, ...p) => (await exec(q, p)).rows,
    get: async (q, ...p) => (await exec(q, p)).rows[0],
    run: async (q, ...p) => ({ changes: (await exec(q, p)).rowCount ?? 0 }),
    script: async (s) => {
      for (const stmt of s
        .split(';')
        .map((x) => x.trim())
        .filter(Boolean))
        await sql.query(stmt);
    },
  };
}

async function sqlite() {
  const { DatabaseSync } = await import('node:sqlite');
  fs.mkdirSync(config.dataDir, { recursive: true });
  const d = new DatabaseSync(path.join(config.dataDir, 'etno.db'));
  d.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
  return {
    kind: 'sqlite',
    all: async (q, ...p) => d.prepare(q).all(...p),
    get: async (q, ...p) => d.prepare(q).get(...p),
    run: async (q, ...p) => ({ changes: Number(d.prepare(q).run(...p).changes) }),
    script: async (s) => d.exec(s),
  };
}

async function open() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  const d = url ? await postgres(url) : await sqlite();
  await d.script(SCHEMA(d.kind === 'postgres'));
  // Events that ship with the site: new ones are added on start, and corrections made in the
  // site's list (a fixed link or time) reach rows already in the database. Rejected ones stay rejected.
  const have = new Map((await d.all('SELECT id, data, status FROM events')).map((r) => [r.id, r]));
  let added = 0,
    fixed = 0;
  for (const e of SEED_EVENTS) {
    const data = JSON.stringify(e),
      row = have.get(e.id);
    if (!row)
      added += (
        await d.run(
          "INSERT INTO events (id, day, data, status, created_at) VALUES (?, ?, ?, 'approved', ?) ON CONFLICT (id) DO NOTHING",
          e.id,
          e.d,
          data,
          now(),
        )
      ).changes;
    else if (row.status !== 'rejected' && row.data !== data)
      fixed += (await d.run('UPDATE events SET day = ?, data = ? WHERE id = ?', e.d, data, e.id)).changes;
  }
  if (added || fixed) console.log(`[db] seed events: ${added} added, ${fixed} updated`);
  // Sources to watch: ones added to SEED_WATCH later are picked up on the next start.
  const watched = new Set((await d.all('SELECT url FROM watch')).map((r) => r.url));
  for (const [url, label] of SEED_WATCH.filter(([u]) => !watched.has(u)))
      await d.run(
        'INSERT INTO watch (url, label, created_at) VALUES (?, ?, ?) ON CONFLICT (url) DO NOTHING',
        url,
        label,
        now(),
      );
  console.log(`[db] using ${d.kind}`);
  return d;
}

// Opened once per process (or per warm serverless instance) and shared.
let ready;
const conn = () => (ready ||= open().catch((err) => ((ready = undefined), Promise.reject(err))));

export const db = {
  all: async (q, ...p) => (await conn()).all(q, ...p),
  get: async (q, ...p) => (await conn()).get(q, ...p),
  run: async (q, ...p) => (await conn()).run(q, ...p),
};
