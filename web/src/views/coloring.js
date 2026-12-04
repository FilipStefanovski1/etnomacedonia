import { ABC, CWORDS, NUMS, PAL, VEZ, WEN } from '../data/kids.js';
import { L, lang, sec, t } from '../lib/i18n.js';
import { svg } from '../lib/util.js';
import { st } from '../state.js';

export function letterSVG(ch, word) {
  const i = word.indexOf(ch.toLowerCase());
  return `<svg viewBox="0 0 400 300" class="csvg" role="img" aria-label="${ch}: ${word}">
    <rect x="6" y="6" width="388" height="288" rx="18" fill="#fff" stroke="#c99a3b" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>
    <text x="200" y="185" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-weight="700" font-size="210" class="cf" data-k="L" fill="#fff" stroke="#2d1d18" stroke-width="4" paint-order="stroke">${ch}</text>
    <text x="200" y="262" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-weight="700" font-size="54" letter-spacing="4">${[...word].map((c, j) => `<tspan class="cf" data-k="w${j}" fill="#fff" stroke="#2d1d18" stroke-width="2" paint-order="stroke"${j === i ? ' font-size="60"' : ''}>${c}</tspan>`).join('')}</text></svg>`;
}

export function wordSVG(word) {
  const n = word.length,
    fs = Math.min(110, Math.floor(700 / n));
  return `<svg viewBox="0 0 400 300" class="csvg" role="img" aria-label="${word}">
    <rect x="6" y="6" width="388" height="288" rx="18" fill="#fff" stroke="#c99a3b" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>
    <g fill="none" stroke="#c99a3b" stroke-width="2">${[0, 1, 2, 3, 4].map((k) => `<path d="M${150 + k * 25} 40 l8 8 -8 8 -8 -8z" class="cf" data-k="o${k}" fill="#fff"/>`).join('')}</g>
    <text x="200" y="${150 + fs * 0.35}" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-weight="700" font-size="${fs}" letter-spacing="2">${[...word].map((c, j) => `<tspan class="cf" data-k="w${j}" fill="#fff" stroke="#2d1d18" stroke-width="3" paint-order="stroke">${c.toUpperCase()}</tspan>`).join('')}</text></svg>`;
}

export function flowerPath(cx, cy, r) {
  let d = '';
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2;
    const x = cx + Math.cos(a) * r * 0.55,
      y = cy + Math.sin(a) * r * 0.55;
    d += `M${x} ${y - r * 0.42}L${x + r * 0.42} ${y}L${x} ${y + r * 0.42}L${x - r * 0.42} ${y}Z`;
  }
  return d;
}

export function numSVG(n, word) {
  const N = +n,
    cols = Math.min(5, N),
    rows = Math.ceil(N / 5),
    r = 22,
    gx = 58,
    x0 = 200 - ((cols - 1) * gx) / 2;
  let objs = '';
  for (let k = 0; k < N; k++) {
    const cx = x0 + (k % 5) * gx,
      cy = 212 + Math.floor(k / 5) * 52 - (rows - 1) * 26;
    objs += `<path d="${flowerPath(cx, cy, r)}" class="cf" data-k="o${k}" fill="#fff" stroke="#2d1d18" stroke-width="2" stroke-linejoin="round"/><circle cx="${cx}" cy="${cy}" r="6" class="cf" data-k="c${k}" fill="#fff" stroke="#2d1d18" stroke-width="2"/>`;
  }
  return `<svg viewBox="0 0 400 300" class="csvg" role="img" aria-label="${n}: ${word}">
    <rect x="6" y="6" width="388" height="288" rx="18" fill="#fff" stroke="#c99a3b" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>
    <text x="${N > 9 ? 120 : 130}" y="150" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-weight="700" font-size="150" class="cf" data-k="N" fill="#fff" stroke="#2d1d18" stroke-width="4" paint-order="stroke">${n}</text>
    <text x="285" y="110" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-weight="700" font-size="52" letter-spacing="2">${[...word].map((c, j) => `<tspan class="cf" data-k="w${j}" fill="#fff" stroke="#2d1d18" stroke-width="2" paint-order="stroke">${c}</tspan>`).join('')}</text>
    ${objs}</svg>`;
}

export function vezSVG(v) {
  const n = v.g.length,
    S = Math.floor(250 / n),
    x0 = 200 - (n * S) / 2,
    y0 = 150 - (n * S) / 2 + 4;
  let cells = '';
  v.g.forEach((row, ry) =>
    [...row].forEach((c, rx) => {
      if (c === '#')
        cells += `<rect x="${x0 + rx * S + 1}" y="${y0 + ry * S + 1}" width="${S - 2}" height="${S - 2}" rx="3" class="cf" data-k="v${rx}_${ry}" fill="#fff" stroke="#2d1d18" stroke-width="1.6"/>`;
      else
        cells += `<circle cx="${x0 + rx * S + S / 2}" cy="${y0 + ry * S + S / 2}" r="1.3" fill="#d8c7a8"/>`;
    }),
  );
  return `<svg viewBox="0 0 400 300" class="csvg" role="img" aria-label="${L(v)}">
    <rect x="6" y="6" width="388" height="288" rx="18" fill="#fff" stroke="#c99a3b" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>${cells}</svg>`;
}

export function boenki() {
  const s = sec('detsko');
  return `<div class="wrap"><div class="crumb" style="margin-top:24px"><a href="#home">${t('home')}</a> / <a href="#detsko">${L(s)}</a> / ${lang === 'en' ? 'Colouring' : 'Боенки'}</div>
    <h1 style="font-size:clamp(32px,4.2vw,46px)">${lang === 'en' ? 'Colouring pages' : 'Боенки'}</h1>
    <p class="intro">${lang === 'en' ? 'Pick a colour, then tap a letter, number or stitch to colour it. Learn Macedonian words, count with Gorazd and colour patterns from traditional embroidery.' : 'Избери боја, па допри буква, бројка или бод за да ги обоиш. Учи македонски зборови, брои со Горазд и обои шари од народниот вез.'}</p>
    <div class="filters" role="group"><button class="chip" data-bt="abc" aria-pressed="${st.boTab === 'abc'}">${lang === 'en' ? 'Alphabet' : 'Азбука'}</button><button class="chip" data-bt="w" aria-pressed="${st.boTab === 'w'}">${lang === 'en' ? 'Words' : 'Зборови'}</button><button class="chip" data-bt="n" aria-pressed="${st.boTab === 'n'}">${lang === 'en' ? 'Numbers' : 'Бројки'}</button><button class="chip" data-bt="v" aria-pressed="${st.boTab === 'v'}">${lang === 'en' ? 'Embroidery patterns' : 'Шари од вез'}</button><span class="rule"></span></div>
    <div class="colour">
      <div class="csheet" id="csheet"></div>
      <div class="cside">
        <div class="pal" role="group" aria-label="${lang === 'en' ? 'Colours' : 'Бои'}">${PAL.map((c) => `<button class="sw" data-c="${c}" style="background:${c}" aria-label="${c}" aria-pressed="${c === st.colour}"></button>`).join('')}<button class="sw er" data-c="#fff" aria-label="${lang === 'en' ? 'Eraser' : 'Гума'}" aria-pressed="${st.colour === '#fff'}">⌫</button></div>
        <div id="cinfo"></div>
        <div class="cnav"><button class="btn ghost" id="c-prev">←</button><button class="btn ghost" id="c-next">→</button></div>
        <div class="abcgrid" id="abcgrid"></div>
        <div class="dl"><p class="dl-h">${lang === 'en' ? 'Download and print (A4 PDF)' : 'Преземи и испечати (A4 PDF)'}</p>
          <button class="btn" id="dl-one">${svg('arr', 'arr')} ${lang === 'en' ? 'This sheet' : 'Оваа боенка'}</button>
          <button class="btn ghost" id="dl-abc">${lang === 'en' ? 'Whole alphabet · 31 pages' : 'Цела азбука · 31 страница'}</button>
          <button class="btn ghost" id="dl-words">${lang === 'en' ? 'Words · 10 pages' : 'Зборови · 10 страници'}</button>
          <button class="btn ghost" id="dl-nums">${lang === 'en' ? 'Numbers · 10 pages' : 'Бројки · 10 страници'}</button>
          <button class="btn ghost" id="dl-vez">${lang === 'en' ? 'Embroidery patterns · 3 pages' : 'Шари од вез · 3 страници'}</button>
          <p class="muted" id="dl-msg" style="font-size:13px;margin:0"></p></div>
      </div></div></div>`;
}

export function bindBoenki() {
  const sheet = document.getElementById('csheet');
  if (!sheet) return;
  const info = document.getElementById('cinfo'),
    grid = document.getElementById('abcgrid');
  const draw = () => {
    if (st.boTab === 'abc') {
      const [ch, w, e] = ABC[st.abcI];
      sheet.innerHTML = letterSVG(ch, w);
      info.innerHTML = `<p class="cbig">${ch} ${ch.toLowerCase()}</p><p><b>${w}</b> (${e})</p><a class="lnk" href="#recnik" data-dq="${w}">${lang === 'en' ? 'Look it up in the dictionary' : 'Види во речникот'} →</a>`;
      grid.innerHTML = ABC.map(
        (a, i) => `<button data-ai="${i}" aria-pressed="${i === st.abcI}">${a[0]}</button>`,
      ).join('');
      grid.hidden = false;
      grid.style.gridTemplateColumns = '';
    } else if (st.boTab === 'n') {
      const [n, w, e] = NUMS[st.nI];
      sheet.innerHTML = numSVG(n, w);
      info.innerHTML = `<p class="cbig">${n}</p><p><b>${w}</b> (${e})</p><p class="muted">${lang === 'en' ? `Colour ${n} ${+n === 1 ? 'flower' : 'flowers'}.` : `Обои ${+n === 1 ? 'едно цветче' : n + ' цветчиња'}.`}</p><a class="lnk" href="#recnik" data-dq="${w}">${lang === 'en' ? 'Look it up in the dictionary' : 'Види во речникот'} →</a>`;
      grid.innerHTML = NUMS.map(
        (a, i) => `<button data-ni="${i}" aria-pressed="${i === st.nI}">${a[0]}</button>`,
      ).join('');
      grid.hidden = false;
      grid.style.gridTemplateColumns = '';
    } else if (st.boTab === 'v') {
      const v = VEZ[st.vI];
      sheet.innerHTML = vezSVG(v);
      info.innerHTML = `<p class="cbig" style="font-size:30px">${L(v)}</p><p class="muted">${lang === 'en' ? 'A pattern from Macedonian embroidery. Colour every stitch as you like.' : 'Шара од македонскиот вез. Обои го секој бод како сакаш.'}</p><a class="lnk" href="#recnik" data-dq="вез">${lang === 'en' ? 'Look it up in the dictionary' : 'Види во речникот'} →</a>`;
      grid.innerHTML = VEZ.map(
        (a, i) =>
          `<button data-vi="${i}" aria-pressed="${i === st.vI}" style="font-size:14px">${L(a)}</button>`,
      ).join('');
      grid.hidden = false;
      grid.style.gridTemplateColumns = 'repeat(3,minmax(0,1fr))';
    } else {
      const w = CWORDS[st.cwI];
      sheet.innerHTML = wordSVG(w);
      info.innerHTML = `<p class="cbig" style="font-size:30px">${w}</p><p class="muted">${lang === 'en' ? 'A word from our dictionary.' : 'Збор од нашиот речник.'}</p><a class="lnk" href="#recnik" data-dq="${w}">${lang === 'en' ? 'Look it up in the dictionary' : 'Види во речникот'} →</a>`;
      grid.hidden = true;
    }
    info.querySelector('[data-dq]').onclick = (e) => {
      st.dQuery = e.currentTarget.dataset.dq;
      st.dDir = 'mk';
    };
  };
  sheet.addEventListener('click', (e) => {
    const el = e.target.closest('.cf');
    if (el) el.setAttribute('fill', st.colour);
  });
  document.querySelectorAll('.sw').forEach(
    (b) =>
      (b.onclick = () => {
        st.colour = b.dataset.c;
        document.querySelectorAll('.sw').forEach((x) => x.setAttribute('aria-pressed', x === b));
      }),
  );
  grid.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ai],[data-ni],[data-vi]');
    if (!b) return;
    if (b.dataset.ai) st.abcI = +b.dataset.ai;
    else if (b.dataset.ni) st.nI = +b.dataset.ni;
    else st.vI = +b.dataset.vi;
    draw();
  });
  const step = (d) => {
    if (st.boTab === 'abc') st.abcI = (st.abcI + ABC.length + d) % ABC.length;
    else if (st.boTab === 'n') st.nI = (st.nI + NUMS.length + d) % NUMS.length;
    else if (st.boTab === 'v') st.vI = (st.vI + VEZ.length + d) % VEZ.length;
    else st.cwI = (st.cwI + CWORDS.length + d) % CWORDS.length;
    draw();
  };
  document.getElementById('c-prev').onclick = () => step(-1);
  document.getElementById('c-next').onclick = () => step(1);
  document.getElementById('dl-one').onclick = () => {
    if (st.boTab === 'n') {
      const [n, w, e] = NUMS[st.nI];
      savePdf(`boenka-${n}.pdf`, [['n', n, w, e]]);
      return;
    }
    if (st.boTab === 'v') {
      const v = VEZ[st.vI];
      savePdf(`boenka-vez-${st.vI + 1}.pdf`, [['v', st.vI, v.mk, v.en]]);
      return;
    }
    if (st.boTab === 'abc') {
      const [ch, w, e] = ABC[st.abcI];
      savePdf(`boenka-${w}.pdf`, [['abc', ch, w, e]]);
    } else {
      const w = CWORDS[st.cwI];
      savePdf(`boenka-${w}.pdf`, [['w', w, '', WEN[w] || '']]);
    }
  };
  document.getElementById('dl-abc').onclick = () =>
    savePdf(
      'boenki-azbuka.pdf',
      ABC.map(([ch, w, e]) => ['abc', ch, w, e]),
    );
  document.getElementById('dl-words').onclick = () =>
    savePdf(
      'boenki-zborovi.pdf',
      CWORDS.map((w) => ['w', w, '', WEN[w] || '']),
    );
  document.getElementById('dl-nums').onclick = () =>
    savePdf(
      'boenki-brojki.pdf',
      NUMS.map(([n, w, e]) => ['n', n, w, e]),
    );
  document.getElementById('dl-vez').onclick = () =>
    savePdf(
      'boenki-vez.pdf',
      VEZ.map((v, i) => ['v', i, v.mk, v.en]),
    );
  document.querySelectorAll('[data-bt]').forEach(
    (b) =>
      (b.onclick = () => {
        st.boTab = b.dataset.bt;
        document.querySelectorAll('[data-bt]').forEach((x) => x.setAttribute('aria-pressed', x === b));
        draw();
      }),
  );
  draw();
}

export const PW = 1240,
  PH = 1754;

export async function sheetCanvas(kind, a, b, c) {
  try {
    await Promise.all([
      document.fonts.load('700 100px "Playfair Display"'),
      document.fonts.load('400 30px "Lora"'),
    ]);
  } catch (e) {}
  const cv = document.createElement('canvas');
  cv.width = PW;
  cv.height = PH;
  const x = cv.getContext('2d');
  x.fillStyle = '#fff';
  x.fillRect(0, 0, PW, PH);
  x.strokeStyle = '#c99a3b';
  x.lineWidth = 5;
  x.setLineDash([2, 16]);
  x.lineCap = 'round';
  x.beginPath();
  x.roundRect(60, 60, PW - 120, PH - 120, 40);
  x.stroke();
  x.setLineDash([]);
  x.textAlign = 'center';
  x.fillStyle = '#7a1119';
  x.font = '600 34px "Playfair Display", Georgia, serif';
  x.fillText('ЕТНО МАКЕДОНИЈА · ДЕТСКО КАТЧЕ', PW / 2, 150);
  const dia = (cx, cy, r) => {
    x.beginPath();
    x.moveTo(cx, cy - r);
    x.lineTo(cx + r, cy);
    x.lineTo(cx, cy + r);
    x.lineTo(cx - r, cy);
    x.closePath();
    x.stroke();
  };
  x.strokeStyle = '#2d1d18';
  x.lineWidth = 3;
  [-2, -1, 0, 1, 2].forEach((k) => dia(PW / 2 + k * 70, 215, k ? 16 : 24));
  const outline = (txt, y, size, lw) => {
    x.font = `700 ${size}px "Playfair Display", Georgia, serif`;
    x.lineJoin = 'round';
    x.lineWidth = lw;
    x.strokeStyle = '#2d1d18';
    x.fillStyle = '#fff';
    x.strokeText(txt, PW / 2, y);
    x.fillText(txt, PW / 2, y);
  };
  if (kind === 'abc') {
    outline(a + ' ' + a.toLowerCase(), 900, 560, 10);
    let fs = 170;
    x.font = `700 ${fs}px "Playfair Display"`;
    while (x.measureText(b).width > PW - 240) {
      fs -= 10;
      x.font = `700 ${fs}px "Playfair Display"`;
    }
    outline(b, 1260, fs, 6);
  } else if (kind === 'n') {
    outline(a, 700, 460, 10);
    let fs = 150;
    x.font = `700 ${fs}px "Playfair Display"`;
    outline(b, 880, fs, 6);
    const N = +a,
      R = 62,
      gx = 180,
      cols = Math.min(5, N),
      rows = Math.ceil(N / 5),
      x0 = PW / 2 - ((cols - 1) * gx) / 2;
    x.lineWidth = 4;
    x.strokeStyle = '#2d1d18';
    x.lineJoin = 'round';
    for (let k = 0; k < N; k++) {
      const cx = x0 + (k % 5) * gx,
        cy = 1080 + Math.floor(k / 5) * 160 - (rows - 1) * 0;
      x.stroke(new Path2D(flowerPath(cx, cy, R)));
      x.beginPath();
      x.arc(cx, cy, 16, 0, Math.PI * 2);
      x.stroke();
    }
  } else if (kind === 'v') {
    const g = VEZ[a].g,
      n = g.length,
      S = Math.floor(900 / n),
      ox = PW / 2 - (n * S) / 2,
      oy = 330;
    x.lineWidth = 3;
    x.strokeStyle = '#2d1d18';
    g.forEach((row, ry) =>
      [...row].forEach((c, rx) => {
        if (c === '#') {
          x.beginPath();
          x.roundRect(ox + rx * S + 3, oy + ry * S + 3, S - 6, S - 6, 8);
          x.stroke();
        } else {
          x.fillStyle = '#d8c7a8';
          x.beginPath();
          x.arc(ox + rx * S + S / 2, oy + ry * S + S / 2, 4, 0, Math.PI * 2);
          x.fill();
        }
      }),
    );
    x.textAlign = 'center';
    x.fillStyle = '#2d1d18';
    x.font = '700 90px "Playfair Display", Georgia, serif';
    x.fillText(b, PW / 2, oy + n * S + 130);
  } else {
    let fs = 300;
    x.font = `700 ${fs}px "Playfair Display"`;
    while (x.measureText(a.toUpperCase()).width > PW - 220) {
      fs -= 10;
      x.font = `700 ${fs}px "Playfair Display"`;
    }
    outline(a.toUpperCase(), 900, fs, 8);
  }
  x.fillStyle = '#6b5650';
  x.font = 'italic 400 44px "Lora", Georgia, serif';
  x.fillText(c, PW / 2, kind === 'abc' ? 1360 : kind === 'n' ? 1460 : kind === 'v' ? 1420 : 1060);
  x.textAlign = 'left';
  x.fillStyle = '#2d1d18';
  x.font = '400 36px "Lora", Georgia, serif';
  x.fillText('Име / Name: ____________________', 140, PH - 200);
  x.textAlign = 'right';
  x.fillStyle = '#8a6420';
  x.font = '400 28px "Lora", Georgia, serif';
  x.fillText('etnomacedonia.com', PW - 140, PH - 140);
  return cv;
}

export function jpegBytes(cv) {
  const b64 = cv.toDataURL('image/jpeg', 0.9).split(',')[1];
  const bin = atob(b64);
  const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u;
}

export function buildPdf(images) {
  const enc = new TextEncoder(),
    parts = [],
    offs = [];
  let len = 0;
  const push = (p) => {
    const u = typeof p === 'string' ? enc.encode(p) : p;
    parts.push(u);
    len += u.length;
  };
  const obj = (n, body) => {
    offs[n] = len;
    push(`${n} 0 obj\n`);
    body();
    push('\nendobj\n');
  };
  push('%PDF-1.4\n');
  push(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));
  const n = images.length,
    W = 595.28,
    H = 841.89;
  const kids = [];
  for (let i = 0; i < n; i++) kids.push(`${3 + i * 3} 0 R`);
  obj(1, () => push('<< /Type /Catalog /Pages 2 0 R >>'));
  obj(2, () => push(`<< /Type /Pages /Count ${n} /Kids [${kids.join(' ')}] >>`));
  images.forEach((img, i) => {
    const p = 3 + i * 3,
      c = p + 1,
      im = p + 2,
      cs = `q ${W} 0 0 ${H} 0 0 cm /Im0 Do Q`;
    obj(p, () =>
      push(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im0 ${im} 0 R >> >> /Contents ${c} 0 R >>`,
      ),
    );
    obj(c, () => {
      push(`<< /Length ${cs.length} >>\nstream\n`);
      push(cs);
      push('\nendstream');
    });
    obj(im, () => {
      push(
        `<< /Type /XObject /Subtype /Image /Width ${PW} /Height ${PH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n`,
      );
      push(img);
      push('\nendstream');
    });
  });
  const total = 2 + n * 3,
    xref = len;
  let x = `xref\n0 ${total + 1}\n0000000000 65535 f \n`;
  for (let k = 1; k <= total; k++) x += String(offs[k]).padStart(10, '0') + ' 00000 n \n';
  push(x);
  push(`trailer\n<< /Size ${total + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(parts, { type: 'application/pdf' });
}

export async function savePdf(filename, specs) {
  const msg = document.getElementById('dl-msg');
  const btns = [...document.querySelectorAll('.dl button')];
  btns.forEach((b) => (b.disabled = true));
  if (msg) msg.textContent = lang === 'en' ? 'Preparing the PDF…' : 'Се подготвува PDF…';
  try {
    const imgs = [];
    for (const s of specs) {
      imgs.push(jpegBytes(await sheetCanvas(...s)));
    }
    const blob = buildPdf(imgs);
    let dl = null;
    try {
      dl = window.claude ? await window.claude.use('downloads') : null;
    } catch (e) {}
    if (dl) {
      try {
        await dl.save({ filename, data: blob });
        if (msg) msg.textContent = lang === 'en' ? 'Saved.' : 'Зачувано.';
      } catch (e) {
        if (msg)
          msg.textContent =
            e && e.code === 'declined'
              ? ''
              : lang === 'en'
                ? 'The file could not be saved here.'
                : 'Датотеката не можеше да се зачува тука.';
      }
    } else {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        URL.revokeObjectURL(a.href);
        a.remove();
      }, 4000);
      if (msg) msg.textContent = '';
    }
  } finally {
    btns.forEach((b) => (b.disabled = false));
  }
}
