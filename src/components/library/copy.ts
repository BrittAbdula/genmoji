import type { Question } from '@/components/site/blocks';

/** Text of the pages about emoji made from words. People reach them from search and from /explore. */
interface Page { name: string; title: string; intro: string; metaTitle: string; metaDescription: string }
type List = 'category' | 'color' | 'model';
export type Maker = 'genmoji' | 'sticker' | 'mascot';

export interface LibraryCopy {
  home: string;
  pages: Record<'explore' | 'gallery' | 'styles' | 'prompts' | List, Page>;
  categories: Record<string, string>;
  colors: Record<string, string>;
  /** Pages of a single category, color or style. */
  detail: Record<List | 'styles' | 'prompts', { title: (name: string) => string; intro: (name: string) => string; metaTitle: (name: string) => string; metaDescription: (name: string) => string }>;
  others: Record<List | 'styles' | 'prompts', string>;
  count: (n: string) => string;
  sort: { label: string; latest: string; popular: string; quality: string };
  more: string;
  empty: string;
  failed: string;
  retry: string;
  seeAll: string;
  recent: string;
  makersTitle: string;
  makers: Record<Maker, Page & { points: { title: string; body: string }[] }>;
  stepsTitle: string;
  steps: { title: string; body: string }[];
  ideasTitle: string;
  ideas: string[];
  promptsTrending: string;
  promptsKeywords: string;
  promptsKeywordsHint: string;
  faqTitle: string;
  faq: Question[];
  similar: string;
  notFound: { title: string; body: string };
}

const en: LibraryCopy = {
  home: 'Home',
  pages: {
    explore: { name: 'Explore', title: 'Everything people have typed into being', intro: 'Emoji made from words, sorted by what they show, their color and their style. Every one is free to download.', metaTitle: 'Explore AI Genmoji by Category, Color and Style | Genmoji Online', metaDescription: 'Browse thousands of emoji made with AI. Find them by category, color or style, download them for free, or make your own.' },
    gallery: { name: 'Gallery', title: 'Genmoji gallery', intro: 'Every emoji people here have made from words, newest first.', metaTitle: 'Genmoji Gallery - Explore AI-Generated Emoji Collection', metaDescription: 'Browse AI-generated genmoji made by our community, newest first. Open any of them to download it or make your own version.' },
    category: { name: 'Categories', title: 'Genmoji by category', intro: 'People, animals, food and the rest. Pick a group to see everything in it.', metaTitle: 'Genmoji Categories: People, Animals, Food and More | Genmoji Online', metaDescription: 'Browse AI genmoji by category: people, animals, food, travel, symbols, flags and more. Free to download.' },
    color: { name: 'Colors', title: 'Genmoji by color', intro: 'For when an emoji has to match.', metaTitle: 'Genmoji by Color: Yellow, Green, Blue, Pink and More | Genmoji Online', metaDescription: 'Find AI genmoji by color, from yellow and green to pink and metallic. Free to download.' },
    model: { name: 'Pictures by style', title: 'Genmoji sorted by style', intro: 'What people have made in each drawing style.', metaTitle: 'AI Emoji Sorted by Drawing Style | Genmoji Online', metaDescription: 'See AI emoji made in each style: classic genmoji, stickers, mascots, clay, 3D, pixel art and more.' },
    styles: { name: 'Styles', title: 'Pick a look for your emoji', intro: 'Clay, pixels, chrome, folded paper. Choose a style, describe your idea, and it gets drawn that way.', metaTitle: 'AI Emoji Styles: 3D, Clay, Pixel, Chibi and More | Genmoji Online', metaDescription: 'Make emoji in 16 styles, from classic genmoji and stickers to claymation, pixel art, origami and liquid metal.' },
    prompts: { name: 'Prompts', title: 'Genmoji prompts that work', intro: 'See what people typed and what came out. Open one to copy its prompt.', metaTitle: 'Popular Genmoji Prompts and AI Emoji Ideas | Genmoji Online', metaDescription: 'Explore popular genmoji prompts and trending emoji ideas. See the emoji each prompt made, browse by category, and try your own.' },
  },
  categories: { smileys_emotion: 'Smileys & emotion', people_body: 'People & body', animals_nature: 'Animals & nature', food_drink: 'Food & drink', travel_places: 'Travel & places', activities: 'Activities', objects: 'Objects', symbols: 'Symbols', flags: 'Flags', other: 'Other' },
  colors: { yellow: 'Yellow', green: 'Green', brown: 'Brown', blue: 'Blue', pink: 'Pink', orange: 'Orange', red: 'Red', black: 'Black', purple: 'Purple', gray: 'Gray', metallic: 'Metallic', cyan: 'Cyan', white: 'White' },
  detail: {
    category: { title: (n) => `${n} genmoji`, intro: () => 'Made from words by people here. Open one to download it.', metaTitle: (n) => `${n} Genmoji: Free AI Emoji to Download | Genmoji Online`, metaDescription: (n) => `Browse ${n.toLowerCase()} genmoji made with AI. Download any of them for free or type your own idea.` },
    color: { title: (n) => `${n} genmoji`, intro: (n) => `Emoji that are mostly ${n.toLowerCase()}. Open one to download it.`, metaTitle: (n) => `${n} Genmoji: Free ${n} AI Emoji | Genmoji Online`, metaDescription: (n) => `Browse ${n.toLowerCase()} emoji made with AI. Download any of them for free or type your own idea.` },
    model: { title: (n) => `${n} style emoji`, intro: () => 'Made from words by people here. Open one to download it.', metaTitle: (n) => `${n} Style AI Emoji | Genmoji Online`, metaDescription: (n) => `Browse AI emoji in ${n} style. Download any of them for free or make your own.` },
    styles: { title: (n) => `${n} emoji generator`, intro: () => 'Describe your idea and it gets drawn in this style.', metaTitle: (n) => `${n} Emoji Generator | Genmoji Online`, metaDescription: (n) => `Make ${n} style emoji with AI. Describe an idea or start from a photo.` },
    prompts: { title: (n) => `${n} genmoji prompts`, intro: () => 'See what people typed and what came out. Open one to copy its prompt.', metaTitle: (n) => `${n} Genmoji Prompts and Emoji Ideas | Genmoji Online`, metaDescription: (n) => `Genmoji prompts for ${n.toLowerCase()}, each shown with the emoji it made. Copy one or try your own idea.` },
  },
  others: { category: 'Other categories', color: 'Other colors', model: 'Other styles', styles: 'Other styles', prompts: 'Prompts by category' },
  count: (n) => `${n} emoji`,
  sort: { label: 'Sort by', latest: 'Newest', popular: 'Popular', quality: 'Best drawn' },
  more: 'Show more',
  empty: 'Nothing here yet.',
  failed: 'These didn’t load. Try again in a moment.',
  retry: 'Try again',
  seeAll: 'See all',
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
  promptsTrending: 'Popular today',
  promptsKeywords: 'Words people use',
  promptsKeywordsHint: 'Tap one to start an emoji with it.',
  faqTitle: 'About prompts',
  faq: [
    { question: 'What makes a good genmoji prompt?', answer: 'Short and concrete. Name the thing, then one or two details, such as a color, what it wears or what it’s doing: “a red cat with a hat”. Long sentences tend to confuse it.' },
    { question: 'Can I use a photo instead of words?', answer: 'Yes. Add a photo in the genmoji maker and it draws that person, pet or thing. To put yourself and a friend into 30 emoji at once, start on the homepage.' },
    { question: 'Is it free?', answer: 'You can make 3 emoji a day from text with a free account. Looking around and downloading is free without one.' },
  ],
  similar: 'More like this',
  notFound: { title: 'This page is gone', body: 'It was removed, or the link is wrong.' },
};

const zh: LibraryCopy = {
  home: '首页',
  pages: {
    explore: { name: '全部页面', title: '大家用一句话画出来的表情', intro: '按内容、颜色和画风整理好了，每一个都能免费下载。', metaTitle: 'AI 表情大全：按分类、颜色、画风浏览 | Genmoji Online', metaDescription: '浏览用 AI 做出来的几万个表情，按分类、颜色或画风查找，免费下载，也可以自己做一个。' },
    gallery: { name: '画廊', title: 'Genmoji 画廊', intro: '大家用一句话画出来的表情，最新的在前面。', metaTitle: 'Genmoji 画廊：大家用 AI 做的表情 | Genmoji Online', metaDescription: '浏览大家用 AI 做的 Genmoji 表情，最新的在前面。点开就能下载，也可以照着做一个自己的。' },
    category: { name: '分类', title: '按分类找表情', intro: '人物、动物、食物……选一类看看里面都有什么。', metaTitle: 'Genmoji 表情分类：人物、动物、食物等 | Genmoji Online', metaDescription: '按分类浏览 AI 表情：人物、动物、食物、旅行、符号、旗帜等，免费下载。' },
    color: { name: '颜色', title: '按颜色找表情', intro: '想要颜色搭得上的表情，从这里挑。', metaTitle: '按颜色找 Genmoji 表情：黄、绿、蓝、粉等 | Genmoji Online', metaDescription: '按颜色查找 AI 表情，从黄色、绿色到粉色、金属色，免费下载。' },
    model: { name: '按画风看图', title: '按画风看表情', intro: '每种画风下，大家都做了些什么。', metaTitle: '按画风浏览 AI 表情 | Genmoji Online', metaDescription: '看看每种画风的 AI 表情：经典 Genmoji、贴纸、吉祥物、粘土、3D、像素等。' },
    styles: { name: '画风', title: '给表情挑一种画风', intro: '粘土、像素、液态金属、折纸。选好画风，说出想法，就按这个样子画。', metaTitle: 'AI 表情画风：3D、粘土、像素、Q 版等 | Genmoji Online', metaDescription: '16 种画风随便选：经典 Genmoji、贴纸、粘土、像素、折纸、液态金属等。' },
    prompts: { name: '提示词', title: '好用的 Genmoji 提示词', intro: '看看别人写了什么、画出来是什么样。点开就能复制提示词。', metaTitle: '热门 Genmoji 提示词和表情灵感 | Genmoji Online', metaDescription: '浏览热门的 Genmoji 提示词，每条都配有画出来的表情。按分类查找，也可以试试自己的想法。' },
  },
  categories: { smileys_emotion: '笑脸与情绪', people_body: '人物', animals_nature: '动物与自然', food_drink: '食物与饮料', travel_places: '旅行与地点', activities: '活动', objects: '物品', symbols: '符号', flags: '旗帜', other: '其他' },
  colors: { yellow: '黄色', green: '绿色', brown: '棕色', blue: '蓝色', pink: '粉色', orange: '橙色', red: '红色', black: '黑色', purple: '紫色', gray: '灰色', metallic: '金属色', cyan: '青色', white: '白色' },
  detail: {
    category: { title: (n) => `${n}表情`, intro: () => '都是大家用一句话画出来的，点开就能下载。', metaTitle: (n) => `${n}表情：免费下载的 AI Genmoji | Genmoji Online`, metaDescription: (n) => `浏览用 AI 做的${n}表情，免费下载，也可以打字做一个自己的。` },
    color: { title: (n) => `${n}表情`, intro: (n) => `以${n}为主的表情，点开就能下载。`, metaTitle: (n) => `${n}表情：免费下载的 AI Genmoji | Genmoji Online`, metaDescription: (n) => `浏览用 AI 做的${n}表情，免费下载，也可以打字做一个自己的。` },
    model: { title: (n) => `${n}风格的\u200b表情`, intro: () => '都是大家用一句话画出来的，点开就能下载。', metaTitle: (n) => `${n}风格的 AI 表情 | Genmoji Online`, metaDescription: (n) => `浏览${n}风格的 AI 表情，免费下载，也可以自己做一个。` },
    styles: { title: (n) => `${n}风格\u200b表情生成器`, intro: () => '说出你的想法，就按这种画风画出来。', metaTitle: (n) => `${n}风格 AI 表情生成器 | Genmoji Online`, metaDescription: (n) => `用 AI 做${n}风格的表情。写一句话，或者从一张照片开始。` },
    prompts: { title: (n) => `${n} Genmoji 提示词`, intro: () => '看看别人写了什么、画出来是什么样。点开就能复制提示词。', metaTitle: (n) => `${n} Genmoji 提示词和表情灵感 | Genmoji Online`, metaDescription: (n) => `${n}类的 Genmoji 提示词，每条都配有画出来的表情。复制一条，或者试试自己的想法。` },
  },
  others: { category: '其他分类', color: '其他颜色', model: '其他画风', styles: '其他画风', prompts: '按分类看提示词' },
  count: (n) => `${n} 个表情`,
  sort: { label: '排序', latest: '最新', popular: '热门', quality: '画得最好' },
  more: '再看一些',
  empty: '这里还没有表情。',
  failed: '没加载出来，过一会儿再试。',
  retry: '再试一次',
  seeAll: '查看全部',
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
  promptsTrending: '今天的热门',
  promptsKeywords: '大家常用的词',
  promptsKeywordsHint: '点一个词，用它开始画。',
  faqTitle: '关于提示词',
  faq: [
    { question: '怎样写 Genmoji 提示词效果好？', answer: '短一点、具体一点。先说是什么，再加一两个细节，比如颜色、穿戴或动作：“戴帽子的红猫”。句子太长反而容易画偏。' },
    { question: '可以不写字，直接用照片吗？', answer: '可以。在 Genmoji 制作页传一张照片，就会照着画。想把自己和朋友一次变成 30 个表情，从首页开始。' },
    { question: '免费吗？', answer: '注册免费账户后，每天可以打字做 3 个。浏览和下载不用注册，都免费。' },
  ],
  similar: '类似的表情',
  notFound: { title: '这个页面不在了', body: '可能已经被删除，也可能是链接有误。' },
};

const ja: LibraryCopy = {
  home: 'ホーム',
  pages: {
    explore: { name: 'すべてのページ', title: '言葉から生まれた絵文字たち', intro: '内容、色、スタイル別にまとめました。どれも無料でダウンロードできます。', metaTitle: 'AI絵文字をカテゴリー・色・スタイルで探す | Genmoji Online', metaDescription: 'AIで作られた数万個の絵文字を、カテゴリー、色、スタイルから探せます。無料でダウンロードでき、自分でも作れます。' },
    gallery: { name: 'ギャラリー', title: 'Genmojiギャラリー', intro: 'みんなが言葉から作った絵文字を、新しい順に。', metaTitle: 'Genmojiギャラリー：みんなのAI絵文字 | Genmoji Online', metaDescription: 'みんながAIで作ったGenmojiを新しい順に見られます。開くとダウンロードでき、自分の絵文字も作れます。' },
    category: { name: 'カテゴリー', title: 'カテゴリーから探す', intro: '人物、動物、食べ物など。気になるグループを選んでください。', metaTitle: 'Genmojiのカテゴリー：人物・動物・食べ物など | Genmoji Online', metaDescription: 'AI絵文字をカテゴリー別に。人物、動物、食べ物、旅行、記号、旗など。無料でダウンロードできます。' },
    color: { name: '色', title: '色から探す', intro: '色を合わせたいときはここから。', metaTitle: '色で探すGenmoji：黄・緑・青・ピンクなど | Genmoji Online', metaDescription: '黄色や緑からピンク、メタリックまで、AI絵文字を色で探せます。無料でダウンロードできます。' },
    model: { name: 'スタイル別の作品', title: 'スタイル別に見る', intro: 'それぞれのスタイルで、みんなが作った絵文字。', metaTitle: 'スタイル別のAI絵文字 | Genmoji Online', metaDescription: '定番のGenmoji、ステッカー、マスコット、クレイ、3D、ピクセルなど、スタイル別にAI絵文字を見られます。' },
    styles: { name: 'スタイル', title: '絵文字のスタイルを選ぶ', intro: 'クレイ、ピクセル、液体金属、折り紙。スタイルを選んで言葉にすると、その雰囲気で描かれます。', metaTitle: 'AI絵文字のスタイル：3D・クレイ・ピクセル・ちびキャラなど | Genmoji Online', metaDescription: '定番のGenmojiやステッカーから、クレイ、ピクセル、折り紙、液体金属まで、16種類のスタイルで絵文字を作れます。' },
    prompts: { name: 'プロンプト', title: 'うまくいくGenmojiプロンプト', intro: 'みんなの言葉と、できた絵文字を見比べられます。開くとプロンプトをコピーできます。', metaTitle: '人気のGenmojiプロンプトとアイデア | Genmoji Online', metaDescription: '人気のGenmojiプロンプトを、できた絵文字と一緒に紹介。カテゴリーから探して、自分でも試せます。' },
  },
  categories: { smileys_emotion: 'スマイリーと感情', people_body: '人物', animals_nature: '動物と自然', food_drink: '食べ物と飲み物', travel_places: '旅行と場所', activities: 'アクティビティ', objects: '物', symbols: '記号', flags: '旗', other: 'その他' },
  colors: { yellow: '黄色', green: '緑', brown: '茶色', blue: '青', pink: 'ピンク', orange: 'オレンジ', red: '赤', black: '黒', purple: '紫', gray: 'グレー', metallic: 'メタリック', cyan: 'シアン', white: '白' },
  detail: {
    category: { title: (n) => `${n}の絵文字`, intro: () => 'みんなが言葉から作った絵文字です。開くとダウンロードできます。', metaTitle: (n) => `${n}の絵文字：無料のAI Genmoji | Genmoji Online`, metaDescription: (n) => `AIで作られた「${n}」の絵文字。無料でダウンロードでき、言葉から自分でも作れます。` },
    color: { title: (n) => `${n}の絵文字`, intro: (n) => `${n}がメインの絵文字です。開くとダウンロードできます。`, metaTitle: (n) => `${n}の絵文字：無料のAI Genmoji | Genmoji Online`, metaDescription: (n) => `AIで作られた${n}の絵文字。無料でダウンロードでき、言葉から自分でも作れます。` },
    model: { title: (n) => `${n}スタイルの絵文字`, intro: () => 'みんなが言葉から作った絵文字です。開くとダウンロードできます。', metaTitle: (n) => `${n}スタイルのAI絵文字 | Genmoji Online`, metaDescription: (n) => `${n}スタイルのAI絵文字。無料でダウンロードでき、自分でも作れます。` },
    styles: { title: (n) => `${n}風の絵文字メーカー`, intro: () => 'アイデアを言葉にすると、このスタイルで描かれます。', metaTitle: (n) => `${n}風の絵文字メーカー | Genmoji Online`, metaDescription: (n) => `AIで${n}風の絵文字を作成。言葉でも写真からでも作れます。` },
    prompts: { title: (n) => `${n}のGenmojiプロンプト`, intro: () => 'みんなの言葉と、できた絵文字を見比べられます。開くとプロンプトをコピーできます。', metaTitle: (n) => `${n}のGenmojiプロンプトとアイデア | Genmoji Online`, metaDescription: (n) => `「${n}」のGenmojiプロンプトを、できた絵文字と一緒に紹介。コピーして使えます。` },
  },
  others: { category: 'ほかのカテゴリー', color: 'ほかの色', model: 'ほかのスタイル', styles: 'ほかのスタイル', prompts: 'カテゴリー別のプロンプト' },
  count: (n) => `${n}個の絵文字`,
  sort: { label: '並べ替え', latest: '新着', popular: '人気', quality: '出来がいい順' },
  more: 'もっと見る',
  empty: 'まだ何もありません。',
  failed: '読み込めませんでした。少し待ってからお試しください。',
  retry: 'もう一度試す',
  seeAll: 'すべて見る',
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
  promptsTrending: '今日の人気',
  promptsKeywords: 'よく使われる言葉',
  promptsKeywordsHint: 'タップすると、その言葉で作り始められます。',
  faqTitle: 'プロンプトについて',
  faq: [
    { question: 'Genmojiのプロンプトはどう書けばいいですか？', answer: '短く、具体的に。まず描きたいものを書き、色や服、動きなどを1つか2つ足します。例：「帽子をかぶった赤い猫」。長い文章は苦手です。' },
    { question: '言葉の代わりに写真を使えますか？', answer: '使えます。Genmojiメーカーで写真を追加すると、その人や動物、物を描きます。自分と友だちを一度に30種類の絵文字にするなら、ホームから始めてください。' },
    { question: '無料ですか？', answer: '無料アカウントで、文章から1日3個まで作れます。閲覧とダウンロードはアカウントなしで無料です。' },
  ],
  similar: '似ている絵文字',
  notFound: { title: 'このページは見つかりません', body: '削除されたか、リンクが間違っています。' },
};

const fr: LibraryCopy = {
  home: 'Accueil',
  pages: {
    explore: { name: 'Toutes les pages', title: 'Des emojis nés de quelques mots', intro: 'Classés par sujet, par couleur et par style. Tous se téléchargent gratuitement.', metaTitle: 'Emojis IA par catégorie, couleur et style | Genmoji Online', metaDescription: 'Parcourez des milliers d’emojis créés par IA, par catégorie, couleur ou style. Téléchargez-les gratuitement ou créez le vôtre.' },
    gallery: { name: 'Galerie', title: 'Galerie de Genmoji', intro: 'Tous les emojis créés ici à partir de mots, du plus récent au plus ancien.', metaTitle: 'Galerie de Genmoji : emojis créés par IA | Genmoji Online', metaDescription: 'Découvrez les Genmoji créés par notre communauté, les plus récents d’abord. Ouvrez-en un pour le télécharger ou créer le vôtre.' },
    category: { name: 'Catégories', title: 'Genmoji par catégorie', intro: 'Personnes, animaux, nourriture et le reste. Choisissez un groupe pour tout voir.', metaTitle: 'Catégories de Genmoji : personnes, animaux, nourriture | Genmoji Online', metaDescription: 'Parcourez les emojis IA par catégorie : personnes, animaux, nourriture, voyages, symboles, drapeaux. Téléchargement gratuit.' },
    color: { name: 'Couleurs', title: 'Genmoji par couleur', intro: 'Pour les emojis qui doivent être assortis.', metaTitle: 'Genmoji par couleur : jaune, vert, bleu, rose | Genmoji Online', metaDescription: 'Trouvez des emojis IA par couleur, du jaune au rose en passant par le métallique. Téléchargement gratuit.' },
    model: { name: 'Images par style', title: 'Genmoji classés par style', intro: 'Ce que les gens ont créé dans chaque style.', metaTitle: 'Emojis IA classés par style de dessin | Genmoji Online', metaDescription: 'Découvrez des emojis IA dans chaque style : Genmoji classique, sticker, mascotte, pâte à modeler, 3D, pixel art.' },
    styles: { name: 'Styles', title: 'Choisissez le style de votre emoji', intro: 'Pâte à modeler, pixels, métal liquide, papier plié. Choisissez un style, décrivez votre idée, elle est dessinée ainsi.', metaTitle: 'Styles d’emojis IA : 3D, pixel, chibi, argile | Genmoji Online', metaDescription: 'Créez des emojis dans 16 styles, du Genmoji classique au sticker, en passant par l’argile, le pixel art, l’origami et le métal liquide.' },
    prompts: { name: 'Prompts', title: 'Des prompts Genmoji qui marchent', intro: 'Voyez ce que les gens ont écrit et le résultat. Ouvrez-en un pour copier son prompt.', metaTitle: 'Prompts Genmoji populaires et idées d’emojis | Genmoji Online', metaDescription: 'Explorez les prompts Genmoji populaires avec l’emoji obtenu. Parcourez par catégorie et essayez votre propre idée.' },
  },
  categories: { smileys_emotion: 'Smileys et émotions', people_body: 'Personnes', animals_nature: 'Animaux et nature', food_drink: 'Nourriture et boissons', travel_places: 'Voyages et lieux', activities: 'Activités', objects: 'Objets', symbols: 'Symboles', flags: 'Drapeaux', other: 'Autres' },
  colors: { yellow: 'Jaune', green: 'Vert', brown: 'Marron', blue: 'Bleu', pink: 'Rose', orange: 'Orange', red: 'Rouge', black: 'Noir', purple: 'Violet', gray: 'Gris', metallic: 'Métallique', cyan: 'Cyan', white: 'Blanc' },
  detail: {
    category: { title: (n) => `Genmoji : ${n.toLowerCase()}`, intro: () => 'Créés ici à partir de mots. Ouvrez-en un pour le télécharger.', metaTitle: (n) => `${n} : emojis IA gratuits à télécharger | Genmoji Online`, metaDescription: (n) => `Emojis IA de la catégorie ${n.toLowerCase()}. Téléchargez-les gratuitement ou décrivez votre idée.` },
    color: { title: (n) => `Genmoji couleur ${n.toLowerCase()}`, intro: (n) => `Des emojis où domine la couleur ${n.toLowerCase()}. Ouvrez-en un pour le télécharger.`, metaTitle: (n) => `Emojis couleur ${n.toLowerCase()} gratuits | Genmoji Online`, metaDescription: (n) => `Emojis IA de couleur ${n.toLowerCase()}. Téléchargez-les gratuitement ou décrivez votre idée.` },
    model: { title: (n) => `Emojis style ${n}`, intro: () => 'Créés ici à partir de mots. Ouvrez-en un pour le télécharger.', metaTitle: (n) => `Emojis IA style ${n} | Genmoji Online`, metaDescription: (n) => `Emojis IA de style ${n}. Téléchargez-les gratuitement ou créez le vôtre.` },
    styles: { title: (n) => `Créateur d’emojis style ${n}`, intro: () => 'Décrivez votre idée, elle est dessinée dans ce style.', metaTitle: (n) => `Créateur d’emojis style ${n} | Genmoji Online`, metaDescription: (n) => `Créez des emojis de style ${n} avec l’IA, à partir d’une idée ou d’une photo.` },
    prompts: { title: (n) => `Prompts Genmoji : ${n.toLowerCase()}`, intro: () => 'Voyez ce que les gens ont écrit et le résultat. Ouvrez-en un pour copier son prompt.', metaTitle: (n) => `Prompts Genmoji ${n.toLowerCase()} et idées d’emojis | Genmoji Online`, metaDescription: (n) => `Prompts Genmoji de la catégorie ${n.toLowerCase()}, chacun avec l’emoji obtenu. Copiez-en un ou essayez votre idée.` },
  },
  others: { category: 'Autres catégories', color: 'Autres couleurs', model: 'Autres styles', styles: 'Autres styles', prompts: 'Prompts par catégorie' },
  count: (n) => `${n} emojis`,
  sort: { label: 'Trier par', latest: 'Récents', popular: 'Populaires', quality: 'Les plus réussis' },
  more: 'Voir plus',
  empty: 'Rien ici pour l’instant.',
  failed: 'Le chargement a échoué. Réessayez dans un moment.',
  retry: 'Réessayer',
  seeAll: 'Tout voir',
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
  promptsTrending: 'Populaires aujourd’hui',
  promptsKeywords: 'Les mots les plus utilisés',
  promptsKeywordsHint: 'Touchez un mot pour commencer un emoji avec.',
  faqTitle: 'À propos des prompts',
  faq: [
    { question: 'Comment écrire un bon prompt Genmoji ?', answer: 'Court et concret. Nommez le sujet, puis un ou deux détails : une couleur, un vêtement, une action. Par exemple : « un chat roux avec un chapeau ». Les longues phrases marchent moins bien.' },
    { question: 'Puis-je utiliser une photo ?', answer: 'Oui. Ajoutez une photo dans le créateur de Genmoji et il dessine la personne, l’animal ou l’objet. Pour vous mettre dans 30 emojis avec un ami, commencez par la page d’accueil.' },
    { question: 'Est-ce gratuit ?', answer: 'Un compte gratuit permet de créer 3 emojis décrits par jour. Parcourir et télécharger est gratuit, sans compte.' },
  ],
  similar: 'Dans le même genre',
  notFound: { title: 'Cette page n’existe plus', body: 'Elle a été supprimée, ou le lien est incorrect.' },
};

const ALL: Record<string, LibraryCopy> = { en, zh, ja, fr };

export const getLibraryCopy = (locale: string): LibraryCopy => ALL[locale] ?? en;
