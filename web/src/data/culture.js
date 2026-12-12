import { CRAFT_MEDIA, INSTRUMENT_MASTERS, INSTRUMENT_MEDIA } from './culture-media.js';
import { DANCE_METER, DANCE_SRC, DANCE_VIDEO, REGION_IMG } from './dance-media.js';
import { L, lang } from '../lib/i18n.js';
import { svg } from '../lib/util.js';
import { lk, srcLine } from '../views/layout.js';

export const INSTR = [
  {
    g: { mk: 'Дувачки', en: 'Wind' },
    items: [
      [
        { mk: 'Гајда', en: 'Gajda' },
        {
          mk: 'Мев од кожа, гајдарник за мелодијата и бучалка што држи постојан тон. Најраспространетиот народен инструмент во Македонија.',
          en: 'A skin bag with a chanter for the melody and a drone that holds a steady tone. The most widespread folk instrument in Macedonia.',
        },
      ],
      [
        { mk: 'Кавал', en: 'Kaval' },
        {
          mk: 'Долга дрвена свирка отворена на двата краја. Се свири косо, со дување на работ, и има мек, длабок звук.',
          en: 'A long wooden flute open at both ends, played obliquely across the rim, with a soft, deep sound.',
        },
      ],
      [
        { mk: 'Шупелка', en: 'Šupelka' },
        {
          mk: 'Мала дрвена свирка со дупки за прстите. Пастирски инструмент со светол, звучен тон.',
          en: 'A small wooden flute with finger holes. A shepherd’s instrument with a bright, clear tone.',
        },
      ],
      [
        { mk: 'Двојанка', en: 'Dvojanka' },
        {
          mk: 'Двојна свирка изработена од едно парче дрво. На едната цевка се свири мелодијата, а другата ја придружува.',
          en: 'A double flute carved from a single piece of wood. One pipe plays the melody while the other accompanies it.',
        },
      ],
      [
        { mk: 'Зурла', en: 'Zurla' },
        {
          mk: 'Дрвен инструмент со двоен писок и силен, продорен звук. Се свири на отворено, на свадби и собири, најчесто со тапан.',
          en: 'A wooden double-reed instrument with a loud, piercing sound. Played outdoors at weddings and gatherings, usually with the tapan.',
        },
      ],
    ],
  },
  {
    g: { mk: 'Жичани', en: 'String' },
    items: [
      [
        { mk: 'Тамбура', en: 'Tambura' },
        {
          mk: 'Жичен инструмент со долг врат и мало крушковидно тело. Се свири со перце.',
          en: 'A long-necked lute with a small pear-shaped body, played with a pick.',
        },
      ],
      [
        { mk: 'Кемане', en: 'Kemane' },
        {
          mk: 'Гудачки инструмент со три жици. Се држи исправено на коленото и се свири со гудало.',
          en: 'A three-stringed fiddle held upright on the knee and played with a bow.',
        },
      ],
      [
        { mk: 'Ут', en: 'Ut' },
        {
          mk: 'Жичен инструмент без прагови, со заоблено тело. Дел од старите градски чалгиски состави.',
          en: 'A fretless lute with a rounded body. Part of the old urban čalgija ensembles.',
        },
      ],
      [
        { mk: 'Канон', en: 'Kanon' },
        {
          mk: 'Трапезоиден жичен инструмент што се свири на колената со перца на прстите. Дел од чалгијата.',
          en: 'A trapezoid zither played on the lap with picks on the fingers. Part of čalgija.',
        },
      ],
    ],
  },
  {
    g: { mk: 'Ударни', en: 'Percussion' },
    items: [
      [
        { mk: 'Тапан', en: 'Tapan' },
        {
          mk: 'Голем двостран тапан. Се удира со дебела палка од едната страна и тенка прачка од другата.',
          en: 'A large double-headed drum, struck with a thick beater on one side and a thin stick on the other.',
        },
      ],
      [
        { mk: 'Дајре', en: 'Dajre' },
        {
          mk: 'Дрвена рамка со затегната кожа и метални ѕвончиња. Го носи ритамот во чалгијата.',
          en: 'A wooden frame with stretched skin and metal jingles. Carries the rhythm in čalgija.',
        },
      ],
      [
        { mk: 'Тарабука', en: 'Tarabuka' },
        {
          mk: 'Тапан во облик на песочен часовник. Се свири со прсти и дланки.',
          en: 'An hourglass-shaped drum played with the fingers and palms.',
        },
      ],
    ],
  },
];

export const CRAFTS = [
  [
    { mk: 'Копаничарство', en: 'Woodcarving' },
    {
      mk: 'Резба во дрво за иконостаси, врати и мебел. Најстарите зачувани македонски резби се од 14 век, во Охрид, а Мијачката школа ги изработила иконостасите во Св. Спас во Скопје и во Бигорскиот манастир.',
      en: 'Carving in wood for iconostases, doors and furniture. The oldest surviving Macedonian carvings date from the 14th century in Ohrid, and the Mijak school made the iconostases of St Saviour in Skopje and Bigorski Monastery.',
    },
  ],
  [
    { mk: 'Филигран', en: 'Filigree' },
    {
      mk: 'Накит од тенка сребрена жица, свиткана и залемена во фини шари. Традиција што и денес живее кај кујунџиите во Охрид и Скопје.',
      en: 'Jewellery made from fine silver wire, twisted and soldered into delicate patterns. A tradition still alive among silversmiths in Ohrid and Skopje.',
    },
  ],
  [
    { mk: 'Охридски бисер', en: 'Ohrid pearl' },
    {
      mk: 'Рачно изработен бисер премачкан со емулзија од лушпите на плашицата, риба од Охридското Езеро. Тајната повеќе од еден век ја чуваат две семејства.',
      en: 'A handmade pearl coated with an emulsion from the scales of the plašica, a fish of Lake Ohrid. Two families have kept the secret for over a century.',
    },
  ],
  [
    { mk: 'Вез', en: 'Embroidery' },
    {
      mk: 'Рачен вез на народните носии, со шари и бои што се разликуваат од крај до крај. Секој мотив носи свое значење.',
      en: 'Hand embroidery on folk costumes, with patterns and colours that differ from region to region. Each motif carries its own meaning.',
    },
  ],
  [
    { mk: 'Ткаење', en: 'Weaving' },
    {
      mk: 'Ткаење на разбој: ќилими, черги, покривки и платно за носиите. Знаење што се пренесувало од мајка на ќерка.',
      en: 'Weaving on the loom: kilims, rugs, covers and cloth for costumes. Knowledge passed from mother to daughter.',
    },
  ],
  [
    { mk: 'Грнчарство', en: 'Pottery' },
    {
      mk: 'Земјени тави, стомни и садови од печена глина. Во земјена тава традиционално се печат тавче гравче и ширден.',
      en: 'Earthenware pans, jugs and vessels of fired clay. Tavče gravče and širden are traditionally baked in an earthen pan.',
    },
  ],
  [
    { mk: 'Бакарство', en: 'Coppersmithing' },
    {
      mk: 'Рачно ковани бакарни садови: котли, бакрачи, џезвиња и тепсии. Занает со долга традиција во старите чаршии.',
      en: 'Hand-hammered copper vessels: cauldrons, pails, coffee pots and baking trays. A craft with a long tradition in the old bazaars.',
    },
  ],
];

export const ORA = [
  {
    r: { mk: 'Западна Македонија', en: 'Western Macedonia' },
    towns: {
      mk: 'Тетово, Гостивар, Дебар, Маврово, Кичево, Крушево, Порече',
      en: 'Tetovo, Gostivar, Debar, Mavrovo, Kičevo, Kruševo, Poreče',
    },
    c: {
      mk: 'Женските ора се нежни и отмени, а машките цврсти, со сложени движења.',
      en: 'Women’s dances are graceful and elegant; men’s dances are firm, with complex movements.',
    },
    d: [
      [
        { mk: 'Тешкото', en: 'Teškoto' },
        {
          mk: 'Од Мијачкиот крај: Река, Галичник, Лазарополе, Гари. Почнува бавно, без мерка, и се забрзува до брз дел во 2/4. Го води водач што импровизира. Името значи „тешкото“ и го носи тешкиот живот и печалбата.',
          en: 'From the Mijak region: Reka, Galičnik, Lazaropole, Gari. It opens slowly without a fixed metre and builds to a fast 2/4 section, led by an improvising leader. The name means “the hard one” and speaks of hardship and emigration.',
        },
      ],
      [{ mk: 'Невестинско', en: 'Nevestinsko' }, null],
      [{ mk: 'Чамче', en: 'Čamče' }, null],
    ],
  },
  {
    r: { mk: 'Југозападна Македонија', en: 'South-western Macedonia' },
    towns: { mk: 'Битола, Прилеп, Охрид, Преспа', en: 'Bitola, Prilep, Ohrid, Prespa' },
    c: {
      mk: 'Ора со епска кореографија и сложени ритмички структури.',
      en: 'Dances with epic choreography and complex rhythmic structures.',
    },
    d: [
      [{ mk: 'Беранче', en: 'Beranče' }, null],
      [{ mk: 'Комитско', en: 'Komitsko' }, null],
      [{ mk: 'Машко оро', en: 'Maško oro' }, null],
      [{ mk: 'Касапско', en: 'Kasapsko' }, null],
    ],
  },
  {
    r: { mk: 'Јужна Македонија', en: 'Southern Macedonia' },
    towns: {
      mk: 'Тиквеш, Гевгелија, Валандово, Дојран, Струмица',
      en: 'Tikveš, Gevgelija, Valandovo, Dojran, Strumica',
    },
    c: {
      mk: 'Ора со борбени движења и ора со обредни елементи.',
      en: 'Dances with combat-like movements, and dances with ritual elements.',
    },
    d: [
      [{ mk: 'Кавадарка', en: 'Kavadarka' }, null],
      [{ mk: 'Старо тиквешко', en: 'Staro tikveško' }, null],
      [
        { mk: 'Русалии', en: 'Rusalii' },
        { mk: 'Обредно оро.', en: 'A ritual dance.' },
      ],
      [
        { mk: 'Џамалари', en: 'Džamalari' },
        { mk: 'Обредно оро.', en: 'A ritual dance.' },
      ],
    ],
  },
  {
    r: { mk: 'Северен регион', en: 'Northern region' },
    towns: {
      mk: 'Скопско, Скопска Црна Гора, Скопска Блатија, Полог, Велес, Овче Поле',
      en: 'Skopje area, Skopska Crna Gora, Skopska Blatija, Polog, Veles, Ovče Pole',
    },
    c: {
      mk: 'Брзи и енергични ора, најчесто на собири и веселби.',
      en: 'Fast, energetic dances, usually performed at gatherings and celebrations.',
    },
    d: [
      [{ mk: 'Црногорка', en: 'Crnogorka' }, null],
      [{ mk: 'Потрчано', en: 'Potrčano' }, null],
      [{ mk: 'Баба Ѓурѓа', en: 'Baba Ǵurǵa' }, null],
      [{ mk: 'Чучук', en: 'Čučuk' }, null],
      [{ mk: 'Адана', en: 'Adana' }, null],
    ],
  },
  {
    r: { mk: 'Источна Македонија', en: 'Eastern Macedonia' },
    towns: {
      mk: 'Куманово, Крива Паланка, Кочани, Штип, Радовиш, Делчево, Пехчево, Берово',
      en: 'Kumanovo, Kriva Palanka, Kočani, Štip, Radoviš, Delčevo, Pehčevo, Berovo',
    },
    c: { mk: 'Брзи ора со ситни, тропнати чекори.', en: 'Fast dances with small, stamping steps.' },
    d: [
      [
        { mk: 'Копачка', en: 'Kopačka' },
        {
          mk: 'Од селото Драмче, Пијанец. Од 2014 година е на Листата на нематеријално културно наследство на УНЕСКО.',
          en: 'From the village of Dramče in Pijanec. Inscribed on UNESCO’s Intangible Cultural Heritage list in 2014.',
        },
      ],
      [{ mk: 'Беровка', en: 'Berovka' }, null],
      [{ mk: 'Малешевка', en: 'Maleševka' }, null],
      [{ mk: 'Ратевка', en: 'Ratevka' }, null],
    ],
  },
];

export const SUB = {
  0: { id: 'nosii', hint: { mk: 'Носиите од секој крај', en: 'The costumes of every region' } },
  1: { id: 'obicai', hint: { mk: 'Од Бадник до Никољден', en: 'From Badnik to Nikoljden' } },
  2: { id: 'umetnost', hint: { mk: 'Традиционални инструменти', en: 'Traditional instruments' } },
  3: { id: 'zanaeti', hint: { mk: 'Традиционални занаети', en: 'Traditional crafts' } },
  4: { id: 'ora', hint: { mk: 'Ора од сите краеви', en: 'Dances from every region' } },
};


// Instrument and craft media: photo, and a recording where Commons has one (data/culture-media.js).
const credit = (m, kind) =>
  `${kind}: <a href="${m.u}" target="_blank" rel="noopener">${m.by}</a>, ${m.lic}, ${lang === 'en' ? 'Wikimedia Commons' : 'Викимедија Комонс'}`;
// A master of the instrument and links to their playing on YouTube (thumbnail only, no embedded player).
function masterHtml(n, ms) {
  if (!ms) return '';
  const en = lang === 'en';
  const who = L(ms.m);
  const cards = (ms.v || [])
    .map(
      (id, i, all) => `<a class="ytc" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">
      <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy">
      <span class="ytc-t">${svg('play')}${who}: ${L(n)}${all.length > 1 ? ` (${i + 1})` : ''}<small>${en ? 'Watch on YouTube' : 'Погледни на YouTube'}</small></span></a>`,
    )
    .join('');
  return `<div class="mast">${ms.named === false ? '' : `<p class="mast-n">${en ? 'Master' : 'Мајстор'}: <b>${who}</b></p>`}${cards ? `<div class="ytcs">${cards}</div>` : ''}</div>`;
}
function mediaRow(n, d, m, alt, ms) {
  const en = lang === 'en';
  const img = m && (m.img || (m.src ? m : null));
  const au = m && m.audio;
  const cred = [img ? credit(img, en ? 'Photo' : 'Фото') : '', au ? credit(au, en ? 'Recording' : 'Снимка') : ''].filter(Boolean).join(' · ');
  // Wikimedia thumbnails at 500px: sharp at the size shown, and small enough to load at once
  // (lazy loading left empty beige boxes until you scrolled to them).
  const isrc = img ? img.src.replace(/\/(960|1280)px-/, '/500px-') : '';
  return `<div class="mrow">${img ? `<img src="${isrc}" alt="${alt || L(n)}" decoding="async">` : '<span></span>'}
    <div><h4>${L(n)}</h4><p>${L(d)}</p>
    ${masterHtml(n, ms)}
    ${au ? `<div class="maud"><audio controls preload="none" src="${au.src}"></audio>${au.note ? `<span>${L(au.note)}</span>` : ''}</div>` : ''}
    ${cred ? `<p class="mcred">${cred}</p>` : ''}</div></div>`;
}
const CRAFT_KEY = { 'ohrid pearl': 'ohrid-pearl', coppersmithing: 'copper' };

// Dance media: rhythm, video and a photo per region (data/dance-media.js).
const REG_KEY = ['west', 'southwest', 'south', 'north', 'east'];
const dKey = (n) => n.en.replace(/[Ǵǵ]/g, 'gj').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/\s+/g, '-');
// Maško oro: the only sourced meter is for the Voden dance, which may not be the one meant here.
const meterOf = (n) => (dKey(n) === 'masko-oro' ? null : DANCE_METER[dKey(n)]);
function rhythm(n) {
  const m = meterOf(n);
  if (!m) return '';
  const label = lang === 'en' ? `Rhythm ${m.meter}, counted ${m.groups.join('+')}` : `Ритам ${m.meter}, се брои ${m.groups.join('+')}`;
  return `<span class="rhy" role="img" aria-label="${label}" title="${label}"><b>${m.meter}</b>${m.groups.map((g) => `<i style="flex:${g}" class="${g > 2 ? 'l' : ''}"></i>`).join('')}</span>`;
}
function video(n) {
  const v = DANCE_VIDEO[dKey(n)];
  if (!v) return '';
  const u = v.yt || v.url;
  return ` <a class="lnk dvid" href="${u}" target="_blank" rel="noopener">${lang === 'en' ? 'Watch' : 'Погледни'} ▶</a>`;
}
function regFig(i) {
  const im = REGION_IMG[REG_KEY[i]];
  if (!im) return '';
  return `<figure class="reg-fig"><img src="${im.src}" alt="${L(im.alt)}" loading="lazy"><figcaption>${lang === 'en' ? 'Photo' : 'Фото'}: <a href="${im.u}" target="_blank" rel="noopener">${im.by}</a>, ${im.lic}, ${lang === 'en' ? 'Wikimedia Commons' : 'Викимедија Комонс'}</figcaption></figure>`;
}

export const SUBPAGES = {
  umetnost: {
    t: { mk: 'Уметност', en: 'Art' },
    intro: {
      mk: 'Традиционалните инструменти на македонската народна музика: какви се и како звучат.',
      en: 'The traditional instruments of Macedonian folk music: what they are and how they sound.',
    },
    body: () => `<div class="shead" style="margin-top:22px"><h2>${lang === 'en' ? 'Traditional Macedonian instruments' : 'Традиционални македонски инструменти'}</h2><span class="rule"></span></div>
    ${INSTR.map((gr) => `<section class="cx"><h3 class="cx-h">${L(gr.g)}</h3><div class="mlist">${gr.items.map(([n, d]) => mediaRow(n, d, INSTRUMENT_MEDIA[dKey(n)], '', INSTRUMENT_MASTERS[dKey(n)])).join('')}</div></section>`).join('')}`,
  },
  zanaeti: {
    t: { mk: 'Занаети', en: 'Crafts' },
    intro: {
      mk: 'Занаетите што се пренесуваат од колено на колено.',
      en: 'The crafts passed down from generation to generation.',
    },
    body: () => `<div class="shead" style="margin-top:22px"><h2>${lang === 'en' ? 'Traditional crafts' : 'Традиционални занаети'}</h2><span class="rule"></span></div>
    <div class="mlist">${CRAFTS.map(([n, d]) => {
      const k = n.en.toLowerCase();
      const m = CRAFT_MEDIA[CRAFT_KEY[k] || k];
      return mediaRow(n, d, m, m && m.alt ? L(m.alt) : '');
    }).join('')}</div>`,
  },
  ora: {
    t: { mk: 'Ора од сите краеви на Македонија', en: 'Dances from every region of Macedonia' },
    intro: {
      mk: 'Секој крај има свои ора, со свој ритам, чекор и карактер. Најчесто се играат во круг, надесно, а најчести мерки се 2/4 и 7/8.',
      en: 'Every region has its own dances, with their own rhythm, step and character. They are usually danced in a circle, moving to the right, most often in 2/4 and 7/8.',
    },
    body: () =>
      ORA.map((g, gi) => {
        const told = g.d.filter(([, d]) => d && L(d).length > 40);
        const rest = g.d.filter((x) => !told.includes(x));
        return `<section class="reg">
      <header class="reg-h"><h3>${L(g.r)}</h3><p class="reg-t">${L(g.towns)}</p><p class="reg-c">${L(g.c)}</p>${regFig(gi)}</header>
      <div class="reg-d">${told.map(([n, d]) => `<div class="dance"><h4>${L(n)}</h4>${rhythm(n)}<p>${L(d)}</p>${video(n)}</div>`).join('')}
        <ul class="names">${rest.map(([n, d]) => `<li>${L(n)}${d ? ` <span>${L(d).replace(/\.$/, '')}</span>` : ''}${rhythm(n)}${video(n)}</li>`).join('')}</ul></div>
    </section>`;
      }).join(''),
  },
};

export const SUBSRC = {
  umetnost: () =>
    srcLine([
      lk('https://en.wikipedia.org/wiki/Music_of_North_Macedonia', 'Wikipedia: Music of Macedonia'),
      lk('https://eprints.ugd.edu.mk/15092/', 'УГД: Народните музички инструменти'),
      lk('https://izvormusic.com/bios/angele.html', 'Izvor Music: Mile Kolarov'),
    ]),
  zanaeti: () =>
    srcLine([
      lk(
        'https://muzejohrid.mk/art-of-the-macedonian-woodcarving-tradition-and-continuity/',
        'НУ Завод и музеј Охрид',
      ),
      lk(
        'https://www.aramcoworld.com/articles/2025/ja25/the-handy-secret-of-ohrid-pearls',
        'AramcoWorld: Ohrid pearls',
      ),
      lk(
        'https://journal.kunstkamera.ru/en/archive/2019_3/novik_aa_serebryanaya_filigran_v_severnoj_makedonii_na_rubezhe_xxxxi_vekov',
        'Kunstkamera: Silver filigree',
      ),
    ]),
  ora: () =>
    srcLine([
      lk('https://macedonians.co.uk/?p=265', 'macedonians.co.uk: Macedonian folk dances'),
      lk('https://en.wikipedia.org/wiki/Te%C5%A1koto', 'Wikipedia: Teškoto'),
      lk(
        'https://ich.unesco.org/en/RL/kopachkata-a-social-dance-from-the-village-of-dramche-pijanec-00995',
        'UNESCO: Kopachkata',
      ),
      ...DANCE_SRC.filter(([u]) => !/macedonians\.co\.uk\/\?p=265|Te%C5%A1koto|kopachkata/.test(u)).map(([u, t]) => lk(u, t)),
    ]),
};
