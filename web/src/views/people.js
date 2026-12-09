import { INT } from '../data/articles.js';
import { ARTS_EN } from '../data/articles-en.js';
import { IMG } from '../data/images.js';
import { PAR } from '../data/parishes.js';
import { L, lang, sec, t } from '../lib/i18n.js';
import { bg, svg } from '../lib/util.js';
import { homeFeastLine } from './calendar.js';
import { intCard, shareBand } from './home.js';
import { crumb } from './layout.js';

export function lugje(filter = 'all') {
  const s = sec('lugje');
  const f = INT[0];
  const isSer = filter === 'chuvari' || filter === 'mladi';
  // Only published pieces are listed; announced ones without text stay off the page until they are ready.
  const pubs = INT.filter((x) => x.id);
  const list = (isSer ? pubs : pubs.filter((x) => x !== f)).filter(
    (x) => filter === 'all' || x.type === filter || (x.ser || []).includes(filter),
  );
  const ask = `<a class="ask" href="#kontakt" data-topic="story"><span class="itile">${svg('mic')}</span><span><b>${lang === 'en' ? 'Who should we talk to next?' : 'Со кого да разговараме следно?'}</b><span>${lang === 'en' ? 'Tell us about a grandparent, a teacher, a musician or a neighbour whose story should be heard.' : 'Кажете ни за баба, учител, музичар или сосед чија приказна треба да се слушне.'}</span></span>${svg('arr', 'arr')}</a>`;
  return `<div class="wrap">
    <div class="phead"><div>${crumb(s)}<h1>${L(s)}</h1>
      <p class="intro">${lang === 'en' ? 'Interviews with the people who keep our culture alive and pass it on.' : 'Разговори со луѓето што ја чуваат нашата култура и ја пренесуваат понатаму.'}</p></div>
      <div class="feature" style="${bg(f.fimg || f.img)}"><div class="ov"><span class="badge">${t('featured')}</span><h2>${L(f.t)}</h2><p>${L(f.s)}</p>
        <a class="btn" href="${f.id ? '#int-' + f.id : '#lugje'}" style="align-self:flex-start">${t('readint')} ${svg('arr', 'arr')}</a></div></div>
    </div>
    ${list.length ? `<div class="filters" role="group">
      <button class="chip" data-f="all" aria-pressed="${filter === 'all'}">${t('allf')}</button>
      <button class="chip" data-f="interview" aria-pressed="${filter === 'interview'}">${svg('mic')}${lang === 'en' ? 'Interviews' : 'Интервјуа'}</button>
      <button class="chip" data-f="story" aria-pressed="${filter === 'story'}">${svg('book')}${t('stories')}</button>
      <button class="chip" data-f="chuvari" aria-pressed="${filter === 'chuvari'}">${svg('heart')}${lang === 'en' ? 'Keepers of Tradition' : 'Чувари на традицијата'}</button>
      <button class="chip" data-f="mladi" aria-pressed="${filter === 'mladi'}">${svg('orn')}${lang === 'en' ? 'The New Generation' : 'Новата генерација'}</button>
      <span class="rule"></span>
    </div>
    <div class="grid3">${list.map((x) => intCard(x, true)).join('')}</div>` : ''}
    ${waitlist()}
    ${ask}
    <div style="height:30px"></div>
  </div>`;
}

// Announced pieces that aren't published yet: listed by name, with one sign-up to hear when they go live.
function waitlist() {
  const soon = INT.filter((x) => !x.id);
  if (!soon.length) return '';
  const en = lang === 'en';
  return `<section class="wl" aria-labelledby="wl-h">
    <div class="wl-tx"><h2 id="wl-h">${en ? 'Coming soon' : 'Наскоро'}</h2>
      <p>${en ? 'We are working on these conversations and stories. Leave your email and we will write to you when they are published.' : 'Ги подготвуваме овие разговори и приказни. Оставете ја вашата е-пошта и ќе ви пишеме кога ќе бидат објавени.'}</p>
      <form class="wl-f" novalidate>
        <label for="wl-e" class="vh">${en ? 'Email' : 'Е-пошта'}</label>
        <input id="wl-e" type="email" autocomplete="email" required placeholder="${en ? 'your email' : 'вашата е-пошта'}">
        <button class="btn" type="submit">${en ? 'Notify me' : 'Известете ме'}</button>
        <label class="wl-c"><input type="checkbox" required> <span>${t('newsC')}</span></label>
      </form></div>
    <ul class="wl-list">${soon.map((x) => `<li><b>${L(x.t)}</b><span>${L(x.s)}</span></li>`).join('')}</ul>
  </section>`;
}

export function relMosaic() {
  const en = lang === 'en';
  const T = (img, h, k, t, p, soon) =>
    `<${soon ? 'div' : 'a href="' + h + '"'} class="mz-t${soon ? ' soon' : ''}" style="${bg(img)}"><div class="mz-tx"><span class="mz-k">${k}</span><h3>${t}</h3>${p ? `<p>${p}</p>` : ''}</div>${soon ? `<span class="mz-soon">${t == null ? '' : en ? 'Coming soon' : 'Наскоро'}</span>` : ''}</${soon ? 'div' : 'a'}>`;
  return `<div class="mz">
    <a class="mz-big" href="#kalendar" style="${bg('h_kaneo')}"><span class="hcredit">${en ? 'Photo: kallerna, CC BY-SA 4.0, Wikimedia Commons' : 'Фото: Калерна, CC BY-SA 4.0, Викимедија Комонс'}</span><div class="mz-tx"><span class="mz-k">${en ? 'Church calendar' : 'Црковен календар'}</span><h2>${homeFeastLine()}</h2><p>${en ? 'Feasts, holy days and fasts for 2026 and 2027' : 'Празници, свети денови и пости за 2026 и 2027'} →</p></div></a>
    ${T('rel_t0', '#molitvenik', en ? 'Prayer book' : 'Молитвеник', en ? 'Our Father and other prayers' : 'Оче наш и други молитви', '')}
    ${T('rel_t1', '#parohii', en ? 'Parishes' : 'Парохии', en ? 'Churches and monasteries in Australia' : 'Цркви и манастири во Австралија', `${PAR.length} ${en ? 'places of worship' : 'храма'}`)}
    ${T('rel_t3', '#manastiri', en ? 'Monasteries' : 'Манастири', en ? 'Monasteries of Macedonia' : 'Манастирите на Македонија', en ? 'History, frescoes and feast days' : 'Историја, фрески и празници')}
    ${T('rel_t2', '#kalendar', en ? 'Fasting' : 'Пости', en ? 'Which days we fast and what we eat' : 'Кои денови постиме и што јадеме', en ? 'Day by day' : 'Ден по ден')}
  </div>`;
}

export function artPage(m) {
  // English mode swaps in the translation; pull quotes and figures stay keyed to the Macedonian headings.
  const tr = lang === 'en' ? ARTS_EN[m.id] : null;
  const a = tr ? { ...m, ...tr, title: m.enT, stand: m.enS } : m;
  const url = location.origin + '/#int-' + a.id,
    enc = encodeURIComponent(url);
  let qn = 0;
  const body = a.blocks
    .map((b, i) => {
      const k = m.blocks[i];
      const key = k[0] === 'h' ? 'h:' + k[1] : k[0] === 'q' ? 'q:' + k[1] : k[0] === 'rh' ? 'rh:' + k[1] : '';
      const pq = (a.pulls || [])
        .filter((x) => key && (key === x.before || (x.before.startsWith('h:') && key.startsWith(x.before))))
        .map((x) => `<blockquote class="art-pull"><p>${lang === 'en' ? '“' + x.q + '”' : '„' + x.q + '“'}</p><cite>${lang === 'en' ? m.nameEn : a.pullBy}</cite></blockquote>`)
        .join('');
      if (b[0] === 'h') return pq + `<h2 class="art-h${b[1] === b[1].toUpperCase() ? ' caps' : ''}">${b[1]}</h2>`;
      const fg = (a.figs || []).filter((x) => key && key === x.before);
      const fh = fg.length
        ? `<div class="art-figs n${fg.length}">${fg.map((x) => `<figure class="art-fig${x.wide ? ' wide' : ''}"><img src="${IMG[x.img]}" alt="${L(x.cap)}" loading="lazy"><figcaption>${L(x.cap)}</figcaption></figure>`).join('')}</div>`
        : '';
      if (b[0] === 'q') return fh + pq + `<p class="art-q"><span>${b[1]}</span>${b[2]}</p>`;
      if (b[0] === 'rh') return fh + `<h3 class="art-rh">${b[1]}</h3>`;
      if (b[0] === 'lbl') return `<p class="art-lbl">${b[1]}</p>`;
      if (b[0] === 'ul') return `<ul class="art-ul">${b[1].map((x) => `<li>${x}</li>`).join('')}</ul>`;
      if (b[0] === 'p') return `<p class="art-p">${b[1]}</p>`;
      if (b[0] === 'end') return `<p class="art-end"><b>${lang === 'en' ? 'Etno Macedonia' : 'Етно Македонија'}:</b> ${b[1]}</p>`;
      const nx = a.blocks[i - 1];
      const first = nx && nx[0] === 'q';
      const out = `<p class="art-a${first ? ' first' : ''}">${b[1]}</p>`;
      return out;
    })
    .join('');
  return `<article class="wrap art">
   <nav class="crumb"><a href="#home">${t('home') || 'Почетна'}</a> / <a href="#lugje">${lang === 'en' ? 'People & Stories' : 'Луѓе и приказни'}</a></nav>
   <header class="art-head">
     <div class="art-kick">${lang === 'en' ? 'Interview' : a.kick}</div>
     <h1>${a.title}</h1>
     <p class="art-stand">${a.stand}</p>
     ${lang === 'en' && !tr ? `<p class="art-en"><b>This interview is published in Macedonian.</b></p>` : ''}
     <div class="art-by"><span>${lang === 'en' ? 'Interview by' : 'Разговорот го води'} <b>${lang === 'en' ? 'Maja Vukicevic' : a.by}</b></span><span>${lang === 'en' ? a.dateEn : a.date}</span></div>
   </header>
   <figure class="art-lfig"><div class="art-ph" style="${bg(a.img)}" role="img" aria-label="${a.cap ? L(a.cap) : a.title}"></div>${a.cap ? `<figcaption>${L(a.cap)}</figcaption>` : ''}</figure>
   <div class="art-body">
     ${a.intro.map((p, i) => `<p class="art-lead${i ? '' : ' drop'}">${p}</p>`).join('')}
     ${body}
     ${a.bio ? `<aside class="art-bio">${a.photo ? `<div class="art-bio-ph" style="${bg(a.photo)}" role="img" aria-label="${lang === 'en' ? a.nameEn : a.name}"></div>` : ''}<div><div class="art-kick" style="text-align:left">${lang === 'en' ? 'About the interviewee' : 'За соговорникот'}</div><h3>${lang === 'en' ? a.nameEn : a.name}</h3><p>${L(a.bio)}</p></div></aside>` : ''}
     <p class="art-edit">${lang === 'en' ? 'This interview has been edited and condensed for clarity.' : 'Разговорот е уреден и скратен заради јасност.'}</p>
     <div class="art-sign">${a.pc ? `<p class="pcred" style="margin:0 0 10px">${L(a.pc)}</p>` : ''}<p>${lang === 'en' ? 'Interview by' : 'Разговорот го води'}: <b>${lang === 'en' ? 'Maja Vukicevic' : 'Маја Вукиќевиќ'}</b></p><p>${lang === 'en' ? 'Editor-in-chief · ETNO MACEDONIA · Culture • Music • Stories' : 'Главен и одговорен уредник · ЕТНО МАКЕДОНИЈА · Култура • Музика • Приказни'}</p></div>
     <div class="art-share"><span>${lang === 'en' ? 'Share' : 'Сподели'}</span>
       <a href="https://www.facebook.com/sharer/sharer.php?u=${enc}" target="_blank" rel="noopener">Facebook</a>
       <a href="https://wa.me/?text=${encodeURIComponent(a.title + ': ')}${enc}" target="_blank" rel="noopener">WhatsApp</a>
       <a href="mailto:?subject=${encodeURIComponent(a.title)}&body=${enc}">Email</a>
       <button type="button" id="art-copy">${lang === 'en' ? 'Copy link' : 'Копирај линк'}</button></div>
     <p class="art-more"><a class="btn ghost" href="#lugje">${lang === 'en' ? 'More interviews and stories' : 'Уште интервјуа и приказни'} →</a></p>
   </div></article>`;
}
