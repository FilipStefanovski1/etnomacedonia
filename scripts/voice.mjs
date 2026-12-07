/**
 * Generates spoken clips of the word-of-the-day list in a cloned voice (ElevenLabs).
 *
 *   node --env-file=.env scripts/voice.mjs <sample.m4a> [--only=word,word] [--redo]
 *
 * First run uploads the sample once and keeps the voice id in scripts/voice.json, so later
 * runs reuse it. Clips go to web/public/assets/voice/, and web/src/data/voice.js lists them.
 * Existing clips are skipped unless --redo or --only names them.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { WOTD } from '../web/src/data/dictionary.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const KEY = process.env.ELEVENLABS_API_KEY;
// v4 with Macedonian set: v3 gave a Russian accent and a breath after every word.
const MODEL = process.env.ELEVENLABS_MODEL || 'eleven_v4';
const NAME = process.env.VOICE_NAME || '';
const API = 'https://api.elevenlabs.io/v1';
const stateFile = path.join(root, 'scripts/voice.json');
const outDir = path.join(root, 'web/public/assets/voice');
const dataFile = path.join(root, 'web/src/data/voice.js');

const args = process.argv.slice(2);
const sample = args.find((a) => !a.startsWith('--'));
const only = (args.find((a) => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
const redo = args.includes('--redo');

if (!KEY) {
  console.error('ELEVENLABS_API_KEY is missing. Run scripts/set-elevenlabs-key.sh first.');
  process.exit(1);
}

const file = (w) => crypto.createHash('sha1').update(w.normalize('NFC')).digest('hex').slice(0, 10) + '.mp3';
const state = fs.existsSync(stateFile) ? JSON.parse(fs.readFileSync(stateFile, 'utf8')) : {};

async function api(p, init) {
  const r = await fetch(API + p, { ...init, headers: { 'xi-api-key': KEY, ...(init?.headers || {}) } });
  if (!r.ok) throw new Error(`${p}: ${r.status} ${(await r.text()).slice(0, 300)}`);
  return r;
}

async function ensureVoice() {
  if (state.voiceId) return state.voiceId;
  if (!sample || !fs.existsSync(sample)) throw new Error('Give the path to the voice sample on the first run.');
  // ElevenLabs takes mp3; strip silence at the ends and normalise loudness.
  const tmp = path.join(fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'voice-')), 'sample.mp3');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', sample, '-af', 'silenceremove=1:0:-45dB,loudnorm', '-ac', '1', '-b:a', '128k', tmp]);
  const form = new FormData();
  form.append('name', `Etno Macedonia${NAME ? ' – ' + NAME : ''}`);
  form.append('description', 'Macedonian speaker, for dictionary pronunciations on etnomacedonia.com');
  form.append('remove_background_noise', 'true');
  form.append('files', new Blob([fs.readFileSync(tmp)], { type: 'audio/mpeg' }), 'sample.mp3');
  const { voice_id } = await (await api('/voices/add', { method: 'POST', body: form })).json();
  state.voiceId = voice_id;
  fs.writeFileSync(stateFile, JSON.stringify(state, null, 2) + '\n');
  console.log('Created voice', voice_id);
  return voice_id;
}

/** Words whose stress breaks the rule below, spelled with the stress where it really falls. */
const STRESS_EXCEPTIONS = {
  // Picked by ear: these short words sound right with a full stop, not the usual ellipsis.
  кум: 'Кум.',
  жолт: 'Жолт.',
  млад: 'Млад.',
  // Cyrillic е at the start is read as "је"; the Latin spelling gives a plain е.
  еж: 'Ež.',
};

/**
 * What the voice is given to read. Macedonian stress falls on the third syllable from the end
 * (the first, in shorter words), but the model guesses Russian-style, so it is marked with an
 * accent. ѕ is spelled дз, the sound it stands for, which the model otherwise says as з.
 */
export function spoken(word) {
  if (STRESS_EXCEPTIONS[word]) return STRESS_EXCEPTIONS[word];
  const ch = [...word.replace(/ѕ/g, 'дз').replace(/Ѕ/g, 'Дз')];
  const vowels = ch.map((c, i) => (/[аеиоуАЕИОУ]/.test(c) ? i : -1)).filter((i) => i >= 0);
  if (vowels.length > 1) ch.splice(vowels[Math.max(0, vowels.length - 3)] + 1, 0, '́');
  // A capital and a full stop make it say the word as a finished word, not a fragment. But a
  // short word with a full stop reads as an abbreviation ("Заб." came out as "забелешка"), and
  // without any mark it still did; an ellipsis ("Заб…") keeps the word whole, final б included.
  return ch[0].toUpperCase() + ch.slice(1).join('') + (vowels.length > 1 ? '.' : '…');
}

async function speak(voiceId, word) {
  const r = await api(`/text-to-speech/${voiceId}?output_format=mp3_44100_64`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      text: spoken(word),
      model_id: MODEL,
      language_code: 'mk',
      voice_settings: { stability: 1, similarity_boost: 0.85 },
    }),
  });
  return Buffer.from(await r.arrayBuffer());
}

const voiceId = await ensureVoice();
fs.mkdirSync(outDir, { recursive: true });
const words = only.length ? only : WOTD;
let made = 0;
for (const w of words) {
  const out = path.join(outDir, file(w));
  if (fs.existsSync(out) && !redo && !only.length) continue;
  try {
    fs.writeFileSync(out, await speak(voiceId, w));
    made++;
    console.log('✓', w);
  } catch (e) {
    console.error('✗', w, e.message);
  }
}

// Only words whose clip exists are listed, so the site never shows a dead play button.
const have = WOTD.filter((w) => fs.existsSync(path.join(outDir, file(w))));
fs.writeFileSync(
  dataFile,
  `// Generated by scripts/voice.mjs. Pronunciations in ${NAME || 'our speaker'}'s voice (AI voice, made with her permission).\n` +
    `export const VOICE_NAME = ${JSON.stringify(NAME)};\n` +
    `export const VOICE = {\n${have.map((w) => `  ${JSON.stringify(w)}: '/assets/voice/${file(w)}',`).join('\n')}\n};\n`,
);
console.log(`\n${made} new clip(s); ${have.length}/${WOTD.length} words have audio.`);
