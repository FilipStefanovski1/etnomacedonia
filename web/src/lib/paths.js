/**
 * Page addresses. Every page has a real address that Google can index:
 *   /kultura (Macedonian)   /en/kultura (English)   / and /en for the homepage.
 * Old #addresses (etnomacedonia.com/#kultura) still work and are moved to the new form on arrival.
 */
import { lang } from './i18n.js';

/** Paths the site itself serves as files or from the API; never treated as pages. */
const NOT_PAGES = /^\/(api|admin|s|static|assets|img|og|dict|data|icons)(\/|$)|\.[a-z0-9]{2,5}$/i;

/** Language the address asks for ('en' for /en/…), or null when it doesn't say. */
export function pathLang(p = location.pathname) {
  return /^\/en(\/|$)/.test(p) ? 'en' : null;
}

/** Page id from an address path: / → home, /en/ora → ora. */
export function pathId(p = location.pathname) {
  const rest = p.replace(/^\/en(?=\/|$)/, '').replace(/^\/+|\/+$/g, '');
  return rest ? decodeURIComponent(rest) : 'home';
}

/** The current page's id. */
export const currentId = () => pathId();

/** Address of a page in the given language (defaults to the current one). */
export function pathFor(id, l = lang) {
  const tail = !id || id === 'home' ? '' : '/' + id;
  return l === 'en' ? '/en' + tail : tail || '/';
}

/** True for a same-site link the page router should handle without reloading. */
export function isPageUrl(u) {
  return u.origin === location.origin && !NOT_PAGES.test(u.pathname);
}
