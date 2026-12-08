#!/usr/bin/env node
/**
 * Builds the dictionary data the site loads from /dict/*.json.
 *
 *   node scripts/build-dict.mjs                    # words already in the site (word of the day, flashcards, alphabet...)
 *   node scripts/build-dict.mjs macedonian.jsonl   # plus a full Wiktionary export from https://kaikki.org (Macedonian)
 *
 * Output (web/public/dict/), sharded so the browser only downloads what it needs:
 *   manifest.json            which shards exist: { m: [...], f: [...], e: [...], r: [...] }
 *   m-<hex>.json             lemma -> [entry]               (Macedonian headwords, by first letter)
 *   f-<hex>-<hex>.json       inflected form -> [lemma]      (by first two letters)
 *   e-<hex>.json             english -> [[mk, pos, g|a, meaning]] (English to Macedonian)
 *   r-<hex>.json             folded latin -> [mk]           (people typing Macedonian in Latin letters)
 */
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { WOTDG } from '../web/src/data/dictionary.js';
import { FC } from '../web/src/data/flashcards.js';
import { ABC, NUMS, WEN } from '../web/src/data/kids.js';

const OUT = path.resolve(import.meta.dirname, '../web/public/dict');

const hx = (c) => c.codePointAt(0).toString(16).padStart(4, '0');
const k1 = (k) => hx(k[0]);
const k2 = (k) => hx(k[0]) + (k.length > 1 ? '-' + hx(k[1]) : '');
const norm = (x) => x.toLowerCase().replace(/\s+/g, ' ').trim();

const LAT = {
  а: 'a',
  б: 'b',
  в: 'v',
  г: 'g',
  д: 'd',
  ѓ: 'ǵ',
  е: 'e',
  ж: 'ž',
  з: 'z',
  ѕ: 'dz',
  и: 'i',
  ј: 'j',
  к: 'k',
  л: 'l',
  љ: 'lj',
  м: 'm',
  н: 'n',
  њ: 'nj',
  о: 'o',
  п: 'p',
  р: 'r',
  с: 's',
  т: 't',
  ќ: 'ḱ',
  у: 'u',
  ф: 'f',
  х: 'h',
  ц: 'c',
  ч: 'č',
  џ: 'dž',
  ш: 'š',
  ѐ: 'e',
  ѝ: 'i',
};
const toLat = (w) => [...w.toLowerCase()].map((c) => LAT[c] ?? c).join('');
// Must match fold() in web/src/lib/util.js.
const fold = (v) =>
  v
    .toLowerCase()
    .replace(/dž/g, 'dz')
    .normalize('NFD')
    .replace(/[̀-ͯ’']/g, '')
    .replace(/dzh/g, 'dz')
    .replace(/sh/g, 's')
    .replace(/zh/g, 'z')
    .replace(/ch/g, 'c')
    .replace(/kj/g, 'k')
    .replace(/gj/g, 'g')
    .replace(/dj/g, 'g')
    .replace(/x/g, 'ks')
    .replace(/w/g, 'v')
    .replace(/y/g, 'j')
    .replace(/q/g, 'k');

const lemmas = new Map(); // norm(word) -> [entry]
const forms = new Map(); // form -> Set(lemma)
const english = new Map(); // en -> [[mk, pos, g|a, meaning]]

function addEntry(e) {
  const k = norm(e.w);
  if (!/^[Ѐ-ӿ -]+$/.test(k)) return;
  const list = lemmas.get(k) || [];
  if (list.some((x) => x.p === e.p)) return; // first source wins
  list.push(e);
  lemmas.set(k, list);
}
function addEnglish(gloss, mk, pos, ga) {
  for (let en of gloss.split(/[;,]/)) {
    en = norm(en.replace(/\(.*?\)/g, '')).replace(/^to /, '');
    if (!en || en.split(' ').length > 3) continue;
    const rows = english.get(en) || [];
    // The full meaning goes along, so "uncle" can show which uncle each word is.
    if (!rows.some((r) => r[0] === mk)) rows.push([mk, pos, ga || '', gloss.length > 90 ? gloss.slice(0, 88) + '…' : gloss]);
    english.set(en, rows);
  }
}

/* ---------- 1. optional Wiktionary export (kaikki.org JSONL) ---------- */

const POS = {
  noun: 'noun',
  verb: 'verb',
  adj: 'adj',
  adv: 'adv',
  name: 'name',
  intj: 'intj',
  phrase: 'phrase',
  prep: 'prep',
  num: 'num',
  pron: 'pron',
  conj: 'conj',
  det: 'det',
  particle: 'particle',
  proverb: 'proverb',
  prep_phrase: 'prep_phrase',
  contraction: 'contraction',
};
const LABELS = new Set([
  'colloquial',
  'dialectal',
  'archaic',
  'figuratively',
  'slang',
  'rare',
  'idiomatic',
  'derogatory',
  'vulgar',
  'literary',
  'poetic',
  'historical',
  'regional',
  'dated',
  'formal',
  'informal',
  'obsolete',
  'transitive',
  'intransitive',
  'reflexive',
  'uncountable',
  'nonstandard',
  'humorous',
  'pejorative',
  'ironic',
]);

async function loadKaikki(file) {
  const rl = readline.createInterface({ input: fs.createReadStream(file), crlfDelay: Infinity });
  let n = 0;
  for await (const line of rl) {
    if (!line.trim()) continue;
    const j = JSON.parse(line);
    if (j.lang_code && j.lang_code !== 'mk') continue;
    const p = POS[j.pos];
    if (!p || !j.word) continue;
    const head = j.head_templates?.[0]?.expansion || '';
    const g = / (m|f|n)(?:\b|$)/.exec(head)?.[1]?.replace('n', 'nt');
    const a = /\bimpf\b/.test(head) ? 'impf' : /\bpf\b/.test(head) ? 'pf' : undefined;
    const fs_ = j.forms || [];
    const roman = fs_.find((f) => f.tags?.includes('romanization'))?.form;
    const pl =
      p === 'noun'
        ? fs_.find((f) => f.tags?.includes('plural') && f.tags?.includes('indefinite'))?.form
        : undefined;
    const pair = fs_.find((f) => f.tags?.includes(a === 'pf' ? 'imperfective' : 'perfective'))?.form;
    const s = (j.senses || [])
      .filter((x) => x.glosses?.length && !x.tags?.includes('form-of'))
      .map((x) => [x.glosses.at(-1), (x.tags || []).filter((t) => LABELS.has(t))]);
    if (!s.length) continue;
    const e = { w: j.word, r: roman || toLat(j.word), p, s };
    if (g) e.g = g;
    if (a) e.a = a;
    if (pl) e.pl = pl;
    if (pair && pair !== j.word) e.pair = pair;
    addEntry(e);
    for (const [gl] of s) addEnglish(gl, j.word, p, g || a);
    for (const f of fs_) {
      if (!f.form || f.tags?.includes('romanization') || f.form === j.word) continue;
      const k = norm(f.form);
      if (!/^[Ѐ-ӿ]+$/.test(k)) continue;
      (forms.get(k) || forms.set(k, new Set()).get(k)).add(j.word);
    }
    n++;
  }
  console.log(`kaikki: ${n} entries`);
}

/* ---------- 2. words that are already on the site ---------- */

function loadSiteWords() {
  for (const [w, [en, p, ga]] of Object.entries(WOTDG)) {
    const e = { w, r: toLat(w), p, s: [[en, []]] };
    if (ga === 'impf' || ga === 'pf') e.a = ga;
    else if (ga) e.g = ga;
    addEntry(e);
    addEnglish(en, w, p, ga);
  }
  const simple = [];
  for (const d of Object.values(FC)) for (const [mk, , en] of d.w || []) simple.push([mk, en]);
  for (const [, mk, en] of ABC) simple.push([mk, en]);
  for (const [, mk, en] of NUMS) simple.push([mk, en, 'num']);
  for (const [mk, en] of Object.entries(WEN)) simple.push([mk, en]);
  for (const [mk, en, p = 'noun'] of simple) {
    if (!mk || !en || mk.includes(' ')) continue;
    addEntry({ w: mk, r: toLat(mk), p, s: [[en, []]] });
    addEnglish(en, mk, p);
  }
}

/* ---------- write shards ---------- */

function writeShards(prefix, map, keyFn) {
  const shards = {};
  for (const [k, v] of map) (shards[keyFn(k)] ||= {})[k] = v;
  for (const [id, data] of Object.entries(shards))
    // The site writes the country's name as Macedonia, never North Macedonia.
    const json = JSON.stringify(data)
      .replaceAll('Republic of North Macedonia', 'Republic of Macedonia')
      .replaceAll('North Macedonian', 'Macedonian')
      .replaceAll('North Macedonia', 'Macedonia')
      .replaceAll('Северна Македонија', 'Македонија');
    fs.writeFileSync(path.join(OUT, `${prefix}-${id}.json`), json);
  return Object.keys(shards).sort();
}

const src = process.argv[2];
if (src) await loadKaikki(src);
loadSiteWords();

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const romans = new Map();
for (const list of lemmas.values()) {
  const w = list[0].w;
  const f = fold(list[0].r || toLat(w));
  romans.set(f, [...new Set([...(romans.get(f) || []), w])]);
}
const formsOut = new Map([...forms].filter(([k]) => !lemmas.has(k)).map(([k, v]) => [k, [...v]]));

const manifest = {
  m: writeShards('m', lemmas, k1),
  f: writeShards('f', formsOut, k2),
  e: writeShards('e', english, k1),
  r: writeShards('r', romans, k1),
};
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest));
console.log(
  `dictionary: ${lemmas.size} headwords, ${formsOut.size} forms, ${english.size} English keys -> ${path.relative(process.cwd(), OUT)}`,
);
