import type { Background } from '@/lib/background';

/** Text of the pages with all pictures and with the settings. */
export interface MineCopy {
  picturesTitle: string;
  settings: string;
  back: string;
  all: string;
  solo: string;
  walls: string;
  show: string;
  select: string;
  done: string;
  picked: (n: number) => string;
  send: string;
  save: string;
  remove: string;
  preparing: string;
  empty: string;
  makeOne: string;
  loadFailed: string;
  retry: string;
  withFriend: (name: string, date: string) => string;
  onlyYou: (date: string) => string;
  only: (name: string, date: string) => string;
  wallCount: (name: string, n: number) => string;

  deleteTitle: (n: number) => string;
  /** How many of them show both people. */
  deleteShared: (friends: string, n: number, all: number) => string;
  deleteAlone: string;
  deleteBoth: string;
  deleteOne: string;
  cancel: string;
  deleteFailed: string;

  noFace: string;
  noFaceNote: string;
  faceOnBoard: string;
  retake: string;
  sending: string;
  moreYou: string;
  drawingFace: string;
  drawingFaceNote: string;
  oldFace: string;
  newFace: string;
  newNote: string;
  oldNote: string;
  takeNew: string;
  keepOld: string;
  another: string;
  faceFailed: string;

  background: string;
  backgrounds: Record<Background, string>;
  auto: string;
  onlyYouSee: string;
  app: string;
  appNote: string;
  myFace: string;
  myFaceBody: string[];
  privacyPolicy: string;
  deleteAll: string;
  deleteAllTitle: string;
  deleteAllBody: string;
  deleteAllConfirm: string;
  deleting: string;
  deletedAll: string;
  deletedSome: string;
}

const en: MineCopy = {
  picturesTitle: 'Your pictures',
  settings: 'Settings',
  back: 'Back',
  all: 'All',
  solo: 'Solo',
  walls: 'Walls',
  show: 'Show',
  select: 'Select',
  done: 'Done',
  picked: (n) => `${n} picked`,
  send: 'Send',
  save: 'Save',
  remove: 'Delete',
  preparing: 'One second…',
  empty: 'Nothing here yet.',
  makeOne: 'Make one',
  loadFailed: 'Couldn’t load your pictures',
  retry: 'Try again',
  withFriend: (name, date) => `With ${name}, ${date}`,
  onlyYou: (date) => `Just you, ${date}`,
  only: (name, date) => `${name}, ${date}`,
  wallCount: (name, n) => `${name}, ${n} in`,

  deleteTitle: (n) => (n === 1 ? 'Delete this one?' : `Delete these ${n}?`),
  deleteShared: (friends, n, all) =>
    `${friends} ${all === 1 ? 'is in it, so it goes' : n === all ? 'is in all of them, so they go' : `is in ${n} of them, so they go`} for both of you. Deleted pictures can’t come back. Anything you already sent stays in your chats.`,
  deleteAlone: 'Deleted pictures can’t come back, and they also go from your friend’s board. Anything you already sent stays in your chats.',
  deleteBoth: 'Delete for both of us',
  deleteOne: 'Delete',
  cancel: 'Never mind',
  deleteFailed: 'Couldn’t delete. Try again',

  noFace: 'No face yet',
  noFaceNote: 'Take a selfie on the first page and your character shows up here.',
  faceOnBoard: 'Your face for',
  retake: 'Retake selfie',
  sending: 'Uploading…',
  moreYou: 'Which one’s\nmore you?',
  drawingFace: 'Drawing\nthe new you',
  drawingFaceNote: 'Takes about half a minute. Your old face stays until you choose.',
  oldFace: 'The one you have',
  newFace: 'The new one',
  newNote: 'New pictures use the new you. Old pictures stay as they are.',
  oldNote: 'Nothing changes. The new one is thrown away.',
  takeNew: 'Use the new one',
  keepOld: 'Keep this one',
  another: 'Take another selfie',
  faceFailed: 'That photo didn’t work. Try a well-lit one with just your face.',

  background: 'Background',
  backgrounds: { auto: 'Follows the look', sky: 'Always sky', sun: 'Always sun', rose: 'Always rose', leaf: 'Always leaf', lilac: 'Always lilac', peach: 'Always peach', white: 'Always plain' },
  auto: 'Auto',
  onlyYouSee: 'Only you see it. What you send stays the same.',
  app: 'Widget and nudges',
  appNote: 'Coming with the app. Get on the list',
  myFace: 'What happens to my face',
  myFaceBody: [
    'Your selfie goes to a third-party image service to be drawn and is deleted there after 24 hours. We don’t keep it.',
    'We keep the drawing of you and the pictures made from it, until you delete them.',
    'Anyone with the link to a wall can see the drawings on it. On a board, only the two of you can.',
  ],
  privacyPolicy: 'Privacy policy',
  deleteAll: 'Delete my face and pictures',
  deleteAllTitle: 'Delete everything?',
  deleteAllBody: 'This deletes your boards for both of you, the walls you started for everybody on them, and takes you off the other walls. It can’t be undone.',
  deleteAllConfirm: 'Delete everything',
  deleting: 'Deleting…',
  deletedAll: 'All gone. Your face and pictures are deleted.',
  deletedSome: 'Some of it couldn’t be deleted. Check your connection and try again.',
};

const zh: MineCopy = {
  picturesTitle: '我的图片',
  settings: '设置',
  back: '返回',
  all: '全部',
  solo: '单人',
  walls: '墙',
  show: '只看',
  select: '选择',
  done: '完成',
  picked: (n) => `选了 ${n} 张`,
  send: '发送',
  save: '保存',
  remove: '删除',
  preparing: '稍等一下…',
  empty: '这里还没有图片',
  makeOne: '去做一张',
  loadFailed: '图片没取到',
  retry: '再试一次',
  withFriend: (name, date) => `和${name}，${date}`,
  onlyYou: (date) => `只有你，${date}`,
  only: (name, date) => `${name}，${date}`,
  wallCount: (name, n) => `${name}，到了 ${n} 个`,

  deleteTitle: (n) => (n === 1 ? '删除这张？' : `删除这 ${n} 张？`),
  deleteShared: (friends, n, all) =>
    `${all === 1 ? `这张里有${friends}` : n === all ? `每张里都有${friends}` : `其中 ${n} 张里有${friends}`}，删了你俩都看不到，也找不回来。已经发出去的图还在聊天里。`,
  deleteAlone: '删了就找不回来，朋友的表情板上也会消失。已经发出去的图还在聊天里。',
  deleteBoth: '两边都删除',
  deleteOne: '删除',
  cancel: '算了',
  deleteFailed: '没删成，请再试一次',

  noFace: '还没有你的脸',
  noFaceNote: '先去首页自拍一张，你的形象就会出现在这里。',
  faceOnBoard: '这张脸用在',
  retake: '重拍自拍',
  sending: '正在上传…',
  moreYou: '哪一张\n更像你？',
  drawingFace: '正在画\n新的你',
  drawingFaceNote: '大约半分钟。你选定之前，旧的一直留着。',
  oldFace: '现在这张',
  newFace: '新画的',
  newNote: '以后的图用新的你，以前的图不变。',
  oldNote: '什么都不变，新画的会丢掉。',
  takeNew: '换成新的',
  keepOld: '还用现在这张',
  another: '再拍一张',
  faceFailed: '这张照片没画出来。换一张光线好、只有你一个人的正脸照。',

  background: '背景色',
  backgrounds: { auto: '跟着造型变', sky: '一直天蓝', sun: '一直黄色', rose: '一直粉色', leaf: '一直绿色', lilac: '一直淡紫', peach: '一直蜜桃', white: '一直素色' },
  auto: '自动',
  onlyYouSee: '只有你看得到，发出去的图不会变。',
  app: '小组件和提醒',
  appNote: 'App 上线后就有，先留个邮箱',
  myFace: '我的脸会怎么处理',
  myFaceBody: [
    '自拍会发给第三方图像服务来画，24 小时后在那边删除，我们不保存。',
    '我们只留画好的形象和用它做的图，直到你删除。',
    '有墙链接的人都能看到墙上的图。表情板上的图只有你们两个能看到。',
  ],
  privacyPolicy: '隐私政策',
  deleteAll: '删除我的脸和图片',
  deleteAllTitle: '全部删除？',
  deleteAllBody: '你的表情板会从两边一起删除，你开的墙会从所有人那里删除，别人的墙上会撤下你。删了就找不回来。',
  deleteAllConfirm: '全部删除',
  deleting: '正在删除…',
  deletedAll: '都删干净了，你的脸和图片已经不在了。',
  deletedSome: '有一部分没删成，检查网络后再试一次。',
};

const ja: MineCopy = {
  picturesTitle: 'あなたの画像',
  settings: '設定',
  back: '戻る',
  all: 'すべて',
  solo: 'ひとり',
  walls: 'ウォール',
  show: '表示',
  select: '選択',
  done: '完了',
  picked: (n) => `${n}枚選択中`,
  send: '送る',
  save: '保存',
  remove: '削除',
  preparing: '準備中…',
  empty: 'まだ何もありません',
  makeOne: '作ってみる',
  loadFailed: '画像を読み込めませんでした',
  retry: 'もう一度試す',
  withFriend: (name, date) => `${name}さんと、${date}`,
  onlyYou: (date) => `あなただけ、${date}`,
  only: (name, date) => `${name}さん、${date}`,
  wallCount: (name, n) => `${name}、${n}人`,

  deleteTitle: (n) => (n === 1 ? 'この画像を削除しますか？' : `この${n}枚を削除しますか？`),
  deleteShared: (friends, n, all) =>
    `${all === 1 ? `${friends}さんも写っているので` : n === all ? `すべてに${friends}さんが写っているので` : `そのうち${n}枚に${friends}さんが写っているので`}、相手からも消えます。元には戻せません。送った画像はチャットに残ります。`,
  deleteAlone: '元には戻せず、友だちのボードからも消えます。送った画像はチャットに残ります。',
  deleteBoth: 'ふたりとも削除',
  deleteOne: '削除',
  cancel: 'やめておく',
  deleteFailed: '削除できませんでした。もう一度お試しください',

  noFace: 'まだ顔がありません',
  noFaceNote: 'トップページで自撮りすると、あなたのキャラクターがここに出ます。',
  faceOnBoard: 'この顔を使う相手',
  retake: '自撮りを撮り直す',
  sending: 'アップロード中…',
  moreYou: 'どちらが\nあなたらしい？',
  drawingFace: '新しいあなたを\n描いています',
  drawingFaceNote: '30秒ほどです。選ぶまで今の顔はそのままです。',
  oldFace: '今の顔',
  newFace: '新しい顔',
  newNote: 'これからの画像に新しい顔を使います。前の画像はそのままです。',
  oldNote: '何も変わりません。新しい顔は破棄されます。',
  takeNew: '新しい顔にする',
  keepOld: '今の顔のままにする',
  another: 'もう一度自撮りする',
  faceFailed: 'この写真では描けませんでした。明るい場所で、顔だけが写った写真を試してください。',

  background: '背景',
  backgrounds: { auto: 'コーデに合わせる', sky: 'いつも空色', sun: 'いつも黄色', rose: 'いつもピンク', leaf: 'いつも緑', lilac: 'いつもライラック', peach: 'いつもピーチ', white: 'いつも無地' },
  auto: '自動',
  onlyYouSee: '見えるのはあなただけ。送る画像は変わりません。',
  app: 'ウィジェットと通知',
  appNote: 'アプリで使えるようになります。先に登録する',
  myFace: '自分の顔はどう扱われる？',
  myFaceBody: [
    '自撮りは描画のため外部の画像サービスに送られ、24時間後にそこで削除されます。当サイトには残しません。',
    '当サイトが残すのは、描いた絵とそれで作った画像だけです。あなたが削除するまで保管します。',
    'ウォールの絵は、リンクを知っている人なら見られます。ボードの絵はふたりだけが見られます。',
  ],
  privacyPolicy: 'プライバシーポリシー',
  deleteAll: '自分の顔と画像を削除',
  deleteAllTitle: 'すべて削除しますか？',
  deleteAllBody: 'ボードはふたりとも、あなたが作ったウォールは参加者全員から消え、ほかのウォールからはあなたが外れます。元に戻せません。',
  deleteAllConfirm: 'すべて削除',
  deleting: '削除中…',
  deletedAll: 'あなたの顔と画像はすべて削除されました。',
  deletedSome: '一部を削除できませんでした。接続を確認してもう一度お試しください。',
};

const fr: MineCopy = {
  picturesTitle: 'Vos images',
  settings: 'Réglages',
  back: 'Retour',
  all: 'Tout',
  solo: 'Solo',
  walls: 'Murs',
  show: 'Afficher',
  select: 'Choisir',
  done: 'Terminé',
  picked: (n) => `${n} choisie${n > 1 ? 's' : ''}`,
  send: 'Envoyer',
  save: 'Garder',
  remove: 'Supprimer',
  preparing: 'Une seconde…',
  empty: 'Rien ici pour l’instant.',
  makeOne: 'En créer une',
  loadFailed: 'Impossible de charger vos images',
  retry: 'Réessayer',
  withFriend: (name, date) => `Avec ${name}, ${date}`,
  onlyYou: (date) => `Vous, ${date}`,
  only: (name, date) => `${name}, ${date}`,
  wallCount: (name, n) => `${name}, déjà ${n}`,

  deleteTitle: (n) => (n === 1 ? 'Supprimer cette image ?' : `Supprimer ces ${n} images ?`),
  deleteShared: (friends, n, all) =>
    `On voit ${friends} ${all === 1 ? 'dessus' : n === all ? 'sur chacune' : `sur ${n} d’entre elles`} : elles disparaissent donc pour vous deux, définitivement. Ce que vous avez déjà envoyé reste dans vos discussions.`,
  deleteAlone: 'C’est définitif, et elles disparaissent aussi du tableau de votre ami. Ce que vous avez déjà envoyé reste dans vos discussions.',
  deleteBoth: 'Supprimer pour nous deux',
  deleteOne: 'Supprimer',
  cancel: 'Annuler',
  deleteFailed: 'Suppression impossible. Réessayez',

  noFace: 'Pas encore de visage',
  noFaceNote: 'Prenez un selfie sur la page d’accueil et votre personnage apparaîtra ici.',
  faceOnBoard: 'Votre visage pour',
  retake: 'Refaire le selfie',
  sending: 'Envoi en cours…',
  moreYou: 'Lequel vous\nressemble le plus ?',
  drawingFace: 'On dessine votre\nnouveau visage',
  drawingFaceNote: 'Environ trente secondes. L’ancien reste en place jusqu’à votre choix.',
  oldFace: 'L’actuel',
  newFace: 'Le nouveau',
  newNote: 'Les prochaines images utiliseront le nouveau. Les anciennes ne changent pas.',
  oldNote: 'Rien ne change. Le nouveau est supprimé.',
  takeNew: 'Prendre le nouveau',
  keepOld: 'Garder l’actuel',
  another: 'Refaire un selfie',
  faceFailed: 'Cette photo n’a rien donné. Essayez-en une bien éclairée, avec votre visage seul.',

  background: 'Fond',
  backgrounds: { auto: 'Suit le look', sky: 'Toujours bleu ciel', sun: 'Toujours jaune', rose: 'Toujours rose', leaf: 'Toujours vert', lilac: 'Toujours lilas', peach: 'Toujours pêche', white: 'Toujours uni' },
  auto: 'Auto',
  onlyYouSee: 'Vous seul le voyez. Ce que vous envoyez ne change pas.',
  app: 'Widget et rappels',
  appNote: 'Ils arrivent avec l’application. S’inscrire',
  myFace: 'Que devient mon visage ?',
  myFaceBody: [
    'Votre selfie est envoyé à un service d’images tiers pour être dessiné, puis supprimé chez lui au bout de 24 heures. Nous ne le gardons pas.',
    'Nous gardons votre dessin et les images créées avec, jusqu’à ce que vous les supprimiez.',
    'Toute personne ayant le lien d’un mur peut voir les dessins dessus. Un tableau n’est visible que par vous deux.',
  ],
  privacyPolicy: 'Politique de confidentialité',
  deleteAll: 'Supprimer mon visage et mes images',
  deleteAllTitle: 'Tout supprimer ?',
  deleteAllBody: 'Vos tableaux disparaissent pour vous deux, les murs que vous avez ouverts pour tout le monde, et vous êtes retiré des autres murs. C’est définitif.',
  deleteAllConfirm: 'Tout supprimer',
  deleting: 'Suppression…',
  deletedAll: 'C’est fait. Votre visage et vos images sont supprimés.',
  deletedSome: 'Une partie n’a pas pu être supprimée. Vérifiez votre connexion et réessayez.',
};

const ALL: Record<string, MineCopy> = { en, zh, ja, fr };

export const getMineCopy = (locale: string): MineCopy => ALL[locale] ?? en;
