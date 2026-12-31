/** The bar on top of boards and walls, and the question who is coming. */
export interface PlacesCopy {
  yourPictures: string;
  switchTo: string;
  someoneNew: string;
  justYou: string;
  boardNote: string;
  wallNote: string;
  whosComing: string;
  onePerson: string;
  onePersonNote: string;
  wholeCrew: string;
  wholeCrewNote: string;
  close: string;

  beatYou: (friend: string) => string;
  wantIn: string;
  startOwn: string;
  asked: (host: string) => string;
  askedNote: (host: string) => string;
  meanwhile: string;
  /** For the host. */
  wantsIn: string;
  wantsInNote: string;
  openWall: string;
  seeWall: string;
  appLine: string;
}

const en: PlacesCopy = {
  yourPictures: 'Your pictures and settings',
  switchTo: 'Boards and walls',
  someoneNew: 'Someone new',
  justYou: 'Just you so far',
  boardNote: 'Board for two',
  wallNote: 'Wall',
  whosComing: 'Who’s coming?',
  onePerson: 'One person',
  onePersonNote: 'The two of you, moving together.',
  wholeCrew: 'The whole crew',
  wholeCrewNote: 'One link. Everybody gets on the wall.',
  close: 'Close',
  beatYou: (friend) => `${friend} beat\nyou to it`,
  wantIn: 'I want in too',
  startOwn: 'Start my own instead',
  asked: (host) => `Asked ${host}.\nHang tight`,
  askedNote: (host) => `One tap from ${host} turns this into a wall, and you can hop right on. This page opens it by itself.`,
  meanwhile: 'Start my own meanwhile',
  wantsIn: 'Somebody else wants in',
  wantsInNote: 'They opened your link, but this board only fits two. Turn it into a wall and everybody fits. Your board stays.',
  openWall: 'Open a wall',
  seeWall: 'See the wall',
  appLine: 'Want this on your phone?',

};

const zh: PlacesCopy = {
  yourPictures: '我的图片和设置',
  switchTo: '表情板和墙',
  someoneNew: '再叫个人',
  justYou: '还只有你自己',
  boardNote: '两个人的表情板',
  wallNote: '墙',
  whosComing: '叫谁来？',
  onePerson: '一个人',
  onePersonNote: '你俩一起动起来',
  wholeCrew: '一群人',
  wholeCrewNote: '一条链接，全都站上墙',
  close: '关闭',
  beatYou: (friend) => `${friend}\n抢先一步`,
  wantIn: '我也要加入',
  startOwn: '自己开一个',
  asked: (host) => `问过${host}了\n等一下下`,
  askedNote: (host) => `${host}点一下，这里就变成一面墙，你马上能站上去。这个页面会自己打开。`,
  meanwhile: '先自己开一个',
  wantsIn: '还有人想加入',
  wantsInNote: 'TA 打开了你的链接，可这个表情板只坐得下两个人。开一面墙，来多少人都站得下，表情板还在。',
  openWall: '开一面墙',
  seeWall: '去看那面墙',
  appLine: '想装到手机上？',

};

const ja: PlacesCopy = {
  yourPictures: '自分の画像と設定',
  switchTo: 'ボードとウォール',
  someoneNew: '新しく誘う',
  justYou: 'まだあなただけ',
  boardNote: 'ふたりのボード',
  wallNote: 'ウォール',
  whosComing: 'だれを呼ぶ？',
  onePerson: 'ひとり',
  onePersonNote: 'ふたりで一緒に動きます。',
  wholeCrew: 'みんな',
  wholeCrewNote: 'リンクひとつで全員がウォールに。',
  close: '閉じる',
  beatYou: (friend) => `${friend}さんに\n先を越されました`,
  wantIn: '自分も入りたい',
  startOwn: '自分で始める',
  asked: (host) => `${host}さんに聞きました\n少しお待ちを`,
  askedNote: (host) => `${host}さんがタップするとウォールになり、すぐ参加できます。このページが自動で開きます。`,
  meanwhile: '先に自分で始める',
  wantsIn: 'もうひとり入りたい人がいます',
  wantsInNote: 'リンクは開かれましたが、このボードはふたり用です。ウォールにすれば何人でも入れます。ボードもそのまま残ります。',
  openWall: 'ウォールを作る',
  seeWall: 'ウォールを見る',
  appLine: 'スマホに入れたいですか？',

};

const fr: PlacesCopy = {
  yourPictures: 'Vos images et réglages',
  switchTo: 'Tableaux et murs',
  someoneNew: 'Quelqu’un d’autre',
  justYou: 'Vous seulement, pour l’instant',
  boardNote: 'Tableau à deux',
  wallNote: 'Mur',
  whosComing: 'Qui vient ?',
  onePerson: 'Une personne',
  onePersonNote: 'Vous deux, qui bougez ensemble.',
  wholeCrew: 'Toute la bande',
  wholeCrewNote: 'Un seul lien, et tout le monde est sur le mur.',
  close: 'Fermer',
  beatYou: (friend) => `${friend} vous a\ndevancé`,
  wantIn: 'Moi aussi, je veux venir',
  startOwn: 'Lancer le mien',
  asked: (host) => `C’est demandé\nà ${host}`,
  askedNote: (host) => `Il suffit que ${host} appuie une fois pour ouvrir un mur, et vous pourrez y monter. Cette page l’ouvrira toute seule.`,
  meanwhile: 'Lancer le mien en attendant',
  wantsIn: 'Quelqu’un d’autre veut venir',
  wantsInNote: 'Votre lien a été ouvert, mais ce tableau n’a que deux places. Sur un mur, il y en a pour tout le monde. Votre tableau reste là.',
  openWall: 'Ouvrir un mur',
  seeWall: 'Voir le mur',
  appLine: 'Envie de l’avoir sur votre téléphone ?',

};

const ALL: Record<string, PlacesCopy> = { en, zh, ja, fr };

export const getPlacesCopy = (locale: string): PlacesCopy => ALL[locale] ?? en;
