import type { Question } from '@/components/site/blocks';

/** Text of the homepage. It sits next to the page because no other page needs it. */
export interface HomeCopy {
  metaTitle: string;
  metaDescription: string;
  title: string;
  subtitle: string;
  makersTitle: string;
  faqTitle: string;
  faq: Question[];
  closing: string;
  start: string;
}

const en: HomeCopy = {
  metaTitle: 'Genmoji Online — Free AI Genmoji Generator & Custom Emoji Maker',
  metaDescription: 'Free AI genmoji generator. Create custom Apple-style emoji from text or photos in seconds. No watermark, works on any device.',
  title: 'Free AI Genmoji Generator',
  subtitle: 'Describe any emoji or start from a photo, and get it drawn in seconds. No watermark, on any device.',
  makersTitle: 'What are you making?',
  faqTitle: 'Questions people ask',
  faq: [
    { question: 'What is Genmoji?', answer: 'Genmoji is Apple’s name for emoji you make yourself from a description. It is part of Apple Intelligence, so on an iPhone you need a 15 Pro or newer.' },
    { question: 'How is Genmoji Online different from Apple’s Genmoji?', answer: 'It runs in the browser, so any phone or computer will do. You can also choose between 16 drawing styles, from classic emoji to stickers, clay and pixels. We’re an independent site and not affiliated with Apple.' },
    { question: 'Is it free?', answer: 'Yes. With a free account you can make 3 a day. If you need more, Pro gives you 1,000 credits a month for $5.99.' },
    { question: 'What should I type?', answer: 'A few plain words work best, like “a red cat with a hat”. Add a color, a mood or something it is holding. If the first one isn’t right, change a word and try again.' },
    { question: 'Can I start from a photo?', answer: 'Yes. Add a picture of a pet, a person or a thing, and it is drawn as an emoji. You can still describe what should change.' },
    { question: 'Where can I use my emoji?', answer: 'Download the picture and send it like any other, in WhatsApp, iMessage, Discord, Slack or wherever you chat.' },
    { question: 'Who can see what I make?', answer: 'Emoji you make are public. With Pro you can keep them private.' },
  ],
  closing: 'Go on, type something odd',
  start: 'Make a genmoji',
};

const zh: HomeCopy = {
  metaTitle: 'Genmoji Online — 免费 AI Genmoji 生成器 | 自定义表情制作',
  metaDescription: '免费在线 Genmoji 生成器。打字或传照片就能做，几秒画好 Apple 风格的表情。没有水印，不用下载应用。',
  title: '免费 AI Genmoji 生成器',
  subtitle: '说一句话，或者传一张照片，几秒就画好。没有水印，什么设备都能用。',
  makersTitle: '想做哪一种？',
  faqTitle: '大家常问的',
  faq: [
    { question: '什么是 Genmoji？', answer: 'Genmoji 是苹果给“用一句话做出来的表情”起的名字。它属于 Apple Intelligence，iPhone 要 15 Pro 以上才有。' },
    { question: 'Genmoji Online 和苹果的 Genmoji 有什么不同？', answer: '它在浏览器里运行，什么手机电脑都能用，还有 16 种画风可选，从经典表情到贴纸、粘土、像素。我们是独立网站，和苹果公司没有关系。' },
    { question: '是免费的吗？', answer: '是。注册免费账号后每天可以做 3 个。不够用的话，Pro 每月 5.99 美元，含 1000 点。' },
    { question: '该写些什么？', answer: '几个简单的词效果最好，比如“戴帽子的红猫”。可以加上颜色、心情，或者手里拿的东西。第一张不满意，改一个词再试。' },
    { question: '可以用照片来做吗？', answer: '可以。传一张宠物、人或者东西的照片，就能照着画成表情，也可以再写一句想怎么改。' },
    { question: '做好的表情能用在哪里？', answer: '下载图片，像普通图片一样发出去就行，微信、WhatsApp、iMessage、Discord、Slack 都可以。' },
    { question: '别人能看到我做的表情吗？', answer: '做出来的表情是公开的。开通 Pro 后可以设为私密。' },
  ],
  closing: '来，写个怪点子试试',
  start: '做一个 Genmoji',
};

const ja: HomeCopy = {
  metaTitle: 'Genmoji Online — 無料AIジェンモジ・絵文字ジェネレーター',
  metaDescription: '無料のAI Genmojiジェネレーター。言葉や写真から、Apple風のオリジナル絵文字を数秒で作成。透かしなし、どの端末でも使えます。',
  title: '無料のAIジェンモジ生成',
  subtitle: '言葉で伝えるか、写真を1枚。数秒で描き上がります。透かしなし、どの端末でも。',
  makersTitle: '何を作りますか？',
  faqTitle: 'よくある質問',
  faq: [
    { question: 'Genmojiとは何ですか？', answer: '言葉から自分で作る絵文字に、Appleがつけた名前です。Apple Intelligenceの機能なので、iPhoneでは15 Pro以降が必要です。' },
    { question: 'Genmoji OnlineとAppleのGenmojiの違いは？', answer: 'ブラウザで動くので、どのスマホやPCでも使えます。定番の絵文字からステッカー、クレイ、ピクセルまで、16種類のスタイルも選べます。当サイトは独立したサイトで、Appleとは関係ありません。' },
    { question: '無料ですか？', answer: 'はい。無料アカウントで1日3個まで作れます。もっと作りたい場合は、月額5.99ドルのProで毎月1,000クレジットを使えます。' },
    { question: '何と入力すればいいですか？', answer: '「帽子をかぶった赤い猫」のような短い言葉がいちばんです。色や気分、持ち物を足してもかまいません。思った絵と違ったら、言葉を少し変えてもう一度どうぞ。' },
    { question: '写真からも作れますか？', answer: 'はい。ペットや人、物の写真を追加すると、絵文字として描かれます。変えたいところを言葉で伝えることもできます。' },
    { question: '作った絵文字はどこで使えますか？', answer: '画像をダウンロードして、ふつうの写真と同じように送れます。LINE、WhatsApp、iMessage、Discord、Slackなどで使えます。' },
    { question: '作ったものは他の人に見えますか？', answer: '作った絵文字は公開されます。Proなら非公開にできます。' },
  ],
  closing: '変わったお題、入れてみて',
  start: 'Genmojiを作る',
};

const fr: HomeCopy = {
  metaTitle: 'Genmoji Online — Générateur Genmoji IA Gratuit',
  metaDescription: 'Générateur de Genmoji IA gratuit. Créez des emojis style Apple à partir d’un texte ou d’une photo en quelques secondes. Sans filigrane, sur tout appareil.',
  title: 'Générateur Genmoji IA gratuit',
  subtitle: 'Décrivez un emoji ou partez d’une photo : il est dessiné en quelques secondes. Sans filigrane, sur tout appareil.',
  makersTitle: 'Que voulez-vous créer ?',
  faqTitle: 'Questions fréquentes',
  faq: [
    { question: 'Qu’est-ce que Genmoji ?', answer: 'C’est le nom qu’Apple donne aux emojis que l’on crée soi-même à partir d’une description. La fonction fait partie d’Apple Intelligence : sur iPhone, il faut un 15 Pro ou plus récent.' },
    { question: 'En quoi Genmoji Online est-il différent du Genmoji d’Apple ?', answer: 'Il fonctionne dans le navigateur, sur n’importe quel téléphone ou ordinateur. Vous choisissez aussi parmi 16 styles, de l’emoji classique au sticker, à la pâte à modeler ou aux pixels. Nous sommes un site indépendant, sans lien avec Apple.' },
    { question: 'Est-ce gratuit ?', answer: 'Oui. Avec un compte gratuit, vous en créez 3 par jour. Pour aller plus loin, Pro donne 1 000 crédits par mois pour 5,99 $.' },
    { question: 'Que faut-il écrire ?', answer: 'Quelques mots simples suffisent : « un chat roux avec un chapeau ». Ajoutez une couleur, une humeur ou un objet. Si le résultat ne convient pas, changez un mot et recommencez.' },
    { question: 'Puis-je partir d’une photo ?', answer: 'Oui. Ajoutez la photo d’un animal, d’une personne ou d’un objet, et elle est dessinée en emoji. Vous pouvez aussi décrire ce qui doit changer.' },
    { question: 'Où utiliser mes emojis ?', answer: 'Téléchargez l’image et envoyez-la comme n’importe quelle autre, sur WhatsApp, iMessage, Discord, Slack ou ailleurs.' },
    { question: 'Qui peut voir ce que je crée ?', answer: 'Les emojis créés sont publics. Avec Pro, vous pouvez les garder privés.' },
  ],
  closing: 'Allez, tentez une idée bizarre',
  start: 'Créer un Genmoji',
};

const ALL: Record<string, HomeCopy> = { en, zh, ja, fr };

export const getHomeCopy = (locale: string): HomeCopy => ALL[locale] ?? en;
