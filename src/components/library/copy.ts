/** Text of the pages where people make an emoji from words. */
interface Page { name: string; title: string; intro: string; metaTitle: string; metaDescription: string }
export type Maker = 'genmoji' | 'sticker' | 'mascot';

export interface LibraryCopy {
  home: string;
  failed: string;
  retry: string;
  recent: string;
  makersTitle: string;
  makers: Record<Maker, Page & { points: { title: string; body: string }[] }>;
  stepsTitle: string;
  steps: { title: string; body: string }[];
  ideasTitle: string;
  ideas: string[];
  notFound: { title: string; body: string };
}

const en: LibraryCopy = {
  home: 'Home',
  failed: 'These didn’t load. Try again in a moment.',
  retry: 'Try again',
  recent: 'Made by people here',
  makersTitle: 'Make one from words',
  makers: {
    genmoji: { name: 'Genmoji maker', title: 'Genmoji Maker', intro: 'Describe any emoji and get it drawn in seconds. Works on every phone and computer, no Apple Intelligence needed.', metaTitle: 'Genmoji Maker | Genmoji Online', metaDescription: 'Make your own genmoji online. Describe an emoji or start from a photo, then download it. Works on Android, Windows and any iPhone.', points: [{ title: 'Any device', body: 'Apple’s Genmoji needs an iPhone 15 Pro or newer. This one only needs a browser.' }, { title: 'Start from a photo', body: 'Add a picture of a pet, a friend or your lunch, and turn that into the emoji.' }, { title: 'Yours to send', body: 'Download the picture and drop it into any chat.' }] },
    sticker: { name: 'Sticker maker', title: 'Sticker Maker', intro: 'Bold outlines and bright colors, from one line of text.', metaTitle: 'AI Sticker Maker | Genmoji Online', metaDescription: 'Make stickers with AI. Type an idea or start from a photo, get a sticker with a clean outline, and send it in any chat.', points: [{ title: 'Made to stand out', body: 'A thick outline keeps the sticker readable on any chat background.' }, { title: 'Start from a photo', body: 'Turn a pet, a friend or a favorite mug into a sticker.' }, { title: 'Send it anywhere', body: 'Download the picture and use it in WhatsApp, Telegram, Discord or a message.' }] },
    mascot: { name: 'Mascot maker', title: 'Mascot Maker', intro: 'A character for your team, stream or side project, from one line of text.', metaTitle: 'AI Mascot Maker | Genmoji Online', metaDescription: 'Make a cartoon mascot with AI. Describe the character, pick the version you like, and download it.', points: [{ title: 'One clear character', body: 'Simple shapes and one strong idea, so people remember it.' }, { title: 'Keep trying', body: 'Change a word and draw it again until it looks right.' }, { title: 'Ready to use', body: 'Download the picture for a server icon, a slide or a profile.' }] },
  },
  stepsTitle: 'How it works',
  steps: [{ title: 'Say what you want', body: 'A few plain words are enough: “a red cat with a hat”.' }, { title: 'Pick a style', body: 'Classic genmoji, sticker, clay, pixels and more.' }, { title: 'Download it', body: 'It takes a few seconds. Then send it to someone.' }],
  ideasTitle: 'Stuck? Try one of these',
  ideas: ['a capybara in sunglasses', 'a red cat with a hat', 'a sleepy avocado', 'a dancing taco', 'a frog holding a heart', 'a grumpy cloud'],
  notFound: { title: 'This page is gone', body: 'It was removed, or the link is wrong.' },
};

const zh: LibraryCopy = {
  home: '首页',
  failed: '没加载出来，过一会儿再试。',
  retry: '再试一次',
  recent: '大家做的',
  makersTitle: '打字做一个',
  makers: {
    genmoji: { name: 'Genmoji 制作', title: 'Genmoji 在线制作', intro: '说出想要的表情，几秒就画好。什么手机电脑都能用，不需要 Apple Intelligence。', metaTitle: 'Genmoji 在线制作 | Genmoji Online', metaDescription: '在线制作自己的 Genmoji。写一句话，或者从一张照片开始，做好就能下载。安卓、Windows 和任何 iPhone 都能用。', points: [{ title: '什么设备都行', body: '苹果的 Genmoji 要 iPhone 15 Pro 以上才有，这里打开浏览器就能做。' }, { title: '可以从照片开始', body: '传一张宠物、朋友或者午饭的照片，照着画成表情。' }, { title: '拿去就能发', body: '下载图片，发到任何聊天里。' }] },
    sticker: { name: '贴纸制作', title: 'AI 贴纸制作', intro: '粗描边、亮颜色，写一句话就有。', metaTitle: 'AI 贴纸制作 | Genmoji Online', metaDescription: '用 AI 做贴纸。写一句话或者传一张照片，得到描边干净的贴纸，发到任何聊天里。', points: [{ title: '一眼就能看清', body: '粗粗的描边，放在什么聊天背景上都清楚。' }, { title: '可以从照片开始', body: '把宠物、朋友或者最爱的杯子做成贴纸。' }, { title: '哪里都能发', body: '下载图片，发到微信、WhatsApp、Telegram 或 Discord。' }] },
    mascot: { name: '吉祥物制作', title: 'AI 吉祥物制作', intro: '给团队、直播间或小项目做个角色，一句话就够。', metaTitle: 'AI 吉祥物制作 | Genmoji Online', metaDescription: '用 AI 做卡通吉祥物。描述角色，挑一个喜欢的版本下载。', points: [{ title: '一个鲜明的角色', body: '形状简单，特点突出，让人记得住。' }, { title: '不满意就再画', body: '改一个词重新画，直到顺眼为止。' }, { title: '直接能用', body: '下载图片，放到群头像、幻灯片或者个人主页。' }] },
  },
  stepsTitle: '怎么做',
  steps: [{ title: '说出想要什么', body: '几个词就够，比如“戴帽子的红猫”。' }, { title: '挑一种画风', body: '经典 Genmoji、贴纸、粘土、像素等等。' }, { title: '下载', body: '几秒钟画好，然后发给别人。' }],
  ideasTitle: '没想法？试试这些',
  ideas: ['戴墨镜的水豚', '戴帽子的红猫', '犯困的牛油果', '跳舞的塔可', '抱着爱心的青蛙', '生气的云朵'],
  notFound: { title: '这个页面不在了', body: '可能已经被删除，也可能是链接有误。' },
};

const ja: LibraryCopy = {
  home: 'ホーム',
  failed: '読み込めませんでした。少し待ってからお試しください。',
  retry: 'もう一度試す',
  recent: 'みんなの作品',
  makersTitle: '言葉から作る',
  makers: {
    genmoji: { name: 'Genmojiメーカー', title: 'Genmojiメーカー', intro: '欲しい絵文字を言葉にすると、数秒で描き上がります。どのスマホやPCでも使え、Apple Intelligenceは不要です。', metaTitle: 'Genmojiメーカー | Genmoji Online', metaDescription: '自分だけのGenmojiをオンラインで作成。言葉でも写真からでも作れて、すぐにダウンロードできます。AndroidやWindows、どのiPhoneでも使えます。', points: [{ title: 'どの端末でも', body: 'AppleのGenmojiにはiPhone 15 Pro以降が必要です。ここならブラウザだけで作れます。' }, { title: '写真からも作れる', body: 'ペットや友だち、ランチの写真をそのまま絵文字に。' }, { title: 'すぐに送れる', body: '画像をダウンロードして、好きなチャットに送れます。' }] },
    sticker: { name: 'ステッカーメーカー', title: 'AIステッカーメーカー', intro: '太いふちと鮮やかな色のステッカーを、ひとことから。', metaTitle: 'AIステッカーメーカー | Genmoji Online', metaDescription: 'AIでステッカーを作成。言葉や写真から、ふちのきれいなステッカーを作って、どのチャットにも送れます。', points: [{ title: 'しっかり目立つ', body: '太いふちがあるので、どんなチャット背景でも見やすいままです。' }, { title: '写真からも作れる', body: 'ペットや友だち、お気に入りのマグカップをステッカーに。' }, { title: 'どこでも送れる', body: '画像をダウンロードして、LINE、WhatsApp、Discordなどで使えます。' }] },
    mascot: { name: 'マスコットメーカー', title: 'AIマスコットメーカー', intro: 'チームや配信、個人プロジェクトのキャラクターを、ひとことから。', metaTitle: 'AIマスコットメーカー | Genmoji Online', metaDescription: 'AIでマスコットキャラクターを作成。特徴を言葉にして、気に入ったものをダウンロードできます。', points: [{ title: 'わかりやすいキャラクター', body: '形はシンプルに、特徴はひとつ。だから覚えてもらえます。' }, { title: '何度でも描き直せる', body: '言葉を少し変えて、しっくりくるまで試せます。' }, { title: 'そのまま使える', body: 'サーバーのアイコンや資料、プロフィールに。' }] },
  },
  stepsTitle: '作り方',
  steps: [{ title: '欲しいものを言葉に', body: '「帽子をかぶった赤い猫」のような短い言葉で十分です。' }, { title: 'スタイルを選ぶ', body: '定番のGenmoji、ステッカー、クレイ、ピクセルなど。' }, { title: 'ダウンロード', body: '数秒で完成。あとは誰かに送るだけ。' }],
  ideasTitle: '迷ったら、ここから',
  ideas: ['サングラスをかけたカピバラ', '帽子をかぶった赤い猫', '眠そうなアボカド', '踊るタコス', 'ハートを持ったカエル', '不機嫌な雲'],
  notFound: { title: 'このページは見つかりません', body: '削除されたか、リンクが間違っています。' },
};

const fr: LibraryCopy = {
  home: 'Accueil',
  failed: 'Le chargement a échoué. Réessayez dans un moment.',
  retry: 'Réessayer',
  recent: 'Créés par la communauté',
  makersTitle: 'Créer à partir de mots',
  makers: {
    genmoji: { name: 'Créateur de Genmoji', title: 'Créateur de Genmoji', intro: 'Décrivez un emoji, il est dessiné en quelques secondes. Sur tous les téléphones et ordinateurs, sans Apple Intelligence.', metaTitle: 'Créateur de Genmoji en ligne | Genmoji Online', metaDescription: 'Créez vos propres Genmoji en ligne à partir d’une description ou d’une photo, puis téléchargez-les. Android, Windows et tous les iPhone.', points: [{ title: 'Sur tout appareil', body: 'Le Genmoji d’Apple demande un iPhone 15 Pro ou plus récent. Ici, un navigateur suffit.' }, { title: 'À partir d’une photo', body: 'Ajoutez la photo d’un animal, d’un ami ou de votre déjeuner pour en faire un emoji.' }, { title: 'Prêt à envoyer', body: 'Téléchargez l’image et glissez-la dans n’importe quelle conversation.' }] },
    sticker: { name: 'Créateur de stickers', title: 'Créateur de stickers IA', intro: 'Contours épais et couleurs vives, à partir d’une phrase.', metaTitle: 'Créateur de stickers IA | Genmoji Online', metaDescription: 'Créez des stickers avec l’IA à partir d’une idée ou d’une photo, avec un contour net, et envoyez-les dans vos conversations.', points: [{ title: 'Bien visible', body: 'Le contour épais reste lisible sur tous les fonds de conversation.' }, { title: 'À partir d’une photo', body: 'Un animal, un ami ou votre tasse préférée devient un sticker.' }, { title: 'À envoyer partout', body: 'Téléchargez l’image pour WhatsApp, Telegram, Discord ou un message.' }] },
    mascot: { name: 'Créateur de mascottes', title: 'Créateur de mascottes IA', intro: 'Un personnage pour votre équipe, votre chaîne ou votre projet, à partir d’une phrase.', metaTitle: 'Créateur de mascottes IA | Genmoji Online', metaDescription: 'Créez une mascotte avec l’IA. Décrivez le personnage, gardez la version qui vous plaît et téléchargez-la.', points: [{ title: 'Un personnage clair', body: 'Des formes simples et une idée forte, pour qu’on s’en souvienne.' }, { title: 'Recommencez', body: 'Changez un mot et redessinez jusqu’à ce que ce soit juste.' }, { title: 'Prêt à servir', body: 'Pour une icône de serveur, une diapositive ou un profil.' }] },
  },
  stepsTitle: 'Comment ça marche',
  steps: [{ title: 'Dites ce que vous voulez', body: 'Quelques mots suffisent : « un chat roux avec un chapeau ».' }, { title: 'Choisissez un style', body: 'Genmoji classique, sticker, pâte à modeler, pixels et plus.' }, { title: 'Téléchargez', body: 'Quelques secondes plus tard, il ne reste qu’à l’envoyer.' }],
  ideasTitle: 'Pas d’idée ? Essayez ceci',
  ideas: ['un capybara à lunettes', 'un chat roux avec un chapeau', 'un avocat endormi', 'un taco qui danse', 'une grenouille avec un cœur', 'un nuage grognon'],
  notFound: { title: 'Cette page n’existe plus', body: 'Elle a été supprimée, ou le lien est incorrect.' },
};

const ALL: Record<string, LibraryCopy> = { en, zh, ja, fr };

export const getLibraryCopy = (locale: string): LibraryCopy => ALL[locale] ?? en;
