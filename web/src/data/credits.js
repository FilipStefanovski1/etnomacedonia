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

// Photo credits are not printed on top of photos or at the bottom of pages. They are all listed
// together in small print on the Masthead page (#redakcija); the licences require author and licence.
const used = new Set();

/** Start a new page: forget the previous page's credits. */
export function resetCredits() {
  used.clear();
}

/** Record a full credit line for this page. */
export function noteCredit(text) {
  if (text) used.add(text);
  return '';
}

/** Record the credit for an image key (if one is required). Returns '' so it can sit where the overlay used to. */
export function cr(key) {
  return noteCredit(creditText(key));
}

/** Every photo credit used on the site, for the Masthead page. */
export function allCredits() {
  const en = lang === 'en';
  const list = new Set(Object.keys(CREDIT).map(creditText).filter(Boolean));
  list.add(en ? 'Photo: kallerna, CC BY-SA 4.0, Wikimedia Commons' : 'Фото: Калерна, CC BY-SA 4.0, Викимедија Комонс');
  list.add(en ? 'Map data: © OpenStreetMap contributors, ODbL' : 'Податоци за картата: © OpenStreetMap соработници, ODbL');
  return [...list];
}

/** Small-print list of all photo credits. */
export function creditsBlock() {
  const en = lang === 'en';
  return `<section class="cr-all"><h2>${en ? 'Photo credits' : 'Фотографии'}</h2><ul>${allCredits()
    .map((c) => `<li>${c}</li>`)
    .join('')}</ul></section>`;
}
