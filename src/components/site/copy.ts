/** Navigation, footer and the few lines every page shares. */
export interface SiteCopy {
  /** The three makers, short enough for the menu. */
  makers: { href: string; name: string }[];
  pricing: string;
  tryIt: string;
  menu: string;
  contact: string;
  credits: (left: number) => string;
  typedToday: (left: number) => string;
}

const makers = (genmoji: string, sticker: string, mascot: string) => [
  { href: '/genmoji-maker', name: genmoji },
  { href: '/sticker-maker', name: sticker },
  { href: '/mascot-maker', name: mascot },
];

const en: SiteCopy = {
  makers: makers('Genmoji', 'Stickers', 'Mascots'),
  pricing: 'Pricing',
  tryIt: 'Make a genmoji',
  menu: 'Menu',
  contact: 'Contact',
  credits: (left) => `${left} credits left this month`,
  typedToday: (left) => `${left} typed emoji left today`,
};

const zh: SiteCopy = {
  makers: makers('Genmoji', '贴纸', '吉祥物'),
  pricing: '价格',
  tryIt: '做一个 Genmoji',
  menu: '菜单',
  contact: '联系我们',
  credits: (left) => `本月还剩 ${left} 点`,
  typedToday: (left) => `今天还能打字生成 ${left} 个`,
};

const ja: SiteCopy = {
  makers: makers('Genmoji', 'ステッカー', 'マスコット'),
  pricing: '料金',
  tryIt: 'Genmojiを作る',
  menu: 'メニュー',
  contact: 'お問い合わせ',
  credits: (left) => `今月の残り ${left} クレジット`,
  typedToday: (left) => `今日はあと${left}個作れます`,
};

const fr: SiteCopy = {
  makers: makers('Genmoji', 'Stickers', 'Mascottes'),
  pricing: 'Tarifs',
  tryIt: 'Créer un Genmoji',
  menu: 'Menu',
  contact: 'Contact',
  credits: (left) => `${left} crédits restants ce mois-ci`,
  typedToday: (left) => `${left} emojis décrits restants aujourd’hui`,
};

const ALL: Record<string, SiteCopy> = { en, zh, ja, fr };

export const getSiteCopy = (locale: string): SiteCopy => ALL[locale] ?? en;
