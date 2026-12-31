/** The list for people who want to hear when the app is out. */
export interface WaitlistCopy {
  metaTitle: string;
  metaDescription: string;
  title: string;
  body: string;
  perks: string[];
  which: string;
  email: string;
  emailPlaceholder: string;
  button: string;
  sending: string;
  promise: string;
  doneTitle: string;
  doneBody: (email: string, phone: string) => string;
  meanwhile: string;
  bothToo: (phone: string) => string;
  bandTitle: string;
  /** In the picture of a phone. */
  screenTitle: string;
  screenButton: string;
  nudge: string;
  nudgeFrom: string;
  now: string;
  errors: Record<string, string>;
}

export const PHONES = { ios: 'iPhone', android: 'Android' } as const;
export type Phone = keyof typeof PHONES;

const en: WaitlistCopy = {
  metaTitle: 'Get the App First: iPhone and Android Waitlist | Genmoji Online',
  metaDescription: 'A new look for you and a friend every day, on your home screen. Leave your e-mail, pick iPhone or Android, and hear from us once when the app is ready.',
  title: 'Soon on\nyour phone',
  body: 'The website works today. The app will do what a website can’t.',
  perks: ['A nudge when somebody’s waiting for you', 'Your friend on your home screen', 'A new look for the two of you every morning'],
  which: 'Which phone do you have?',
  email: 'Your e-mail',
  emailPlaceholder: 'you@example.com',
  button: 'Tell me when it’s ready',
  sending: 'One second…',
  promise: 'One e-mail when it’s ready. Nothing else.',
  doneTitle: 'You’re on\nthe list',
  doneBody: (email, phone) => `We’ll write to ${email} once, when the ${phone} app is ready.`,
  meanwhile: 'Make one here meanwhile',
  bothToo: (phone) => `I have ${phone} too`,
  bandTitle: 'Want this on your phone?',
  screenTitle: 'Alex’s in.\nYou in?',
  screenButton: 'I’m in',
  nudge: 'Your spot’s still empty',
  nudgeFrom: 'Alex is in',
  now: 'now',
  errors: {
    bad_email: 'That e-mail doesn’t look right',
    too_fast: 'Slow down a little. Try again in a minute',
    offline: 'You’re offline. Check your connection and try again',
    server_error: 'Something went wrong. Try again',
  },
};

const zh: WaitlistCopy = {
  metaTitle: 'App 等候名单：iPhone 和 Android | Genmoji Online',
  metaDescription: '每天给你和朋友一套新造型，放在手机桌面上。留下邮箱，选 iPhone 或 Android，App 好了我们告诉你一次。',
  title: '很快装进\n你的手机',
  body: '网页现在就能玩，App 会补上网页做不到的。',
  perks: ['有人在等你，手机会提醒', '朋友住在你的手机桌面上', '每天早上，你俩一套新造型'],
  which: '你用的是哪种手机？',
  email: '你的邮箱',
  emailPlaceholder: 'you@example.com',
  button: '好了告诉我',
  sending: '稍等一下…',
  promise: '只在上线时发一封邮件，别的不发。',
  doneTitle: '记下了\n等我们消息',
  doneBody: (email, phone) => `${phone} 版好了，我们会给 ${email} 发一封邮件。`,
  meanwhile: '先在网页上玩',
  bothToo: (phone) => `我也用 ${phone}`,
  bandTitle: '想装到手机上？',
  screenTitle: 'Alex 变好了\n就差你',
  screenButton: '我也变',
  nudge: '你的位置还空着',
  nudgeFrom: 'Alex 已经到了',
  now: '现在',
  errors: {
    bad_email: '这个邮箱好像写错了',
    too_fast: '太快了，过一分钟再试',
    offline: '网络断了，检查一下再试',
    server_error: '出了点问题，请再试一次',
  },
};

const ja: WaitlistCopy = {
  metaTitle: 'アプリの先行登録：iPhoneとAndroid | Genmoji Online',
  metaDescription: 'あなたと友だちに毎日新しいコーデ。ホーム画面に届きます。メールアドレスとiPhoneかAndroidを選ぶだけ。準備ができたら一度だけお知らせします。',
  title: 'もうすぐ\nスマホに',
  body: 'サイトは今すぐ使えます。アプリには、サイトではできないことを入れます。',
  perks: ['だれかが待っていたら通知', '友だちがホーム画面にいる', '毎朝、ふたりに新しいコーデ'],
  which: 'どちらのスマホですか？',
  email: 'メールアドレス',
  emailPlaceholder: 'you@example.com',
  button: '準備ができたら知らせて',
  sending: 'お待ちください…',
  promise: '準備ができたときに1通だけ送ります。',
  doneTitle: '登録\nできました',
  doneBody: (email, phone) => `${phone}版の準備ができたら、${email} に1通だけお送りします。`,
  meanwhile: 'それまではサイトで遊ぶ',
  bothToo: (phone) => `${phone}も持っています`,
  bandTitle: 'スマホに入れたいですか？',
  screenTitle: 'Alexは準備OK\nあなたは？',
  screenButton: 'やる',
  nudge: 'あなたの場所、空いてます',
  nudgeFrom: 'Alexが来ました',
  now: '今',
  errors: {
    bad_email: 'メールアドレスを確認してください',
    too_fast: '少し早すぎます。1分ほどしてからお試しください',
    offline: 'オフラインです。接続を確認してもう一度お試しください',
    server_error: '問題が発生しました。もう一度お試しください',
  },
};

const fr: WaitlistCopy = {
  metaTitle: 'L’application en avant-première : iPhone et Android | Genmoji Online',
  metaDescription: 'Chaque jour un nouveau look pour vous et un ami, sur votre écran d’accueil. Laissez votre e-mail, choisissez iPhone ou Android, et nous vous écrivons une fois, quand tout est prêt.',
  title: 'Bientôt dans\nvotre poche',
  body: 'Le site marche déjà. L’application fera ce qu’un site ne sait pas faire.',
  perks: ['Un rappel quand quelqu’un vous attend', 'Votre ami sur votre écran d’accueil', 'Chaque matin, un nouveau look pour vous deux'],
  which: 'Quel téléphone avez-vous ?',
  email: 'Votre e-mail',
  emailPlaceholder: 'vous@exemple.fr',
  button: 'Prévenez-moi',
  sending: 'Une seconde…',
  promise: 'Un seul e-mail, quand elle est prête. Rien d’autre.',
  doneTitle: 'C’est noté,\non vous écrit',
  doneBody: (email, phone) => `Un seul e-mail à ${email}, quand l’application ${phone} sera prête.`,
  meanwhile: 'En créer une ici en attendant',
  bothToo: (phone) => `J’ai aussi un ${phone}`,
  bandTitle: 'Envie de l’avoir sur votre téléphone ?',
  screenTitle: 'Alex y est.\nEt vous ?',
  screenButton: 'J’en suis',
  nudge: 'Votre place est libre',
  nudgeFrom: 'Alex est là',
  now: '1 min',
  errors: {
    bad_email: 'Cet e-mail semble incorrect',
    too_fast: 'Un peu moins vite. Réessayez dans une minute',
    offline: 'Vous êtes hors ligne. Vérifiez votre connexion et réessayez',
    server_error: 'Un problème est survenu. Réessayez',
  },
};

const ALL: Record<string, WaitlistCopy> = { en, zh, ja, fr };

export const getWaitlistCopy = (locale: string): WaitlistCopy => ALL[locale] ?? en;
