/**
 * Homepage text. It sits next to the page rather than in /messages because the
 * header needs a line of it on every page, and none of the other pages do.
 */
export interface HomeCopy {
  /** Link to the duo page in the site navigation. */
  nav: string;
  title: string;
  subtitle: string;
  selfie: string;
  describe: string;
  promise: string;
  pickEmoji: string;
  selfieAlt: [string, string];
  scenes: Record<SceneKey, { name: string; alt: string }>;
  generator: {
    title: string;
    placeholder: string;
    sampleAlt: string;
    uploadFailed: string;
    generate: string;
    generating: string;
    addPhoto: string;
    removePhoto: string;
    moreStyles: string;
    fewerStyles: string;
  };
  together: {
    title: string;
    steps: { title: string; body: string }[];
    chat: [string, string, string];
  };
  community: { title: string; all: string; names: string[]; categories: string; styles: string };
  closing: { title: string };
}

/** Pairs shown moving on the homepage. Each one is also among the 30 emoji people can pick. */
export const SCENES = [
  { key: 'dino', char: '🦖' },
  { key: 'boba', char: '🧋' },
  { key: 'heart', char: '❤️' },
  { key: 'crown', char: '👑' },
  { key: 'rocket', char: '🚀' },
  { key: 'cat', char: '🐱' },
] as const;
export type SceneKey = (typeof SCENES)[number]['key'] | 'taco' | 'cake';

/** Hand-picked, so nothing unsuitable can slip onto the homepage. Same order as `community.names`. */
export const COMMUNITY = [
  'a-capybara-with-a-small-tangerine-on-its-head',
  'puppy-smirking',
  'banana-milkshake',
  'a-guinea-pig-fishing',
  'scarecrow-dog',
  'pink-butterfly',
  'brown-bear-singing-with-arm-out',
  'capybara-driving-race-car',
  'matryoshka-doll',
  'a-seahorse',
  'cat-kiss-hand-hearts-coming-out',
  'pumpkin-pie',
] as const;

const en: HomeCopy = {
  nav: 'With a friend',
  title: 'Free AI genmoji generator for you and a friend',
  subtitle: 'Add one selfie each and tap an emoji. You both turn into it, and it moves.',
  selfie: 'Upload my selfie',
  describe: 'Describe one',
  promise: 'No watermark, nothing to install.',
  pickEmoji: 'Pick an emoji',
  selfieAlt: ['Selfie of a man with curly hair and round glasses', 'Selfie of a woman with a red bob'],
  scenes: {
    dino: { name: 'Dinosaur', alt: 'Animated emoji: the two of them dance in dinosaur suits' },
    boba: { name: 'Bubble tea', alt: 'Animated emoji: the two of them race to finish one bubble tea' },
    heart: { name: 'Heart', alt: 'Animated emoji: the two of them hug one beating heart' },
    crown: { name: 'Crown', alt: 'Animated emoji: the two of them pull at one crown' },
    rocket: { name: 'Rocket', alt: 'Animated emoji: the two of them ride one rocket' },
    cat: { name: 'Cat', alt: 'Animated emoji: the two of them peek out of a box in cat suits' },
    taco: { name: 'Taco', alt: 'Animated emoji: the two of them pop out of a taco and wave' },
    cake: { name: 'Cake', alt: 'Animated emoji: the two of them burst out of a birthday cake' },
  },
  generator: {
    title: 'Or type any emoji you can think of',
    placeholder: 'a capybara wearing sunglasses',
    sampleAlt: 'Genmoji of a capybara wearing sunglasses',
    uploadFailed: 'That photo didn’t upload. Try a JPG or PNG.',
    generate: 'Generate',
    generating: 'Drawing your emoji…',
    addPhoto: 'Start from a photo',
    removePhoto: 'Remove photo',
    moreStyles: 'More styles',
    fewerStyles: 'Fewer styles',
  },
  together: {
    title: 'Alone you hold still. Together you move.',
    steps: [
      { title: 'Send your link', body: 'Your friend opens it in the browser. Nothing to install.' },
      { title: 'They add a selfie', body: 'One photo is enough to draw them as an emoji.' },
      { title: 'Tap any of 30 emoji', body: 'Each one becomes a looping GIF of the two of you, ready to drop in the chat.' },
    ],
    chat: ['I made us an emoji board, add your face', 'wait, fixing my hair', 'the crown is mine'],
  },
  community: {
    title: 'Made by the community',
    all: 'See all genmoji',
    names: ['Capybara with a tangerine', 'Smirking puppy', 'Banana milkshake', 'Guinea pig fishing', 'Scarecrow dog', 'Pink butterfly', 'Singing brown bear', 'Capybara race car', 'Nesting doll', 'Seahorse', 'Cat blowing kisses', 'Pumpkin pie'],
    categories: 'Browse by category',
    styles: 'Browse by style',
  },
  closing: { title: 'Create your genmoji today' },
};

const zh: HomeCopy = {
  nav: '和朋友一起',
  title: '免费 AI Genmoji 生成器，你和朋友一起变表情',
  subtitle: '各传一张自拍，点一个表情，你俩就一起变进去，还会动。',
  selfie: '上传我的自拍',
  describe: '用文字描述一个',
  promise: '没有水印，不用安装。',
  pickEmoji: '选一个表情',
  selfieAlt: ['卷发、戴圆框眼镜的男生自拍', '红色短发的女生自拍'],
  scenes: {
    dino: { name: '恐龙', alt: '动图：两个人穿着恐龙装跳舞' },
    boba: { name: '奶茶', alt: '动图：两个人抢着喝同一杯奶茶' },
    heart: { name: '爱心', alt: '动图：两个人抱着一颗跳动的心' },
    crown: { name: '皇冠', alt: '动图：两个人抢同一顶皇冠' },
    rocket: { name: '火箭', alt: '动图：两个人骑着同一枚火箭' },
    cat: { name: '猫', alt: '动图：两个人穿着猫咪装从纸箱里探头' },
    taco: { name: '塔可', alt: '动图：两个人从塔可里冒出来招手' },
    cake: { name: '蛋糕', alt: '动图：两个人从生日蛋糕里蹦出来' },
  },
  generator: {
    title: '也可以打字，想到什么画什么',
    placeholder: '一只戴墨镜的水豚',
    sampleAlt: '戴墨镜的水豚 Genmoji',
    uploadFailed: '照片没传上去，换一张 JPG 或 PNG 试试。',
    generate: '生成',
    generating: '正在画你的表情…',
    addPhoto: '用照片来画',
    removePhoto: '去掉照片',
    moreStyles: '更多风格',
    fewerStyles: '收起',
  },
  together: {
    title: '一个人是静态的，两个人就动起来',
    steps: [
      { title: '把链接发给朋友', body: '朋友用浏览器打开就行，不用装应用。' },
      { title: '朋友传一张自拍', body: '一张照片就够把 TA 画成表情。' },
      { title: '30 个表情随便点', body: '每个都变成你俩的循环动图，直接发进聊天。' },
    ],
    chat: ['我给咱俩做了个表情板，快把脸传上来', '等下，我先理理头发', '皇冠是我的'],
  },
  community: {
    title: '大家做的 Genmoji',
    all: '查看全部',
    names: ['顶着橘子的水豚', '坏笑的小狗', '香蕉奶昔', '钓鱼的豚鼠', '稻草人小狗', '粉色蝴蝶', '唱歌的棕熊', '开赛车的水豚', '俄罗斯套娃', '海马', '飞吻的猫', '南瓜派'],
    categories: '按分类看',
    styles: '按风格看',
  },
  closing: { title: '现在就做一个你的 Genmoji' },
};

const ja: HomeCopy = {
  nav: '友だちと',
  title: '無料AI Genmojiジェネレーター。友だちと一緒に絵文字になろう',
  subtitle: '自撮りを1枚ずつ追加して絵文字をタップ。ふたりがその絵文字になって動きます。',
  selfie: '自撮りをアップロード',
  describe: '言葉で作る',
  promise: '透かしなし、インストール不要。',
  pickEmoji: '絵文字を選ぶ',
  selfieAlt: ['巻き髪で丸メガネの男性の自撮り', '赤いボブヘアの女性の自撮り'],
  scenes: {
    dino: { name: '恐竜', alt: '動く絵文字：恐竜の着ぐるみで踊るふたり' },
    boba: { name: 'タピオカ', alt: '動く絵文字：ひとつのタピオカを競って飲むふたり' },
    heart: { name: 'ハート', alt: '動く絵文字：鼓動するハートを抱きしめるふたり' },
    crown: { name: '王冠', alt: '動く絵文字：ひとつの王冠を取り合うふたり' },
    rocket: { name: 'ロケット', alt: '動く絵文字：同じロケットに乗るふたり' },
    cat: { name: 'ネコ', alt: '動く絵文字：ネコの着ぐるみで箱から顔を出すふたり' },
    taco: { name: 'タコス', alt: '動く絵文字：タコスから飛び出して手を振るふたり' },
    cake: { name: 'ケーキ', alt: '動く絵文字：バースデーケーキから飛び出すふたり' },
  },
  generator: {
    title: '思いついた絵文字を言葉で作る',
    placeholder: 'サングラスをかけたカピバラ',
    sampleAlt: 'サングラスをかけたカピバラのGenmoji',
    uploadFailed: '写真をアップロードできませんでした。JPGかPNGをお試しください。',
    generate: '作成',
    generating: '絵文字を描いています…',
    addPhoto: '写真から作る',
    removePhoto: '写真を削除',
    moreStyles: 'ほかのスタイル',
    fewerStyles: '閉じる',
  },
  together: {
    title: 'ひとりなら静止画。ふたりなら動き出す。',
    steps: [
      { title: 'リンクを送る', body: '友だちはブラウザで開くだけ。インストールは不要です。' },
      { title: '友だちが自撮りを追加', body: '写真1枚で絵文字になれます。' },
      { title: '30種類の絵文字をタップ', body: 'どれもふたりのループGIFになり、そのままチャットに送れます。' },
    ],
    chat: ['ふたりの絵文字ボード作ったよ。顔を追加して', '待って、髪直してる', '王冠は私のもの'],
  },
  community: {
    title: 'みんなが作ったGenmoji',
    all: 'すべて見る',
    names: ['みかんをのせたカピバラ', 'にやりと笑う子犬', 'バナナミルクシェイク', '釣りをするモルモット', 'かかし犬', 'ピンクの蝶', '歌うヒグマ', 'レースカーに乗るカピバラ', 'マトリョーシカ', 'タツノオトシゴ', '投げキッスするネコ', 'パンプキンパイ'],
    categories: 'カテゴリーから探す',
    styles: 'スタイルから探す',
  },
  closing: { title: '今すぐGenmojiを作成' },
};

const fr: HomeCopy = {
  nav: 'À deux',
  title: 'Générateur de genmoji IA gratuit, pour vous et vos amis',
  subtitle: 'Ajoutez un selfie chacun et touchez un emoji. Vous y apparaissez tous les deux, et il bouge.',
  selfie: 'Envoyer mon selfie',
  describe: 'En décrire un',
  promise: 'Sans filigrane, rien à installer.',
  pickEmoji: 'Choisir un emoji',
  selfieAlt: ['Selfie d’un homme aux cheveux bouclés et lunettes rondes', 'Selfie d’une femme au carré roux'],
  scenes: {
    dino: { name: 'Dinosaure', alt: 'Emoji animé : tous deux dansent en costume de dinosaure' },
    boba: { name: 'Bubble tea', alt: 'Emoji animé : tous deux se disputent le même bubble tea' },
    heart: { name: 'Cœur', alt: 'Emoji animé : tous deux serrent un cœur qui bat' },
    crown: { name: 'Couronne', alt: 'Emoji animé : tous deux tirent sur la même couronne' },
    rocket: { name: 'Fusée', alt: 'Emoji animé : tous deux chevauchent la même fusée' },
    cat: { name: 'Chat', alt: 'Emoji animé : tous deux sortent d’un carton en costume de chat' },
    taco: { name: 'Taco', alt: 'Emoji animé : tous deux surgissent d’un taco et saluent' },
    cake: { name: 'Gâteau', alt: 'Emoji animé : tous deux jaillissent d’un gâteau d’anniversaire' },
  },
  generator: {
    title: 'Ou décrivez l’emoji de votre choix',
    placeholder: 'un capybara à lunettes',
    sampleAlt: 'Genmoji d’un capybara avec des lunettes de soleil',
    uploadFailed: 'L’envoi de la photo a échoué. Essayez un JPG ou un PNG.',
    generate: 'Générer',
    generating: 'Votre emoji se dessine…',
    addPhoto: 'Partir d’une photo',
    removePhoto: 'Retirer la photo',
    moreStyles: 'Plus de styles',
    fewerStyles: 'Moins de styles',
  },
  together: {
    title: 'Seul, rien ne bouge. À deux, tout s’anime.',
    steps: [
      { title: 'Envoyez votre lien', body: 'Votre ami l’ouvre dans son navigateur. Rien à installer.' },
      { title: 'Votre ami ajoute un selfie', body: 'Une seule photo suffit pour en faire un emoji.' },
      { title: 'Touchez l’un des 30 emojis', body: 'Chacun devient un GIF en boucle de vous deux, prêt à envoyer.' },
    ],
    chat: ['Je nous ai fait un tableau d’emojis, ajoute ta tête', 'attends, je me recoiffe', 'la couronne est à moi'],
  },
  community: {
    title: 'Créés par la communauté',
    all: 'Voir tous les genmoji',
    names: ['Capybara à la mandarine', 'Chiot au sourire en coin', 'Milkshake à la banane', 'Cochon d’Inde pêcheur', 'Chien épouvantail', 'Papillon rose', 'Ours brun chanteur', 'Capybara pilote', 'Matriochka', 'Hippocampe', 'Chat qui envoie des bisous', 'Tarte à la citrouille'],
    categories: 'Par catégorie',
    styles: 'Par style',
  },
  closing: { title: 'Créez votre genmoji aujourd’hui' },
};

const ALL: Record<string, HomeCopy> = { en, zh, ja, fr };

export const getHomeCopy = (locale: string): HomeCopy => ALL[locale] ?? en;
