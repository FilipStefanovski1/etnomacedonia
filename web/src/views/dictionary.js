import { ASP, GEN, LAB, POS, WOTD, WOTDG } from '../data/dictionary.js';
import { L, lang, sec } from '../lib/i18n.js';
import { esc, fold, hx, isCyr, isLat, norm, svg, toCyr, toast } from '../lib/util.js';
import { st } from '../state.js';
import { fcSection, sayBtn } from './flashcards.js';
import { crumb } from './layout.js';

export const SH = new Map();

export async function shard(p, key) {
  if (!key) return {};
  const id = p + '-' + key;
  if (!st.MAN.has(id)) return {};
  if (!SH.has(id))
    SH.set(
      id,
      fetch('/dict/' + id + '.json')
        .then((r) => (r.ok ? r.json() : {}))
        .catch(() => ({})),
    );
  return SH.get(id);
}

export async function loadDict() {
  if (st.MAN) return;
  const m = await (await fetch('/dict/manifest.json')).json();
  st.MAN = new Set(Object.entries(m).flatMap(([p, ks]) => ks.map((k) => p + '-' + k)));
}

export const k1 = (k) => (k ? hx(k[0]) : '');

export const k2 = (k) => (k ? hx(k[0]) + (k.length > 1 ? '-' + hx(k[1]) : '') : '');

export async function lemma(k) {
  return (await shard('m', k1(k)))[k];
}

export async function formOf(k) {
  return (await shard('f', k2(k)))[k];
}

export function wotd() {
  const d = new Date();
  const n = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  return WOTD[n % WOTD.length];
}

export function wotdLine() {
  const w = wotd();
  return `${lang === 'en' ? 'Word of the day' : 'Збор на денот'}: <b>${w}</b> (${WOTDG[w][0]})`;
}

export const posLabel = (e) => {
  const a = POS[e.p] ? L(POS[e.p]) : e.p;
  const b = e.g && GEN[e.g] ? ', ' + L(GEN[e.g]) : e.a && ASP[e.a] ? ', ' + L(ASP[e.a]) : '';
  return a + b;
};

export const shortGloss = (g) =>
  g[0].note
    ? g[0].note.en.split('.')[0].replace(/^[^:]{1,25}:\s*/, '')
    : g[0].s[0]
      ? g[0].s[0][0].replace(/\s*\(.*?\)\s*/g, ' ').trim()
      : '';

export async function resolve(raw) {
  let q = norm(raw);
  if (!q) return null;
  if (st.dDir === 'en') {
    const qq = q.replace(/^to /, '');
    const rows = (await shard('e', k1(qq)))[qq];
    return rows ? { en: qq, rows } : null;
  }
  let via = null,
    alts = [];
  if (isLat(q)) {
    via = q;
    const c = toCyr(q);
    const f = fold(q),
      hit = (await shard('r', k1(f)))[f] || [];
    if ((await lemma(c)) || (await formOf(c))) {
      alts = hit.filter((w) => norm(w) !== c);
      q = c;
    } else if (hit.length) return { k: norm(hit[0]), latin: via, alts: hit.slice(1) };
    else q = c;
  }
  const fo = await formOf(q);
  if (await lemma(q)) return { k: q, latin: via, alts, alsoForm: fo ? fo.filter((x) => norm(x) !== q) : [] };
  if (fo) return { k: norm(fo[0]), form: q, latin: via, alts: fo.slice(1) };
  return null;
}

export async function suggest(raw) {
  let q = norm(raw);
  if (!q) return [];
  const out = [];
  if (st.dDir === 'en') {
    const qq = q.replace(/^to /, ''),
      sh = await shard('e', k1(qq));
    for (const k of Object.keys(sh).sort()) {
      if (k.startsWith(qq)) {
        out.push({
          k,
          sub: sh[k]
            .slice(0, 3)
            .map((r) => r[0])
            .join(', '),
        });
        if (out.length >= 8) break;
      }
    }
    return out;
  }
  let fq = null;
  if (isLat(q)) {
    fq = fold(q);
    q = toCyr(q);
  }
  const fo = await formOf(q);
  if (fo) out.push({ k: norm(fo[0]), form: q });
  const sh = await shard('m', k1(q));
  const keys = Object.keys(sh).sort(new Intl.Collator('mk').compare);
  for (const k of keys) {
    if (k.startsWith(q) && !out.some((o) => o.k === k)) {
      out.push({ k });
      if (out.length >= 8) break;
    }
  }
  if (fq && out.length < 8) {
    const rs = await shard('r', k1(fq));
    for (const k of Object.keys(rs).sort()) {
      if (k.startsWith(fq)) {
        for (const w of rs[k]) if (!out.some((o) => o.k === norm(w))) out.push({ k: norm(w), show: w });
        if (out.length >= 8) break;
      }
    }
  }
  return fillSub(out.slice(0, 8));
}

export async function fillSub(list) {
  for (const o of list) {
    if (o.sub) continue;
    const g = await lemma(o.k);
    o.sub = o.form
      ? lang === 'en'
        ? `form of ${g ? g[0].w : o.k}`
        : `облик од „${g ? g[0].w : o.k}“`
      : g
        ? shortGloss(g)
        : '';
    if (!o.show && g) o.show = g[0].w;
  }
  return list;
}

export function noteHTML(n) {
  return `<div class="enote"><div class="k">${lang === 'en' ? 'Etno Macedonia note' : 'Белешка на Етно Македонија'}</div>
    <p>${esc(n.en)}</p><p class="muted">${esc(n.mk)}</p>${n.link ? `<a href="#${n.link}" class="lnk">${lang === 'en' ? 'Read more on Etno Macedonia' : 'Повеќе на Етно Македонија'} →</a>` : ''}</div>`;
}

export async function mkEntry(r) {
  const g = await lemma(r.k);
  if (!g) return '';
  const w = g[0].w,
    hasW = g.some((e) => e.s.length),
    url = 'https://en.wiktionary.org/wiki/' + encodeURIComponent(w) + '#Macedonian';
  const pre = r.form
    ? `„${esc(r.form)}“ ${lang === 'en' ? 'is a form of' : 'е облик од зборот'}`
    : r.latin
      ? `${lang === 'en' ? 'Latin input' : 'Латиница'} „${esc(r.latin)}“ →`
      : '';
  return `<div class="entry">
    ${pre ? `<p class="dhint" style="margin:0 0 8px">${pre}</p>` : ''}
    <div class="hw">${esc(w)}${g[0].r ? `<small>${esc(g[0].r)}</small>` : ''}${sayBtn(w)}</div>
    ${
      (r.alsoForm && r.alsoForm.length) || (r.alts && r.alts.length)
        ? `<p class="dhint" style="margin:6px 0 0">${lang === 'en' ? 'Also:' : 'Исто така:'} ${(
            r.alsoForm || []
          )
            .map(
              (x) =>
                `${lang === 'en' ? 'form of' : 'облик од'} <button class="lnk" data-mk="${esc(x)}">${esc(x)}</button>`,
            )
            .concat((r.alts || []).map((x) => `<button class="lnk" data-mk="${esc(x)}">${esc(x)}</button>`))
            .join(' · ')}</p>`
        : ''
    }
    ${g[0].note ? noteHTML(g[0].note) : ''}
    ${g
      .map(
        (e) => `<div class="pos-block">
      <p class="gram"><span class="tag" style="margin-left:0">${posLabel(e)}</span>
        ${e.pl ? ` <span class="gx">${lang === 'en' ? 'plural' : 'мн.'} <b>${esc(e.pl)}</b></span>` : ''}
        ${e.unc ? ` <span class="gx">${lang === 'en' ? 'uncountable' : 'неброиво'}</span>` : ''}
        ${e.pair ? ` <span class="gx">${e.a === 'pf' ? (lang === 'en' ? 'imperfective' : 'несвршен') : lang === 'en' ? 'perfective' : 'свршен'}: <button class="lnk" data-mk="${esc(e.pair)}">${esc(e.pair)}</button></span>` : ''}</p>
      ${e.s.length ? `<ol class="tr">${e.s.map((s, i) => `<li><span class="n">${i + 1}</span><div>${(s[1] || []).map((t) => `<span class="lab">${LAB[t] || t}</span>`).join('')}<span class="gl">${esc(s[0])}</span></div></li>`).join('')}</ol>` : ''}</div>`,
      )
      .join('')}
    <div class="emeta">${hasW ? `<a href="${url}" target="_blank" rel="noopener">${lang === 'en' ? 'Source: Wiktionary' : 'Извор: Викиречник'} ↗</a>` : ''}
      <button class="lnk" data-report="${esc(w)}">${lang === 'en' ? 'Report an error' : 'Пријави грешка'}</button></div>
    <div class="report" hidden></div></div>`;
}

export function enEntry(r) {
  return `<div class="entry"><div class="hw">${esc(r.en)}<small>English → Macedonian</small></div>
    <ol class="tr">${r.rows.map((x, i) => `<li><span class="n">${i + 1}</span><div><button class="lnk big" data-mk="${esc(x[0])}">${esc(x[0])}</button><span class="tag">${posLabel({ p: x[1], g: GEN[x[2]] ? x[2] : '', a: ASP[x[2]] ? x[2] : '' })}</span><span class="gl muted">: ${esc(x[3])}</span></div></li>`).join('')}</ol>
    <div class="emeta"><span class="muted">${lang === 'en' ? 'Ordered by how closely the meaning matches.' : 'Подредени според тоа колку значењето се совпаѓа.'}</span>
      <button class="lnk" data-report="${esc(r.en)}">${lang === 'en' ? 'Report an error' : 'Пријави грешка'}</button></div><div class="report" hidden></div></div>`;
}

export async function entryHTML(raw) {
  const q = norm(raw || '');
  if (!q) return '';
  const r = await resolve(q);
  if (r) return r.en ? enEntry(r) : await mkEntry(r);
  const near = (await suggest(q)).map((o) => o.show || o.k);
  return `<div class="entry"><p style="margin:0">${lang === 'en' ? `“${esc(q)}” is not in the dictionary yet.` : `Зборот „${esc(q)}“ засега го нема во речникот.`}</p>
    ${near.length ? `<p class="dhint" style="margin-top:10px">${lang === 'en' ? 'Similar words:' : 'Слични зборови:'}</p><div class="chips">${near.map((k) => `<button data-q="${esc(k)}">${esc(k)}</button>`).join('')}</div>` : ''}
    <div class="emeta"><button class="lnk" data-report="${esc(q)}">${lang === 'en' ? 'Suggest this word' : 'Предложи го зборот'}</button></div><div class="report" hidden></div></div>`;
}

export function recnik() {
  const s = sec('recnik'),
    w = wotd(),
    wg = WOTDG[w];
  return `<div class="wrap"><div class="phead"><div>${crumb(s)}<h1>${L(s)}</h1>
     <p class="intro">${lang === 'en' ? 'A free Macedonian–English dictionary. Search in either direction, in Cyrillic, Latin or English, including inflected forms.' : 'Бесплатен македонско-англиски речник. Пребарувај во двете насоки, на кирилица, латиница или англиски, и по облици на зборот.'}</p>
     <p class="xp-more"><a class="lnk" href="#izrazi">${lang === 'en' ? 'Sayings, proverbs and old words' : 'Изрази, поговорки и стари зборови'} →</a></p></div>
     <div class="dside"><div class="k">${lang === 'en' ? 'Word of the day' : 'Збор на денот'}</div><div class="w"><button class="lnk" data-mk="${w}" style="font:inherit;color:inherit">${w}</button>${sayBtn(w, { card: false })}</div>
       <p>${esc(wg[0])} <span class="tag" style="margin-left:4px">${posLabel({ p: wg[1], g: wg[2] })}</span></p></div></div>
    <div class="dict"><div class="band" aria-hidden="true"></div><div class="inner">
      <div class="dbar">
        <button class="dswap" id="d-swap" aria-label="${lang === 'en' ? 'Switch direction' : 'Смени насока'}"><span id="d-dir"></span>${svg('swap')}</button>
        <div class="dfield">${svg('search')}<input id="d-q" type="text" enterkeyhint="search" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="false" aria-controls="d-sugg" aria-autocomplete="list" disabled><ul class="sugg" id="d-sugg" role="listbox" hidden></ul></div>
      </div>
      <p class="dhint" id="d-hint">${lang === 'en' ? 'Loading the dictionary…' : 'Се вчитува речникот…'}</p>
      <div id="d-res"></div>
    </div></div>
    ${fcSection()}
    <p class="attr">${lang === 'en' ? 'Dictionary data' : 'Податоци за речникот'}: <a href="https://en.wiktionary.org/" target="_blank" rel="noopener">${lang === 'en' ? 'Wiktionary' : 'Викиречник (Wiktionary)'}</a>, ${lang === 'en' ? 'available under' : 'достапни под лиценцата'} <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. ${lang === 'en' ? 'Extracted with' : 'Обработени со'} wiktextract (Tatu Ylonen, LREC 2022) ${lang === 'en' ? 'via' : 'преку'} <a href="https://kaikki.org/" target="_blank" rel="noopener">kaikki.org</a>, ${lang === 'en' ? 'data dump of 1 October 2026' : 'податоци од 1 октомври 2026'}. ${lang === 'en' ? 'Each entry links to its Wiktionary page, where its authors are listed. Changes made by Etno Macedonia: selection of entries, reformatting, translated grammar labels and search by word forms. This adapted dictionary data is shared under the same CC BY-SA 4.0 licence.' : 'Секој збор има врска до својата страница на Викиречникот, каде што се наведени авторите. Измени од Етно Македонија: избор на записи, преуредување, преведени граматички ознаки и пребарување по облици. Вака изменетите податоци се споделуваат под истата лиценца CC BY-SA 4.0.'} ${lang === 'en' ? 'Notes marked “Etno Macedonia note” are original editorial texts by Etno Macedonia.' : 'Белешките означени како „Белешка на Етно Македонија“ се изворни уреднички текстови на Етно Македонија.'}</p>
  </div>`;
}

export async function bindDict() {
  const q = document.getElementById('d-q');
  if (!q) return;
  const sg = document.getElementById('d-sugg'),
    res = document.getElementById('d-res'),
    hint = document.getElementById('d-hint');
  try {
    await loadDict();
  } catch (e) {
    hint.textContent =
      lang === 'en' ? 'The dictionary could not be loaded.' : 'Речникот не може да се вчита.';
    return;
  }
  if (!document.body.contains(q)) return;
  q.disabled = false;
  hint.textContent = '';
  let sel = -1,
    items = [],
    seq = 0;
  const setDir = () => {
    document.getElementById('d-dir').textContent = st.dDir === 'mk' ? 'МК → EN' : 'EN → МК';
    q.placeholder =
      st.dDir === 'mk'
        ? lang === 'en'
          ? 'Type a Macedonian word (Cyrillic or Latin)…'
          : 'Внеси македонски збор (кирилица или латиница)…'
        : lang === 'en'
          ? 'Type an English word…'
          : 'Внеси англиски збор…';
  };
  const closeS = () => {
    sg.hidden = true;
    q.setAttribute('aria-expanded', 'false');
    sel = -1;
  };
  const show = async (v) => {
    const my = ++seq;
    closeS();
    const h = await entryHTML(v);
    if (my === seq) res.innerHTML = h;
  };
  const flip = () => {
    st.dDir = st.dDir === 'mk' ? 'en' : 'mk';
    setDir();
  };
  const checkScript = () => {
    const v = q.value;
    if (st.dDir === 'en' && isCyr(v))
      hint.innerHTML = `${lang === 'en' ? 'This looks like Cyrillic.' : 'Ова изгледа како кирилица.'} <button id="d-sw2">${lang === 'en' ? 'Search Macedonian → English' : 'Пребарај македонски → англиски'}</button>`;
    else hint.textContent = '';
    const b = document.getElementById('d-sw2');
    if (b)
      b.onclick = () => {
        flip();
        hint.textContent = '';
        render();
        show(q.value);
      };
  };
  const render = async () => {
    const my = ++seq,
      v = q.value;
    const list = v.trim() ? await suggest(v) : [];
    if (my !== seq) return;
    items = list;
    sel = -1;
    if (!items.length) return closeS();
    sg.innerHTML = items
      .map(
        (o, i) =>
          `<li role="option" id="d-o${i}">${esc(o.form || o.show || o.k)}<span>${esc(o.sub || '')}</span></li>`,
      )
      .join('');
    sg.hidden = false;
    q.setAttribute('aria-expanded', 'true');
  };
  setDir();
  q.addEventListener('input', () => {
    checkScript();
    render();
  });
  q.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' && items.length) {
      e.preventDefault();
      sel = (sel + 1) % items.length;
    } else if (e.key === 'ArrowUp' && items.length) {
      e.preventDefault();
      sel = (sel - 1 + items.length) % items.length;
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (sel >= 0) {
        q.value = items[sel].form || items[sel].show || items[sel].k;
      }
      show(q.value);
      return;
    } else if (e.key === 'Escape') {
      closeS();
      return;
    } else return;
    sg.querySelectorAll('li').forEach((li, i) => li.setAttribute('aria-selected', i === sel));
    q.setAttribute('aria-activedescendant', sel >= 0 ? 'd-o' + sel : '');
  });
  sg.addEventListener('mousedown', (e) => {
    const li = e.target.closest('li');
    if (!li) return;
    e.preventDefault();
    const o = items[+li.id.slice(3)];
    q.value = o.form || o.show || o.k;
    show(q.value);
  });
  q.addEventListener('blur', () => setTimeout(closeS, 150));
  document.getElementById('d-swap').onclick = () => {
    flip();
    checkScript();
    q.value ? show(q.value) : (res.innerHTML = '');
    q.focus();
  };
  const openMk = (m) => {
    if (st.dDir !== 'mk') flip();
    q.value = m;
    show(m);
    checkScript();
  };
  window.dictOpen = (m) => {
    openMk(m);
    const d = document.querySelector('.dict');
    if (d) d.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  document.querySelector('.dside [data-mk]').onclick = (e) => openMk(e.currentTarget.dataset.mk);
  res.addEventListener('click', (e) => {
    const m = e.target.closest('[data-mk]'),
      c = e.target.closest('[data-q]'),
      r = e.target.closest('[data-report]');
    if (m) openMk(m.dataset.mk);
    else if (c) {
      q.value = c.dataset.q;
      show(q.value);
    } else if (r) {
      const box = r.closest('.entry').querySelector('.report');
      box.hidden = !box.hidden;
      if (!box.hidden && !box.innerHTML) {
        const word = r.dataset.report;
        box.innerHTML = `<label for="rep-t">${lang === 'en' ? `What is wrong with “${esc(word)}”?` : `Што не е точно кај „${esc(word)}“?`}</label>
          <textarea id="rep-t" rows="3" maxlength="1000" placeholder="${lang === 'en' ? 'For example: the translation should be…' : 'На пример: преводот треба да биде…'}"></textarea>
          <label for="rep-e" class="muted" style="font-family:var(--body)">${lang === 'en' ? 'Email (optional, if you would like a reply)' : 'Е-пошта (по желба, ако сакате одговор)'}</label>
          <input id="rep-e" type="email" autocomplete="email" style="font:inherit;padding:8px 12px;border:1px solid var(--line);border-radius:var(--r-sm);background:var(--white);color:var(--ink)">
          <input id="rep-hp" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">
          <button class="btn" id="rep-s" style="justify-self:start;padding:8px 18px;font-size:15px">${lang === 'en' ? 'Send report' : 'Испрати пријава'}</button>`;
        box.querySelector('#rep-s').onclick = async () => {
          const msg = box.querySelector('#rep-t').value.trim();
          if (msg.length < 3) {
            toast(lang === 'en' ? 'Please describe the error.' : 'Опишете ја грешката.');
            return;
          }
          const body = new URLSearchParams({
            word,
            dir: st.dDir,
            message: msg,
            email: box.querySelector('#rep-e').value.trim(),
            hp: box.querySelector('#rep-hp').value,
            lang,
          });
          try {
            const rsp = await fetch('/api/report', { method: 'POST', body });
            const j = await rsp.json();
            if (!rsp.ok || !j.ok) throw new Error(j.error || 'error');
            box.hidden = true;
            box.innerHTML = '';
            toast(
              lang === 'en'
                ? 'Thank you. Your report has been sent to the editors for review.'
                : 'Благодариме. Пријавата е испратена на уредничка проверка.',
            );
          } catch (err) {
            toast(
              lang === 'en'
                ? 'The report could not be sent right now. Please try again later.'
                : 'Пријавата не можеше да се испрати во моментов. Обидете се подоцна.',
            );
          }
        };
      }
    }
  });
  const start = st.dQuery || (st.dDir === 'mk' ? wotd() : '');
  if (start) {
    q.value = start;
    show(start);
  }
}
