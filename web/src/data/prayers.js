export const PRAYERS = [
  {
    id: 'oche',
    t: { mk: 'Оче наш', en: 'The Lord’s Prayer' },
    sub: { mk: 'Господова молитва', en: 'Our Father' },
    mk: 'Оче наш, Кој си на Небесата, да се свети името Твое, да дојде Царството Твое, да биде волјата Твоја, како на небото, така и на земјата. Лебот наш насушен дај ни го денес; и прости ни ги долговите наши, како што им ги проштеваме и ние на нашите должници; и не воведувај нè во искушение, туку избави нè од лукавиот. Амин.',
    en: 'Our Father, who art in heaven, hallowed be Thy name. Thy kingdom come, Thy will be done, on earth as it is in heaven. Give us this day our daily bread, and forgive us our trespasses, as we forgive those who trespass against us. And lead us not into temptation, but deliver us from evil. Amen.',
  },
  {
    id: 'car',
    t: { mk: 'Цару небесен', en: 'O Heavenly King' },
    sub: { mk: 'Молитва кон Светиот Дух', en: 'Prayer to the Holy Spirit' },
    mk: 'Цару небесен, Утешителу, Духу на вистината, Кој си насекаде и сè исполнуваш, Ризницо на блага и на живот Подателу, дојди, всели се во нас, очисти нè од секаква скверност и спаси ги, Благи, душите наши.',
    en: 'O Heavenly King, Comforter, Spirit of Truth, who art everywhere present and fillest all things, Treasury of blessings and Giver of life: come and abide in us, cleanse us from every impurity, and save our souls, O Good One.',
  },
  {
    id: 'slava',
    t: { mk: 'Слава', en: 'Glory' },
    sub: { mk: 'Славословие на Света Троица', en: 'Doxology' },
    mk: 'Слава на Отецот и Синот и Светиот Дух; и сега, и секогаш и во сите векови. Амин.',
    en: 'Glory to the Father, and to the Son, and to the Holy Spirit, now and ever, and unto ages of ages. Amen.',
  },
];

// Short chapter titles of the full Macedonian prayer book (public/data/molitvenik.json), used in its contents and
// on the previous/next buttons. The chapter itself shows the full title from the JSON.
export const MOL_CHAPTERS = [
  'Основни молитви',
  'Утрински молитви',
  'Молитви за секој ден',
  'Пред и по работа, јадење, учење и патување',
  'Вечерни молитви',
  'За живите и упокоените',
  'Пред и по Света Причест',
  'Псалм 50, покајни молитви и исповед',
  'Акатист кон Пресвета Богородица',
  'За разни потреби',
  'Благодарни молитви и молитва за мир',
  'Тропари на поголемите празници',
];

/** English names of the same chapters, shown under the Macedonian ones on the English page. */
export const MOL_CHAPTERS_EN = [
  'Basic prayers',
  'Morning prayers',
  'Prayers for every day',
  'Before and after work, meals, study and travel',
  'Evening prayers',
  'For the living and the departed',
  'Before and after Holy Communion',
  'Psalm 50, prayers of repentance and confession',
  'Akathist to the Most Holy Theotokos',
  'For various needs',
  'Prayers of thanksgiving and a prayer for peace',
  'Troparia of the great feasts',
];
