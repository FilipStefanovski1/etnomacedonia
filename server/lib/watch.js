/**
 * Watchlist: pages of diaspora organisations that announce events but publish no feed.
 * Each check stores the page's visible text; when it changes, the new lines are kept so an
 * editor can see what appeared ("Ilinden picnic, 2 August") and import it with one click.
 */
import crypto from 'node:crypto';
import { db, now } from '../db.js';
import { config } from '../config.js';
import { fetchPage, pageText, findDates } from './fetchpage.js';
import { notifyEditors } from './mail.js';

const MAX_BODY = 120_000;

/** Lines that change on every visit (clocks, counters, cookie banners) are not news. */
const NOISE = /^(\d[\d\s:.,/-]*|©.*|copyright.*|.*cookies?.*|.*\b(views?|прегледи|shares?)\b.*)$/i;
const normalise = (text) =>
  text
    .split('\n')
    .filter((l) => l.length > 2 && !NOISE.test(l))
    .join('\n')
    .slice(0, MAX_BODY);

const hash = (s) => crypto.createHash('sha256').update(s).digest('hex');

/** Lines in `next` that were not in `prev`, the ones mentioning a date first. */
function addedLines(prev, next) {
  const old = new Set(prev.split('\n'));
  const fresh = [...new Set(next.split('\n'))].filter((l) => !old.has(l) && /\p{L}{3}/u.test(l));
  const dated = fresh.filter((l) => findDates(l).length);
  return [...dated, ...fresh.filter((l) => !dated.includes(l))].slice(0, 12);
}

/** Checks one page. Returns 'new' (first look), 'ok', 'changed' or 'error'. */
export async function checkOne(row) {
  const at = now();
  try {
    const { html } = await fetchPage(row.url);
    const body = normalise(pageText(html));
    const h = hash(body);
    if (!row.hash) {
      await db.run(
        "UPDATE watch SET hash=?, body=?, status='ok', error=NULL, checked_at=? WHERE id=?",
        h,
        body,
        at,
        row.id,
      );
      return 'new';
    }
    if (h === row.hash) {
      // Keep a 'changed' flag until an editor has looked at it.
      await db.run('UPDATE watch SET error=NULL, checked_at=? WHERE id=?', at, row.id);
      if (row.status === 'error') await db.run("UPDATE watch SET status='ok' WHERE id=?", row.id);
      return 'ok';
    }
    const added = addedLines(row.body || '', body);
    if (!added.length) {
      // Only lines were removed or reordered: refresh the copy quietly.
      await db.run(
        'UPDATE watch SET hash=?, body=?, error=NULL, checked_at=? WHERE id=?',
        h,
        body,
        at,
        row.id,
      );
      return 'ok';
    }
    // Several unseen changes in a row accumulate rather than overwrite each other.
    const prevAdded = row.status === 'changed' && row.added ? JSON.parse(row.added) : [];
    const all = [...new Set([...added, ...prevAdded])].slice(0, 20);
    await db.run(
      "UPDATE watch SET hash=?, body=?, added=?, status='changed', error=NULL, checked_at=?, changed_at=? WHERE id=?",
      h,
      body,
      JSON.stringify(all),
      at,
      at,
      row.id,
    );
    return 'changed';
  } catch (err) {
    const msg = String(err.name === 'TimeoutError' ? 'Страницата не одговори навреме.' : err.message).slice(
      0,
      200,
    );
    await db.run("UPDATE watch SET status='error', error=?, checked_at=? WHERE id=?", msg, at, row.id);
    return 'error';
  }
}

/** Checks every page, four at a time, then emails the editors a summary if anything changed. */
export async function checkAll() {
  const rows = await db.all('SELECT * FROM watch ORDER BY id');
  const result = { unchanged: 0, first: 0, changed: 0, error: 0 };
  const changed = [];
  let i = 0;
  const worker = async () => {
    while (i < rows.length) {
      const row = rows[i++];
      const r = await checkOne(row);
      result[{ ok: 'unchanged', new: 'first' }[r] || r]++;
      if (r === 'changed') changed.push(row);
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));
  if (changed.length)
    await notifyEditors(
      `Нови објави кај ${changed.length} организации`,
      `Има промени на овие страници:\n\n${changed.map((r) => `• ${r.label}: ${r.url}`).join('\n')}\n\nПрегледај и увези настани: ${config.siteUrl}/admin/watch`,
    );
  return result;
}
