import type { Question } from '@/components/site/blocks';

export interface PricingCopy {
  metaTitle: string;
  metaDescription: string;
  title: string;
  subtitle: string;
  monthly: string;
  yearly: string;
  save: (percent: number) => string;
  free: { name: string; price: string; note: string; features: string[]; button: string };
  pro: { name: string; perMonth: string; billedMonthly: string; billedYearly: (total: string) => string; features: string[]; button: string; current: string };
  opening: string;
  checkoutFailed: string;
  mix: { title: string; body: string; slider: string; stickers: string; emoji: string };
  faqTitle: string;
  faq: Question[];
  /** Pages around the payment. */
  account: {
    title: string;
    signIn: string;
    noPlan: string;
    noPlanBody: string;
    seePlans: string;
    renews: (date: string) => string;
    ends: (date: string) => string;
    creditsTitle: string;
    creditsLeft: (left: number, limit: number) => string;
    refills: (date: string) => string;
    cancel: string;
    cancelTitle: string;
    cancelBody: (date: string) => string;
    keep: string;
    cancelling: string;
    cancelFailed: string;
    loadFailed: string;
    billingHelp: string;
  };
  success: { title: string; body: string; waiting: string; slow: string; start: string };
  cancelled: { title: string; body: string; back: string };
  /** Shown when the typed-emoji form can't go on. */
  limit: { today: string; todayBody: string; month: string; monthBody: (date: string) => string; private: string; privateBody: string; see: string };
}

const en: PricingCopy = {
  metaTitle: 'Pricing: Free Emoji Maker and Pro | Genmoji Online',
  metaDescription: 'Make 3 emoji a day for free. Pro is $5.99 a month for 1,000 credits, or $45.99 a year, and your emoji can stay private. Cancel anytime.',
  title: 'Start free. Go Pro when 3 a day isn’t enough.',
  subtitle: 'Everyone gets 3 emoji a day. Pro is for when you can’t stop.',
  monthly: 'Monthly',
  yearly: 'Yearly',
  save: (percent) => `Save ${percent}%`,
  free: {
    name: 'Free',
    price: '$0',
    note: 'A free account, no card',
    features: ['3 emoji a day, from text or a photo', 'All 16 drawing styles', 'No watermark'],
    button: 'Make a genmoji',
  },
  pro: {
    name: 'Pro',
    perMonth: 'a month',
    billedMonthly: 'Billed monthly',
    billedYearly: (total) => `${total} billed once a year`,
    features: ['1,000 credits every month', 'As many a day as your credits allow', 'Your emoji can stay private'],
    button: 'Get Pro',
    current: 'You have Pro',
  },
  opening: 'Opening checkout…',
  checkoutFailed: 'Checkout didn’t open. Try again in a moment.',
  mix: {
    title: 'What 1,000 credits get you',
    body: 'An emoji takes 1 credit, a sticker 2. Slide to find your mix.',
    slider: 'Number of stickers',
    stickers: 'stickers',
    emoji: 'emoji',
  },
  faqTitle: 'About paying',
  faq: [
    { question: 'What does one picture cost?', answer: '1 credit for an emoji in any style, 2 for a sticker. You see what you have left next to your name.' },
    { question: 'Do credits carry over?', answer: 'No. They refill every month on the day you subscribed, on the yearly plan too.' },
    { question: 'Can I cancel anytime?', answer: 'Yes, in your account. Pro stays on until the end of the time you’ve paid for, and you aren’t charged again.' },
    { question: 'Can I get a refund?', answer: 'Yes, within 3 days of paying if you’ve used no more than 50 credits. Write to support@genmojionline.com.' },
    { question: 'How do I pay?', answer: 'By card. Stripe handles the payment, so we never see your card number.' },
  ],
  account: {
    title: 'Your plan',
    signIn: 'Sign in to see your plan.',
    noPlan: 'You’re on the free plan',
    noPlanBody: 'You can make 3 emoji a day for free.',
    seePlans: 'See what Pro adds',
    renews: (date) => `Renews on ${date}`,
    ends: (date) => `Ends on ${date}. You won’t be charged again.`,
    creditsTitle: 'Credits this month',
    creditsLeft: (left, limit) => `${left} of ${limit} left`,
    refills: (date) => `Refills on ${date}`,
    cancel: 'Cancel Pro',
    cancelTitle: 'Cancel Pro?',
    cancelBody: (date) => `You keep Pro until ${date}. After that you can still make 3 emoji a day for free.`,
    keep: 'Keep Pro',
    cancelling: 'Cancelling…',
    cancelFailed: 'That didn’t work. Try again, or write to support@genmojionline.com.',
    loadFailed: 'We couldn’t load your plan. Reload the page to try again.',
    billingHelp: 'Need a receipt or a new card on file? Write to support@genmojionline.com.',
  },
  success: {
    title: 'You’re Pro',
    body: 'Your 1,000 credits are ready. Go make something silly.',
    waiting: 'Payment received. Switching on Pro…',
    slow: 'This is taking longer than usual. Your payment went through, and Pro will show up in your account in a few minutes.',
    start: 'Make a genmoji',
  },
  cancelled: { title: 'Nothing was charged', body: 'You left checkout before paying. Everything free still works.', back: 'Back to pricing' },
  limit: {
    today: 'That’s all your emoji for today',
    todayBody: 'You get 3 more tomorrow. With Pro you get 1,000 credits a month, and one emoji takes 1.',
    month: 'You’ve used this month’s credits',
    monthBody: (date) => `They fill up again on ${date}.`,
    private: 'Private emoji come with Pro',
    privateBody: 'Without Pro, the emoji you make are public.',
    see: 'See Pro',
  },
};

const zh: PricingCopy = {
  metaTitle: '价格：免费做表情包，Pro 每月 1000 点 | Genmoji Online',
  metaDescription: '每天免费做 3 个表情。Pro 每月 5.99 美元，含 1000 点，还能把表情设为私密；按年付 45.99 美元。随时可以取消。',
  title: '先免费用，每天 3\u00a0个不够再升级',
  subtitle: '每个人每天都能做 3 个。Pro 留给停不下来的你。',
  monthly: '按月付',
  yearly: '按年付',
  save: (percent) => `省 ${percent}%`,
  free: {
    name: '免费',
    price: '$0',
    note: '注册免费账号就行，不用绑卡',
    features: ['每天 3 个，打字或传照片都行', '16 种画风全开放', '没有水印'],
    button: '做一个 Genmoji',
  },
  pro: {
    name: 'Pro',
    perMonth: '每月',
    billedMonthly: '按月扣款',
    billedYearly: (total) => `每年一次付 ${total}`,
    features: ['每月 1000 点', '每天做多少个都行，用完点数为止', '做出来的表情可以设为私密'],
    button: '开通 Pro',
    current: '你已经是 Pro',
  },
  opening: '正在打开付款页…',
  checkoutFailed: '付款页没打开，过一会儿再试。',
  mix: {
    title: '1000 点能做什么',
    body: '一个表情 1 点，一张贴纸 2 点。拖动滑块看看怎么搭配。',
    slider: '贴纸数量',
    stickers: '张贴纸',
    emoji: '个表情',
  },
  faqTitle: '关于付款',
  faq: [
    { question: '做一个要多少点？', answer: '任何画风的表情都是 1 点，贴纸 2 点。剩余点数就显示在你的名字旁边。' },
    { question: '没用完的点数会留到下个月吗？', answer: '不会。点数在每月的开通日补满，按年付也是每月补满。' },
    { question: '可以随时取消吗？', answer: '可以，在账户里就能取消。已经付过的时间内 Pro 照常可用，之后不再扣款。' },
    { question: '可以退款吗？', answer: '付款后 3 天内、用掉不超过 50 点，可以退款。写信到 support@genmojionline.com。' },
    { question: '怎么付款？', answer: '用银行卡付。付款由 Stripe 处理，我们看不到你的卡号。' },
  ],
  account: {
    title: '我的套餐',
    signIn: '登录后查看你的套餐。',
    noPlan: '你现在用的是免费版',
    noPlanBody: '每天可以免费做 3 个表情。',
    seePlans: '看看 Pro 多了什么',
    renews: (date) => `${date} 续费`,
    ends: (date) => `${date} 到期，之后不再扣款`,
    creditsTitle: '本月点数',
    creditsLeft: (left, limit) => `还剩 ${left} / ${limit}`,
    refills: (date) => `${date} 补满`,
    cancel: '取消 Pro',
    cancelTitle: '要取消 Pro 吗？',
    cancelBody: (date) => `Pro 会保留到 ${date}。之后每天仍可以免费做 3 个表情。`,
    keep: '继续用 Pro',
    cancelling: '正在取消…',
    cancelFailed: '没能取消，请再试一次，或写信到 support@genmojionline.com。',
    loadFailed: '没能读到你的套餐，刷新页面再试一次。',
    billingHelp: '需要收据，或者想换一张卡？写信到 support@genmojionline.com。',
  },
  success: {
    title: '你是 Pro 了',
    body: '1000 点已到账，去做点好玩的吧。',
    waiting: '已收到付款，正在开通 Pro…',
    slow: '开通比平时慢一些。付款已经成功，几分钟后就能在账户里看到 Pro。',
    start: '做一个 Genmoji',
  },
  cancelled: { title: '没有扣款', body: '你在付款前离开了。免费的功能都还能用。', back: '回到价格页' },
  limit: {
    today: '今天的次数用完了',
    todayBody: '明天还有 3 个。开通 Pro 每月有 1000 点，一个表情只要 1 点。',
    month: '本月的点数用完了',
    monthBody: (date) => `${date} 会重新补满。`,
    private: '私密表情是 Pro 的功能',
    privateBody: '没有 Pro 时，做出来的表情是公开的。',
    see: '看看 Pro',
  },
};

const ja: PricingCopy = {
  metaTitle: '料金：無料の絵文字メーカーとPro | Genmoji Online',
  metaDescription: '1日3個まで無料で絵文字を作成。Proは月額5.99ドルで1,000クレジット、年額45.99ドルで、絵文字を非公開にもできます。いつでも解約できます。',
  title: 'まずは無料で。1日3個で足りなくなったらPro。',
  subtitle: 'だれでも1日3個まで作れます。Proは、止まらなくなった人のために。',
  monthly: '月払い',
  yearly: '年払い',
  save: (percent) => `${percent}%お得`,
  free: {
    name: '無料',
    price: '$0',
    note: '無料アカウントだけ。カードは不要',
    features: ['言葉や写真から1日3個まで', '16種類のスタイルをすべて使える', '透かしなし'],
    button: 'Genmojiを作る',
  },
  pro: {
    name: 'Pro',
    perMonth: '/月',
    billedMonthly: '毎月のお支払い',
    billedYearly: (total) => `年に一度 ${total} のお支払い`,
    features: ['毎月1,000クレジット', 'クレジットがある限り、1日に何個でも', '作った絵文字を非公開にできる'],
    button: 'Proにする',
    current: 'Proをご利用中です',
  },
  opening: 'お支払い画面を開いています…',
  checkoutFailed: 'お支払い画面を開けませんでした。少し待ってからお試しください。',
  mix: {
    title: '1,000クレジットでできること',
    body: '絵文字は1クレジット、ステッカーは2クレジット。スライドして組み合わせを見てみましょう。',
    slider: 'ステッカーの枚数',
    stickers: '枚のステッカー',
    emoji: '個の絵文字',
  },
  faqTitle: 'お支払いについて',
  faq: [
    { question: '1個作るのに何クレジット必要ですか？', answer: '絵文字はどのスタイルでも1クレジット、ステッカーは2クレジットです。残りは名前の横に表示されます。' },
    { question: 'クレジットは繰り越せますか？', answer: '繰り越せません。毎月、登録した日に補充されます。年払いでも同じです。' },
    { question: 'いつでも解約できますか？', answer: 'はい、アカウントから解約できます。お支払い済みの期間が終わるまでProを使え、その後の請求はありません。' },
    { question: '返金はできますか？', answer: 'お支払いから3日以内で、使用が50クレジット以下なら返金できます。support@genmojionline.com までご連絡ください。' },
    { question: '支払い方法は？', answer: 'カード払いです。決済はStripeが行うため、当サイトにカード番号は渡りません。' },
  ],
  account: {
    title: 'ご利用中のプラン',
    signIn: 'ログインするとプランを確認できます。',
    noPlan: '無料プランをご利用中です',
    noPlanBody: '1日3個まで無料で作れます。',
    seePlans: 'Proでできることを見る',
    renews: (date) => `${date} に更新`,
    ends: (date) => `${date} に終了。以降の請求はありません。`,
    creditsTitle: '今月のクレジット',
    creditsLeft: (left, limit) => `残り ${left} / ${limit}`,
    refills: (date) => `${date} に補充`,
    cancel: 'Proを解約',
    cancelTitle: 'Proを解約しますか？',
    cancelBody: (date) => `${date} まではProを使えます。その後も1日3個まで無料で作れます。`,
    keep: 'Proを続ける',
    cancelling: '解約しています…',
    cancelFailed: '解約できませんでした。もう一度お試しいただくか、support@genmojionline.com までご連絡ください。',
    loadFailed: 'プランを読み込めませんでした。ページを再読み込みしてください。',
    billingHelp: '領収書やカードの変更は support@genmojionline.com までご連絡ください。',
  },
  success: {
    title: 'Proになりました',
    body: '1,000クレジットが使えます。さっそく遊んでみましょう。',
    waiting: 'お支払いを確認しました。Proを有効にしています…',
    slow: 'いつもより時間がかかっています。お支払いは完了しており、数分でアカウントにProが表示されます。',
    start: 'Genmojiを作る',
  },
  cancelled: { title: '請求はありません', body: 'お支払いの前に画面を閉じました。無料の機能はそのまま使えます。', back: '料金に戻る' },
  limit: {
    today: '今日の分はここまでです',
    todayBody: '明日また3個作れます。Proなら毎月1,000クレジット。絵文字は1個につき1クレジットです。',
    month: '今月のクレジットを使い切りました',
    monthBody: (date) => `${date} にまた補充されます。`,
    private: '非公開の絵文字はProの機能です',
    privateBody: 'Proでない場合、作った絵文字は公開されます。',
    see: 'Proを見る',
  },
};

const fr: PricingCopy = {
  metaTitle: 'Tarifs : créateur d’emoji gratuit et Pro | Genmoji Online',
  metaDescription: 'Créez 3 emojis par jour gratuitement. Pro : 5,99 $ par mois pour 1 000 crédits, ou 45,99 $ par an, et vos emojis peuvent rester privés. Résiliable à tout moment.',
  title: 'Commencez gratuitement. Passez Pro si 3 par jour ne suffisent pas.',
  subtitle: 'Chacun peut créer 3 emojis par jour. Pro, c’est pour ceux qui ne s’arrêtent plus.',
  monthly: 'Par mois',
  yearly: 'Par an',
  save: (percent) => `−${percent} %`,
  free: {
    name: 'Gratuit',
    price: '0 $',
    note: 'Un compte gratuit, sans carte',
    features: ['3 emojis par jour, à partir d’un texte ou d’une photo', 'Les 16 styles de dessin', 'Sans filigrane'],
    button: 'Créer un Genmoji',
  },
  pro: {
    name: 'Pro',
    perMonth: 'par mois',
    billedMonthly: 'Facturé chaque mois',
    billedYearly: (total) => `${total} facturés une fois par an`,
    features: ['1 000 crédits chaque mois', 'Autant par jour que vos crédits le permettent', 'Vos emojis peuvent rester privés'],
    button: 'Passer Pro',
    current: 'Vous êtes Pro',
  },
  opening: 'Ouverture du paiement…',
  checkoutFailed: 'La page de paiement ne s’est pas ouverte. Réessayez dans un instant.',
  mix: {
    title: 'Ce que permettent 1 000 crédits',
    body: 'Un emoji coûte 1 crédit, un sticker 2. Faites glisser pour trouver votre équilibre.',
    slider: 'Nombre de stickers',
    stickers: 'stickers',
    emoji: 'emojis',
  },
  faqTitle: 'À propos du paiement',
  faq: [
    { question: 'Combien coûte une image ?', answer: '1 crédit pour un emoji, quel que soit le style, 2 pour un sticker. Ce qu’il vous reste s’affiche à côté de votre nom.' },
    { question: 'Les crédits sont-ils reportés ?', answer: 'Non. Ils sont renouvelés chaque mois à la date de votre abonnement, même avec l’offre annuelle.' },
    { question: 'Puis-je résilier à tout moment ?', answer: 'Oui, depuis votre compte. Pro reste actif jusqu’à la fin de la période payée, puis plus rien n’est prélevé.' },
    { question: 'Puis-je être remboursé ?', answer: 'Oui, dans les 3 jours suivant le paiement si vous avez utilisé 50 crédits au plus. Écrivez à support@genmojionline.com.' },
    { question: 'Comment payer ?', answer: 'Par carte. Le paiement est géré par Stripe : nous ne voyons jamais votre numéro de carte.' },
  ],
  account: {
    title: 'Votre offre',
    signIn: 'Connectez-vous pour voir votre offre.',
    noPlan: 'Vous utilisez l’offre gratuite',
    noPlanBody: 'Vous pouvez créer 3 emojis par jour gratuitement.',
    seePlans: 'Voir ce qu’ajoute Pro',
    renews: (date) => `Renouvellement le ${date}`,
    ends: (date) => `Se termine le ${date}. Plus aucun prélèvement ensuite.`,
    creditsTitle: 'Crédits du mois',
    creditsLeft: (left, limit) => `${left} sur ${limit} restants`,
    refills: (date) => `Renouvelés le ${date}`,
    cancel: 'Résilier Pro',
    cancelTitle: 'Résilier Pro ?',
    cancelBody: (date) => `Vous gardez Pro jusqu’au ${date}. Ensuite, vous pouvez toujours créer 3 emojis par jour gratuitement.`,
    keep: 'Garder Pro',
    cancelling: 'Résiliation…',
    cancelFailed: 'La résiliation a échoué. Réessayez ou écrivez à support@genmojionline.com.',
    loadFailed: 'Impossible de charger votre offre. Rechargez la page pour réessayer.',
    billingHelp: 'Besoin d’un reçu ou d’une nouvelle carte ? Écrivez à support@genmojionline.com.',
  },
  success: {
    title: 'Vous êtes Pro',
    body: 'Vos 1 000 crédits sont prêts. À vous de jouer.',
    waiting: 'Paiement reçu. Activation de Pro…',
    slow: 'C’est plus long que d’habitude. Votre paiement est passé, et Pro apparaîtra dans votre compte d’ici quelques minutes.',
    start: 'Créer un Genmoji',
  },
  cancelled: { title: 'Rien n’a été débité', body: 'Vous avez quitté le paiement avant la fin. Tout ce qui est gratuit fonctionne toujours.', back: 'Retour aux tarifs' },
  limit: {
    today: 'Vos emojis du jour sont épuisés',
    todayBody: 'Vous en aurez 3 autres demain. Avec Pro, vous avez 1 000 crédits par mois, et un emoji en coûte 1.',
    month: 'Vos crédits du mois sont épuisés',
    monthBody: (date) => `Ils seront renouvelés le ${date}.`,
    private: 'Les emojis privés sont réservés à Pro',
    privateBody: 'Sans Pro, les emojis que vous créez sont publics.',
    see: 'Voir Pro',
  },
};

const ALL: Record<string, PricingCopy> = { en, zh, ja, fr };

export const getPricingCopy = (locale: string): PricingCopy => ALL[locale] ?? en;

export const money = (amount: number, locale: string) =>
  new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol' }).format(amount);
