// Народни носии / Folk costumes.
// Facts drawn from the sources listed in COST_SRC; images are freely licensed files on Wikimedia Commons.

export const COST_INTRO = {
  mk: 'Народната носија е традиционалната облека што главно жените ја предеа, ткаеја, кроеја и везеа дома, а денес ја познаваме преку примероци зачувани од XIX и првите децении на XX век, со посебни варијанти за секојдневие, празник и свадба. Таа се менува од предел до предел: западните носии имаат бели волнени облеки од клашна и богат геометриски вез, а источните потемни, пругасти ткаенини и поскромен украс. Основни бои се црвената, црната и белата, а дел од невестинските украси, како везените убруси и амајлиите, имале и заштитна улога.',
  en: 'The folk costume is traditional dress that women spun, wove, cut and embroidered at home for the most part, and we know it today through pieces preserved from the 19th and early 20th centuries, with separate versions for everyday wear, feast days and weddings. It changes from region to region: western costumes have white woollen garments of klašna and rich geometric embroidery, while eastern ones use darker, striped cloth and plainer decoration. The basic colours are red, black and white, and some bridal pieces, such as embroidered head cloths and amulets, were also believed to protect the wearer.',
};

export const COSTUMES = [
  {
    id: 'galichnik',
    region: { mk: 'Мијачки крај, Мала Река (Галичник)', en: 'Mijak region, Mala Reka (Galičnik)' },
    t: { mk: 'Галичка невестинска носија', en: 'Galičnik bridal costume' },
    p: {
      mk: 'Женската мијачка носија од Мала Река има долга бела туниковидна кошула, по полите украсена со бел ажурен вез чикмиња, а по ракавите со везот кинатица и густи црвени волнени рески. Невестинската кошула тнока има ракави извезени со филигрански украси и сребрени пари, па затоа се викаат и ковани рокави; над неа мажената жена носи бел клашеник со срмен вез и срмени гајтани. Носијата ја дополнуваат сокајот и кованата дарпна на главата, скутината кифчена и масивниот сребрен накит: пафти, игла и низалка. Во Галичник свадбите традиционално се правеле околу Петровден, често по неколку одеднаш, бидејќи мажите со месеци биле на печалба, а црвената боја го симболизирала бракот. Галичник, заедно со Лазарополе, е едно од двете најголеми и најстари мијачки села.',
      en: 'The Mijak woman’s costume of Mala Reka is built on a long white tunic-style shirt with white openwork embroidery (čikminja) along the hem, and sleeves worked in kinatica openwork and hung with thick red woollen fringes. The bridal shirt, the tnoka, has sleeves embroidered with filigree ornaments and silver coins, which is why they are also called kovani rokavi, “forged sleeves”; over it a married woman wore a white klašenik with silver-thread embroidery and braid. The sokaj and the coin-hung darpna on the head, the kifčena apron and massive silver jewellery, namely pafti buckles, a head pin and the nizalka, complete the costume. In Galičnik weddings were traditionally held around St Peter’s Day (Petrovden), often several at once, because the men spent months away working, and red symbolised marriage. Galičnik, together with Lazaropole, is one of the two largest and oldest Mijak villages.',
    },
    img: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/Zena_vo_galicka_nosija.jpg',
      by: 'Manaki brothers, 1916 (State Archives, Bitola)',
      lic: 'Public domain',
      u: 'https://commons.wikimedia.org/wiki/File:Zena_vo_galicka_nosija.jpg',
    },
  },
  {
    id: 'mijak-men',
    region: { mk: 'Мала Река и западна Македонија', en: 'Mala Reka and western Macedonia' },
    t: { mk: 'Мијачка машка носија', en: 'Mijak men’s costume' },
    p: {
      mk: 'Машката носија од Мала Река спаѓа во западните носии: речиси целата е од дебела валана бела клашна, украсена со црни гајтани. Клашнените бечви имаат редови црни гајтани, а зетовските, за младоженецот, дури седум реда; половината се опашува со темноцрвен, четворно ткаен волнен појас со бели пруги, а на главата се носи плитко црно кече. Врз сите облеки се облекува бела долама до колена, тесна горе и многу набрана долу, украсена со црни гајтани и бикме, а младоженецот носел зелена зетовска долама со зелени гајтани. Вакви или слични носии се носеле и околу Дебар и на југ сè до Охридско и Струшко Поле, Порече, Кичевија, Железник и Дебрца.',
      en: 'The men’s costume of Mala Reka belongs to the western type: almost all of it is thick, fulled white klašna decorated with black braid (gajtan). The woollen breeches (bečvi) carry rows of black braid, and the groom’s pair as many as seven rows; the waist is wrapped in a dark red, four-shaft woven woollen sash with white stripes, and a flat black felt cap (keče) is worn on the head. Over everything goes a white knee-length dolama, narrow at the top and heavily gathered below, trimmed with black braid, while the groom wore a “green groom’s dolama” trimmed with green braid. The same or similar costumes were worn around Debar and south as far as the Ohrid and Struga plains, Poreče, Kičevija, Železnik and Debrca.',
    },
    img: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/The_groom%2C_the_best_man_%22_dever%22_and_grooms_friend_take_rakija%2C_traditional_Macedonian_drink_and_on_the_way_to_invite_the_Godfather.jpg/960px-The_groom%2C_the_best_man_%22_dever%22_and_grooms_friend_take_rakija%2C_traditional_Macedonian_drink_and_on_the_way_to_invite_the_Godfather.jpg',
      by: 'Biljana Jurukovski',
      lic: 'CC BY-SA 4.0',
      u: 'https://commons.wikimedia.org/wiki/File:The_groom,_the_best_man_%22_dever%22_and_grooms_friend_take_rakija,_traditional_Macedonian_drink_and_on_the_way_to_invite_the_Godfather.jpg',
    },
  },
  {
    id: 'smilevo',
    region: { mk: 'Смилево, Демирхисарско', en: 'Smilevo, Demir Hisar region' },
    t: { mk: 'Смилевска носија', en: 'Smilevo costume' },
    p: {
      mk: 'Смилево е мијачко село во брсјачкиот крај, па Музејот во Битола го нарекува „мијачка оаза“. Според музејот, смилевската носија спаѓа во мијачко-дебарската група. Носиите од Смилево во збирката на музејот се од крајот на XIX и почетокот на XX век, женски и машки, меѓу нив свадбена (невестинска) носија и носија за постара жена.',
      en: 'Smilevo is a Mijak village within the Brsjak area, which is why the Bitola Museum calls it a “Mijak oasis”. According to the museum, the Smilevo costume belongs to the Mijak-Debar group. The museum’s Smilevo costumes date from the late 19th and early 20th century, both women’s and men’s, among them a wedding (bridal) costume and a costume for an older woman.',
    },
    img: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Nosija_od_Smilevo%2C_1905.jpg',
      by: 'Manaki brothers, 1905',
      lic: 'Public domain',
      u: 'https://commons.wikimedia.org/wiki/File:Nosija_od_Smilevo,_1905.jpg',
    },
  },
  {
    id: 'skopska-crna-gora',
    region: { mk: 'Скопска Црна Гора', en: 'Skopska Crna Gora' },
    t: { mk: 'Скопскоцрногорска носија', en: 'Skopska Crna Gora costume' },
    p: {
      mk: 'Носијата од единаесетте планински села на Скопска Црна Гора се препознава по изразитиот црно-бел контраст: облеките се од бели природни материјали, а украсот е црн. Женската кошула е богато извезена по целата должина на ракавите, на градите и по скутовите, со црна волна во релјефна орнаментика, а над неа девојките носат бел з’бан, а мажените жени долама од бела клашна. Посебна одлика е забрадувањето со долгите домашно ткаени крпи пребрадник и прекривач, различно за девојки и за мажени жени. Една од невестинските скутини, срмената утајка, е целата извезена со сребрена и златна срма со релјефни кружни мотиви „колца“. Црниот релјефен вез е заедничка одлика на невестинските кошули од целата Скопска котлина.',
      en: 'The costume of the eleven mountain villages of Skopska Crna Gora is recognisable by its strong black-and-white contrast: the garments are made of white natural materials and the decoration is black. The woman’s shirt is richly embroidered along the full length of the sleeves, across the chest and around the hem in raised black wool patterns, and over it girls wear a white z’ban and married women a dolama of white klašna. A special feature is the head covering of two long homespun cloths, the prebradnik and prekrivač, arranged differently for girls and for married women. One of the bridal aprons, the srmena utajka, is embroidered all over in silver and gold thread with raised circle motifs called kolca. Black raised embroidery is shared by the bridal shirts of the whole Skopje valley.',
    },
    img: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/5/55/Skopska_Crna_Gora%2C_traditional_costume.jpg',
      by: 'Marijaaaa123',
      lic: 'CC BY-SA 4.0',
      u: 'https://commons.wikimedia.org/wiki/File:Skopska_Crna_Gora,_traditional_costume.jpg',
    },
  },
  {
    id: 'kumanovo',
    region: { mk: 'Кумановско (Жеглигово)', en: 'Kumanovo region (Žegligovo)' },
    t: { mk: 'Кумановска женска носија', en: 'Kumanovo woman’s costume' },
    p: {
      mk: 'Женската носија од Жеглигово, околината на Куманово, има бела туниковидна кошула наречена голема шареница, извезена во гобленска техника со геометриски форми во црвено-црни тонови; везот што се спушта до крајот на ракавите се вика доврњаци. Лете се носи бела платнена саја, а зиме клашнена ќурдија, со алов појас кемерче и скутина (крпа) со мотиви „кола“. Знак на невестинството е челенката, украс прикачен на предниот дел од плиткиот фес, единствен ваков украс во Македонија. Невестата на градите носела и клашнена залога со метални пари и триаголни амајлии, кои имале заштитна, магиска улога.',
      en: 'The woman’s costume of Žegligovo, the countryside around Kumanovo, has a white tunic-style shirt called the golema šarenica, embroidered in a dense tapestry-like stitch with geometric shapes in red and black; the embroidery running down to the ends of the sleeves is called dovrnjaci. In summer a white linen saja is worn over it and in winter a woollen ḱurdija, with a red sash (kemerče) and an apron (krpa) bearing circle motifs (kola). The mark of a bride is the čelenka, an ornament fixed to the front of a shallow fez, the only one of its kind in Macedonia. A bride also wore a woollen zaloga on her chest, set with metal coins and triangular amulets believed to give magical protection.',
    },
    img: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Traditional_folk_costume_from_the_Kumanovo_region_-_Macedonian_national_costume.jpg/960px-Traditional_folk_costume_from_the_Kumanovo_region_-_Macedonian_national_costume.jpg',
      by: 'Orce Wiki',
      lic: 'CC BY-SA 4.0',
      u: 'https://commons.wikimedia.org/wiki/File:Traditional_folk_costume_from_the_Kumanovo_region_-_Macedonian_national_costume.jpg',
    },
  },
  {
    id: 'ovche-pole',
    region: { mk: 'Овче Поле', en: 'Ovče Pole' },
    t: { mk: 'Овчеполска носија', en: 'Ovče Pole costume' },
    p: {
      mk: 'Овчеполската носија се носела во централна Македонија, во делови од околината на Скопје, Велес, Свети Николе, Штип, Пробиштип, Кратово и Кочани. Женските кошули се од бело домашно платно со разнобојни пруги кенари, а ракавите се украсени со шарени плетени тантели оји и сорки; во невестинскиот период жената можела да носи и до седум пара ракави. Над кошулата се носи ѕвонест елек од пругастата ткаенина алаџа, околу половината тесно појасче ѕуница и скутина со вткаени пругасти и ситни геометриски шарки. Главата се покрива со свилена марама каврак, а врз неа платнена крпа бошча, украсена со ромбови за младите невести.',
      en: 'The Ovče Pole costume was worn in central Macedonia, in parts of the districts of Skopje, Veles, Sveti Nikole, Štip, Probištip, Kratovo and Kočani. Women’s shirts are of white homespun cloth with multicoloured stripes called kenari, and the sleeves are trimmed with bright hand-knitted lace (oji and sorki); as a young bride a woman might wear as many as seven pairs of sleeves. Over the shirt goes a bell-shaped vest (elek) of the striped cloth alaǵa, with a narrow belt (dzunica) at the waist and an apron woven with stripes and small geometric patterns. The head is covered with a silk scarf (kavrak) and over it a linen cloth (bošča), decorated with lozenges for young brides.',
    },
    img: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Women_from_Ov%C4%8De_Pole_in_national_costumes.jpg',
      by: 'Unknown photographer (Ilinden illustrated magazine, 1936)',
      lic: 'Public domain',
      u: 'https://commons.wikimedia.org/wiki/File:Women_from_Ov%C4%8De_Pole_in_national_costumes.jpg',
    },
  },
  {
    id: 'kichevo-poreche',
    region: { mk: 'Кичевија и Порече', en: 'Kičevija and Poreče' },
    t: { mk: 'Кичевска и поречка женска носија', en: 'Kičevo and Poreče woman’s costume' },
    p: {
      mk: 'Во овој преоден предел најкарактеристични се везените ракави на женските кошули, кои се делат на два типа: врстени и полски ракави. Во Порече врз долгата туниковидна кошула, густо извезена во светлоцрвена и жолта боја, се носи кус безракавен клашеник од бела клашна, обилно украсен со срмени гајтани и насечки од црвена чоја, со долг црн плетен појас и скутник со прави шарки. Посебна невестинска покривка е богато извезениот поречки убрус со поткитки од морски школки и рески, кој до крајот на XIX век имал и заштитна, апотропејска улога. Во Кичевија невестата се опашувала со ален скутник и колан со пафти, а главата ја покривала со тулбен и црна кичевска шамија.',
      en: 'In this transitional region the most typical feature is the embroidered sleeves of women’s shirts, which come in two kinds: vrsteni and polski sleeves. In Poreče a short sleeveless klašenik of white klašna, lavishly trimmed with silver braid and cut-outs of red broadcloth, is worn over a long tunic-style shirt densely embroidered in bright red and yellow, together with a long black knitted sash and an apron with straight stripes. A special bridal head covering is the richly embroidered Poreče ubrus, hung with seashells and fringes, which until the end of the 19th century was also believed to ward off evil. In Kičevija a bride wore a red apron (alen skutnik) and a belt with pafti buckles, and covered her head with a tulben and a black Kičevo scarf.',
    },
    img: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Burgas-Ethnographic-museum-shirt-bodice-apron-Kichevsko.jpg/960px-Burgas-Ethnographic-museum-shirt-bodice-apron-Kichevsko.jpg',
      by: 'Vassia Atanassova (Spiritia)',
      lic: 'CC BY-SA 3.0',
      u: 'https://commons.wikimedia.org/wiki/File:Burgas-Ethnographic-museum-shirt-bodice-apron-Kichevsko.jpg',
    },
  },
  {
    id: 'prilep-bitola',
    region: { mk: 'Прилепско-битолско Поле', en: 'Prilep–Bitola plain (Pelagonija)' },
    t: { mk: 'Носија од Прилепско-битолско Поле', en: 'Prilep–Bitola plain costume' },
    p: {
      mk: 'Носијата од Прилепско-битолско Поле до крајот на XIX век била единствена целина и важела за една од најдекоративните, но и најтешките женски носии во Македонија. Долгата туниковидна кошула е густо извезена во гобленска техника, со мотиви во кои доминира црвената боја во сите нијанси; над неа лете се носи платнена саја, а зиме бел волнен клашеник, украсени со вез, срма и монистра. Невестата носела масивна ткаена скутина чултар поткитена со рески, коцле од црни волнени рески вплетено во косата, везен сокај и долг обрус на главата. Накитот е масивен и многуброен: колан со две рала пафти, гердан и низи пари наречени скопци.',
      en: 'Until the end of the 19th century the costume of the Prilep–Bitola plain was a single whole, and it was considered one of the most decorative, and also the heaviest, women’s costumes in Macedonia. The long tunic-style shirt is densely embroidered in a tapestry-like stitch, with red in every shade dominating the motifs; over it a linen saja is worn in summer and a white woollen klašenik in winter, both decorated with embroidery, silver thread and beads. A bride wore the massive woven čultar apron hung with fringes, a kocle of black woollen fringes plaited into her hair, an embroidered sokaj and a long obrus on her head. The jewellery is heavy and plentiful: a belt with two pairs of pafti buckles, a necklace and strings of coins called skopci.',
    },
    img: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Skutina_Cultar_-_Prilepsko_-_Bitolsko_Pole%2C_Macedonia.jpg/960px-Skutina_Cultar_-_Prilepsko_-_Bitolsko_Pole%2C_Macedonia.jpg',
      by: 'Orce Wiki',
      lic: 'CC BY-SA 4.0',
      u: 'https://commons.wikimedia.org/wiki/File:Skutina_Cultar_-_Prilepsko_-_Bitolsko_Pole,_Macedonia.jpg',
    },
  },
  {
    id: 'mariovo',
    region: { mk: 'Мариово', en: 'Mariovo' },
    t: { mk: 'Мариовска женска носија', en: 'Mariovo woman’s costume' },
    p: {
      mk: 'Мариовската женска носија, од триесетината села на планинскиот сточарски крај Мариово, се вбројува во најубавите, но и најтешките носии во Македонија: невестинската тежела над 50 оки, околу 63 килограми. Врз белата кошула, густо извезена во техниките писано, лозено и грабено, се носи сагија (саја) од бело платно или клашна, украсена со вез и поткитена со рески. Околу половината се опашува долг црн плетен појас и ткаена скутина (прегач, вута) со ситни мотиви и густи волнени рески. Девојките носат бел тулбен, а мажените жени врз него обрус од бело платно со извезени и ткаени мотиви и густи рески на двата краја. Црвената боја е најизразена токму во носиите од Мариово и Прилепско. Невестинската носија била тешка за носење, но за младата невеста била гордост, затоа што покажувала колку е вешта.',
      en: 'The woman’s costume of Mariovo, from the thirty or so villages of this mountain herding district, is counted among the most beautiful and also the heaviest costumes in Macedonia: the bridal version weighed over 50 oka, about 63 kilograms. Over a white shirt densely embroidered in the pisano, lozeno and grabeno techniques goes a sagija (saja) of white linen or klašna, embroidered and hung with fringes. The waist is wrapped in a long black knitted sash and a woven apron (pregač, vuta) with small motifs and thick woollen fringes. Girls wear a white tulben, and married women add over it an obrus of white linen with embroidered and woven motifs and thick fringes at both ends. Red is at its strongest in the costumes of Mariovo and the Prilep region. The bridal costume was heavy to wear, but it was a young bride’s pride, because it showed how skilled she was.',
    },
    img: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Mariovska_nosija_-_BT_Muzej.JPG/960px-Mariovska_nosija_-_BT_Muzej.JPG',
      by: 'Rašo',
      lic: 'CC BY-SA 3.0',
      u: 'https://commons.wikimedia.org/wiki/File:Mariovska_nosija_-_BT_Muzej.JPG',
    },
  },
  {
    id: 'prespa',
    region: { mk: 'Преспа', en: 'Prespa' },
    t: { mk: 'Преспанска женска носија', en: 'Prespa woman’s costume' },
    p: {
      mk: 'Во Горна Преспа женската кошула е од тенко платно, со стилизирани растителни мотиви извезени на ракавите со разнобојни волнени или свилени конци. Врз неа се облекува џупа од пругасто-шарен материјал и шегун од бела клашна со куси ракави, украсен со волнени поткити и гајтани, а под половината се опашува скутината предсемник и многупати обвиен долг црн плетен појас. Одлика на невестинството е горната облека џубе од црна чоја со раскошни украси од срма. Во Долна Преспа старата светлоцрвена носија по Илинденското востание од 1903 година отстапила место на облеки во црна боја, како знак на жалост, што брзо се проширило и во Прилепско и Битолско Поле.',
      en: 'In Upper Prespa the woman’s shirt is of fine linen, with stylised plant motifs embroidered on the sleeves in multicoloured wool or silk. Over it go a džupa of striped cloth and a šegun of white klašna with short sleeves, trimmed with woollen tassels and braid, while the predsemnik apron is tied below the waist under a long black knitted sash wound many times around. The mark of a bride is the džube, an outer garment of black broadcloth lavishly decorated with silver thread. In Lower Prespa, after the Ilinden Uprising of 1903, the old bright red costume gave way to garments in black as a sign of mourning, a change that soon spread to the Prilep and Bitola plains.',
    },
    img: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Prespanska_nosija.JPG/960px-Prespanska_nosija.JPG',
      by: 'PetarM (Serbian Wikipedia)',
      lic: 'CC BY-SA 3.0',
      u: 'https://commons.wikimedia.org/wiki/File:Prespanska_nosija.JPG',
    },
  },
];

// Typology after Ǵ. Zdravev: two types, each divided into varieties. ids point into COSTUMES;
// a variety with no costume on the page yet is not shown.
export const COST_TYPES = [
  {
    type: { mk: 'Западномакедонски тип', en: 'Western Macedonian type' },
    groups: [
      {
        g: { mk: 'Горновардарска варијанта', en: 'Upper Vardar variety' },
        note: {
          mk: 'Скопска Блатија и Горен Полог се преодни варијанти. Во Славиште, западниот дел спаѓа во оваа варијанта.',
          en: 'Skopska Blatija and Upper Polog are transitional variants. In Slavište, the western part belongs to this variety.',
        },
        ids: ['skopska-crna-gora', 'kumanovo'],
      },
      {
        g: { mk: 'Дебарско-мијачка варијанта', en: 'Debar-Mijak variety' },
        note: {
          mk: 'Мијаците се етнографска група Македонци од Долна Река, по течението на Радика. Нивното наследство се чува и надвор од Река.',
          en: 'The Mijaks are an ethnographic group of Macedonians from Lower Reka, along the Radika river. Their heritage also lives on outside Reka.',
        },
        ids: ['galichnik', 'mijak-men', 'smilevo'],
      },
      {
        g: { mk: 'Брсјачка варијанта', en: 'Brsjak variety' },
        note: {
          mk: 'Во збирката на Музејот во Битола, носиите од брсјачката етнографска целина се поделени по етнопредели: Горни (Потпелистерски) села, Битолско Поле, Цапарско Поле, Мариово, Моштенски села и Демир Хисар – Железнец.',
          en: 'In the Bitola Museum collection, costumes of the Brsjak ethnographic area are divided by sub-regions: the Upper (Pelister) villages, Bitola Plain, Čapari Plain, Mariovo, the Moštenica villages and Demir Hisar – Železenec.',
        },
        ids: ['kichevo-poreche', 'prilep-bitola', 'mariovo', 'prespa'],
      },
    ],
  },
  {
    type: { mk: 'Источномакедонски тип', en: 'Eastern Macedonian type' },
    groups: [
      { g: { mk: 'Средновардарска варијанта', en: 'Middle Vardar variety' }, ids: ['ovche-pole'] },
      {
        g: { mk: 'Шопско-македонска варијанта', en: 'Shop-Macedonian variety' },
        note: {
          mk: 'Источниот дел на Славиште спаѓа во оваа варијанта.',
          en: 'The eastern part of Slavište belongs to this variety.',
        },
        ids: [],
      },
    ],
  },
];

export const COST_GLOSS = [
  {
    w: { mk: 'кошула', en: 'košula' },
    d: {
      mk: 'Долга туниковидна кошула од домашно ткаено бело платно (коноп, лен, памук), основа на секоја носија; женската е долга до глуждовите, машката до колената.',
      en: 'A long tunic-style shirt of white homespun hemp, linen or cotton, the base of every costume; the woman’s reaches the ankles, the man’s the knees.',
    },
  },
  {
    w: { mk: 'клашеник', en: 'klašenik' },
    d: {
      mk: 'Женска горна облека од клашна, домашна четворно ткаена волнена ткаенина, најчесто бела; должината варира од предел до предел, од колковите до колената.',
      en: 'A woman’s outer garment of klašna, a homespun four-shaft woollen cloth, usually white; its length varies by region from hip to knee.',
    },
  },
  {
    w: { mk: 'скутина', en: 'skutina' },
    d: {
      mk: 'Правоаголна ткаена престилка со геометриски шарки, задолжителен дел од женската носија; локално се вика и опрегач, чултар, утајка, прегач или вута.',
      en: 'A rectangular woven apron with geometric patterns, an essential part of the woman’s costume; local names include opregač, čultar, utajka, pregač and vuta.',
    },
  },
  {
    w: { mk: 'сокај', en: 'sokaj' },
    d: {
      mk: 'Невестинска покривка за глава со многу старо потекло, богато извезена и поткитена со рески, монистра, школки или метални украси.',
      en: 'A bridal head covering of very old origin, richly embroidered and hung with fringes, beads, shells or metal ornaments.',
    },
  },
  {
    w: { mk: 'гајтан', en: 'gajtan' },
    d: {
      mk: 'Плетена волнена или срмена врвца што се аплицира како украс; црните гајтани на белата клашна се белег на западните носии.',
      en: 'A braided cord of wool or silver thread sewn on as decoration; black braid on white klašna is a hallmark of western costumes.',
    },
  },
  {
    w: { mk: 'пафти', en: 'pafti' },
    d: {
      mk: 'Најкарактеристичниот женски накит: големи метални токи на појасот, претежно тркалезни, испупчени или листовидни.',
      en: 'The most characteristic women’s jewellery: large metal belt buckles, mostly round, domed or leaf-shaped.',
    },
  },
];

export const COST_SRC = [
  ['https://mk.wikipedia.org/wiki/Македонски_народни_носии', 'Википедија: Македонски народни носии (по Ѓ. Здравев, Македонски народни носии I, 1996)'],
  ['https://mk.wikipedia.org/wiki/Носии_од_Мала_и_Долна_Река', 'Википедија: Носии од Мала и Долна Река'],
  ['https://mk.wikipedia.org/wiki/Мијачко-дебарска_носија', 'Википедија: Мијачко-дебарска носија'],
  ['https://mk.wikipedia.org/wiki/Носии_од_Скопска_Котлина', 'Википедија: Носии од Скопска Котлина'],
  ['https://mk.wikipedia.org/wiki/Носии_од_Кумановско', 'Википедија: Носии од Кумановско'],
  ['https://mk.wikipedia.org/wiki/Носии_од_Овче_Поле', 'Википедија: Носии од Овче Поле'],
  ['https://mk.wikipedia.org/wiki/Народни_носии_од_Кичевија,_Порече_и_Железник', 'Википедија: Народни носии од Кичевија, Порече и Железник'],
  ['https://mk.wikipedia.org/wiki/Носија_од_Прилепско-Битолско_Поле', 'Википедија: Носија од Прилепско-Битолско Поле'],
  ['https://mk.wikipedia.org/wiki/Народни_носии_од_Мариово', 'Википедија: Народни носии од Мариово'],
  ['https://mk.wikipedia.org/wiki/Народни_носии_од_Преспа', 'Википедија: Народни носии од Преспа'],
  ['https://artsandculture.google.com/asset/bride-s-costume-from-gali%C4%8Dnik/WgHc1Iy4G2ed-g', 'British Museum: Bride’s costume from Galičnik (Google Arts & Culture)'],
  ['https://en.wikipedia.org/wiki/Macedonian_national_costume', 'Wikipedia: Macedonian national costume'],
  ['https://journals.ukim.mk/index.php/eaz/article/view/4203', 'Здравев: Типологија и класификација на македонските народни носии (УКИМ)'],
  ['https://muzejbitola.mk/en/ethnology-department', 'Музеј Битола: Етнолошки оддел'],
  ['https://muzejbitola.mk/en/memorial-museum-in-smilevo-village', 'Музеј Битола: Смилево'],
  ['https://en.wikipedia.org/wiki/Gali%C4%8Dnik', 'Wikipedia: Galičnik'],
  ['https://www.sbs.com.au/language/macedonian/en/podcast-episode/macedonian-folk-costumes-prilep/u3oft0tci', 'SBS Македонски: Мариово и Прилеп'],
  ['https://www.ceeol.com/search/article-detail?id=253012', 'Крстева: Невестинските кошули во скопската котлина'],
];
