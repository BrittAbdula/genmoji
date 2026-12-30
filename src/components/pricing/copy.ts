import type { Question } from '@/components/site/blocks';
import { FREE_PICTURES } from '@/lib/free-pictures';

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
  mix: { title: string; body: string; slider: string; gifs: string; stills: string; typed: string };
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
  success: { title: string; body: string; waiting: string; slow: string; board: string; start: string };
  cancelled: { title: string; body: string; back: string };
  /** Shown when the typed-emoji form can't go on. */
  limit: { today: string; todayBody: string; month: string; monthBody: (date: string) => string; private: string; privateBody: string; see: string; own: string };
}

const en: PricingCopy = {
  metaTitle: 'Pricing: Free Emoji Maker and Pro | Genmoji Online',
  metaDescription: `Make ${FREE_PICTURES} emoji and GIFs of you and a friend for free, without an account. Pro is $5.99 a month for 1,000 credits, or $45.99 a year. Cancel anytime.`,
  title: `Start free. Go Pro when ${FREE_PICTURES} isn’t enough.`,
  subtitle: `Every board comes with ${FREE_PICTURES} free pictures. Pro is for the two of you who can’t stop.`,
  monthly: 'Monthly',
  yearly: 'Yearly',
  save: (percent) => `Save ${percent}%`,
  free: {
    name: 'Free',
    price: '$0',
    note: 'No account, no card',
    features: [`${FREE_PICTURES} pictures on every board, stills and GIFs`, 'All 30 emoji, for both of you', 'No watermark', '3 emoji a day from a text description, with a free account'],
    button: 'Make my emoji',
  },
  pro: {
    name: 'Pro',
    perMonth: 'a month',
    billedMonthly: 'Billed monthly',
    billedYearly: (total) => `${total} billed once a year`,
    features: ['1,000 credits every month', `Keep drawing on a board after its ${FREE_PICTURES} free pictures`, 'Keeps going on busy days, when free boards pause', 'Emoji made from text can stay private'],
    button: 'Get Pro',
    current: 'You have Pro',
  },
  opening: 'Opening checkout…',
  checkoutFailed: 'Checkout didn’t open. Try again in a moment.',
  mix: {
    title: 'What 1,000 credits get you',
    body: 'A moving GIF of two people takes 20 credits, a still picture 10. Slide to find your mix.',
    slider: 'Number of moving GIFs',
    gifs: 'moving GIFs of you two',
    stills: 'still pictures',
    typed: 'Or spend them on emoji from text: 1 credit each, 2 for stickers.',
  },
  faqTitle: 'About paying',
  faq: [
    { question: `What counts as one of the ${FREE_PICTURES} pictures?`, answer: 'Every still or GIF you draw on a board, including redraws. Your avatars don’t count, and neither do pictures that fail. One of them is kept for a picture of the two of you, so playing alone never uses it up.' },
    { question: 'Does my friend need Pro too?', answer: 'No. If one of you has Pro, that person can keep drawing, and you both see the results on your shared board.' },
    { question: 'Do credits carry over?', answer: 'No. They refill every month on the day you subscribed, on the yearly plan too.' },
    { question: 'Can I cancel anytime?', answer: 'Yes, in your account. Pro stays on until the end of the time you’ve paid for, and you aren’t charged again.' },
    { question: 'Can I get a refund?', answer: 'Yes, within 3 days of paying if you’ve used no more than 50 credits. Write to support@genmojionline.com.' },
    { question: 'How do I pay?', answer: 'By card. Stripe handles the payment, so we never see your card number.' },
  ],
  account: {
    title: 'Your plan',
    signIn: 'Sign in to see your plan.',
    noPlan: 'You’re on the free plan',
    noPlanBody: `Every board comes with ${FREE_PICTURES} free pictures.`,
    seePlans: 'See what Pro adds',
    renews: (date) => `Renews on ${date}`,
    ends: (date) => `Ends on ${date}. You won’t be charged again.`,
    creditsTitle: 'Credits this month',
    creditsLeft: (left, limit) => `${left} of ${limit} left`,
    refills: (date) => `Refills on ${date}`,
    cancel: 'Cancel Pro',
    cancelTitle: 'Cancel Pro?',
    cancelBody: (date) => `You keep Pro until ${date}. After that your boards stay, with their free pictures.`,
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
    board: 'Back to my board',
    start: 'Make my emoji',
  },
  cancelled: { title: 'Nothing was charged', body: 'You left checkout before paying. Everything free still works.', back: 'Back to pricing' },
  limit: {
    today: 'That’s all your typed emoji for today',
    todayBody: 'You get 3 more tomorrow. With Pro you get 1,000 credits a month, and one typed emoji takes 1.',
    month: 'You’ve used this month’s credits',
    monthBody: (date) => `They fill up again on ${date}.`,
    private: 'Private emoji come with Pro',
    privateBody: 'Without Pro, emoji you make from text appear in the public gallery.',
    see: 'See Pro',
    own: 'Make emoji of my face, free',
  },
};

const zh: PricingCopy = {
  metaTitle: '价格：免费做表情包，Pro 每月 1000 点 | Genmoji Online',
  metaDescription: `不用注册，免费做 ${FREE_PICTURES} 张你和朋友的表情和动图。Pro 每月 5.99 美元，含 1000 点；按年付 45.99 美元。随时可以取消。`,
  title: `先免费玩，${FREE_PICTURES}\u00a0张不够再升级`,
  subtitle: `每个表情板都能免费画 ${FREE_PICTURES} 张。Pro 留给停不下来的你俩。`,
  monthly: '按月付',
  yearly: '按年付',
  save: (percent) => `省 ${percent}%`,
  free: {
    name: '免费',
    price: '$0',
    note: '不用注册，不用绑卡',
    features: [`每个表情板 ${FREE_PICTURES} 张，静态和动图都算`, '30 个表情全开放，两个人都能用', '没有水印', '注册后每天可以打字生成 3 个表情'],
    button: '做我的表情',
  },
  pro: {
    name: 'Pro',
    perMonth: '每月',
    billedMonthly: '按月扣款',
    billedYearly: (total) => `每年一次付 ${total}`,
    features: ['每月 1000 点', `表情板的 ${FREE_PICTURES} 张免费额度用完后，可以接着画`, '高峰期免费表情板暂停时，你照样能画', '打字生成的表情可以设为私密'],
    button: '开通 Pro',
    current: '你已经是 Pro',
  },
  opening: '正在打开付款页…',
  checkoutFailed: '付款页没打开，过一会儿再试。',
  mix: {
    title: '1000 点能做什么',
    body: '一张双人动图 20 点，一张静态图 10 点。拖动滑块看看怎么搭配。',
    slider: '动图数量',
    gifs: '张你俩的动图',
    stills: '张静态图',
    typed: '也可以用来打字生成表情：每个 1 点，贴纸 2 点。',
  },
  faqTitle: '关于付款',
  faq: [
    { question: `${FREE_PICTURES} 张是怎么算的？`, answer: '在表情板上画的每张静态图或动图都算一张，重画也算。头像不算，画失败的也不算。其中一张专门留给你俩的合照，一个人玩不会用掉它。' },
    { question: '朋友也要开通 Pro 吗？', answer: '不用。你俩有一个人是 Pro，这个人就能接着画，画好的两个人都能在表情板上看到。' },
    { question: '没用完的点数会留到下个月吗？', answer: '不会。点数在每月的开通日补满，按年付也是每月补满。' },
    { question: '可以随时取消吗？', answer: '可以，在账户里就能取消。已经付过的时间内 Pro 照常可用，之后不再扣款。' },
    { question: '可以退款吗？', answer: '付款后 3 天内、用掉不超过 50 点，可以退款。写信到 support@genmojionline.com。' },
    { question: '怎么付款？', answer: '用银行卡付。付款由 Stripe 处理，我们看不到你的卡号。' },
  ],
  account: {
    title: '我的套餐',
    signIn: '登录后查看你的套餐。',
    noPlan: '你现在用的是免费版',
    noPlanBody: `每个表情板都能免费画 ${FREE_PICTURES} 张。`,
    seePlans: '看看 Pro 多了什么',
    renews: (date) => `${date} 续费`,
    ends: (date) => `${date} 到期，之后不再扣款`,
    creditsTitle: '本月点数',
    creditsLeft: (left, limit) => `还剩 ${left} / ${limit}`,
    refills: (date) => `${date} 补满`,
    cancel: '取消 Pro',
    cancelTitle: '要取消 Pro 吗？',
    cancelBody: (date) => `Pro 会保留到 ${date}。之后你的表情板还在，免费额度照常能用。`,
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
    board: '回到我的表情板',
    start: '做我的表情',
  },
  cancelled: { title: '没有扣款', body: '你在付款前离开了。免费的功能都还能用。', back: '回到价格页' },
  limit: {
    today: '今天的打字生成次数用完了',
    todayBody: '明天还有 3 个。开通 Pro 每月有 1000 点，打字生成一个只要 1 点。',
    month: '本月的点数用完了',
    monthBody: (date) => `${date} 会重新补满。`,
    private: '私密表情是 Pro 的功能',
    privateBody: '没有 Pro 时，打字生成的表情会出现在公开画廊里。',
    see: '看看 Pro',
    own: '用我的脸做表情，免费',
  },
};

const ja: PricingCopy = {
  metaTitle: '料金：無料の絵文字メーカーとPro | Genmoji Online',
  metaDescription: `アカウントなしで、自分と友だちの絵文字とGIFを${FREE_PICTURES}枚まで無料で作成。Proは月額5.99ドルで1,000クレジット、年額45.99ドル。いつでも解約できます。`,
  title: `まずは無料で。${FREE_PICTURES}枚で足りなくなったらPro。`,
  subtitle: `どのボードも${FREE_PICTURES}枚まで無料。Proは、止まらなくなったふたりのために。`,
  monthly: '月払い',
  yearly: '年払い',
  save: (percent) => `${percent}%お得`,
  free: {
    name: '無料',
    price: '$0',
    note: 'アカウントもカードも不要',
    features: [`ボードごとに${FREE_PICTURES}枚、静止画もGIFも`, '30種類の絵文字をふたりとも使える', '透かしなし', '無料アカウントで、文章から1日3個まで作成'],
    button: '絵文字になる',
  },
  pro: {
    name: 'Pro',
    perMonth: '/月',
    billedMonthly: '毎月のお支払い',
    billedYearly: (total) => `年に一度 ${total} のお支払い`,
    features: ['毎月1,000クレジット', `無料の${FREE_PICTURES}枚を使い切ったボードでも描き続けられる`, '混雑して無料ボードが止まる日も使える', '文章から作った絵文字を非公開にできる'],
    button: 'Proにする',
    current: 'Proをご利用中です',
  },
  opening: 'お支払い画面を開いています…',
  checkoutFailed: 'お支払い画面を開けませんでした。少し待ってからお試しください。',
  mix: {
    title: '1,000クレジットでできること',
    body: 'ふたりのGIFは20クレジット、静止画は10クレジット。スライドして組み合わせを見てみましょう。',
    slider: 'GIFの枚数',
    gifs: '枚のふたりのGIF',
    stills: '枚の静止画',
    typed: '文章から作る絵文字にも使えます。1個1クレジット、ステッカーは2クレジット。',
  },
  faqTitle: 'お支払いについて',
  faq: [
    { question: `${FREE_PICTURES}枚には何が含まれますか？`, answer: 'ボードで描いた静止画とGIFのすべてで、描き直しも1枚と数えます。アバターと、失敗した絵は数えません。そのうち1枚はふたりの絵のためにとってあり、ひとりで遊んでもなくなりません。' },
    { question: '友だちもProが必要ですか？', answer: 'いいえ。どちらかがProなら、その人が描き続けられます。できた絵はふたりのボードに表示されます。' },
    { question: 'クレジットは繰り越せますか？', answer: '繰り越せません。毎月、登録した日に補充されます。年払いでも同じです。' },
    { question: 'いつでも解約できますか？', answer: 'はい、アカウントから解約できます。お支払い済みの期間が終わるまでProを使え、その後の請求はありません。' },
    { question: '返金はできますか？', answer: 'お支払いから3日以内で、使用が50クレジット以下なら返金できます。support@genmojionline.com までご連絡ください。' },
    { question: '支払い方法は？', answer: 'カード払いです。決済はStripeが行うため、当サイトにカード番号は渡りません。' },
  ],
  account: {
    title: 'ご利用中のプラン',
    signIn: 'ログインするとプランを確認できます。',
    noPlan: '無料プランをご利用中です',
    noPlanBody: `どのボードも${FREE_PICTURES}枚まで無料です。`,
    seePlans: 'Proでできることを見る',
    renews: (date) => `${date} に更新`,
    ends: (date) => `${date} に終了。以降の請求はありません。`,
    creditsTitle: '今月のクレジット',
    creditsLeft: (left, limit) => `残り ${left} / ${limit}`,
    refills: (date) => `${date} に補充`,
    cancel: 'Proを解約',
    cancelTitle: 'Proを解約しますか？',
    cancelBody: (date) => `${date} まではProを使えます。その後もボードは残り、無料枠はそのまま使えます。`,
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
    board: '自分のボードに戻る',
    start: '絵文字になる',
  },
  cancelled: { title: '請求はありません', body: 'お支払いの前に画面を閉じました。無料の機能はそのまま使えます。', back: '料金に戻る' },
  limit: {
    today: '今日の文章からの作成は終了です',
    todayBody: '明日また3個作れます。Proなら毎月1,000クレジット。文章からの作成は1個につき1クレジットです。',
    month: '今月のクレジットを使い切りました',
    monthBody: (date) => `${date} にまた補充されます。`,
    private: '非公開の絵文字はProの機能です',
    privateBody: 'Proでない場合、文章から作った絵文字は公開ギャラリーに表示されます。',
    see: 'Proを見る',
    own: '自分の顔で絵文字を作る（無料）',
  },
};

const fr: PricingCopy = {
  metaTitle: 'Tarifs : créateur d’emoji gratuit et Pro | Genmoji Online',
  metaDescription: `Créez ${FREE_PICTURES} emojis et GIF de vous et d’un ami gratuitement, sans compte. Pro : 5,99 $ par mois pour 1 000 crédits, ou 45,99 $ par an. Résiliable à tout moment.`,
  title: `Commencez gratuitement. Passez Pro si ${FREE_PICTURES} images ne suffisent pas.`,
  subtitle: `Chaque tableau comprend ${FREE_PICTURES} images gratuites. Pro, c’est pour les duos qui ne s’arrêtent plus.`,
  monthly: 'Par mois',
  yearly: 'Par an',
  save: (percent) => `−${percent} %`,
  free: {
    name: 'Gratuit',
    price: '0 $',
    note: 'Sans compte ni carte',
    features: [`${FREE_PICTURES} images par tableau, fixes ou animées`, 'Les 30 emojis, pour vous deux', 'Sans filigrane', '3 emojis décrits par jour, avec un compte gratuit'],
    button: 'Créer mon emoji',
  },
  pro: {
    name: 'Pro',
    perMonth: 'par mois',
    billedMonthly: 'Facturé chaque mois',
    billedYearly: (total) => `${total} facturés une fois par an`,
    features: ['1 000 crédits chaque mois', `Continuez un tableau après ses ${FREE_PICTURES} images gratuites`, 'Disponible les jours d’affluence, quand les tableaux gratuits sont en pause', 'Les emojis décrits peuvent rester privés'],
    button: 'Passer Pro',
    current: 'Vous êtes Pro',
  },
  opening: 'Ouverture du paiement…',
  checkoutFailed: 'La page de paiement ne s’est pas ouverte. Réessayez dans un instant.',
  mix: {
    title: 'Ce que permettent 1 000 crédits',
    body: 'Un GIF à deux coûte 20 crédits, une image fixe 10. Faites glisser pour trouver votre équilibre.',
    slider: 'Nombre de GIF animés',
    gifs: 'GIF animés de vous deux',
    stills: 'images fixes',
    typed: 'Utilisables aussi pour les emojis décrits : 1 crédit chacun, 2 pour un sticker.',
  },
  faqTitle: 'À propos du paiement',
  faq: [
    { question: `Qu’est-ce qui compte dans les ${FREE_PICTURES} images ?`, answer: 'Chaque image fixe ou GIF dessiné sur un tableau, y compris les nouvelles versions. Les avatars et les images ratées ne comptent pas. L’une d’elles est gardée pour une image de vous deux : jouer seul ne l’utilise pas.' },
    { question: 'Mon ami doit-il aussi être Pro ?', answer: 'Non. Si l’un de vous est Pro, cette personne peut continuer à dessiner et vous voyez tous les deux le résultat sur le tableau commun.' },
    { question: 'Les crédits sont-ils reportés ?', answer: 'Non. Ils sont renouvelés chaque mois à la date de votre abonnement, même avec l’offre annuelle.' },
    { question: 'Puis-je résilier à tout moment ?', answer: 'Oui, depuis votre compte. Pro reste actif jusqu’à la fin de la période payée, puis plus rien n’est prélevé.' },
    { question: 'Puis-je être remboursé ?', answer: 'Oui, dans les 3 jours suivant le paiement si vous avez utilisé 50 crédits au plus. Écrivez à support@genmojionline.com.' },
    { question: 'Comment payer ?', answer: 'Par carte. Le paiement est géré par Stripe : nous ne voyons jamais votre numéro de carte.' },
  ],
  account: {
    title: 'Votre offre',
    signIn: 'Connectez-vous pour voir votre offre.',
    noPlan: 'Vous utilisez l’offre gratuite',
    noPlanBody: `Chaque tableau comprend ${FREE_PICTURES} images gratuites.`,
    seePlans: 'Voir ce qu’ajoute Pro',
    renews: (date) => `Renouvellement le ${date}`,
    ends: (date) => `Se termine le ${date}. Plus aucun prélèvement ensuite.`,
    creditsTitle: 'Crédits du mois',
    creditsLeft: (left, limit) => `${left} sur ${limit} restants`,
    refills: (date) => `Renouvelés le ${date}`,
    cancel: 'Résilier Pro',
    cancelTitle: 'Résilier Pro ?',
    cancelBody: (date) => `Vous gardez Pro jusqu’au ${date}. Ensuite, vos tableaux restent, avec leurs images gratuites.`,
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
    board: 'Revenir à mon tableau',
    start: 'Créer mon emoji',
  },
  cancelled: { title: 'Rien n’a été débité', body: 'Vous avez quitté le paiement avant la fin. Tout ce qui est gratuit fonctionne toujours.', back: 'Retour aux tarifs' },
  limit: {
    today: 'Vos emojis décrits du jour sont épuisés',
    todayBody: 'Vous en aurez 3 autres demain. Avec Pro, vous avez 1 000 crédits par mois, et un emoji décrit en coûte 1.',
    month: 'Vos crédits du mois sont épuisés',
    monthBody: (date) => `Ils seront renouvelés le ${date}.`,
    private: 'Les emojis privés sont réservés à Pro',
    privateBody: 'Sans Pro, les emojis que vous décrivez apparaissent dans la galerie publique.',
    see: 'Voir Pro',
    own: 'Faire des emojis de ma tête, gratuitement',
  },
};

const ALL: Record<string, PricingCopy> = { en, zh, ja, fr };

export const getPricingCopy = (locale: string): PricingCopy => ALL[locale] ?? en;

export const money = (amount: number, locale: string) =>
  new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol' }).format(amount);
