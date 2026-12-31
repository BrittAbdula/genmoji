/** Navigation, footer and the few lines every page shares. */
export interface SiteCopy {
  how: string;
  pricing: string;
  wall: string;
  app: string;
  tryIt: string;
  menu: string;
  maker: string;
  contact: string;
  credits: (left: number) => string;
  typedToday: (left: number) => string;
  outro: { title: string; body: string; button: string };
}

const en: SiteCopy = {
  how: 'How it works',
  pricing: 'Pricing',
  wall: 'Group wall',
  app: 'The app',
  tryIt: 'Make my emoji',
  menu: 'Menu',
  maker: 'Genmoji maker',
  contact: 'Contact',
  credits: (left) => `${left} credits left this month`,
  typedToday: (left) => `${left} typed emoji left today`,
  outro: {
    title: 'Now put your own face on one',
    body: 'Add a selfie and become any of 30 emoji. Bring a friend and you both start moving.',
    button: 'Make my emoji',
  },
};

const zh: SiteCopy = {
  how: '怎么玩',
  pricing: '价格',
  wall: '多人墙',
  app: 'App',
  tryIt: '做我的表情',
  menu: '菜单',
  maker: 'Genmoji 制作',
  contact: '联系我们',
  credits: (left) => `本月还剩 ${left} 点`,
  typedToday: (left) => `今天还能打字生成 ${left} 个`,
  outro: {
    title: '换成你的脸试试',
    body: '传一张自拍，30 个表情随便变。拉上朋友，你俩就动起来。',
    button: '做我的表情',
  },
};

const ja: SiteCopy = {
  how: '使い方',
  pricing: '料金',
  wall: 'みんなのウォール',
  app: 'アプリ',
  tryIt: '絵文字になる',
  menu: 'メニュー',
  maker: 'Genmojiメーカー',
  contact: 'お問い合わせ',
  credits: (left) => `今月の残り ${left} クレジット`,
  typedToday: (left) => `今日はあと${left}個作れます`,
  outro: {
    title: '次はあなたの顔で',
    body: '自撮りを追加すると、30種類の絵文字に変身。友だちも加わると、ふたりが動き出します。',
    button: '絵文字になる',
  },
};

const fr: SiteCopy = {
  how: 'Comment ça marche',
  pricing: 'Tarifs',
  wall: 'Mur de groupe',
  app: 'L’application',
  tryIt: 'Créer mon emoji',
  menu: 'Menu',
  maker: 'Créateur de Genmoji',
  contact: 'Contact',
  credits: (left) => `${left} crédits restants ce mois-ci`,
  typedToday: (left) => `${left} emojis décrits restants aujourd’hui`,
  outro: {
    title: 'Et maintenant, avec votre tête',
    body: 'Ajoutez un selfie et devenez l’un des 30 emojis. Invitez un ami et vous bougez à deux.',
    button: 'Créer mon emoji',
  },
};

const ALL: Record<string, SiteCopy> = { en, zh, ja, fr };

export const getSiteCopy = (locale: string): SiteCopy => ALL[locale] ?? en;
