// Македонскиот вез: јазикот на нашите предци / Macedonian embroidery.
// Regional data follow ethnologist Nade Gelevska Bračić (NI Institute and Museum Bitola).
// New region: add one entry to VEZ_REG once it has been checked against a source.

export const VEZ_SRC = [
  ['https://museum.org.mk/page/etnologija&lang=en', 'Музеј на Македонија: Етнологија'],
  ['https://documents-mk.blogspot.com/2013/09/macedonian-folk-embroidery.html', 'Наде Гелевска Брачиќ, НУ Завод и музеј Битола: Македонскиот народен вез'],
  ['https://www.macedoniancuisine.com/2018/11/macedonian-embroidery-makedonski-vez.html', 'Macedonian Cuisine: Македонски вез'],
  ['https://www.migrationheritage.nsw.gov.au/exhibitions/tieswithtradition/aprons/aprons-red-bitola.html', 'Migration Heritage NSW: Ties with Tradition'],
  ['https://media.nmculture.org/release/161/', 'Museum of International Folk Art: Young Brides, Old Treasures'],
];

// r = region, c = colours, m = motifs and techniques
export const VEZ_REG = [
  {
    r: { mk: 'Битолско Поле и Прилепско Поле', en: 'Bitola and Prilep plains' },
    c: { mk: 'Доминира црвената боја', en: 'Red dominates' },
    m: { mk: 'Осумкрака ѕвезда („сонце“, „вртешка“); стилизирана гранка', en: 'Eight-pointed star (“sun”, “vrteška”); stylised branch' },
  },
  {
    r: { mk: 'Мариово', en: 'Mariovo' },
    c: {
      mk: 'Црвена; во долномариовските села повеќе нијанси црвена со црна, зелена и сина',
      en: 'Red; in the lower Mariovo villages several shades of red with black, green and blue',
    },
    m: { mk: 'Стилизирана гранка', en: 'Stylised branch' },
  },
  {
    r: { mk: 'Демир Хисар и Кичевско', en: 'Demir Hisar and Kičevo' },
    c: { mk: 'Доминира жолтата, со темноцрвена и црна', en: 'Yellow dominates, with dark red and black' },
    m: { mk: 'Осумкрака ѕвезда; крст (Демир Хисар)', en: 'Eight-pointed star; cross (Demir Hisar)' },
  },
  {
    r: { mk: 'Горните битолски села', en: 'Upper Bitola villages' },
    c: { mk: 'Црвена и црна, со жолти и зелени акценти', en: 'Red and black, accented with yellow and green' },
    m: { mk: 'Мотивот „големото копито“ на ракавите', en: 'The “golemoto kopito” motif on the sleeves' },
  },
  {
    r: { mk: 'Смилево и Галичник', en: 'Smilevo and Galičnik' },
    c: { mk: 'Црвена', en: 'Red' },
    m: {
      mk: 'Ажурен вез и броење на нишки; ракавни везови кај Мијаците',
      en: 'Openwork embroidery and thread counting; sleeve embroidery of the Mijaks',
    },
  },
  {
    r: { mk: 'Охридско Поле и Преспа', en: 'Ohrid plain and Prespa' },
    c: {
      mk: 'Бел вез („чикме“) на долниот раб, во ажурна техника',
      en: 'White embroidery (“čikme”) on the lower hem, in openwork technique',
    },
    m: { mk: 'Долна Преспа меѓу првите го напуштила богатиот вез', en: 'Lower Prespa was among the first to give up rich embroidery' },
  },
];

// Text of the page, section by section. The view (views/zanaeti.js) lays it out.
export const VEZ_PAGE = {
  t: { mk: 'Македонскиот вез: јазикот на нашите предци', en: 'Macedonian Embroidery: The Language of Our Ancestors' },
  intro: {
    mk: 'Историја, бои, техники и шари на македонскиот народен вез, по етнографски краеви.',
    en: 'The history, colours, techniques and patterns of Macedonian folk embroidery, region by region.',
  },
  history: [
    {
      mk: 'Македонскиот вез го достигнал својот врв во 19 век. Неговите корени се словенски, а носи и влијанија од други епохи и култури, особено од византиската уметност.',
      en: 'Macedonian embroidery reached its peak in the 19th century. Its roots are Slavic, and it also carries influences from earlier eras and cultures, above all Byzantine art.',
    },
    {
      mk: 'Зачуваните везови во музеите најчесто се од крајот на 19 и почетокот на 20 век, кога везот, заедно со народните носии, постепено се менувал и напуштал. Највисокиот естетски израз го има украсот на кошулата од туникест тип, најважниот дел од народната носија.',
      en: 'The embroideries preserved in museums mostly date from the late 19th and early 20th century, when embroidery and the folk costumes were gradually changing and being abandoned. Its finest expression is the ornament of the tunic-type shirt, the most important garment of the folk costume.',
    },
  ],
  where: {
    mk: 'Везот се ставал само таму каде што се гледа, а не каде што го покриваат другите делови од носијата: на градите, околу јаката, на ракавите, на грбот, на страничните рабови и на долниот раб.',
    en: 'Embroidery was placed only where it could be seen, not where other parts of the costume covered it: the chest, the collar, the sleeves, the back, the side edges and the lower hem.',
  },
  materials: [
    {
      n: { mk: 'Црвено', en: 'Red' },
      d: { mk: 'Доминантна боја, со зелена, жолта и темносина.', en: 'The dominant colour, with green, yellow and dark blue.' },
    },
    {
      n: { mk: 'Волна', en: 'Wool' },
      d: {
        mk: 'Домашна волнена нишка, рачно предена и удвоена; домашна свила за свечени и свадбени носии.',
        en: 'Homemade wool thread, spun and doubled by hand; homemade silk for festive and wedding costumes.',
      },
    },
    {
      n: { mk: 'Броќ', en: 'Madder' },
      d: {
        mk: 'Црвените бои се добивале од броќ и кошенил, подоцна заменети со синтетички бои.',
        en: 'Red dyes came from madder and cochineal, later replaced by synthetic dyes.',
      },
    },
  ],
  techniques: {
    mk: 'Се везе со броење на нишките на платното, најчесто од опачината. Везот е најчесто повеќебоен; двобојниот е поретко застапен, а еднобојниот е одлика само на некои краеви. Одделни техники се ограничени на определени краеви.',
    en: 'Embroidery is worked by counting the threads of the cloth, usually from the reverse side. Most embroidery is polychrome; two-colour work is rarer, and single-colour work is found only in some regions. Some techniques are limited to particular areas.',
  },
  regNote: {
    mk: 'Регионалните податоци се според етнологот Наде Гелевска Брачиќ од НУ Завод и музеј Битола.',
    en: 'Regional data follow ethnologist Nade Gelevska Bračić of the NI Institute and Museum Bitola.',
  },
  costume: {
    mk: 'Главни носители на везот биле селските народни носии, кои останале во секојдневна употреба до првите децении на 20 век. Определени бодови, шари, комбинации на бои и места на везот станале препознатливи за определени заедници.',
    en: 'The rural folk costumes were the main bearers of embroidery and stayed in everyday use until the first decades of the 20th century. Certain stitches, motifs, colour combinations and placements of embroidery became linked to particular communities.',
  },
};
