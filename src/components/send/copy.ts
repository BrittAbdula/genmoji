/** Text of the dialog that sends a picture or adds it to a sticker library. */
const zh = {
  send: '发送',
  sendTo: (name: string) => `发给${name}`,
  library: '加进表情库',
  libraryHint: '以后聊天时直接选，不用再存图',
  back: '返回',
  one: '这一张',
  all: (n: number) => `全部 ${n} 张`,
  preparing: (done: number, all: number) => `正在准备 ${done}/${all}`,
  loadFailed: '图片没取到，检查网络后再试',
  retry: '重试',

  copyImage: '复制图片',
  imageCopied: '图片已复制，去聊天里粘贴',
  imageCopyFailed: '这个浏览器不能复制图片，请改用保存',
  save: '保存',
  saveGif: '存动图',
  chatBackground: '聊天背景',
  backgrounds: ['天蓝', '白色', '深色'],
  holdHint: '长按图片，也能拷贝或存到照片',
  /** Inside WeChat's own browser no button can do this. */
  holdToSend: '长按上面的图，就能发给朋友',
  holdToKeep: '发出去以后，在聊天里长按它，点“添加到表情”，以后就能直接选',

  still: '静态',
  phoneOnly: 'iPhone 贴纸和 WhatsApp 贴图要在手机上加',
  apps: {
    wechat: {
      name: '微信',
      one: '发到任意一个聊天，长按它，点“添加到表情”',
      all: '先全部存下，再到微信的表情里点加号，从相册选',
      desktop: '先存下，拖进微信聊天发出去，再右键它，添加到表情',
    },
    iphone: {
      name: 'iPhone 贴纸',
      one: '先存储图像，再到照片里长按它，点“添加贴纸”',
      all: '先全部存下，再到照片里逐张长按，点“添加贴纸”',
    },
    whatsapp: {
      name: 'WhatsApp',
      one: '先存下，再到 WhatsApp 的贴图里点“创建贴图”，选它',
      all: '先全部存下，再到 WhatsApp 的贴图里逐张创建',
    },
  },

  copyLink: '复制链接',
  linkCopied: '链接已复制',
  embed: '嵌入代码',
  embedCopied: '嵌入代码已复制',
  copyFailed: '没能复制，请再试一次',
};

export type SendCopy = typeof zh;

const en: SendCopy = {
  send: 'Send',
  sendTo: (name) => `Send to ${name}`,
  library: 'Add to my stickers',
  libraryHint: 'Then pick it right in any chat',
  back: 'Back',
  one: 'This one',
  all: (n) => `All ${n}`,
  preparing: (done, all) => `Getting ready ${done}/${all}`,
  loadFailed: 'Couldn’t load the picture. Check your connection',
  retry: 'Retry',

  copyImage: 'Copy image',
  imageCopied: 'Copied. Paste it into your chat',
  imageCopyFailed: 'This browser can’t copy images. Save it instead',
  save: 'Save',
  saveGif: 'Save GIF',
  chatBackground: 'Chat color',
  backgrounds: ['Sky blue', 'White', 'Dark'],
  holdHint: 'Or hold the picture to copy it or save it to Photos',
  holdToSend: 'Hold the picture above to send it to a friend',
  holdToKeep: 'Once it’s in a chat, hold it there and add it to your stickers',

  still: 'Still',
  phoneOnly: 'iPhone and WhatsApp stickers can only be added on a phone',
  apps: {
    wechat: {
      name: 'WeChat',
      one: 'Send it to any chat, hold it there and add it to your stickers',
      all: 'Save them all, then tap the plus in WeChat’s stickers and pick them',
      desktop: 'Save it, drag it into a chat, then right-click it and add it to your stickers',
    },
    iphone: {
      name: 'iPhone stickers',
      one: 'Save the image, then hold it in Photos and tap Add Sticker',
      all: 'Save them all, then hold each one in Photos and tap Add Sticker',
    },
    whatsapp: {
      name: 'WhatsApp',
      one: 'Save it, then tap Create sticker in WhatsApp and pick it',
      all: 'Save them all, then create the stickers one by one in WhatsApp',
    },
  },

  copyLink: 'Copy link',
  linkCopied: 'Link copied',
  embed: 'Embed code',
  embedCopied: 'Embed code copied',
  copyFailed: 'Couldn’t copy. Please try again',
};

const ja: SendCopy = {
  send: '送る',
  sendTo: (name) => `${name}さんに送る`,
  library: 'ステッカーに追加',
  libraryHint: '次からはチャットですぐに選べます',
  back: '戻る',
  one: 'この1枚',
  all: (n) => `全${n}枚`,
  preparing: (done, all) => `準備中 ${done}/${all}`,
  loadFailed: '画像を読み込めませんでした。通信状況を確認してください',
  retry: '再試行',

  copyImage: '画像をコピー',
  imageCopied: 'コピーしました。チャットに貼り付けてください',
  imageCopyFailed: 'このブラウザでは画像をコピーできません。保存を使ってください',
  save: '保存',
  saveGif: 'GIFを保存',
  chatBackground: 'チャットの背景',
  backgrounds: ['水色', '白', 'ダーク'],
  holdHint: '画像を長押しして、コピーや写真への保存もできます',
  holdToSend: '上の画像を長押しすると、友だちに送れます',
  holdToKeep: '送ったあと、チャットで長押しするとステッカーに追加できます',

  still: '静止画',
  phoneOnly: 'iPhoneとWhatsAppのステッカーは、スマートフォンでのみ追加できます',
  apps: {
    wechat: {
      name: 'WeChat',
      one: '好きなチャットに送り、長押ししてステッカーに追加',
      all: 'すべて保存し、WeChatのステッカー画面でプラスを押して選択',
      desktop: '保存してチャットにドラッグし、右クリックでステッカーに追加',
    },
    iphone: {
      name: 'iPhoneのステッカー',
      one: '画像を保存し、写真アプリで長押しして「ステッカーを追加」をタップ',
      all: 'すべて保存し、写真アプリで1枚ずつ長押しして「ステッカーを追加」をタップ',
    },
    whatsapp: {
      name: 'WhatsApp',
      one: '保存してから、WhatsAppのステッカー作成で選択',
      all: 'すべて保存し、WhatsAppで1枚ずつステッカーを作成',
    },
  },

  copyLink: 'リンクをコピー',
  linkCopied: 'リンクをコピーしました',
  embed: '埋め込みコード',
  embedCopied: '埋め込みコードをコピーしました',
  copyFailed: 'コピーできませんでした。もう一度お試しください',
};

const fr: SendCopy = {
  send: 'Envoyer',
  sendTo: (name) => `Envoyer à ${name}`,
  library: 'Ajouter à mes stickers',
  libraryHint: 'Ensuite, choisissez-le directement dans vos discussions',
  back: 'Retour',
  one: 'Celui-ci',
  all: (n) => `Les ${n}`,
  preparing: (done, all) => `Préparation ${done}/${all}`,
  loadFailed: 'Image introuvable. Vérifiez votre connexion',
  retry: 'Réessayer',

  copyImage: 'Copier l’image',
  imageCopied: 'Image copiée. Collez-la dans votre discussion',
  imageCopyFailed: 'Ce navigateur ne peut pas copier d’images. Enregistrez-la plutôt',
  save: 'Enregistrer',
  saveGif: 'Enregistrer le GIF',
  chatBackground: 'Fond du chat',
  backgrounds: ['Bleu ciel', 'Blanc', 'Sombre'],
  holdHint: 'Ou maintenez l’image pour la copier ou l’enregistrer dans Photos',
  holdToSend: 'Maintenez l’image ci-dessus pour l’envoyer à un ami',
  holdToKeep: 'Une fois envoyée, maintenez-la dans la discussion pour l’ajouter à vos stickers',

  still: 'Fixe',
  phoneOnly: 'Les autocollants iPhone et les stickers WhatsApp s’ajoutent uniquement sur téléphone',
  apps: {
    wechat: {
      name: 'WeChat',
      one: 'Envoyez-le dans une discussion, maintenez-le et ajoutez-le à vos stickers',
      all: 'Enregistrez tout, puis touchez le plus dans les stickers WeChat et choisissez-les',
      desktop: 'Enregistrez-le, glissez-le dans une discussion, puis clic droit pour l’ajouter',
    },
    iphone: {
      name: 'Autocollants iPhone',
      one: 'Enregistrez l’image, maintenez-la dans Photos, puis « Ajouter un autocollant »',
      all: 'Enregistrez tout, puis maintenez chaque image dans Photos et touchez « Ajouter un autocollant »',
    },
    whatsapp: {
      name: 'WhatsApp',
      one: 'Enregistrez-le, puis « Créer un sticker » dans WhatsApp et choisissez-le',
      all: 'Enregistrez tout, puis créez les stickers un par un dans WhatsApp',
    },
  },

  copyLink: 'Copier le lien',
  linkCopied: 'Lien copié',
  embed: 'Code d’intégration',
  embedCopied: 'Code d’intégration copié',
  copyFailed: 'Copie impossible. Réessayez',
};

const ALL: Record<string, SendCopy> = { zh, en, ja, fr };

export const getSendCopy = (locale: string): SendCopy => ALL[locale] ?? en;
