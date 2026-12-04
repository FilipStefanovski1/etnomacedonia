import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { config } from './config.js';
import { SEED_EVENTS } from '../web/src/data/events.js';

fs.mkdirSync(config.dataDir, { recursive: true });
export const db = new DatabaseSync(path.join(config.dataDir, 'etno.db'));

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS subscribers (
    id           INTEGER PRIMARY KEY,
    email        TEXT NOT NULL UNIQUE COLLATE NOCASE,
    lang         TEXT NOT NULL DEFAULT 'mk',
    token        TEXT NOT NULL UNIQUE,
    status       TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','active','unsubscribed')),
    created_at   TEXT NOT NULL DEFAULT (datetime('now')),
    confirmed_at TEXT
  );

  CREATE TABLE IF NOT EXISTS messages (
    id         INTEGER PRIMARY KEY,
    first_name TEXT NOT NULL,
    last_name  TEXT NOT NULL,
    email      TEXT NOT NULL,
    body       TEXT NOT NULL,
    lang       TEXT NOT NULL DEFAULT 'mk',
    is_read    INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS reports (
    id         INTEGER PRIMARY KEY,
    word       TEXT NOT NULL,
    direction  TEXT NOT NULL DEFAULT 'mk',
    body       TEXT NOT NULL,
    email      TEXT,
    lang       TEXT NOT NULL DEFAULT 'mk',
    resolved   INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS events (
    id              TEXT PRIMARY KEY,
    day             TEXT NOT NULL,
    data            TEXT NOT NULL,
    status          TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
    submitter_email TEXT,
    created_at      TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX IF NOT EXISTS events_status_day ON events(status, day);
`);

// First run: load the events that ship with the site.
const { n } = db.prepare('SELECT count(*) AS n FROM events').get();
if (n === 0) {
  const ins = db.prepare("INSERT INTO events (id, day, data, status) VALUES (?, ?, ?, 'approved')");
  for (const e of SEED_EVENTS) ins.run(e.id, e.d, JSON.stringify(e));
  console.log(`[db] seeded ${SEED_EVENTS.length} events`);
}
