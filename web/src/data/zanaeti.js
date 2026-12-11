// Традиционални македонски занаети / Traditional Macedonian crafts.
// New craft: add one entry to ZAN. status: 'draft' keeps it off the site until it has been checked.
// Fields without a reliable source stay empty; empty fields are not rendered.
// `img` is a key into CRAFT_MEDIA (data/culture-media.js). `todo` is an editor's note and is never shown.
// `st` is the craft's state today (ZAN_ST), shown only where a source supports it.

export const ZAN_CHK = '10.12.2026';

export const ZAN_CAT = {
  wood: { mk: 'Дрво и резбарство', en: 'Woodworking and Woodcarving' },
  jewel: { mk: 'Накит и благородни метали', en: 'Jewellery and Precious Metals' },
  ceram: { mk: 'Керамика и грнчарство', en: 'Ceramics and Pottery' },
  textile: { mk: 'Текстил и вез', en: 'Textiles and Embroidery' },
  metal: { mk: 'Метал и ковачки занаети', en: 'Metalworking' },
  leather: { mk: 'Кожа и традиционални обувки', en: 'Leatherworking and Traditional Footwear' },
  sacred: { mk: 'Духовна уметност', en: 'Sacred Art' },
  other: { mk: 'Други традиционални занаети', en: 'Other Traditional Crafts' },
};

export const ZAN_ST = {
  active: { mk: 'Активен', en: 'Active' },
  limited: { mk: 'Ограничено застапен', en: 'Limited' },
  endangered: { mk: 'Загрозен', en: 'Endangered' },
  historic: { mk: 'Историски документиран', en: 'Historically documented' },
};

export const ZAN_SRC = {
  mmet: ['https://museum.org.mk/page/etnologija&lang=en', 'Музеј на Македонија: Етнологија'],
  ohmus: ['https://muzejohrid.mk/art-of-the-macedonian-woodcarving-tradition-and-continuity/', 'НУ Завод и музеј Охрид: Македонската дрворезба'],
  big: ['https://bigorski.org.mk/en/about-monastery/holy-relics/', 'Манастир Св. Јован Бигорски: Иконостасот'],
  wbig: ['https://en.wikipedia.org/wiki/Saint_Jovan_Bigorski_Monastery', 'Wikipedia: Saint Jovan Bigorski Monastery'],
  kunst: [
    'https://journal.kunstkamera.ru/en/archive/2019_3/novik_aa_serebryanaya_filigran_v_severnoj_makedonii_na_rubezhe_xxxxi_vekov',
    'Новик, А.: Студија за македонскиот сребрен филигран (Кунсткамера, 2019)',
  ],
  aramco: ['https://www.aramcoworld.com/articles/2025/ja25/the-handy-secret-of-ohrid-pearls', 'AramcoWorld: The Handy Secret of Ohrid Pearls (2025)'],
  obc: ['https://www.balcanicaucaso.org/en/cp_article/macedonian-pottery-surviving-for-centuries/', 'OBC Transeuropa: Macedonian pottery surviving for centuries'],
  eu: [
    'https://www.eeas.europa.eu/delegations/north-macedonia/eu-helps-revive-old-crafts-pottery-adventure-gen-z-children-veles_en',
    'Делегација на ЕУ: Грнчарството во Велес',
  ],
  powh: ['https://www.migrationheritage.nsw.gov.au/exhibitions/tieswithtradition/aprons/aprons-velusina.html', 'Migration Heritage NSW: Ties with Tradition'],
  ceipa: ['https://ceipa.pmf.ukim.mk/en/node/134', 'УКИМ: Старата скопска чаршија'],
  dico: ['https://en.wikipedia.org/wiki/Di%C4%8Do_Zograf', 'Wikipedia: Dičo Zograf'],
};

export const ZAN = [
  {
    id: 'drvorezba',
    cat: 'wood',
    img: 'woodcarving',
    n: { mk: 'Дрворезба и копаничарство', en: 'Traditional Woodcarving' },
    loc: { mk: 'копаничарство, резба', en: 'kopaničarstvo, rezba' },
    reg: { mk: 'Мијачки и дебарско-рекански крај; Охрид', en: 'Mijak and Debar–Reka region; Ohrid' },
    mat: { mk: 'Орево дрво (иконостасот во Бигорски)', en: 'Walnut (Bigorski iconostasis)' },
    hist: {
      mk: 'Најстарите зачувани примероци на дрворезба кај нас се столбовите на иконостасот во црквата „Св. Бесребреници – мали“ во Охрид, од 14 век. Мијачката резбарска школа го изработила иконостасот на манастирот „Св. Јован Бигорски“, едно од најпознатите дела на македонската дрворезба.',
      en: 'The oldest preserved woodcarvings in the country are the pillars of the iconostasis of the Church of the Holy Unmercenaries (the Lesser) in Ohrid, from the 14th century. The Mijak woodcarving school made the iconostasis of St Jovan Bigorski Monastery, one of the best-known works of Macedonian woodcarving.',
    },
    prod: {
      mk: 'Иконостаси, владичински и игуменски тронови, црковен мебел, резбани ентериери на градски куќи',
      en: 'Iconostases, bishop’s and abbot’s thrones, church furniture, carved interiors of town houses',
    },
    mast: {
      mk: 'Петре Филипов-Гарката од Гари, неговиот брат Марко, Макариј Фрчковски од Галичник и Аврам Дичов со синовите Васил и Филип (иконостас во Бигорски)',
      en: 'Petre Filipov-Garkata of Gari, his brother Marko, Makarij Frčkovski of Galičnik, and Avram Dičov with his sons Vasil and Filip (Bigorski iconostasis)',
    },
    see: {
      mk: 'Манастир „Св. Јован Бигорски“; НУ Завод и музеј Охрид; Музеј на Македонија (резбани ентериери од градски куќи, изработени од резбарски тајфи од крајот на 18 до почетокот на 20 век)',
      en: 'St Jovan Bigorski Monastery; NI Institute and Museum Ohrid; Museum of Macedonia (carved town-house interiors made by woodcarving guilds, late 18th to early 20th century)',
    },
    note: {
      mk: 'Иконостасот во Бигорски се датира 1829–1835 (Wikipedia) или 1830–1835 (страницата на манастирот).',
      en: 'The Bigorski iconostasis is dated 1829–1835 (Wikipedia) or 1830–1835 (the monastery’s own site).',
    },
    todo: 'Атрибуцијата на Тодор Петков од Гари и резбата во куќата на Робевци се проверуваат.',
    src: ['ohmus', 'big', 'wbig', 'mmet'],
    status: 'pub',
  },
  {
    id: 'filigran',
    cat: 'jewel',
    img: 'filigree',
    n: { mk: 'Филигран', en: 'Filigree' },
    reg: {
      mk: 'Охрид, Струга, Крушево, Скопје; охридско-струшка филигранска школа',
      en: 'Ohrid, Struga, Kruševo, Skopje; the Ohrid–Struga filigree school',
    },
    mat: {
      mk: 'Сребрена жица; денес и вметоци од охридски бисер, седеф и полускапоцени камења',
      en: 'Silver wire; today also inserts of Ohrid pearl, mother-of-pearl and semi-precious stones',
    },
    tech: {
      mk: 'Рачна обработка на тенка метална жица, свиткана и залемена во орнаментални композиции',
      en: 'Hand-working fine metal wire, twisted and soldered into ornamental compositions',
    },
    hist: {
      mk: 'Техниките на изработка со векови се пренесуваат во семејствата на кујунџиите. Во последните години се менуваат формите и естетиката, а традиционалното сребро се комбинира со охридски бисер.',
      en: 'Techniques have been passed down in jewellers’ families for centuries. In recent years forms and aesthetics have changed, and traditional silver is combined with Ohrid pearl.',
    },
    prod: {
      mk: 'Обетки, прстени, брошеви, приврзоци, нараквици, украсни предмети',
      en: 'Earrings, rings, brooches, pendants, bracelets, decorative objects',
    },
    mast: { mk: 'Маријана Пипелева и други охридски мајстори', en: 'Marijana Pipeleva and other Ohrid makers' },
    st: 'active',
    todo: 'Традиционалните мотиви (паун, пеперутка, лоза) и центарот Битола се проверуваат.',
    src: ['kunst', 'mmet'],
    status: 'pub',
  },
  {
    id: 'ohridski-biser',
    cat: 'jewel',
    img: 'ohrid-pearl',
    n: { mk: 'Охридски бисер', en: 'Ohrid Pearl' },
    reg: { mk: 'Охрид', en: 'Ohrid' },
    mat: {
      mk: 'Мелена школка како основа; емулзија од лушпите на плашицата, ендемска риба од Охридското Езеро',
      en: 'A ground-shell base; an emulsion from the scales of the plašica, a fish endemic to Lake Ohrid',
    },
    tech: {
      mk: 'Основата се премачкува со емулзијата слој по слој. Изработката трае од крајот на октомври до почетокот на април.',
      en: 'The base is coated with the emulsion layer after layer. Work runs from late October to early April.',
    },
    hist: {
      mk: 'Техниката ја донел Јован Сабановиќ во Охрид пред повеќе од сто години. Според семејството Талеви, нивниот предок ја откупил тајната во 1924 година. Филеви го научиле занаетот од Сабановиќ.',
      en: 'Jovan Subanović brought the technique to Ohrid more than a century ago. According to the Talev family, their ancestor bought the secret in 1924. The Filevs learned the craft from Subanović.',
    },
    diff: {
      mk: 'Природниот бисер се создава во школка. Охридскиот бисер не се создава во школка: тој е целосно рачно изработен.',
      en: 'A natural pearl forms inside a shell. The Ohrid pearl does not: it is made entirely by hand.',
    },
    prod: { mk: 'Ѓердани, обетки, накит во комбинација со филигран', en: 'Necklaces, earrings, jewellery combined with filigree' },
    mast: {
      mk: 'Семејствата Талеви (Ване и Климент Талев) и Филеви (Павел Филев)',
      en: 'The Talev family (Vane and Kliment Talev) and the Filev family (Pavel Filev)',
    },
    st: 'active',
    todo: 'Презимето е „Сабановиќ“ на македонски, а „Subanović“ на англиски (како во прототипот); да се провери според AramcoWorld.',
    src: ['aramco'],
    status: 'pub',
  },
  {
    id: 'grncharstvo',
    cat: 'ceram',
    img: 'pottery',
    n: { mk: 'Грнчарство и традиционална керамика', en: 'Pottery and Traditional Ceramics' },
    reg: { mk: 'Вранештица (Кичевско), Велес', en: 'Vraneštica (Kičevo region), Veles' },
    mat: { mk: 'Глина', en: 'Clay' },
    tech: {
      mk: 'Во Вранештица керамиката традиционално се пече на отворен оган, наместо во печка. Дел од садовите, т.н. „женска керамика“, се обликувале рачно, без грнчарско колце.',
      en: 'In Vraneštica pottery is traditionally fired in an open fire rather than a kiln. Some vessels, the so-called “women’s ceramics”, were shaped by hand without a potter’s wheel.',
    },
    hist: {
      mk: 'Вранештица е главен центар на грнчарството во Македонија. Таму се одржува колонија, која придонесе за обнова на занаетот. Во Велес занаетот речиси исчезнал и се обновува преку работилници за деца.',
      en: 'Vraneštica is a major centre of pottery in Macedonia, where a pottery colony has helped revive the craft. In Veles the craft had almost died out and is being revived through workshops for children.',
    },
    prod: {
      mk: 'Садови за готвење, стомни, грниња, тави, чинии, декоративна керамика',
      en: 'Cooking vessels, jugs, pots, baking pans, plates, decorative ceramics',
    },
    see: {
      mk: 'Музеј на Македонија: 1.187 предмети во збирката на традиционална керамика, порцелан и стакло',
      en: 'Museum of Macedonia: 1,187 items in the collection of traditional ceramics, porcelain and glass',
    },
    st: 'limited',
    todo: 'Ресен, Струга, Дебар и Скопје како грнчарски центри се проверуваат.',
    src: ['obc', 'eu', 'mmet'],
    status: 'pub',
  },
  {
    id: 'tkaenje',
    cat: 'textile',
    img: 'weaving',
    n: { mk: 'Традиционално ткаење', en: 'Traditional Weaving' },
    reg: { mk: 'Сите етнографски региони', en: 'All ethnographic regions' },
    mat: {
      mk: 'Домашна преѓа од волна, козина, лен, коноп, памук и свила',
      en: 'Homemade yarn of wool, goat hair, flax, hemp, cotton and silk',
    },
    tools: { mk: 'Хоризонтален разбој', en: 'Horizontal loom' },
    tech: {
      mk: 'Ткаење во обична и четириничена техника, со дополнителни декоративни техники',
      en: 'Plain and four-thread weaving, with additional decorative techniques',
    },
    hist: {
      mk: 'Ткаењето било дел од секојдневниот домашен живот. Шарите на скутињата се пренесувале од колено на колено, а секое село и крај имале свои шари и бои. Девојката месеци наред ткаела скутиња за својот чеиз.',
      en: 'Weaving was part of everyday home life. Apron designs were handed down through generations, each village and region having its own patterns and colours. A young woman would spend months weaving aprons for her dowry.',
    },
    prod: {
      mk: 'Ќилими, черги, покривачи, ткаенини за народните носии, скутиња',
      en: 'Kilims, rugs, covers, cloth for folk costumes, aprons',
    },
    see: {
      mk: 'Музеј на Македонија: 1.564 традиционални ткаеници, од средината на 19 до втората половина на 20 век; Powerhouse Museum, Сиднеј (изложба „Ties with Tradition“)',
      en: 'Museum of Macedonia: 1,564 traditional woven textiles, mid-19th to second half of the 20th century; Powerhouse Museum, Sydney (“Ties with Tradition”)',
    },
    src: ['mmet', 'powh'],
    status: 'pub',
  },
  {
    // Not a page of its own: the list row opens the embroidery page (#vez).
    id: 'vez',
    cat: 'textile',
    img: 'embroidery',
    link: '#vez',
    n: { mk: 'Македонски традиционален вез', en: 'Macedonian Traditional Embroidery' },
    hist: {
      mk: 'Везот е најбогатиот украс на македонските народни носии. Целата приказна е во посебната секција.',
      en: 'Embroidery is the richest ornament of Macedonian folk costumes. The full story is in its own section.',
    },
    status: 'pub',
  },
  {
    id: 'metal',
    cat: 'metal',
    img: 'copper',
    n: { mk: 'Ковачки, казанџиски и калајџиски занаети', en: 'Traditional Metalworking' },
    reg: {
      mk: 'Старите чаршии; Скопската чаршија била поделена на занаетчиски улици и еснафи',
      en: 'The old bazaars; Skopje’s bazaar was divided into craft streets and guilds',
    },
    subs: [
      { n: { mk: 'Ковачки занает', en: 'Blacksmithing' } },
      {
        n: { mk: 'Казанџиство', en: 'Coppersmithing' },
        d: {
          mk: 'Казанџиите изработувале до 70 видови бакарни предмети, главно со ковање и чукање. Украсувањето се правело со гравирање, релјефно исковување, сечење и пробивање.',
          en: 'Coppersmiths made up to 70 types of copper items, mainly by hammering and beating. Decoration used engraving, relief hammering, cutting and piercing.',
        },
      },
      { n: { mk: 'Калајџиство', en: 'Traditional Tinning' } },
    ],
    prod: {
      mk: 'Бакарни и месингани садови, казани, ѓумови, метални алати и предмети за домаќинството',
      en: 'Copper and brass vessels, cauldrons, water jugs (ǵum), metal tools and household objects',
    },
    see: {
      mk: 'Музеј на Македонија: збирка на метални садови, занаети и алати',
      en: 'Museum of Macedonia: collection of metal utensils, crafts and tools',
    },
    todo: 'Описите на ковачкиот и калајџискиот занает се во подготовка.',
    src: ['mmet', 'ceipa'],
    status: 'pub',
  },
  {
    id: 'zlatarstvo',
    cat: 'jewel',
    n: { mk: 'Златарство и кујунџиство', en: 'Traditional Goldsmithing and Silversmithing' },
    mat: { mk: 'Сребро, позлатено сребро, злато, бронза и месинг', en: 'Silver, gilded silver, gold, bronze and brass' },
    tech: {
      mk: 'Ковање, лиење, пресување и филигран; завршна обработка со ниело, тауширање, цизелирање, полирање, гравирање и инкрустација',
      en: 'Hammering, casting, pressing and filigree; finished with niello, tauschia, chasing, polishing, engraving and incrustation',
    },
    hist: {
      mk: 'Народниот накит е составен дел од носиите, свадбените обичаи и семејното наследство.',
      en: 'Folk jewellery is an integral part of the costumes, wedding customs and family heritage.',
    },
    see: {
      mk: 'Музеј на Македонија: околу 3.281 предмет на традиционален накит и занаети, главно од 18 до првата половина на 20 век',
      en: 'Museum of Macedonia: about 3,281 items of traditional jewellery and crafts, mostly from the 18th to the first half of the 20th century',
    },
    rel: ['filigran', 'ohridski-biser'],
    relCostumes: true,
    todo: 'Гранулацијата и традиционалните центри (Охрид, Битола, Скопје) се проверуваат.',
    src: ['mmet'],
    status: 'pub',
  },
  {
    id: 'opinci',
    cat: 'leather',
    n: { mk: 'Опинчарство и кожарство', en: 'Traditional Footwear and Leatherworking' },
    mat: { mk: 'Нештавена свинска или говедска кожа', en: 'Untanned pigskin or cowhide' },
    hist: {
      mk: 'Опинците ги изработувале мажите, за своето семејство.',
      en: 'Opinci were made by the men of the household, for their own families.',
    },
    prod: { mk: 'Опинци, кожени обувки, ремени', en: 'Opinci, leather shoes, belts' },
    todo: 'Локалните варијанти и денешната состојба на занаетот се во подготовка.',
    src: ['mmet'],
    status: 'pub',
  },
  {
    id: 'drveni-predmeti',
    cat: 'other',
    n: { mk: 'Бочварство, кошничарство и рогозарство', en: 'Cooperage, Basket Weaving and Reed Craft' },
    subs: [
      { n: { mk: 'Бочварство', en: 'Cooperage' } },
      { n: { mk: 'Кошничарство', en: 'Basket weaving' } },
      { n: { mk: 'Рогозарство', en: 'Reed craft' } },
      {
        n: { mk: 'Традиционални дрвени предмети', en: 'Traditional wooden utensils and objects' },
        d: {
          mk: 'Сандаците за облека се најзначајниот мебел во традиционалниот дом. Музејот на Македонија чува и орева маса и столици од Охрид, од втората половина на 19 век.',
          en: 'Clothes chests were the most important furniture of the traditional home. The Museum of Macedonia also holds a walnut table and chairs from Ohrid, from the second half of the 19th century.',
        },
      },
    ],
    todo: 'Материјалите и алатите за секој занает одделно се во подготовка.',
    src: ['mmet'],
    status: 'pub',
  },
  {
    id: 'ikonopis',
    cat: 'sacred',
    n: { mk: 'Иконопис и зографство', en: 'Traditional Icon Painting and Sacred Art' },
    reg: { mk: 'Дебарска уметничка школа; охридска уметничка традиција', en: 'Debar art school; Ohrid artistic tradition' },
    hist: {
      mk: 'Во 19 век дебарските зографи сликале икони и фрески низ Балканот. Нивни водечки мајстори се Дичо Зограф и неговиот син Аврам Дичов.',
      en: 'In the 19th century the zographs of Debar painted icons and frescoes across the Balkans. Their leading masters were Dičo Zograf and his son Avram Dičov.',
    },
    prod: { mk: 'Икони, фрески, иконостасни икони', en: 'Icons, frescoes, iconostasis icons' },
    mast: {
      mk: 'Дичо Зограф (Димитар Крстев Дичов, 1819–1872), роден во Тресонче, мијачки крај; учел најмногу од мајсторот Михаил од Самарина. Неговиот син Аврам Дичов го продолжил делото.',
      en: 'Dičo Zograf (Dimitar Krstev Dičov, 1819–1872), born in Tresonče in the Mijak region; he learned most from master Mihail of Samarina. His son Avram Dičov continued his work.',
    },
    rel2: '#manastiri',
    src: ['dico'],
    status: 'pub',
  },
  {
    id: 'svila',
    cat: 'textile',
    n: { mk: 'Свиларство и гајтанџиство', en: 'Sericulture and Traditional Braid Making' },
    subs: [
      {
        n: { mk: 'Свиларство', en: 'Sericulture' },
        d: {
          mk: 'Свилата е една од домашните преѓи во музејските ткаеници. Свиларството е дел од збирката „Традиционално стопанство“ на Музејот на Македонија.',
          en: 'Silk is one of the homemade yarns in the museum’s woven textiles. Sericulture is part of the Museum of Macedonia’s “Traditional Economy” collection.',
        },
      },
      { n: { mk: 'Гајтанџиство', en: 'Braid making' } },
    ],
    todo: 'Денешната состојба и обидите за зачувување се во подготовка.',
    src: ['mmet'],
    status: 'pub',
  },
];

/** Crafts that may be shown on the site (drafts stay hidden). */
export const zanPub = () => ZAN.filter((z) => z.status !== 'draft');
