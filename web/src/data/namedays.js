// Name days (имендени). Each entry points at a feast in church.js: a fixed 'MM-DD' date
// or a movable day counted from Easter, so the finder always agrees with the church calendar.
// `en` lists English or international forms people type (George, Helen, Peter...).
// Names without a saint of their own are, by custom, celebrated on All Saints' Sunday.
export const NAMEDAYS = [
  { d: '12-19', mk: ['Никола', 'Николина', 'Николче'], en: ['Nicholas', 'Nick', 'Nicole', 'Nikolas'] },
  { d: '01-20', mk: ['Јован', 'Јована', 'Јованка', 'Иван', 'Ивана', 'Ивица', 'Јане'], en: ['John', 'Jovan', 'Ivan', 'Ivana', 'Joanna', 'Jane'] },
  { d: '01-09', mk: ['Стефан', 'Стефанија', 'Стево', 'Стевче'], en: ['Stephen', 'Steven', 'Stefan', 'Stephanie'] },
  { d: '01-14', mk: ['Васил', 'Василиј', 'Васка', 'Василка'], en: ['Basil', 'Vasil'] },
  { d: '01-31', mk: ['Атанас', 'Атанасија', 'Наско'], en: ['Athanasios', 'Atanas', 'Nasko'] },
  { d: '02-14', mk: ['Трифун'], en: ['Tryphon', 'Trifun'] },
  { d: '05-06', mk: ['Ѓорѓи', 'Ѓорѓија', 'Ѓорѓина', 'Ѓоко', 'Гоце', 'Георгиј'], en: ['George', 'Georgia', 'Georgina', 'Georgi', 'Gjorgji', 'Goce', 'Gorgi'] },
  { d: '11-08', mk: ['Димитар', 'Димитрија', 'Димитрина', 'Митре', 'Митко'], en: ['Dimitri', 'Dimitar', 'Demetrius', 'Dimitrina', 'Mitko'] },
  { d: '11-21', mk: ['Михаил', 'Михајло', 'Михаела', 'Ангел', 'Ангела', 'Ангелина'], en: ['Michael', 'Michaela', 'Mihail', 'Angel', 'Angela', 'Angelina'] },
  { d: '07-12', mk: ['Петар', 'Петре', 'Петра', 'Петранка', 'Павле', 'Павел', 'Павлина'], en: ['Peter', 'Petar', 'Petra', 'Paul', 'Pavle', 'Paula', 'Pauline'] },
  { d: '08-02', mk: ['Илија', 'Илинка'], en: ['Elijah', 'Elias', 'Ilija', 'Ilinka'] },
  { d: '08-28', mk: ['Марија', 'Мара', 'Маре', 'Марика'], en: ['Mary', 'Maria', 'Marija', 'Mara'] },
  { d: '04-07', mk: ['Благој', 'Благоја', 'Благица'], en: ['Blagoj', 'Blagoja', 'Blagica'] },
  { d: '05-24', mk: ['Кирил', 'Методиј', 'Методија'], en: ['Cyril', 'Kiril', 'Methodius', 'Metodij'] },
  { d: '06-03', mk: ['Константин', 'Коста', 'Костадин', 'Елена', 'Лена'], en: ['Constantine', 'Konstantin', 'Kosta', 'Helen', 'Helena', 'Elena', 'Lena'] },
  { d: '12-08', mk: ['Климент'], en: ['Clement', 'Kliment'] },
  { d: '01-05', mk: ['Наум'], en: ['Naum'] },
  { d: '01-28', mk: ['Гаврил', 'Гаврило'], en: ['Gabriel', 'Gavril'] },
  { d: '10-27', mk: ['Петка', 'Параскева'], en: ['Paraskevi', 'Petka'] },
  { d: '08-09', mk: ['Пантелејмон', 'Панде', 'Панче'], en: ['Panteleimon', 'Pande', 'Panche'] },
  { d: '01-07', mk: ['Христо', 'Христина', 'Ристо'], en: ['Christopher', 'Christina', 'Kristina', 'Hristo', 'Risto'] },
  { d: '09-27', mk: ['Крсте', 'Крстана'], en: ['Krste'] },
  { d: '02-08', mk: ['Јосиф'], en: ['Joseph', 'Josif'] },
  { d: '03-22', mk: ['Младен', 'Младенка'], en: ['Mladen'] },
  { d: -43, mk: ['Тодор', 'Теодора', 'Тодорка'], en: ['Theodore', 'Theodora', 'Todor', 'Teodora'] },
  { d: -8, mk: ['Лазар', 'Лазо'], en: ['Lazarus', 'Lazar'] },
  { d: -7, mk: ['Цвета', 'Цветанка', 'Цветан', 'Цветко'], en: ['Cveta', 'Tsveta', 'Cvetanka'] },
  { d: 39, mk: ['Спасе', 'Спасија'], en: ['Spase', 'Spasija'] },
];

// Sunday of All Saints, for names without a saint of their own.
export const ALL_SAINTS = 56;
