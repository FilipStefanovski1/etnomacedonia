// Обичаи низ годината / Customs through the year.
// Fixed dates are the Julian church dates kept by the Macedonian Orthodox Church, given in the civil (Gregorian) calendar.
// Movable feasts: `movable` gives the offset in days from Easter Sunday.

export const CUSTOMS_INTRO = {
  mk: 'Црковните празници и народните обичаи ја обележуваат годината на македонското семејство, од Бадник до Никољден. Еве ги најпознатите, по ред како што доаѓаат во годината.',
  en: 'Church feasts and folk customs mark out the Macedonian family year, from Badnik to Nikoljden. Here are the best known, in the order they come around.',
};

export const CUSTOMS = [
  {
    id: 'badnik',
    when: { mk: '6 јануари', en: '6 January' },
    movable: null,
    t: { mk: 'Бадник', en: 'Badnik (Christmas Eve)' },
    p: {
      mk: 'Со Бадник завршуваат Божиќните пости, па вечерата што семејството ја јаде заедно е посна. Куќата се кити со дабови гранки со лисја, како желба за долг и здрав живот. Главниот дел од вечерата е кршењето на погачата на парче за секој член на семејството, едно за куќата и едно за Исус Христос. Во погачата има паричка, а тој што ќе ја најде се смета за среќен цела година.',
      en: 'Badnik ends the Christmas fast, so the family dinner that evening has no meat or dairy. The house is decorated with leafy oak branches, a wish for a long and healthy life. The heart of the dinner is breaking the Christmas bread into a piece for each family member, one for the house and one for Jesus Christ. A coin is baked inside, and whoever finds it is said to have luck all year.',
    },
    img: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Christmas_Eve_%28Badnik%29_Dinner_Table_Macedonian.jpg/1280px-Christmas_Eve_%28Badnik%29_Dinner_Table_Macedonian.jpg',
      by: 'Crnorizec',
      lic: 'Public domain',
      u: 'https://commons.wikimedia.org/wiki/File:Christmas_Eve_(Badnik)_Dinner_Table_Macedonian.jpg',
    },
  },
  {
    id: 'bozik',
    when: { mk: '7 јануари', en: '7 January' },
    movable: null,
    t: { mk: 'Божиќ', en: 'Božik (Christmas)' },
    p: {
      mk: 'Македонската православна црква го слави Божиќ на 7 јануари, бидејќи се води по јулијанскиот календар. По посната вечер на Бадник, на Божиќ семејството се собира на празничен ручек.',
      en: 'The Macedonian Orthodox Church keeps Christmas on 7 January because it follows the Julian calendar. After the fasting dinner on Badnik, the family gathers on Christmas Day for a festive lunch.',
    },
    img: null,
  },
  {
    id: 'vasilica',
    when: { mk: '14 јануари (вечерта на 13 јануари)', en: '14 January (the evening of 13 January)' },
    movable: null,
    t: { mk: 'Василица', en: 'Vasilica (Old New Year)' },
    p: {
      mk: 'Василица е Нова година по стариот календар и го носи името на Св. Василиј. Доцна вечерта на 13 јануари луѓето се собираат во маалото околу голем оган, јадат, пијат и пеат македонски песни, а семејствата дома месат пита со паричка за среќа. Во Вевчани на 13 и 14 јануари се одржува Вевчанскиот карневал, каде маскираните василичари со маски на невеста, младоженец и ѓаволи одат низ селото и исмеваат политички настани. И Македонците во Австралија ја празнуваат Василица, а многумина одат на богослужба во македонските православни цркви.',
      en: 'Vasilica is New Year by the old calendar and takes its name from St Basil. Late on the evening of 13 January people gather in their neighbourhood around a big bonfire to eat, drink and sing Macedonian songs, and families at home bake a pita with a coin inside for luck. In Vevčani the carnival runs on 13 and 14 January, when masked Vasilicari dressed as the bride, the groom and devils parade through the village and poke fun at politics. Macedonians in Australia mark Vasilica too, and many go to services at Macedonian Orthodox churches.',
    },
    img: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/%D0%9C%D0%B0%D1%81%D0%BA%D0%B8_%D0%BD%D0%B0_%D0%BA%D0%B0%D1%80%D0%BD%D0%B5%D0%B2%D0%B0%D0%BB%D0%BE%D1%82_%D0%B2%D0%BE_%D0%92%D0%B5%D0%B2%D1%87%D0%B0%D0%BD%D0%B8.jpg/1280px-%D0%9C%D0%B0%D1%81%D0%BA%D0%B8_%D0%BD%D0%B0_%D0%BA%D0%B0%D1%80%D0%BD%D0%B5%D0%B2%D0%B0%D0%BB%D0%BE%D1%82_%D0%B2%D0%BE_%D0%92%D0%B5%D0%B2%D1%87%D0%B0%D0%BD%D0%B8.jpg',
      by: 'MariceskiIvanco',
      lic: 'CC BY-SA 4.0',
      u: 'https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B0%D1%81%D0%BA%D0%B8_%D0%BD%D0%B0_%D0%BA%D0%B0%D1%80%D0%BD%D0%B5%D0%B2%D0%B0%D0%BB%D0%BE%D1%82_%D0%B2%D0%BE_%D0%92%D0%B5%D0%B2%D1%87%D0%B0%D0%BD%D0%B8.jpg',
    },
  },
  {
    id: 'vodici',
    when: { mk: '19 јануари', en: '19 January' },
    movable: null,
    t: { mk: 'Водици', en: 'Vodici (Epiphany)' },
    p: {
      mk: 'Вечерта пред празникот, на 18 јануари, е Водокрст: строг пост, кога свештеникот ја осветува водата, а со неа потоа се попрскуваат куќите и шталите. На Водици свештеникот фрла крст во река, езеро или базен, а мажите скокаат во студената вода да го фатат. Се верува дека тој што ќе го извади крстот ќе има среќа цела година. Ден порано се подготвува пача (пивтии), која се служи по празникот со топла ракија.',
      en: 'The eve of the feast, 18 January, is Vodokrst: a strict fast day when the priest blesses the water, which is then sprinkled around houses and barns. On Vodici the priest throws a cross into a river, lake or pool, and men jump into the cold water to catch it. Whoever brings the cross out is believed to be lucky for the whole year. Pacha (pivtii), a set dish of pork and beef, is made the day before and served after the feast with warm rakija.',
    },
    img: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Vodici_2013_--_Struga_6.jpg/1280px-Vodici_2013_--_Struga_6.jpg',
      by: 'ZLatko Menkinoski',
      lic: 'CC BY-SA 3.0',
      u: 'https://commons.wikimedia.org/wiki/File:Vodici_2013_--_Struga_6.jpg',
    },
  },
  {
    id: 'procka',
    when: { mk: 'Седум недели пред Велигден', en: 'Seven weeks before Easter' },
    movable: { from: 'easter', days: -49 },
    t: { mk: 'Прочка', en: 'Pročka (Forgiveness Sunday)' },
    p: {
      mk: 'На Прочка помладите бараат прошка од постарите, а постарите им простуваат. Денот завршува со голем семеен ручек, бидејќи потоа почнува Великиот пост. Навечер на конец се врзува варено јајце и се врти пред децата, а тие се обидуваат да го фатат со уста. Маскирањето е дел од празникот, а Струмичкиот карневал е еден од најпознатите.',
      en: 'On Pročka younger people ask their elders for forgiveness, and the elders give it. The day ends with a big family lunch, because Great Lent starts next. In the evening a boiled egg is tied to a string and swung in front of the children, who try to catch it with their mouths. Dressing up in masks is part of the day, and the Strumica carnival is one of the best known.',
    },
    img: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/e/e6/Skopski_deca_za_Pro%C4%8Dka.jpg',
      by: 'Unknown author (Skopje, 1928)',
      lic: 'Public domain',
      u: 'https://commons.wikimedia.org/wiki/File:Skopski_deca_za_Pro%C4%8Dka.jpg',
    },
  },
  {
    id: 'todorica',
    when: { mk: 'Првата сабота од Великиот пост', en: 'First Saturday of Great Lent' },
    movable: { from: 'easter', days: -43 },
    t: { mk: 'Тодорица', en: 'Todorica (St Theodore’s Saturday)' },
    p: {
      mk: 'Тодорица е првата сабота по Прочка. Варено жито и пченка се носат во црква да се осветат, а потоа секој јаде малку за здравје на луѓето и добитокот. Во многу краеви се носи и украсен тодорички леб со свеќа во средината, а свеќата се чува цела година. Во Конопница, кај Крива Паланка, невестите омажени меѓу двете Тодорици одат во црква со свекрвите, облечени во народна носија.',
      en: 'Todorica is the first Saturday after Pročka. Boiled wheat and corn are taken to church to be blessed, then everyone eats a little for the health of the family and the animals. In many areas families also bring a decorated Todorica bread with a candle in the middle, and the candle is kept for the year. In Konopnica, near Kriva Palanka, brides married since the last Todorica go to church with their mothers-in-law in folk costume.',
    },
    img: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/%D0%9D%D0%B5%D0%B2%D0%B5%D1%81%D1%82%D0%B8%D0%BD%D1%81%D0%BA%D0%BE_%D0%BF%D0%BE%D0%BA%D0%BB%D0%BE%D0%BD%D0%B5%D0%BD%D0%B8%D0%B5.jpg/1280px-%D0%9D%D0%B5%D0%B2%D0%B5%D1%81%D1%82%D0%B8%D0%BD%D1%81%D0%BA%D0%BE_%D0%BF%D0%BE%D0%BA%D0%BB%D0%BE%D0%BD%D0%B5%D0%BD%D0%B8%D0%B5.jpg',
      by: 'Wikartis',
      lic: 'CC BY-SA 3.0',
      u: 'https://commons.wikimedia.org/wiki/File:%D0%9D%D0%B5%D0%B2%D0%B5%D1%81%D1%82%D0%B8%D0%BD%D1%81%D0%BA%D0%BE_%D0%BF%D0%BE%D0%BA%D0%BB%D0%BE%D0%BD%D0%B5%D0%BD%D0%B8%D0%B5.jpg',
    },
  },
  {
    id: 'lazarica',
    when: { mk: 'Лазарова сабота, ден пред Цветници', en: 'Lazarus Saturday, the day before Palm Sunday' },
    movable: { from: 'easter', days: -8 },
    t: { mk: 'Лазарица', en: 'Lazarica (Lazarus Saturday)' },
    p: {
      mk: 'Од рано наутро групи девојки, лазарки, облечени во невестинска облека, одат низ селото или градот. Пред секоја куќа пеат лазарски песни, а секој добива песна според возраста и положбата во семејството. Песните се весели и посакуваат здравје и напредок, а девојките за возврат добиваат подароци, најчесто пари.',
      en: 'From early morning, groups of girls called lazarki, dressed as brides, go round the village or town. At each house they sing Lazarus songs, and each person gets a song suited to their age and place in the family. The songs are cheerful and wish people health and success, and the girls are given gifts in return, usually money.',
    },
    img: null,
  },
  {
    id: 'velikden',
    when: { mk: 'Велигден', en: 'Easter Sunday' },
    movable: { from: 'easter', days: 0 },
    t: { mk: 'Велигден', en: 'Velikden (Easter)' },
    p: {
      mk: 'На Велики четврток се бојадисуваат јајцата. Првото јајце е посветено на Бога, второто на домаќинот, а третото е за благослов и среќа. На Велика сабота навечер луѓето одат во црква, околу полноќ ја обиколуваат црквата, а потоа се кршат јајцата. Три дена луѓето се поздравуваат со „Христос воскресна!“ и одговараат „Навистина воскресна!“.',
      en: 'The eggs are dyed on Holy Thursday. The first egg is dedicated to God, the second to the head of the household and the third is for blessing and luck. On Holy Saturday evening people go to church, walk around it at midnight, and then crack their eggs. For three days people greet each other with "Hristos voskresna!" and answer "Navistina voskresna!" (Christ is risen! He is risen indeed!).',
    },
    img: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/%D0%92%D0%B5%D0%BB%D0%B8%D0%B3%D0%B4%D0%B5%D0%BD%D1%81%D0%BA%D0%B8_%D1%98%D0%B0%D1%98%D1%86%D0%B0_%D0%BE%D0%B4_%D0%9C%D0%B0%D0%BA%D0%B5%D0%B4%D0%BE%D0%BD%D0%B8%D1%98%D0%B0.jpg',
      by: 'Kiril Petreski',
      lic: 'CC BY-SA 4.0',
      u: 'https://commons.wikimedia.org/wiki/File:%D0%92%D0%B5%D0%BB%D0%B8%D0%B3%D0%B4%D0%B5%D0%BD%D1%81%D0%BA%D0%B8_%D1%98%D0%B0%D1%98%D1%86%D0%B0_%D0%BE%D0%B4_%D0%9C%D0%B0%D0%BA%D0%B5%D0%B4%D0%BE%D0%BD%D0%B8%D1%98%D0%B0.jpg',
    },
  },
  {
    id: 'gjurgjovden',
    when: { mk: '6 мај', en: '6 May' },
    movable: null,
    t: { mk: 'Ѓурѓовден', en: 'Gjurgjovden (St George’s Day)' },
    p: {
      mk: 'Ѓурѓовден го отвора летниот дел од годината, кој трае до Митровден. Во предвечерието девојките и жените берат билки и пеат, а се бојадисуваат и црвени јајца, па децата наутро се поздравуваат со „Црвено, бело, дебело“. На празникот децата и младите се лулаат на зелени дрвја со црвено јајце в рака, а луѓето се мерат на кантар обесен на гранка.',
      en: 'Gjurgjovden opens the summer half of the year, which lasts until Mitrovden. On the eve, girls and women gather herbs and sing, and red eggs are dyed, so children are woken next morning with the wish "crveno, belo, debelo" (rosy, fair and plump). On the day, children and young people swing from green trees holding a red egg, and people are weighed on scales hung from a branch.',
    },
    img: null,
  },
  {
    id: 'ilinden',
    when: { mk: '2 август', en: '2 August' },
    movable: null,
    t: { mk: 'Илинден', en: 'Ilinden (St Elijah’s Day)' },
    p: {
      mk: 'Илинден е црковниот празник на Св. Илија и голем државен празник. На тој ден во 1903 година започна Илинденското востание, чиј центар беше Крушево, а во 1944 година на истиот датум се одржа Првото заседание на АСНОМ во манастирот Прохор Пчињски. Централната прослава е на Мечкин Камен над Крушево, а луѓето одат во црква, на споменици и на излети. Пред празникот коњаници јаваат од Горно Лисиче до Крушево.',
      en: 'Ilinden is the church feast of St Elijah and a major national holiday. The Ilinden Uprising began on this day in 1903, with Kruševo at its centre, and on the same date in 1944 the First Session of ASNOM met at the Prohor Pčinjski monastery. The main commemoration is at Mečkin Kamen above Kruševo, and people go to church, visit monuments and head out on day trips. In the days before, horse riders travel from Gorno Lisiče near Skopje to Kruševo.',
    },
    img: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Makedonija140.jpg/1280px-Makedonija140.jpg',
      by: 'Merlotica (Slovenian Wikipedia)',
      lic: 'CC BY-SA 3.0',
      u: 'https://commons.wikimedia.org/wiki/File:Makedonija140.jpg',
    },
  },
  {
    id: 'golema-bogorodica',
    when: { mk: '28 август', en: '28 August' },
    movable: null,
    t: { mk: 'Голема Богородица', en: 'Golema Bogorodica (Dormition of the Mother of God)' },
    p: {
      mk: 'Голема Богородица по стариот календар паѓа на 15 август, што е 28 август по новиот. Пред празникот се пости 14 дена.',
      en: 'Golema Bogorodica falls on 15 August in the old calendar, which is 28 August in the civil calendar. It is preceded by a 14-day fast.',
    },
    img: null,
  },
  {
    id: 'mitrovden',
    when: { mk: '8 ноември', en: '8 November' },
    movable: null,
    t: { mk: 'Митровден', en: 'Mitrovden (St Demetrius’ Day)' },
    p: {
      mk: 'Митровден го означува почетокот на студениот дел од годината. Порано на тој ден се погодувале полјаците, овчарите и другите работници, кои служеле до Ѓурѓовден. Во црква се носат леб и вино да се осветат, а сите што се викаат Димитар, Димитрија, Диме или Митре имаат имен ден. Саботата пред Митровден е Задушница, кога семејствата ги посетуваат гробовите, палат свеќи, прелеваат вино и делат храна за душите на починатите.',
      en: 'Mitrovden marks the start of the cold half of the year. Farmhands, shepherds and other workers were traditionally hired on this day and served until Gjurgjovden. Bread and wine are taken to church to be blessed, and everyone called Dimitar, Dimitrija, Dime or Mitre has their name day. The Saturday before Mitrovden is Zadušnica, when families visit the graves, light candles, pour wine and share food for the souls of the departed.',
    },
    img: null,
  },
  {
    id: 'nikoljden',
    when: { mk: '19 декември', en: '19 December' },
    movable: null,
    t: { mk: 'Никољден', en: 'Nikoljden (St Nicholas’ Day)' },
    p: {
      mk: 'Никољден паѓа среде Божиќниот пост, па трпезата е посна. Семејствата на кои Св. Никола им е слава подготвуваат риба, сарма со ориз, грав и салати, а пријателите и роднините доаѓаат без покана. Во црква се носат варено жито, вино и леб да се осветат, а родителите на децата знаат да им подарат пари.',
      en: 'Nikoljden falls in the middle of the Christmas fast, so the table is a fasting one. Families whose patron saint is St Nicholas cook fish, cabbage rolls with rice, beans and salads, and friends and relatives drop in without an invitation. Boiled wheat, wine and bread are taken to church to be blessed, and parents may give the children coins.',
    },
    img: null,
  },
];

export const CUSTOMS_SRC = [
  ['https://mk.wikipedia.org/wiki/Бадник', 'Википедија: Бадник'],
  ['https://mia.mk/en/story/orthodox-christians-celebrate-christmas-eve-badnik', 'MIA: Christmas Eve, Badnik'],
  ['https://mk.wikipedia.org/wiki/Божиќ', 'Википедија: Божиќ'],
  ['https://mk.wikipedia.org/wiki/Василица_(празник)', 'Википедија: Василица'],
  ['https://mia.mk/en/story/vevchani-to-host-annual-carnival-on-january-1314', 'MIA: Vevčani carnival, 13–14 January'],
  ['https://en.wikipedia.org/wiki/Vevčani', 'Wikipedia: Vevčani'],
  ['https://mk.wikipedia.org/wiki/Водици', 'Википедија: Водици'],
  ['https://en.wikipedia.org/wiki/Epiphany_(holiday)', 'Wikipedia: Epiphany (Macedonia section)'],
  ['https://mk.wikipedia.org/wiki/Прочка', 'Википедија: Прочка'],
  ['https://mk.wikipedia.org/wiki/Тодорица', 'Википедија: Тодорица'],
  ['https://mk.wikipedia.org/wiki/Лазарица', 'Википедија: Лазарица'],
  ['https://mk.wikipedia.org/wiki/Велигден', 'Википедија: Велигден'],
  ['https://mk.wikipedia.org/wiki/Ѓурѓовден', 'Википедија: Ѓурѓовден'],
  ['https://mk.wikipedia.org/wiki/Илинден', 'Википедија: Илинден'],
  ['https://mk.wikipedia.org/wiki/Голема_Богородица', 'Википедија: Голема Богородица'],
  ['https://mk.wikipedia.org/wiki/Митровден', 'Википедија: Митровден'],
  ['https://mk.wikipedia.org/wiki/Задушница', 'Википедија: Задушница'],
  ['https://www.stnicholascenter.org/around-the-world/customs/macedonia', 'St Nicholas Center: Macedonia'],
  ['https://www.slobodenpecat.mk/en/posen-recept-za-sveti-nikola-pita-so-oriz-i-praz/', 'Слободен печат: Свети Никола, 19 декември'],
];
