// Изрази, поговорки и стари зборови / Sayings and old words
// Sayings: checked against George Mitrevski's collection of Macedonian proverbs (pelister.org),
// Macedonian Wikipedia ("Поговорка") and Panoptikum. Dialect forms from the collection
// (e.g. "играт", "метит", "убо") are given here in standard Macedonian.
// Old words: meanings and usage labels from the Digital Dictionary of the Macedonian Language (drmj.eu).
// "од турски" is noted only for words listed in Macedonian Wikipedia's list of words of Turkish origin.

export const SAY_INTRO = {
  mk: 'Баба и дедо често кажуваат со една реченица она што ние го објаснуваме со цел муабет. Еве поговорки и стари зборови што сè уште се слушаат дома, со превод и објаснување.',
  en: 'Grandparents can often say in one line what takes us a whole conversation. Here are sayings and old words still heard at home, with translations and explanations.',
};

export const SAYINGS = [
  // work
  {
    mk: 'Кој рано рани, две среќи граби.',
    lit: 'Who rises early grabs two lucks.',
    mean: { mk: 'Кој почнува рано, постигнува повеќе.', en: 'Starting early brings double reward.' },
    theme: 'work',
  },
  {
    mk: 'Без мака нема наука.',
    lit: 'Without toil there is no learning.',
    mean: { mk: 'Знаењето и умешноста се стекнуваат со труд.', en: 'Real skill only comes through effort.' },
    theme: 'work',
  },
  {
    mk: 'Што ќе посееш, тоа ќе жнееш.',
    lit: 'What you sow, that you will reap.',
    mean: { mk: 'Каква работа ќе вложиш, таков резултат ќе добиеш.', en: 'What you put in is what you get back.' },
    theme: 'work',
  },
  {
    mk: 'Нема леб без мотика.',
    lit: 'There is no bread without a hoe.',
    mean: { mk: 'Без работа нема ни храна ни заработка.', en: 'Nothing ends up on the table without work.' },
    theme: 'work',
  },
  {
    mk: 'Ден орање – година јадење.',
    lit: 'A day of ploughing, a year of eating.',
    mean: { mk: 'Трудот вложен на време долго се исплатува.', en: 'Work done at the right time pays off for a long time.' },
    theme: 'work',
  },
  {
    mk: 'Две лубеници под една мишка не се носат.',
    lit: 'Two watermelons are not carried under one arm.',
    mean: { mk: 'Не можеш две големи работи да вршиш одеднаш.', en: 'You cannot take on two big things at once.' },
    theme: 'work',
  },

  // family
  {
    mk: 'Крвта вода не станува.',
    lit: 'Blood does not turn into water.',
    mean: { mk: 'Роднинската врска останува, што и да се случи.', en: 'Family ties last, whatever happens.' },
    theme: 'family',
  },
  {
    mk: 'Каков татко, таков син.',
    lit: 'Like father, like son.',
    mean: { mk: 'Децата личат на родителите по нарав и навики.', en: 'Children take after their parents.' },
    theme: 'family',
  },
  {
    mk: 'Внучето е помило од детето.',
    lit: 'The grandchild is dearer than the child.',
    mean: { mk: 'Бабите и дедовците особено ги сакаат внуците.', en: 'Grandparents have a special love for their grandchildren.' },
    theme: 'family',
  },
  {
    mk: 'Сложни браќа куќа градат.',
    lit: 'Brothers in harmony build a house.',
    mean: { mk: 'Кога семејството е сложно, сè може да се направи.', en: 'A united family can achieve anything.' },
    theme: 'family',
  },
  {
    mk: 'Мајчица – сенчица.',
    lit: 'A little mother is a little shade.',
    mean: { mk: 'Мајката е заштита и засолниште за детето.', en: 'A mother shelters her child like shade on a hot day.' },
    theme: 'family',
  },

  // home
  {
    mk: 'На гости убаво, ама дома поубаво.',
    lit: 'Visiting is nice, but home is nicer.',
    mean: { mk: 'Каде и да одиш, најубаво е во својот дом.', en: 'Wherever you go, home is best.' },
    theme: 'home',
  },
  {
    mk: 'Како ќе си постелиш, така ќе си легнеш.',
    lit: 'As you make your bed, so you will lie.',
    mean: { mk: 'Сами ги носиме последиците од своите одлуки.', en: 'We live with the results of our own choices.' },
    theme: 'home',
  },
  {
    mk: 'Подобро леб и сол да јадеш, отколку дома да се караш.',
    lit: 'Better to eat bread and salt than to quarrel at home.',
    mean: { mk: 'Мирот во домот вреди повеќе од богата трпеза.', en: 'Peace at home is worth more than a rich table.' },
    theme: 'home',
  },
  {
    mk: 'Не купувај куќа, туку комшија.',
    lit: 'Do not buy a house, buy a neighbour.',
    mean: { mk: 'Добриот комшија е поважен од самата куќа.', en: 'A good neighbour matters more than the house itself.' },
    theme: 'home',
  },

  // friends
  {
    mk: 'Добриот другар во неволја се познава.',
    lit: 'A good friend is known in trouble.',
    mean: { mk: 'Вистинскиот пријател се гледа кога ти е тешко.', en: 'A true friend shows up when times are hard.' },
    theme: 'friends',
  },
  {
    mk: 'Кажи ми со какви се дружиш, ќе ти кажам каков си.',
    lit: 'Tell me who you spend time with, and I will tell you who you are.',
    mean: { mk: 'Друштвото покажува каков е човекот.', en: 'The company you keep shows who you are.' },
    theme: 'friends',
  },
  {
    mk: 'Нов бунар копај, на стариот не плукај.',
    lit: 'Dig a new well, but do not spit in the old one.',
    mean: { mk: 'Не заборавај ги оние што порано ти помогнале.', en: 'Never turn on those who helped you before.' },
    theme: 'friends',
  },

  // food
  {
    mk: 'Гладна мечка оро не игра.',
    lit: 'A hungry bear does not dance the oro.',
    mean: { mk: 'Гладен човек не може ни да работи ни да се весели.', en: 'Nobody can work or have fun on an empty stomach.' },
    theme: 'food',
  },
  {
    mk: 'Сит на гладен не верува.',
    lit: 'The full one does not believe the hungry one.',
    mean: { mk: 'Тој што има доволно, тешко ја разбира мачката на другите.', en: 'Those who have enough rarely understand those who do not.' },
    theme: 'food',
  },
  {
    mk: 'Леб и сол – Божји благослов.',
    lit: 'Bread and salt are God’s blessing.',
    mean: { mk: 'Скромната храна на трпезата е благодат за која треба да сме благодарни.', en: 'Even simple food on the table is a blessing to be grateful for.' },
    theme: 'food',
  },

  // patience
  {
    mk: 'Тивка вода брег рони.',
    lit: 'Quiet water wears away the bank.',
    mean: { mk: 'Тивкиот и упорен човек постигнува многу без галама.', en: 'Quiet persistence achieves a lot without fuss.' },
    theme: 'patience',
  },
  {
    mk: 'Капка по капка, вир станува.',
    lit: 'Drop by drop, it becomes a pool.',
    mean: { mk: 'Малите напори со време стануваат нешто големо.', en: 'Small efforts add up to something big over time.' },
    theme: 'patience',
  },
  {
    mk: 'Зрно по зрно – погача.',
    lit: 'Grain by grain, a loaf.',
    mean: { mk: 'Со трпение и малку по малку се собира многу.', en: 'Bit by bit, with patience, you gather plenty.' },
    theme: 'patience',
  },
  {
    mk: 'Утрото е поумно од вечерта.',
    lit: 'The morning is wiser than the evening.',
    mean: { mk: 'Важните одлуки подобро е да се донесат одморен, наутро.', en: 'Sleep on it; things look clearer in the morning.' },
    theme: 'patience',
  },
  {
    mk: 'Секое зло за добро.',
    lit: 'Every bad thing is for good.',
    mean: { mk: 'И од лошото понекогаш излегува нешто добро.', en: 'Something good can come out of a bad turn.' },
    theme: 'patience',
  },

  // humour
  {
    mk: 'Ни лук јал, ни лук мирисал.',
    lit: 'He neither ate garlic nor smelled of garlic.',
    mean: { mk: 'Се прави невин, како да немал врска со работата.', en: 'Acting innocent, as if they had nothing to do with it.' },
    theme: 'humour',
  },
  {
    mk: 'Новата метла чисто мете.',
    lit: 'A new broom sweeps clean.',
    mean: { mk: 'Новодојдениот на почеток е многу ревносен.', en: 'Newcomers start out keen and strict.' },
    theme: 'humour',
  },
  {
    mk: 'Кога го нема мачорот, глувците оро играат.',
    lit: 'When the tomcat is away, the mice dance the oro.',
    mean: { mk: 'Кога нема кој да внимава, сите прават што сакаат.', en: 'When nobody is watching, everyone does as they please.' },
    theme: 'humour',
  },
  {
    mk: 'Кога има масло, и баба знае да меси зелник.',
    lit: 'When there is oil, even granny knows how to make zelnik.',
    mean: { mk: 'Лесно е да направиш добро кога ги имаш сите средства.', en: 'It is easy to do well when you have everything you need.' },
    theme: 'humour',
  },
];

export const OLDWORDS = [
  // во куќата / around the house
  { w: 'пенџере', mean: { mk: 'прозорец', en: 'window' }, note: { mk: 'разговорно', en: 'colloquial' } },
  { w: 'ќумбе', mean: { mk: 'печка', en: 'stove' }, note: { mk: 'дијалектен збор', en: 'dialect word' } },
  { w: 'перде', mean: { mk: 'завеса', en: 'curtain' }, note: { mk: 'разговорно', en: 'colloquial' } },
  { w: 'миндер', mean: { mk: 'клупа (одар) за седење покрај ѕид', en: 'built-in bench along the wall, settee' }, note: null },
  { w: 'софра', mean: { mk: 'ниска тркалезна маса за јадење', en: 'low round dining table' }, note: { mk: 'разговорно', en: 'colloquial' } },
  { w: 'ѓерѓеф', mean: { mk: 'рамка за везење', en: 'embroidery frame' }, note: null },
  { w: 'шандан', mean: { mk: 'свеќник', en: 'candleholder' }, note: { mk: 'од турски', en: 'from Turkish' } },
  { w: 'ѓезве', mean: { mk: 'садче со долга рачка за варење кафе', en: 'long-handled coffee pot' }, note: { mk: 'од турски', en: 'from Turkish' } },
  { w: 'аван', mean: { mk: 'сад за толчење кафе, пипер и сл.', en: 'mortar for pounding coffee, pepper and the like' }, note: { mk: 'од турски', en: 'from Turkish' } },
  { w: 'ибрик', mean: { mk: 'висок бакарен сад за вода со рачка и тесен врат', en: 'tall copper water jug, ewer' }, note: { mk: 'архаизам', en: 'archaic' } },

  // куќа и двор / house and yard
  { w: 'авлија', mean: { mk: 'двор', en: 'courtyard, yard' }, note: { mk: 'разговорно', en: 'colloquial' } },
  { w: 'чардак', mean: { mk: 'трем на катот пред собите', en: 'upstairs veranda in front of the rooms' }, note: { mk: 'кај куќи од постар тип', en: 'in older-style houses' } },
  { w: 'сокак', mean: { mk: 'тесна улица, уличка', en: 'narrow street, lane' }, note: { mk: 'од турски', en: 'from Turkish' } },

  // облека / clothing
  { w: 'шамија', mean: { mk: 'марама за на глава', en: 'headscarf' }, note: { mk: 'од турски', en: 'from Turkish' } },
  { w: 'шалвари', mean: { mk: 'широки, долги панталони', en: 'wide, baggy trousers' }, note: { mk: 'од турски; архаизам', en: 'from Turkish; archaic' } },
  { w: 'џубе', mean: { mk: 'долга машка облека без ракави', en: 'long sleeveless men’s robe' }, note: { mk: 'од турски; архаизам', en: 'from Turkish; archaic' } },
  { w: 'опинци', mean: { mk: 'селски обувки од кожа, врзани со ремчиња', en: 'traditional leather peasant shoes tied with straps' }, note: null },
  { w: 'чеиз', mean: { mk: 'опремата што невестата ја носи во новиот дом', en: 'a bride’s trousseau, the things she brings to her new home' }, note: { mk: 'архаизам', en: 'archaic' } },

  // роднини / kinship
  { w: 'девер', mean: { mk: 'брат на мажот', en: 'husband’s brother' }, note: null },
  { w: 'јатрва', mean: { mk: 'сопруга на братот на мажот', en: 'wife of one’s husband’s brother' }, note: null },
  { w: 'свеска', mean: { mk: 'сестра на сопругата', en: 'wife’s sister' }, note: null },
  { w: 'баџанак', mean: { mk: 'маж на сестрата на сопругата', en: 'husband of one’s wife’s sister' }, note: null },

  // земјоделство и ракија / farming and rakija
  { w: 'гумно', mean: { mk: 'рамно место каде што се врши жито', en: 'threshing floor' }, note: { mk: 'земјоделство', en: 'farming' } },
  { w: 'казан', mean: { mk: 'сад за варење ракија; голем бакарен котел', en: 'rakija still; large copper cauldron' }, note: null },
  { w: 'џибра', mean: { mk: 'комина (згмечено грозје)', en: 'grape pomace' }, note: null },
];

export const SAY_SRC = [
  ['https://www.pelister.org/folklore/proverbs/index.php', 'Македонски пословици и поговорки (Mitrevski collection)'],
  ['https://mk.wikipedia.org/wiki/Поговорка', 'Википедија: Поговорка'],
  ['https://panoptikum.mk/makedonsko-narodno-tvoreshtvo/', 'Panoptikum: Македонското народно творештво'],
  ['http://drmj.eu/', 'Дигитален речник на македонскиот јазик'],
  ['https://mk.wikipedia.org/wiki/Список_на_македонски_зборови_од_турско_потекло', 'Википедија: Зборови од турско потекло'],
];
