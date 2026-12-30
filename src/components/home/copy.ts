import { FREE_PICTURES } from '@/lib/free-pictures';
import type { EmojiKey } from './emojis';

/** Text of the homepage. It sits next to the page because no other page needs it. */
export interface HomeCopy {
  metaTitle: string;
  metaDescription: string;
  title: string;
  subtitle: string;
  become: (char: string) => string;
  promise: string;
  resume: string;
  pickEmoji: string;
  drop: string;
  you: string;
  friend: string;
  friendJoins: string;
  selfieAlt: [string, string];
  names: Record<EmojiKey, string>;
  pairAlt: (name: string) => string;
  how: {
    title: string;
    drag: string;
    joined: string;
    reset: string;
    soloAlt: string;
    steps: { title: string; body: string }[];
  };
  chat: {
    title: string;
    body: string;
    opening: [string, string];
    /** What the friend answers to each emoji. */
    replies: { key: EmojiKey; reply: string }[];
    label: string;
  };
  pairs: { title: string; body: string; items: { key: EmojiKey; title: string; body: string }[] };
  faqTitle: string;
  faq: { question: string; answer: string }[];
  closing: string;
}

const en: HomeCopy = {
  metaTitle: 'Emoji Maker: Turn Your Photo Into a Genmoji | Genmoji Online',
  metaDescription: 'Free online emoji maker. Add a selfie, tap one of 30 emoji and become it. Invite a friend and you both move in one GIF. No app and no sign-up.',
  title: 'Turn yourself into an emoji',
  subtitle: 'Pick one and add a selfie. When a friend adds theirs, the two of you start moving.',
  become: (char) => `Turn me into ${char}`,
  promise: 'Free. No sign-up, nothing to install.',
  resume: 'Back to my board',
  pickEmoji: 'Pick an emoji',
  drop: 'Drop your photo here',
  you: 'You',
  friend: 'Friend',
  friendJoins: 'joins with your link',
  selfieAlt: ['Selfie of a man with curly hair and round glasses', 'Selfie of a woman with a red bob'],
  names: {
    dino: 'dinosaur', boba: 'bubble tea', crown: 'crown', rocket: 'rocket', heart: 'heart', taco: 'taco', party: 'party face', melt: 'melting face',
    cat: 'cat', cake: 'birthday cake', joy: 'tears of joy', rage: 'angry face', unicorn: 'unicorn', ghost: 'ghost', pizza: 'pizza', sob: 'crying face',
    hearteyes: 'heart eyes', frog: 'frog', scream: 'screaming face', cool: 'sunglasses', clown: 'clown', think: 'thinking face', sleep: 'sleeping face',
    eyeroll: 'eye roll', avocado: 'avocado', ramen: 'ramen', cactus: 'cactus', money: 'flying money', fire: 'fire', poop: 'poop',
  },
  pairAlt: (name) => `Animated emoji of two friends: ${name}`,
  how: {
    title: 'Alone you hold still. Together you move.',
    drag: 'Drag your friend in',
    joined: 'And now you both move',
    reset: 'Take them out again',
    soloAlt: 'Emoji of one man in a party hat, standing still',
    steps: [
      { title: 'Add your selfie', body: 'One clear photo of your face. You’re an emoji about half a minute later.' },
      { title: 'Send your link', body: 'Your friend opens it in the browser and adds their own photo.' },
      { title: 'Tap any of 30 emoji', body: 'Each one becomes a looping GIF of the two of you. Send it or save it.' },
    ],
  },
  chat: {
    title: 'Say it with both your faces',
    body: 'Tap one to send it. They’re ordinary GIFs, so they go wherever you already chat.',
    opening: ['did you eat the last slice??', 'define “last”'],
    replies: [
      { key: 'crown', reply: 'give it BACK' },
      { key: 'heart', reply: 'ok that one’s going on my wall' },
      { key: 'melt', reply: 'same. it’s 3 p.m.' },
      { key: 'rage', reply: 'I said I was sorry!!' },
      { key: 'party', reply: 'it’s FRIDAY' },
      { key: 'sob', reply: 'who hurt us' },
    ],
    label: 'Sample chat',
  },
  pairs: {
    title: 'Which pair are you?',
    body: 'Personalized emoji of couples, best friends or the whole family, two at a time.',
    items: [
      { key: 'hearteyes', title: 'Couples', body: 'Couple emoji with your real faces, for the good-morning text.' },
      { key: 'crown', title: 'Best friends', body: 'Still fighting over the same crown.' },
      { key: 'cake', title: 'Birthdays', body: 'Jump out of the cake together, even from two cities.' },
      { key: 'rage', title: 'Siblings', body: 'Says what you were about to type.' },
      { key: 'pizza', title: 'Roommates', body: 'One slice left. Two of you.' },
      { key: 'sleep', title: 'Work friends', body: 'For the meeting that could have been an email.' },
    ],
  },
  faqTitle: 'Questions people ask',
  faq: [
    { question: 'How do I make an emoji of myself?', answer: 'Pick one of the 30 emoji above, add a clear photo of your face and type your name. About half a minute later you have an avatar, and every emoji you tap turns into you.' },
    { question: 'Is it really free?', answer: `Yes. Each board comes with ${FREE_PICTURES} free pictures and you don’t need an account. If you want to keep drawing after that, Pro costs $5.99 a month.` },
    { question: 'How is this different from Apple’s Genmoji?', answer: 'Apple’s Genmoji needs Apple Intelligence. On an iPhone, that means a 15 Pro or newer. Genmoji Online runs in the browser on any phone or computer. Each of you adds your own photo from your own phone, and pictures of two people come out as moving GIFs. We’re an independent site and not affiliated with Apple.' },
    { question: 'What happens to my photo?', answer: 'It goes to a third-party image service that draws your avatar, and it is deleted after 24 hours. We don’t keep the photo. The avatar and emoji stay on your board, which only opens with its link, until you delete the board.' },
    { question: 'Can I use the emoji in WhatsApp, iMessage or Discord?', answer: 'Yes. Emoji of one person are PNG images and emoji of two people are GIFs, both with a transparent background. Send them from the board or save them and attach them like any picture.' },
    { question: 'Does my friend need an account or an app?', answer: 'No. They open your link in the browser, add a photo and they’re in.' },
  ],
  closing: 'Go on, be a taco',
};

const zh: HomeCopy = {
  metaTitle: '表情包制作：把照片变成你的 Genmoji 表情 | Genmoji Online',
  metaDescription: '免费在线做表情包。传一张自拍，点一下就变成 30 个表情里的任意一个。拉上朋友，你俩一起变成会动的 GIF。不用下载，也不用注册。',
  title: '把自己\u200b变成表情',
  subtitle: '选一个表情，传一张自拍。朋友也传一张，你俩就动起来。',
  become: (char) => `我要变 ${char}`,
  promise: '免费，不用注册，也不用安装。',
  resume: '回到我的表情板',
  pickEmoji: '选一个表情',
  drop: '把照片放在这里',
  you: '你',
  friend: '朋友',
  friendJoins: '用你的链接加入',
  selfieAlt: ['卷发、戴圆框眼镜的男生自拍', '红色短发的女生自拍'],
  names: {
    dino: '恐龙', boba: '奶茶', crown: '皇冠', rocket: '火箭', heart: '爱心', taco: '塔可', party: '庆祝', melt: '融化', cat: '猫', cake: '生日蛋糕',
    joy: '笑哭', rage: '生气', unicorn: '独角兽', ghost: '幽灵', pizza: '披萨', sob: '大哭', hearteyes: '花痴', frog: '青蛙', scream: '尖叫', cool: '墨镜',
    clown: '小丑', think: '思考', sleep: '睡觉', eyeroll: '翻白眼', avocado: '牛油果', ramen: '拉面', cactus: '仙人掌', money: '钱飞了', fire: '火', poop: '便便',
  },
  pairAlt: (name) => `两个朋友的动态表情：${name}`,
  how: {
    title: '一个人是静态的，两个人就动起来',
    drag: '把朋友拖进来',
    joined: '你俩动起来了',
    reset: '再把 TA 拿出去',
    soloAlt: '一个戴派对帽的男生表情，静止不动',
    steps: [
      { title: '传一张自拍', body: '一张清楚的正脸照就行，大约半分钟就画好。' },
      { title: '把链接发给朋友', body: '朋友用浏览器打开，自己传一张照片。' },
      { title: '30 个表情随便点', body: '每个都变成你俩的循环动图，直接发送或存下来。' },
    ],
  },
  chat: {
    title: '用你俩的脸说话',
    body: '点一个就发出去。它们就是普通的 GIF，平时在哪聊天就发到哪。',
    opening: ['最后一块披萨是不是你吃的？？', '你先定义一下“最后”'],
    replies: [
      { key: 'crown', reply: '还给我！！' },
      { key: 'heart', reply: '这张我要设成壁纸' },
      { key: 'melt', reply: '同款下午三点' },
      { key: 'rage', reply: '我都道歉了！' },
      { key: 'party', reply: '周五啦！！' },
      { key: 'sob', reply: '谁欺负我们了' },
    ],
    label: '聊天示例',
  },
  pairs: {
    title: '你们是哪一对？',
    body: '情侣、闺蜜、兄弟、家人，两个人就能做一套专属表情包。',
    items: [
      { key: 'hearteyes', title: '情侣', body: '用你俩真实的脸做情侣表情包，早安就发它。' },
      { key: 'crown', title: '死党', body: '到现在还在抢同一顶皇冠。' },
      { key: 'cake', title: '过生日', body: '隔着两座城，也能一起从蛋糕里蹦出来。' },
      { key: 'rage', title: '兄弟姐妹', body: '替你说出正要打的那句话。' },
      { key: 'pizza', title: '室友', body: '只剩一块，你们有两个人。' },
      { key: 'sleep', title: '同事', body: '献给本来发封邮件就行的会。' },
    ],
  },
  faqTitle: '大家常问的',
  faq: [
    { question: '怎么把自己做成表情包？', answer: '在上面的 30 个表情里选一个，传一张清楚的正脸照，写上名字。大约半分钟头像就画好了，之后点哪个表情，你就变成哪个。' },
    { question: '真的免费吗？', answer: `免费。每个表情板可以免费画 ${FREE_PICTURES} 张，不用注册。画完还想接着画，可以开通 Pro，每月 5.99 美元。` },
    { question: '和苹果的 Genmoji 有什么不同？', answer: '苹果的 Genmoji 要用 Apple 智能，也就是 iPhone 15 Pro 或更新的机型。Genmoji Online 用浏览器就能打开，手机电脑都行。你和朋友各自在自己的手机上传照片，两个人的表情是会动的 GIF。我们是独立网站，和苹果公司没有关系。' },
    { question: '我的照片会怎么处理？', answer: '照片会发给第三方图像服务来画头像，24 小时后删除，我们不保存原图。头像和表情留在你的表情板里，只有拿到链接的人能打开，你也可以随时删除整个表情板。' },
    { question: '做好的表情能发到微信、QQ、WhatsApp 吗？', answer: '可以。一个人的表情是 PNG 图片，两个人的是 GIF 动图，背景都是透明的。在表情板里直接发送，或者存下来当图片发。' },
    { question: '朋友需要注册或下载吗？', answer: '不需要。朋友用浏览器打开链接，传一张照片就加入了。' },
  ],
  closing: '来，当一回塔可',
};

const ja: HomeCopy = {
  metaTitle: '絵文字メーカー：写真から自分の絵文字を作成 | Genmoji Online',
  metaDescription: '無料のオンライン絵文字メーカー。自撮りを追加してタップすると、30種類の絵文字に変身。友だちを招待すると、ふたりが動くGIFになります。アプリも登録も不要。',
  title: '自分が絵文字になる',
  subtitle: '絵文字を選んで自撮りを追加。友だちも追加すると、ふたりが動き出します。',
  become: (char) => `${char} になる`,
  promise: '無料。登録もインストールも不要です。',
  resume: '自分のボードに戻る',
  pickEmoji: '絵文字を選ぶ',
  drop: 'ここに写真をドロップ',
  you: 'あなた',
  friend: '友だち',
  friendJoins: 'リンクから参加',
  selfieAlt: ['巻き髪で丸メガネの男性の自撮り', '赤いボブヘアの女性の自撮り'],
  names: {
    dino: '恐竜', boba: 'タピオカ', crown: '王冠', rocket: 'ロケット', heart: 'ハート', taco: 'タコス', party: 'お祝いの顔', melt: 'とける顔', cat: 'ネコ', cake: 'バースデーケーキ',
    joy: 'うれし泣き', rage: '怒った顔', unicorn: 'ユニコーン', ghost: 'おばけ', pizza: 'ピザ', sob: '大泣き', hearteyes: '目がハート', frog: 'カエル', scream: '叫ぶ顔', cool: 'サングラス',
    clown: 'ピエロ', think: '考える顔', sleep: '寝顔', eyeroll: 'あきれ顔', avocado: 'アボカド', ramen: 'ラーメン', cactus: 'サボテン', money: '飛んでいくお金', fire: '火', poop: 'うんち',
  },
  pairAlt: (name) => `友だちふたりの動く絵文字：${name}`,
  how: {
    title: 'ひとりなら静止画。ふたりなら動き出す。',
    drag: '友だちをドラッグして入れる',
    joined: 'ふたりが動き出しました',
    reset: 'もう一度ひとりにする',
    soloAlt: 'パーティーハットをかぶった男性ひとりの、動かない絵文字',
    steps: [
      { title: '自撮りを追加', body: '顔がはっきり写った写真を1枚。約30秒で絵文字になります。' },
      { title: 'リンクを送る', body: '友だちはブラウザで開いて、自分の写真を追加します。' },
      { title: '30種類の絵文字をタップ', body: 'どれもふたりのループGIFになります。そのまま送るか、保存できます。' },
    ],
  },
  chat: {
    title: 'ふたりの顔で話そう',
    body: 'タップすると送信されます。普通のGIFなので、いつものチャットで使えます。',
    opening: ['最後の一切れ食べた？？', '「最後」の定義による'],
    replies: [
      { key: 'crown', reply: '返して！！' },
      { key: 'heart', reply: 'これ待ち受けにする' },
      { key: 'melt', reply: 'わかる。午後3時' },
      { key: 'rage', reply: 'もう謝ったじゃん！' },
      { key: 'party', reply: '金曜日だー！！' },
      { key: 'sob', reply: '誰に泣かされたの' },
    ],
    label: 'チャットの例',
  },
  pairs: {
    title: 'あなたたちはどのペア？',
    body: '恋人、親友、家族。ふたりだけのオリジナル絵文字が作れます。',
    items: [
      { key: 'hearteyes', title: 'カップル', body: 'ふたりの顔のカップル絵文字で、おはようを送ろう。' },
      { key: 'crown', title: '親友', body: 'いまだに同じ王冠を取り合い中。' },
      { key: 'cake', title: '誕生日', body: '離れていても、一緒にケーキから飛び出せます。' },
      { key: 'rage', title: 'きょうだい', body: '打とうとした言葉を代わりに言ってくれます。' },
      { key: 'pizza', title: 'ルームメイト', body: '残り一切れ。ふたりいる。' },
      { key: 'sleep', title: '同僚', body: 'メールで済んだはずの会議に。' },
    ],
  },
  faqTitle: 'よくある質問',
  faq: [
    { question: '自分の絵文字はどうやって作りますか？', answer: '上の30種類から絵文字を選び、顔がはっきり写った写真を追加して名前を入力します。約30秒でアバターができ、タップした絵文字に変身します。' },
    { question: '本当に無料ですか？', answer: `はい。ボードごとに${FREE_PICTURES}枚まで無料で、アカウントも不要です。続けて描きたい場合は、月額5.99ドルのProがあります。` },
    { question: 'AppleのGenmojiとの違いは？', answer: 'AppleのGenmojiにはApple Intelligenceが必要で、iPhone 15 Pro以降が対象です。Genmoji Onlineはブラウザで動くので、どのスマホやパソコンでも使えます。それぞれが自分のスマホから写真を追加し、ふたりの絵文字は動くGIFになります。当サイトは独立したサイトで、Appleとは関係ありません。' },
    { question: '写真はどうなりますか？', answer: 'アバターを描くために外部の画像サービスへ送られ、24時間後に削除されます。当サイトには保存しません。アバターと絵文字はリンクを知っている人だけが開けるボードに残り、ボードごといつでも削除できます。' },
    { question: 'LINEやWhatsAppで使えますか？', answer: 'はい。ひとりの絵文字はPNG、ふたりの絵文字はGIFで、どちらも背景は透明です。ボードから送るか、保存して画像として送れます。' },
    { question: '友だちも登録やアプリが必要ですか？', answer: '必要ありません。ブラウザでリンクを開いて写真を追加するだけです。' },
  ],
  closing: 'さあ、タコスになろう',
};

const fr: HomeCopy = {
  metaTitle: 'Créer un emoji avec sa photo, gratuit | Genmoji Online',
  metaDescription: 'Créateur d’emoji gratuit en ligne. Ajoutez un selfie, touchez l’un des 30 emojis et devenez-le. Invitez un ami et vous bougez à deux dans un GIF. Sans application ni inscription.',
  title: 'Devenez un emoji',
  subtitle: 'Choisissez-en un et ajoutez un selfie. Dès qu’un ami ajoute le sien, vous bougez à deux.',
  become: (char) => `Me changer en ${char}`,
  promise: 'Gratuit, sans inscription ni installation.',
  resume: 'Revenir à mon tableau',
  pickEmoji: 'Choisir un emoji',
  drop: 'Déposez votre photo ici',
  you: 'Vous',
  friend: 'Votre ami',
  friendJoins: 'vous rejoint par lien',
  selfieAlt: ['Selfie d’un homme aux cheveux bouclés et lunettes rondes', 'Selfie d’une femme au carré roux'],
  names: {
    dino: 'dinosaure', boba: 'bubble tea', crown: 'couronne', rocket: 'fusée', heart: 'cœur', taco: 'taco', party: 'visage festif', melt: 'visage qui fond',
    cat: 'chat', cake: 'gâteau d’anniversaire', joy: 'larmes de joie', rage: 'visage en colère', unicorn: 'licorne', ghost: 'fantôme', pizza: 'pizza', sob: 'visage en pleurs',
    hearteyes: 'yeux en cœur', frog: 'grenouille', scream: 'cri de peur', cool: 'lunettes de soleil', clown: 'clown', think: 'visage pensif', sleep: 'visage endormi',
    eyeroll: 'yeux au ciel', avocado: 'avocat', ramen: 'ramen', cactus: 'cactus', money: 'billets qui s’envolent', fire: 'feu', poop: 'crotte',
  },
  pairAlt: (name) => `Emoji animé de deux amis : ${name}`,
  how: {
    title: 'Seul, rien ne bouge. À deux, tout s’anime.',
    drag: 'Faites glisser votre ami ici',
    joined: 'Et vous bougez tous les deux',
    reset: 'Le faire ressortir',
    soloAlt: 'Emoji d’un homme seul en chapeau de fête, immobile',
    steps: [
      { title: 'Ajoutez votre selfie', body: 'Une photo nette de votre visage. L’emoji est prêt en une demi-minute environ.' },
      { title: 'Envoyez votre lien', body: 'Votre ami l’ouvre dans son navigateur et ajoute sa propre photo.' },
      { title: 'Touchez l’un des 30 emojis', body: 'Chacun devient un GIF en boucle de vous deux, à envoyer ou à enregistrer.' },
    ],
  },
  chat: {
    title: 'Dites-le avec vos deux têtes',
    body: 'Touchez-en un pour l’envoyer. Ce sont de simples GIF, ils passent dans vos messageries habituelles.',
    opening: ['tu as mangé la dernière part ??', 'définis « dernière »'],
    replies: [
      { key: 'crown', reply: 'rends-la-MOI' },
      { key: 'heart', reply: 'celui-là, je l’encadre' },
      { key: 'melt', reply: 'pareil. il est 15 h' },
      { key: 'rage', reply: 'j’ai dit pardon !!' },
      { key: 'party', reply: 'c’est VENDREDI' },
      { key: 'sob', reply: 'qui nous a fait ça' },
    ],
    label: 'Exemple de conversation',
  },
  pairs: {
    title: 'Quel duo êtes-vous ?',
    body: 'Des emojis personnalisés pour les couples, les meilleurs amis ou la famille, deux par deux.',
    items: [
      { key: 'hearteyes', title: 'Couples', body: 'Un emoji de couple avec vos vrais visages, pour le message du matin.' },
      { key: 'crown', title: 'Meilleurs amis', body: 'Toujours à se disputer la même couronne.' },
      { key: 'cake', title: 'Anniversaires', body: 'Surgissez du gâteau ensemble, même à distance.' },
      { key: 'rage', title: 'Frères et sœurs', body: 'Il dit ce que vous alliez écrire.' },
      { key: 'pizza', title: 'Colocs', body: 'Une seule part. Vous êtes deux.' },
      { key: 'sleep', title: 'Collègues', body: 'Pour la réunion qui aurait pu être un mail.' },
    ],
  },
  faqTitle: 'Questions fréquentes',
  faq: [
    { question: 'Comment créer un emoji de moi ?', answer: 'Choisissez l’un des 30 emojis ci-dessus, ajoutez une photo nette de votre visage et indiquez votre prénom. Votre avatar est prêt en une demi-minute environ, puis chaque emoji touché prend votre visage.' },
    { question: 'Est-ce vraiment gratuit ?', answer: `Oui. Chaque tableau comprend ${FREE_PICTURES} images gratuites, sans compte. Pour continuer au-delà, l’offre Pro coûte 5,99 $ par mois.` },
    { question: 'Quelle différence avec le Genmoji d’Apple ?', answer: 'Le Genmoji d’Apple nécessite Apple Intelligence, donc un iPhone 15 Pro ou plus récent. Genmoji Online fonctionne dans le navigateur, sur tous les téléphones et ordinateurs. Chacun ajoute sa photo depuis son propre téléphone, et les images à deux sont des GIF animés. Notre site est indépendant et n’est pas affilié à Apple.' },
    { question: 'Que devient ma photo ?', answer: 'Elle est envoyée à un service d’images tiers qui dessine votre avatar, puis supprimée après 24 heures. Nous ne la conservons pas. L’avatar et les emojis restent sur votre tableau, accessible uniquement par son lien, jusqu’à ce que vous le supprimiez.' },
    { question: 'Puis-je utiliser ces emojis dans WhatsApp ou iMessage ?', answer: 'Oui. Les emojis d’une personne sont des images PNG et ceux de deux personnes des GIF, tous sur fond transparent. Envoyez-les depuis le tableau ou enregistrez-les pour les joindre comme une photo.' },
    { question: 'Mon ami doit-il créer un compte ou installer une application ?', answer: 'Non. Il ouvre votre lien dans son navigateur, ajoute une photo, et c’est tout.' },
  ],
  closing: 'Allez, devenez un taco',
};

const ALL: Record<string, HomeCopy> = { en, zh, ja, fr };

export const getHomeCopy = (locale: string): HomeCopy => ALL[locale] ?? en;
