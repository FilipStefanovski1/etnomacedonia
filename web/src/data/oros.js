/* Македонски народни ора (дигитална архива), ported from the prototype.
   Ново оро: додај еден запис во OROS. status:'draft' = не се прикажува на сајтот додека не се провери.
   Полиња без веродостоен извор се оставаат празни (не се пополнуваат со претпоставки).

   Fields: id (address #oro-<id>), n name, lat transliteration, reg regions (ORO_REG keys; [] = several regions),
   place, kind, use, rhy, moves, instr, parts, d description, note (shown on the page),
   todo (editorial note, kept here but not shown: the site does not ship "coming soon" text),
   v videos [{ id: YouTube id, k: ORO_VK key, t: title, by }], src (ORO_SRC keys), unesco, status ('pub' | 'draft'),
   dm: key in data/dance-media.js (DANCE_METER / DANCE_VIDEO) for the sourced rhythm bars and the reference video. */

export const ORO_CHK = '10.12.2026';

export const ORO_REG = {
  north: { mk: 'Северен регион', en: 'Northern Region' },
  east: { mk: 'Источен регион', en: 'Eastern Region' },
  west: { mk: 'Западен регион', en: 'Western Region' },
  south: { mk: 'Јужен регион', en: 'Southern Region' },
  sw: { mk: 'Југозападен регион', en: 'Southwestern Region' },
};

export const ORO_VK = {
  dance: { mk: 'Видеоизведба', en: 'Dance video' },
  stage: { mk: 'Сценска изведба', en: 'Stage performance' },
  music: { mk: 'Музичка изведба', en: 'Music performance' },
  audio: { mk: 'Аудиоизведба (без приказ на чекорите)', en: 'Audio only (no dance steps shown)' },
  arch: { mk: 'Историски снимки', en: 'Historical footage' },
  comp: { mk: 'Компилација', en: 'Compilation' },
};

export const ORO_SRC = {
  wteshk: ['https://en.wikipedia.org/wiki/Te%C5%A1koto', 'Wikipedia – Teškoto'],
  unesco: [
    'https://ich.unesco.org/en/RL/kopachkata-a-social-dance-from-the-village-of-dramche-pijanec-00995',
    'UNESCO – Kopachkata, a social dance from the village of Dramche, Pijanec',
  ],
  wlesn: ['https://en.wikipedia.org/wiki/Lesnoto', 'Wikipedia – Lesnoto'],
  azlesn: [
    'https://opentextbooks.library.arizona.edu/folkdance/chapter/chapter13',
    'University of Arizona – Dances of the Balkans',
  ],
  wpajd: ['https://en.wikipedia.org/wiki/Paydushko_horo', 'Wikipedia – Paydushko horo'],
  ffpajd: [
    'https://folkdancefootnotes.org/dance/a-real-folk-dance-what-is-it/about/pajdusko/',
    'Folk Dance Footnotes – Pajduško',
  ],
  mcuk: ['https://macedonians.co.uk/?p=265', 'macedonians.co.uk – Macedonian folk dances'],
  ed: ['', 'Уреднички материјал на Етно Македонија'],
};

export const OROS = [
  {
    id: 'teshkoto',
    dm: 'teskoto',
    n: { mk: 'Тешкото', en: 'Teshkoto' },
    lat: 'Teškoto',
    reg: ['west'],
    place: {
      mk: 'Мијачки крај: Река, Галичник, Лазарополе, Гари',
      en: 'Mijak region: Reka, Galičnik, Lazaropole, Gari',
    },
    kind: { mk: 'Машко оро', en: 'Men’s dance' },
    rhy: {
      mk: 'Почнува бавно, без мерка; брзиот дел е во 2/4',
      en: 'Opens slowly without a fixed metre; the fast section is in 2/4',
    },
    moves: {
      mk: 'Достоинствени движења и постепен премин од бавно кон динамично темпо. Го води водач што импровизира.',
      en: 'Dignified movements and a gradual build from slow to dynamic tempo, led by an improvising leader.',
    },
    d: {
      mk: 'Едно од најпрепознатливите македонски народни ора и симбол на македонската фолклорна традиција. Името значи „тешкото“ и го носи тешкиот живот и печалбата.',
      en: 'One of the most recognisable Macedonian folk dances and a symbol of the Macedonian folk tradition. The name means “the hard one” and speaks of hardship and emigration.',
    },
    v: [{ id: '7e8jw1LjB08', k: 'music', by: 'makedonskonasledstvo (YouTube)' }],
    src: ['wteshk', 'mcuk'],
    status: 'pub',
  },
  {
    id: 'zhensko-chamche',
    n: { mk: 'Женско чамче', en: 'Zhensko Chamche' },
    lat: 'Žensko čamče',
    reg: [],
    kind: { mk: 'Женско оро', en: 'Women’s dance' },
    d: {
      mk: 'Оро со достоинствен, елегантен и префинет карактер, со постепено развивање на динамиката.',
      en: 'A dignified, elegant and refined dance whose energy builds gradually.',
    },
    note: {
      mk: 'Регионот (Велешко или мијачки крај) и ритамот 7/16 чекаат потврда од извор. Нема временска ознака во концертот на „Танец“.',
      en: 'Region (Veles or Mijak) and the 7/16 rhythm await a source. No timestamp yet in the Tanec concert.',
    },
    v: [],
    src: ['ed'],
    status: 'draft',
  },
  {
    id: 'nevestinsko',
    dm: 'nevestinsko',
    n: { mk: 'Невестинско', en: 'Nevestinsko' },
    lat: 'Nevestinsko',
    reg: ['west'],
    place: { mk: 'Мијачки крај', en: 'Mijak region' },
    kind: { mk: 'Женско оро', en: 'Women’s dance' },
    use: { mk: 'Свадбарско', en: 'Wedding' },
    d: {
      mk: 'Оро поврзано со традиционалните свадбени обичаи, кое го изразува достоинството на македонската невеста.',
      en: 'A dance tied to traditional wedding customs, expressing the dignity of the Macedonian bride.',
    },
    todo: {
      mk: 'Видеото е во подготовка: се проверува дали орото е во јубилејниот концерт на „Танец“ и на која минута.',
      en: 'Video in preparation: we are checking whether the dance is in the Tanec anniversary concert, and at what time.',
    },
    v: [],
    src: ['ed'],
    status: 'pub',
  },
  {
    id: 'kopachka',
    dm: 'kopacka',
    n: { mk: 'Копачка', en: 'Kopachka' },
    lat: 'Kopačka',
    reg: ['east'],
    place: { mk: 'Село Драмче, Пијанец', en: 'Village of Dramče, Pijanec' },
    unesco: 1,
    kind: {
      mk: 'Машко оро (го изведуваат најдобрите играорци во селото)',
      en: 'Men’s dance (performed by the village’s best dancers)',
    },
    use: { mk: 'Свадби, собори и верски празници', en: 'Weddings, public gatherings and religious holidays' },
    moves: {
      mk: 'Се игра во полукруг. Помладите играорци почнуваат на крајот од полукругот и, како што напредуваат, се приближуваат кон почетокот.',
      en: 'Danced in a semicircle. Younger dancers start at the end and move towards the front as their skill grows.',
    },
    instr: {
      mk: 'Тапани, виолина, понекогаш тамбура или гајда',
      en: 'Drums, fiddle, sometimes tambura or bagpipes',
    },
    d: {
      mk: 'Жива општествена игра од пијанечкиот крај, поврзана со традиционалниот живот и трудот. Од 2014 година е на Репрезентативната листа на нематеријалното културно наследство на човештвото на УНЕСКО.',
      en: 'A lively social dance from the Pijanec region, tied to traditional life and work. Since 2014 it has been on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity.',
    },
    parts: {
      mk: 'Шетаница, Ситно, Префрлачка, Копачка (се проверуваат)',
      en: 'Šetanica, Sitno, Prefrlačka, Kopačka (being checked)',
    },
    v: [{ id: '5ZpM158Ni3w', k: 'dance', by: 'Macedonia Worldwide (YouTube)' }],
    src: ['unesco'],
    status: 'pub',
  },
  {
    id: 'pajdushko',
    n: { mk: 'Пајдушко', en: 'Pajdushko' },
    lat: 'Pajduško',
    reg: [],
    place: { mk: 'Македонија и поширокиот балкански регион', en: 'Macedonia and the wider Balkans' },
    rhy: {
      mk: '5/16 (брзо-бавно, 2+3); во некои нотации 5/8',
      en: '5/16 (quick-slow, 2+3); written 5/8 in some notations',
    },
    d: {
      mk: 'Традиционално линиско оро со специфичен нерамноделен ритам, што често се споредува со отчукувањето на срцето. Се играат повеќе македонски локални варијанти.',
      en: 'A traditional line dance with a distinctive uneven rhythm, often likened to a heartbeat. Several Macedonian local variants are danced.',
    },
    v: [
      { id: 'QT8-7BmOryA', k: 'dance', by: 'Плус Минус бенд, Скопје' },
      { id: '9SBroeK62uQ', k: 'music', by: 'ВИС „Аманет“' },
    ],
    src: ['ffpajd'],
    status: 'pub',
  },
  {
    id: 'lesnoto',
    n: { mk: 'Лесното', en: 'Lesnoto' },
    lat: 'Lesnoto',
    reg: [],
    use: { mk: 'Свадби, собори и семејни прослави', en: 'Weddings, village fairs and family celebrations' },
    rhy: { mk: '7/8 (бавно-брзо-брзо, 3+2+2)', en: '7/8 (slow-quick-quick, 3+2+2)' },
    d: {
      mk: 'Традиционално оро широко застапено на македонските свадби, собори и семејни прослави.',
      en: 'A traditional dance widely danced at Macedonian weddings, fairs and family celebrations.',
    },
    note: {
      mk: 'Називите „Правото“ и „Рамното“ не ги третираме автоматски како синоними; регионалните разлики се проверуваат. Снимката подолу е насловена „Правото“.',
      en: 'We do not treat “Pravoto” and “Ramnoto” as automatic synonyms; regional differences are being checked. The recording below is titled “Pravoto”.',
    },
    v: [
      { id: 'RSVqFfW1nUA', k: 'music', t: { mk: 'Правото оро', en: 'Pravoto oro' }, by: 'Пеце Атанасовски' },
    ],
    src: ['wlesn', 'azlesn'],
    status: 'pub',
  },
  {
    id: 'svadbarsko',
    n: { mk: 'Свадбарско', en: 'Svadbarsko' },
    lat: 'Svadbarsko',
    reg: [],
    kind: { mk: 'Машко оро', en: 'Men’s dance' },
    use: { mk: 'Свадбарско', en: 'Wedding' },
    d: {
      mk: 'Оро поврзано со македонската свадбена традиција.',
      en: 'A dance tied to the Macedonian wedding tradition.',
    },
    note: {
      mk: 'Регионот (Велешко) и ритамот (2/4) чекаат потврда од извор.',
      en: 'Region (Veles) and rhythm (2/4) await a source.',
    },
    v: [
      {
        id: 'uTWPwtsMkNM',
        k: 'music',
        t: { mk: 'Свадбарско оро, во живо', en: 'Svadbarsko oro, live' },
        by: 'Пелагониски мерак',
      },
    ],
    src: ['ed'],
    status: 'pub',
  },
  {
    id: 'maleshevka',
    dm: 'malesevka',
    n: { mk: 'Малешевка', en: 'Maleshevka' },
    lat: 'Maleševka',
    reg: ['east'],
    place: { mk: 'Малешево', en: 'Maleševo' },
    d: {
      mk: 'Традиционално оро од богатото фолклорно наследство на малешевскиот крај.',
      en: 'A traditional dance from the rich folk heritage of the Maleševo region.',
    },
    todo: {
      mk: 'Карактеристиките на изведбата, ритамот и локалните варијанти ќе се дополнат според веродостојни извори.',
      en: 'Performance details, rhythm and local variants will be added from reliable sources.',
    },
    v: [{ id: 'ryPTwk1s2bA', k: 'stage', by: 'Ансамбл „Танец“' }],
    src: ['ed'],
    status: 'pub',
  },
  {
    id: 'tresenica',
    n: { mk: 'Тресеница', en: 'Tresenica' },
    lat: 'Tresenica',
    reg: ['sw'],
    place: { mk: 'Мариово', en: 'Mariovo' },
    kind: { mk: 'Женско оро', en: 'Women’s dance' },
    d: {
      mk: 'Карактеристично по специфичните треперливи и ритмички движења.',
      en: 'Known for its distinctive trembling, rhythmic movements.',
    },
    note: { mk: 'Ритамот (2/4) чека потврда од извор.', en: 'The rhythm (2/4) awaits a source.' },
    v: [
      {
        id: 'EQnSL4vneF4',
        k: 'stage',
        t: { mk: 'Тресеница – детска изведба', en: 'Tresenica – children’s performance' },
        by: 'АКУД „Мирче Ацев“',
      },
    ],
    src: ['ed'],
    status: 'pub',
  },
  {
    id: 'potrchano',
    dm: 'potrcano',
    n: { mk: 'Потрчано', en: 'Potrchano' },
    lat: 'Potrčano',
    reg: ['north'],
    d: { mk: 'Традиционално македонско оро.', en: 'A traditional Macedonian dance.' },
    note: {
      mk: 'Снимката е насловена „Поточано оро“; се проверува дали тоа е посебно оро или локална варијанта.',
      en: 'The recording is titled “Potočano oro”; we are checking whether it is a separate dance or a local variant.',
    },
    v: [
      {
        id: 'cDdb07tRL-A',
        k: 'audio',
        t: { mk: 'Поточано оро', en: 'Potočano oro' },
        by: 'Ансамбл Пеце Атанасовски (Југотон)',
      },
    ],
    src: ['mcuk'],
    status: 'pub',
  },
  {
    id: 'pijanec',
    n: { mk: 'Пијанец', en: 'Pijanec' },
    lat: 'Pijanec',
    reg: ['east'],
    place: { mk: 'Пијанечки крај', en: 'Pijanec region' },
    d: {
      mk: 'Презентација на орската традиција од пијанечкиот крај.',
      en: 'A presentation of the dance tradition of the Pijanec region.',
    },
    note: {
      mk: 'Се проверува дали изведбата е самостојно традиционално оро или сценска кореографија од повеќе локални ора.',
      en: 'We are checking whether this is a single traditional dance or a stage suite of several local dances.',
    },
    v: [{ id: 'KChGpKIP3bA', k: 'stage', by: 'Фолклорен ансамбл „Етнос“' }],
    src: ['ed'],
    status: 'pub',
  },
];

/** Only checked entries are shown on the site. */
export const oroPub = () => OROS.filter((o) => o.status !== 'draft');
