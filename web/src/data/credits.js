// Credits for openly licensed photos from Wikimedia Commons, keyed like IMG.
// CC BY / CC BY-SA photos must show author and licence; public domain and CC0 photos need none.
import { lang } from '../lib/i18n.js';

export const CREDIT = {
  c_costume: ['Orce Wiki', 'CC BY-SA 4.0'],
  c_church: ['Pudelek', 'CC BY-SA 4.0'],
  c_people: null,
  c_food: ['Cuklev', 'CC BY-SA 4.0'],
  dancers: ['Ketitalevska', 'CC BY-SA 4.0'],
  woman: ['Lenivongeleva', 'CC BY-SA 4.0'],
  youth: ['Ketitalevska', 'CC BY-SA 4.0'],
  priest: ['Calistemon', 'CC BY-SA 4.0'],
  ani_koala: ['Diliff', 'CC BY-SA 3.0'],
  ani_kangaroo: ['JJ Harrison', 'CC BY-SA 4.0'],
  ani_emu: ['JJ Harrison', 'CC BY-SA 4.0'],
  ani_wombat: ['Charles J. Sharp', 'CC BY-SA 4.0'],
};

/** Credit text for an image key, or '' when none is required. */
export function creditText(key) {
  const c = CREDIT[key];
  if (!c) return '';
  return `${lang === 'en' ? 'Photo' : 'Фото'}: ${c[0]}, ${c[1]}, ${lang === 'en' ? 'Wikimedia Commons' : 'Викимедија Комонс'}`;
}

/** Short credit overlay for a photo container (full text on hover), or '' when none is required. */
export function cr(key) {
  const c = CREDIT[key];
  if (!c) return '';
  return `<span class="hcredit" title="${creditText(key)}">${lang === 'en' ? 'Photo' : 'Фото'}: ${c[0]}, ${c[1]}</span>`;
}
