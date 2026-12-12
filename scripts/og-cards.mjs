// Draws the share preview image for every page (web/public/og/<page>.jpg and <page>-en.jpg).
// Needs the dev server running (npm run dev) and Google Chrome. Run: node scripts/og-cards.mjs [page ...]
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';
const run = promisify(execFile);
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { meta, shareIds } from '../server/routes/share.js';

const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'web/public/og');
const tpl = 'file://' + path.join(root, 'scripts/og-card.html');
const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const base = 'http://localhost:5173';
const KIND = {
  int: ['Интервју', 'Interview'],
  recept: ['Рецепт', 'Recipe'],
  oro: ['Народно оро', 'Folk dance'],
  zanaet: ['Традиционален занает', 'Traditional craft'],
  heroj: ['Детско катче', 'Kids’ corner'],
  prikazna: ['Приказна за деца', 'Story for kids'],
};
fs.mkdirSync(out, { recursive: true });
// node scripts/og-cards.mjs            draw the cards that are missing
// node scripts/og-cards.mjs --all      draw them all again
// node scripts/og-cards.mjs <page> …   draw just these pages
const args = process.argv.slice(2);
const all = args.includes('--all');
const only = args.filter((a) => !a.startsWith('--'));
const jobs = [];
for (const id of shareIds().filter((id) => !only.length || only.includes(id)))
  for (const en of [false, true]) {
    const file = path.join(out, `${id}${en ? '-en' : ''}.jpg`);
    if (!all && !only.length && fs.existsSync(file)) continue;
    jobs.push({ id, en, file });
  }
async function draw({ id, en, file }, slot) {
  const m = meta(id, en);
  const q = new URLSearchParams({ t: m.t, d: m.d || '', i: m.i || '', k: KIND[id.split('-')[0]]?.[en ? 1 : 0] || '', l: en ? 'en' : 'mk', base });
  const tmp = path.join(os.tmpdir(), `og-shot-${slot}.png`);
  const dir = path.join(os.tmpdir(), `og-chrome-${slot}`);
  await run(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${dir}`, '--force-device-scale-factor=1', '--window-size=1200,630', '--virtual-time-budget=5000', `--screenshot=${tmp}`, `${tpl}?${q}`]);
  await run('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '80', tmp, '--out', file]);
  console.log(path.basename(file));
}
await Promise.all(
  Array.from({ length: 6 }, async (_, slot) => {
    while (jobs.length) await draw(jobs.shift(), slot);
  }),
);
for (const f of fs.readdirSync(out)) if (f.startsWith('.')) fs.rmSync(path.join(out, f), { recursive: true, force: true });
for (let i = 0; i < 6; i++) fs.rmSync(path.join(os.tmpdir(), `og-chrome-${i}`), { recursive: true, force: true });
// The share pages only point at a card that exists.
const have = fs.readdirSync(out).filter((f) => f.endsWith('.jpg') && !f.endsWith('-en.jpg')).map((f) => f.slice(0, -4));
fs.writeFileSync(path.join(root, 'server/og-ids.json'), JSON.stringify(have.sort()) + '\n');
