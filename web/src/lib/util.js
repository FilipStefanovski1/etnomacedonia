import { IMG, IMG_POS } from '../data/images.js';
import { st } from '../state.js';

export const svg = (id, cls = '') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

export const bg = (k) => `background-image:url(${IMG[k] || k})${IMG_POS[k] ? `;background-position:${IMG_POS[k]}` : ''}`;

export const norm = (x) => x.toLowerCase().replace(/\s+/g, ' ').trim();

export const esc = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

export const hx = (c) => c.codePointAt(0).toString(16).padStart(4, '0');

export const isLat = (v) => /[a-zšžčćđǵḱ]/i.test(v) && !/[Ѐ-ӿ]/.test(v);

export const isCyr = (v) => /[Ѐ-ӿ]/.test(v);

export function fold(v) {
  return v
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
}

export function toCyr(v) {
  v = v.toLowerCase();
  const multi = [
    ['dzh', 'џ'],
    ['dž', 'џ'],
    ['dz', 'ѕ'],
    ['gj', 'ѓ'],
    ['ǵ', 'ѓ'],
    ['kj', 'ќ'],
    ['ḱ', 'ќ'],
    ['lj', 'љ'],
    ['nj', 'њ'],
    ['sh', 'ш'],
    ['š', 'ш'],
    ['zh', 'ж'],
    ['ž', 'ж'],
    ['ch', 'ч'],
    ['č', 'ч'],
    ['ć', 'ќ'],
    ['đ', 'ѓ'],
  ];
  const one = {
    a: 'а',
    b: 'б',
    v: 'в',
    g: 'г',
    d: 'д',
    e: 'е',
    z: 'з',
    i: 'и',
    j: 'ј',
    k: 'к',
    l: 'л',
    m: 'м',
    n: 'н',
    o: 'о',
    p: 'п',
    r: 'р',
    s: 'с',
    t: 'т',
    u: 'у',
    f: 'ф',
    h: 'х',
    c: 'ц',
    w: 'в',
    y: 'ј',
    q: 'к',
    x: 'кс',
  };
  let out = '';
  for (let i = 0; i < v.length;) {
    const m = multi.find(([a]) => v.startsWith(a, i));
    if (m) {
      out += m[1];
      i += m[0].length;
    } else {
      out += one[v[i]] ?? v[i];
      i++;
    }
  }
  return out;
}

export function toast(msg) {
  let el = document.querySelector('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(st.toastT);
  st.toastT = setTimeout(() => (el.hidden = true), 3200);
}

/** Shortens text to about n characters, ending at a whole word with "…" (never mid-word). */
export const clip = (s, n) => {
  if (!s || s.length <= n) return s;
  const cut = s.slice(0, n);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,.;:–—-]+$/, '') + '…';
};
