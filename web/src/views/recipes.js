import { AUTHOR, BYMK, REC, RPH } from '../data/recipes.js';
import { L, lang, sec, t } from '../lib/i18n.js';
import { bg, svg } from '../lib/util.js';
import { shareBand } from './home.js';
import { crumb, shareRow } from './layout.js';

export const rec = (id) => REC.find((r) => 'recept-' + r.id === id);

export const recSorted = () =>
  [...REC].sort((a, b) => L(a.t).localeCompare(L(b.t), lang === 'en' ? 'en' : 'mk'));

export const pBy = (p) => (lang === 'en' ? p.by : BYMK[p.by] || p.by),
  pSrc = () => (lang === 'en' ? 'Wikimedia Commons' : 'Викимедија Комонс');

export function rphCredit(p) {
  return `${lang === 'en' ? 'Photo' : 'Фото'}: ${pBy(p)}, ${p.lic}, ${pSrc()}`;
}

export function recFig(r) {
  const p = RPH[r.id];
  if (!p) return '';
  const cr = p.cr
    ? L(p.cr)
    : `${lang === 'en' ? 'Photo' : 'Фото'}: <a href="${p.u}" target="_blank" rel="noopener">${pBy(p)}</a>, <a href="https://creativecommons.org/licenses/${p.lic.replace('CC ', '').toLowerCase().replace(' ', '/')}/" target="_blank" rel="noopener">${p.lic}</a>, ${pSrc()}`;
  return `<figure class="rfig"><img src="${p.src}" alt="${L(r.t)}" loading="lazy" style="object-position:${p.pos || 'center'}"><figcaption>${cr}</figcaption></figure>`;
}

// Cards show the dish only; the photo credit sits under the photo on the recipe page.
export function dish(r) {
  const p = RPH[r.id];
  if (p)
    return `<div class="dish has-ph" style="background:url('${p.src}') ${p.pos || 'center'}/cover no-repeat" role="img" aria-label="${L(r.t)}"></div>`;
  return `<div class="dish no-ph" aria-hidden="true"><span class="ini">${svg('pot')}</span></div>`;
}

export function recipeCard(r) {
  return `<a class="card" href="#recept-${r.id}"><div class="ph" style="aspect-ratio:auto">${dish(r)}</div>
   <div class="tx"><h3>${L(r.t)}</h3><span class="go">${svg('arr')}</span></div></a>`;
}

export function cuisine(s) {
  return `<div class="wrap"><div class="phead"><div>${crumb(s)}<h1>${L(s)}</h1><p class="intro">${L(s.d)}</p></div>
    <div class="feature" style="${bg(s.img)};min-height:300px;background-position:center 58%"></div></div>
    <div class="shead" style="margin-top:22px"><h2>${lang === 'en' ? 'Recipes' : 'Рецепти'}</h2><span class="rule"></span></div>
    <div class="rgrid">${recSorted().map(recipeCard).join('')}</div>
    ${shareBand()}</div>`;
}

/** `REC_EN` (English translations) is loaded by the router only when the page is shown in English. */
export function recipe(r0, REC_EN = {}) {
  const s = sec('zivot');
  // English mode swaps in the translated text; title, region and photos stay as they are.
  const r = lang === 'en' && REC_EN[r0.id] ? { ...r0, ...REC_EN[r0.id] } : r0;
  return `<div class="wrap rec-page"><div class="rhead">
    <div class="crumb"><a href="#home">${t('home')}</a> / <a href="#zivot">${L(s)}</a> / ${L(r.t)}</div>
    <div class="region">${L(r.region)}</div><h1>${L(r.t)}</h1>
    <p class="lead">${r.lead}</p><div class="by">${r.steps.length} ${lang === 'en' ? 'steps' : 'чекори'} · ${Math.max(1, Math.round((r.lead + r.serve + r.steps.flat().join(' ') + r.ing.map((g) => g[1].join(' ')).join(' ')).split(/\s+/).length / 200))} ${lang === 'en' ? 'min read' : 'мин читање'}</div><div class="rp-tools"><button type="button" class="rp-btn" data-rprint>⎙ ${lang === 'en' ? 'Print recipe' : 'Печати рецепт'}</button><span class="rp-hint">${lang === 'en' ? 'Tip: tap an ingredient or step to tick it off while you cook.' : 'Совет: допрете состојка или чекор за да го прецртате додека готвите.'}</span></div></div>
    ${recFig(r)}
    <div class="recipe">
     <aside class="ing"><h2>${lang === 'en' ? 'Ingredients' : 'Потребни состојки'}</h2>${r.ing.map(([h, items]) => `${h ? `<h3>${h}</h3>` : ''}<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`).join('')}</aside>
     <div class="steps"><h2>${lang === 'en' ? 'Method' : 'Подготовка'}</h2><ol>${r.steps.map(([b, p]) => `<li><div><b>${b}</b><p>${p}</p></div></li>`).join('')}</ol>
      ${r.serve ? `<div class="serve"><h2>${lang === 'en' ? 'To serve' : 'Послужување'}</h2><p>${r.serve}</p></div>` : ''}${r.extra ? `<div class="serve"><h2>${r.extra[0]}</h2><p>${r.extra[1]}</p></div>` : ''}<p class="sign">${r.by ? `${L(r.by)} · <a href="#int-${r.from}" style="color:inherit">${lang === 'en' ? 'Read the interview' : 'Прочитајте го интервјуто'}</a>` : `${L(AUTHOR)} · <a href="https://www.youtube.com/@bobanbilbilovski" target="_blank" rel="noopener" style="color:inherit">▶ YouTube</a>`}</p>${shareRow('recept-' + r.id, L(r.t))}</div>
    </div>
    <div class="shead" style="margin-top:34px"><h2>${lang === 'en' ? 'More recipes' : 'Уште рецепти'}</h2><span class="rule"></span><a class="more" href="#zivot">${lang === 'en' ? 'All recipes' : 'Сите рецепти'} ${svg('arr', 'arr')}</a></div>
    <div class="rgrid">${recSorted()
      .filter((x) => x.id !== r.id)
      .map(recipeCard)
      .join('')}</div>
    ${shareBand()}</div>`;
}
