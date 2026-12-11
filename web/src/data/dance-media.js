// Dance meters, reference videos and regional photos for the dances page.
// Researched December 2026. Every entry below is sourced; see DANCE_SRC.
// groups: beat groups in units of the meter's denominator
// (eighths for x/8 and x/4, sixteenths for x/16).
// Dances with no reliable source are deliberately omitted
// (komitsko, kasapsko, rusalii, dzamalari).

export const DANCE_METER = {
  // Western Macedonia
  teskoto: { meter: '2/4', groups: [2, 2], note: 'Opens with a slow, free (non-metric) section; the closing fast part is in 2/4.' },
  nevestinsko: { meter: '7/8', groups: [3, 2, 2] },
  camce: { meter: '12/16', groups: [3, 2, 2, 3, 2], note: 'Čamče from Peštani (Ohrid), a local form of Beranče. A different women\'s Čamče from Veles is given as 7/16.' },

  // South-western Macedonia
  berance: { meter: '12/8', groups: [3, 2, 2, 3, 2], note: 'Also written as 12/16 with the same grouping.' },
  'masko-oro': { meter: '7/8', groups: [3, 2, 2], note: 'Maškoto as danced around Voden (Edessa), Aegean Macedonia.' },

  // Southern Macedonia
  kavadarka: { meter: '6/8', groups: [3, 3], note: 'The first part is danced in free rhythm.' },
  'staro-tikvesko': { meter: '2/4', groups: [2, 2] },

  // Northern region
  crnogorka: { meter: '2/4', groups: [2, 2] },
  potrcano: { meter: '7/16', groups: [3, 2, 2] },
  'baba-gjurgja': { meter: '7/8', groups: [2, 2, 1, 2], note: 'Called an "inside-out seven" by Macedonian musicians.' },
  cucuk: { meter: '9/16', groups: [2, 2, 2, 3] },
  adana: { meter: '2/4', groups: [2, 2] },

  // Eastern Macedonia
  kopacka: { meter: '2/4', groups: [2, 2] },
  berovka: { meter: '2/4', groups: [2, 2] },
  malesevka: { meter: '4/4', groups: [2, 2, 2, 2] },
  ratevka: { meter: '7/16', groups: [3, 2, 2] },
};

export const DANCE_VIDEO = {
  teskoto: {
    url: 'https://www.youtube.com/watch?v=Yq0bx552VkA',
    title: '"Teškoto" vo izvedba na ansamblot "Tanec" - Novogodišen koncert 2019',
    by: 'NU Tanec',
  },
  nevestinsko: {
    url: 'https://www.youtube.com/watch?v=R2LKgHmrins',
    title: 'Nevestinsko oro - Novogodisen koncert na "Tanec" 2019',
    by: 'NU Tanec',
  },
  kopacka: {
    url: 'https://ich.unesco.org/en/RL/kopachkata-a-social-dance-from-the-village-of-dramche-pijanec-00995',
    title: 'Kopachkata, a social dance from the village of Dramche, Pijanec',
    by: 'UNESCO',
    yt: 'https://www.youtube.com/watch?v=gpFRHlESKbU',
  },
};

export const REGION_IMG = {
  west: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/%22Teskoto%22_oro-_Galichnik_wedding.jpg/960px-%22Teskoto%22_oro-_Galichnik_wedding.jpg',
    by: 'Biljana Jurukovski',
    lic: 'CC BY-SA 4.0',
    u: 'https://commons.wikimedia.org/wiki/File:%22Teskoto%22_oro-_Galichnik_wedding.jpg',
    alt: {
      mk: 'Тешкото на Галичката свадба',
      en: 'Teškoto danced at the Galičnik wedding',
    },
  },
  southwest: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/1/1e/%D0%9C%D0%B0%D0%BA%D0%B5%D0%B4%D0%BE%D0%BD%D1%81%D0%BA%D0%BE_%D0%BE%D1%80%D0%BE.jpg',
    by: 'MariceskiIvanco',
    lic: 'CC BY-SA 4.0',
    u: 'https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B0%D0%BA%D0%B5%D0%B4%D0%BE%D0%BD%D1%81%D0%BA%D0%BE_%D0%BE%D1%80%D0%BE.jpg',
    alt: {
      mk: 'Мажи и жени во народна носија играат оро на плоштадот во Охрид',
      en: 'Men and women in folk costume dancing an oro on the square in Ohrid',
    },
  },
  south: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/%D0%9C%D0%BB%D0%B0%D0%B4%D0%B8_%D0%B4%D0%BE%D1%98%D1%80%D0%B0%D0%BD%D1%87%D0%B0%D0%BD%D0%BA%D0%B8_%D0%B2%D0%BE_%D0%B4%D0%BE%D1%98%D1%80%D0%B0%D0%BD%D1%81%D0%BA%D0%B0_%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%BD%D0%B0_%D0%BD%D0%BE%D1%81%D0%B8%D1%98%D0%B0_%D0%BF%D1%80%D0%B8_%D0%BC%D0%B0%D0%BD%D0%B8%D1%84%D0%B5%D1%81%D1%82%D0%B0%D1%86%D0%B8%D1%98%D0%B0%D1%82%D0%B0_%2C%2C%D0%A1%D0%BC%D0%BE%D0%BA%D0%B2%D0%B8%D1%98%D0%B0%D0%B4%D0%B0%2C%2C_%D0%94%D0%BE%D1%98%D1%80%D0%B0%D0%BD_105_9346.jpg/960px-thumbnail.jpg',
    by: 'Alex Iva',
    lic: 'CC BY-SA 3.0',
    u: 'https://commons.wikimedia.org/wiki/File:%D0%9C%D0%BB%D0%B0%D0%B4%D0%B8_%D0%B4%D0%BE%D1%98%D1%80%D0%B0%D0%BD%D1%87%D0%B0%D0%BD%D0%BA%D0%B8_%D0%B2%D0%BE_%D0%B4%D0%BE%D1%98%D1%80%D0%B0%D0%BD%D1%81%D0%BA%D0%B0_%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%BD%D0%B0_%D0%BD%D0%BE%D1%81%D0%B8%D1%98%D0%B0_%D0%BF%D1%80%D0%B8_%D0%BC%D0%B0%D0%BD%D0%B8%D1%84%D0%B5%D1%81%D1%82%D0%B0%D1%86%D0%B8%D1%98%D0%B0%D1%82%D0%B0_,,%D0%A1%D0%BC%D0%BE%D0%BA%D0%B2%D0%B8%D1%98%D0%B0%D0%B4%D0%B0,,_%D0%94%D0%BE%D1%98%D1%80%D0%B0%D0%BD_105_9346.jpg',
    alt: {
      mk: 'Млади дојранчанки во дојранска народна носија на Смоквијада, Дојран',
      en: 'Young women in Dojran folk costume at the Smokvijada festival, Dojran',
    },
  },
  north: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/5/55/Skopska_Crna_Gora%2C_traditional_costume.jpg',
    by: 'Marijaaaa123',
    lic: 'CC BY-SA 4.0',
    u: 'https://commons.wikimedia.org/wiki/File:Skopska_Crna_Gora,_traditional_costume.jpg',
    alt: {
      mk: 'Народна носија од Скопска Црна Гора',
      en: 'Folk costume from Skopska Crna Gora, near Skopje',
    },
  },
  east: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/%D0%96%D0%B5%D0%BD%D0%B0_%D0%B2%D0%BE_%D0%9E%D0%B2%D1%87%D0%B5%D0%BF%D0%BE%D0%BB%D1%81%D0%BA%D0%B0_%D0%BD%D0%BE%D1%81%D0%B8%D1%98%D0%B0.jpg/960px-%D0%96%D0%B5%D0%BD%D0%B0_%D0%B2%D0%BE_%D0%9E%D0%B2%D1%87%D0%B5%D0%BF%D0%BE%D0%BB%D1%81%D0%BA%D0%B0_%D0%BD%D0%BE%D1%81%D0%B8%D1%98%D0%B0.jpg',
    by: 'Tosi Trajcev',
    lic: 'CC BY-SA 4.0',
    u: 'https://commons.wikimedia.org/wiki/File:%D0%96%D0%B5%D0%BD%D0%B0_%D0%B2%D0%BE_%D0%9E%D0%B2%D1%87%D0%B5%D0%BF%D0%BE%D0%BB%D1%81%D0%BA%D0%B0_%D0%BD%D0%BE%D1%81%D0%B8%D1%98%D0%B0.jpg',
    alt: {
      mk: 'Жена во овчеполска носија игра оро на празникот Св. Кирил и Методиј во Штип',
      en: 'A woman in Ovče Pole folk costume dancing on the feast of Saints Cyril and Methodius in Štip',
    },
  },
};

export const DANCE_SRC = [
  ['https://en.wikipedia.org/wiki/Te%C5%A1koto', 'Wikipedia: Teškoto (free opening, fast 2/4 close)'],
  ['https://socalfolkdance.org/dances/N/Nevestinsko_(Tanec).pdf', 'Folk Dance Federation South: Nevestinsko (Tanec) dance notes, 7/8'],
  ['https://socalfolkdance.org/dances/C/Camce.pdf', 'Bob Leibman, Čamče (Beranče from Peštani), Texas Camp 2004, 12/16'],
  ['https://mk.wikipedia.org/wiki/%D0%A7%D0%B0%D0%BC%D1%87%D0%B5%D1%82%D0%BE_%D0%BE%D1%80%D0%BE', 'Википедија: Чамчето оро (Велешко, 7/16)'],
  ['https://sfdh.us/encyclopedia/berace.html', 'Society of Folk Dance Historians: Beraçe / Beranče, 12/8 3+2+2+3+2'],
  ['https://sfdh.us/encyclopedia/international_folk_dance_rhythms_oakes.html', 'SFDH: International folk dance rhythms (Oakes)'],
  ['https://socalfolkdance.org/dances/M/Maskoto_(Ilievski).pdf', 'Boris Ilievski, Maškoto dance notes, Folk Dance Camp 2002, 7/8'],
  ['https://mk.wikipedia.org/wiki/%D0%9A%D0%B0%D0%B2%D0%B0%D0%B4%D0%B0%D1%80%D0%BA%D0%B0_%D0%BE%D1%80%D0%BE', 'Википедија: Кавадарка оро (6/8)'],
  ['https://en.wikipedia.org/wiki/Starotikve%C5%A1ko', 'Wikipedia: Starotikveško (2/4)'],
  ['https://en.wikipedia.org/wiki/Crnogorka_(dance)', 'Wikipedia: Crnogorka (2/4)'],
  ['https://www.tomdeering.com/dancenotes/SkopskaCrnogorka.txt', 'Tom Deering: Skopska Crnogorka dance notes (2/4)'],
  ['https://www.tomdeering.com/dancenotes/Potrcano.txt', 'Tom Deering: Potrčano dance notes (7/16)'],
  ['https://mk.wikipedia.org/wiki/%D0%9F%D0%BE%D1%82%D1%80%D1%87%D0%B0%D0%BD%D0%BE', 'Википедија: Потрчано (7/16, 3+2+2, по Македонска енциклопедија)'],
  ['https://www.tomdeering.com/dancenotes/BabaDjurdja.txt', 'Tom Deering: Baba Đurđa dance notes (7/8, 2+2+1+2)'],
  ['https://www.tomdeering.com/dancenotes/Cucuk.htm', 'Tom Deering: Čučuk dance notes (9/16)'],
  ['https://en.wikipedia.org/wiki/Adana_(dance)', 'Wikipedia: Adana (2/4)'],
  ['https://en.wikipedia.org/wiki/Kopa%C4%8Dka_(folk_dance)', 'Wikipedia: Kopačka (2/4)'],
  ['https://mk.wikipedia.org/wiki/%D0%9A%D0%BE%D0%BF%D0%B0%D1%87%D0%BA%D0%B0_(%D0%BE%D1%80%D0%BE)', 'Википедија: Копачка (оро), 2/4'],
  ['https://www.tomdeering.com/dancenotes/Kopacka.txt', 'Tom Deering: Kopačka dance notes (2/4)'],
  ['https://ich.unesco.org/en/RL/kopachkata-a-social-dance-from-the-village-of-dramche-pijanec-00995', 'UNESCO: Kopachkata, a social dance from the village of Dramche, Pijanec (2014)'],
  ['https://en.wikipedia.org/wiki/Berovka', 'Wikipedia: Berovka (2/4)'],
  ['https://www.tomdeering.com/dancenotes/Berovka.txt', 'Tom Deering: Berovka dance notes (2/4)'],
  ['https://socalfolkdance.org/dances/M/Malesevka_Oro_A_Macedonian.pdf', 'Atanas Kolarovski, Maleševka Oro, San Diego State University Folk Dance Conference 1980 (4/4)'],
  ['https://mk.wikipedia.org/wiki/%D0%A0%D0%B0%D1%82%D0%B5%D0%B2%D0%BA%D0%B0', 'Википедија: Ратевка (7/16, 3+2+2, по Димоски 1977)'],
  ['https://www.tomdeering.com/dancenotes/Ratevka.txt', 'Tom Deering: Ratevka dance notes (7/16)'],
];
