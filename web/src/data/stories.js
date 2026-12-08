// Extras for the hero stories in kids.js (STORY): the order on the shelf, what each story word
// means, a two-question quiz that earns the passport stamp, and a question for the family to talk about.
// To add a story: add it to STORY in kids.js, then add an entry here and its id to ORDER.

export const ORDER = ['gorjan', 'mila', 'gorazd', 'stefan'];

export const STORY_X = {
  gorjan: {
    gl: { топка: 'ball', рекет: 'racket', тим: 'team', сонце: 'sun' },
    quiz: [
      {
        q: { mk: 'Што сакаше да научи Стефан?', en: 'What did Stefan want to learn?' },
        a: [
          { mk: 'Да игра тенис', en: 'To play tennis' },
          { mk: 'Да плива', en: 'To swim' },
          { mk: 'Да вози авион', en: 'To fly a plane' },
        ],
        ok: 0,
      },
      {
        q: { mk: 'Која е тајната на Горјан?', en: "What is Gorjan's secret?" },
        a: [
          { mk: 'Да трча најбрзо', en: 'To run the fastest' },
          { mk: 'Да не се откажеш', en: 'Never give up' },
          { mk: 'Нов рекет', en: 'A new racket' },
        ],
        ok: 1,
      },
    ],
    talk: {
      mk: 'Што ти беше тешко на почетокот, а со вежбање успеа?',
      en: 'What was hard for you at first, but you managed it by practising?',
    },
  },
  mila: {
    gl: { вода: 'water', сапун: 'soap', срце: 'heart', шума: 'forest' },
    quiz: [
      {
        q: { mk: 'Што сака да биде Мила кога ќе порасне?', en: 'What does Mila want to be when she grows up?' },
        a: [
          { mk: 'Пилот', en: 'A pilot' },
          { mk: 'Учителка', en: 'A teacher' },
          { mk: 'Докторка', en: 'A doctor' },
        ],
        ok: 2,
      },
      {
        q: { mk: 'Што му залепи Мила на Горјан?', en: 'What did Mila put on Gorjan’s knee?' },
        a: [
          { mk: 'Лепенка', en: 'A plaster' },
          { mk: 'Лист', en: 'A leaf' },
          { mk: 'Налепница', en: 'A sticker' },
        ],
        ok: 0,
      },
    ],
    talk: {
      mk: 'Како му помогна ти на некого оваа недела?',
      en: 'How did you help someone this week?',
    },
  },
  gorazd: {
    gl: { ѕвезда: 'star', еден: 'one', два: 'two', три: 'three' },
    quiz: [
      {
        q: { mk: 'Што броеше Горазд таа вечер?', en: 'What was Gorazd counting that evening?' },
        a: [
          { mk: 'Облаци', en: 'Clouds' },
          { mk: 'Ѕвезди', en: 'Stars' },
          { mk: 'Јаболка', en: 'Apples' },
        ],
        ok: 1,
      },
      {
        q: { mk: 'Како се вели „пет“ на англиски?', en: 'How do you say “pet” in English?' },
        a: [
          { mk: 'five', en: 'five' },
          { mk: 'four', en: 'four' },
          { mk: 'three', en: 'three' },
        ],
        ok: 0,
      },
    ],
    talk: {
      mk: 'Изброј до десет на македонски. Што уште можеш да изброиш дома?',
      en: 'Count to ten in Macedonian. What else can you count at home?',
    },
  },
  stefan: {
    gl: { авион: 'aeroplane', карта: 'map', езеро: 'lake', баба: 'grandma', леб: 'bread' },
    quiz: [
      {
        q: { mk: 'Каде полета Стефан?', en: 'Where did Stefan fly to?' },
        a: [
          { mk: 'Во Сиднеј', en: 'To Sydney' },
          { mk: 'Во Охрид', en: 'To Ohrid' },
          { mk: 'Во Скопје', en: 'To Skopje' },
        ],
        ok: 1,
      },
      {
        q: { mk: 'Со што го пречека баба му?', en: 'What was Grandma waiting with?' },
        a: [
          { mk: 'Со торта', en: 'With a cake' },
          { mk: 'Со сладолед', en: 'With ice cream' },
          { mk: 'Со топол леб', en: 'With warm bread' },
        ],
        ok: 2,
      },
    ],
    talk: {
      mk: 'Каде пораснале твоите баба и дедо? Прашај ги да ти раскажат.',
      en: 'Where did your grandparents grow up? Ask them to tell you about it.',
    },
  },
};
