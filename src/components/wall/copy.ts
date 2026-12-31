import type { CostumeKey } from './costumes';

/** Text of the wall: one link, and everybody who opens it stands there in a costume. */
export interface WallCopy {
  metaTitle: string;
  metaDescription: string;
  /** With the article, as they appear inside sentences. */
  costumes: Record<CostumeKey, string>;
  /** On top of an outline that nobody has filled. */
  you: string;

  startTitle: string;
  startBody: string;
  /** On the homepage. */
  bandBody: string;
  bandButton: string;
  savedSpot: (host: string) => string;
  pickHint: string;
  be: (costume: string) => string;
  linkNote: string;
  yourName: string;
  namePlaceholder: string;
  selfieNote: string;
  sameFace: string;
  otherPhoto: string;
  getOn: string;
  onTheWay: string;
  privacy: string;

  dressing: string;
  dressingNote: string;
  photoFailed: string;
  photoFailedNote: string;
  tryAnother: string;
  youreIn: (n: number) => string;
  justYou: string;
  justYouNote: string;
  whosNext: (n: number) => string;
  /** The second person ever, still being drawn. */
  gettingDressed: (name: string) => string;
  oneMore: string;
  costumesLeft: (n: number) => string;
  fullHouse: string;
  newCostumes: string;
  allFull: string;

  sendLink: string;
  getMore: string;
  pullIn: string;
  startOwn: string;
  takeMeOff: string;
  takePhoto: string;
  shareText: (name: string) => string;
  linkCopied: string;
  copyFailed: string;

  /** When nobody has given the wall a name. */
  crewOf: (host: string) => string;
  personAlt: (name: string, costume: string) => string;
  freeAlt: (costume: string) => string;
  cameAs: (costume: string, when: string) => string;
  thatsYou: (costume: string) => string;
  daily: (name: string) => string;
  dailyNote: string;
  askedTitle: (name: string) => string;
  askedNote: string;
  sendThemLink: (name: string) => string;
  openBoard: string;
  asksYou: (name: string) => string;
  imIn: string;
  takeOff: (name: string) => string;
  takeOffSure: (name: string) => string;
  report: string;
  reported: string;
  retake: string;
  rename: string;
  renameLabel: string;
  save: string;
  deleteWall: string;
  deleteTitle: string;
  deleteBody: string;
  deleteConfirm: string;
  leaveTitle: string;
  leaveBody: string;
  cancel: string;
  close: string;

  sayCheese: string;
  photoAlt: (n: number) => string;
  photoColor: string;
  colors: Record<'sky' | 'sun' | 'rose' | 'leaf' | 'lilac' | 'peach' | 'white', string>;
  sendIt: string;
  savePhoto: string;
  saved: string;

  gone: string;
  previewTitle: (n: number) => string;
  previewBody: (left: number) => string;

  errors: Record<string, string>;
}

const en: WallCopy = {
  metaTitle: 'Group Photo Wall: Everybody in Costume From One Link | Genmoji Online',
  metaDescription: 'Send one link to the whole group chat. Everybody picks a costume, takes a selfie and lands on the same wall. Free, no app and no sign-up.',
  costumes: {
    fire: 'the hothead', crown: 'the queen', unicorn: 'the unicorn', cactus: 'the cactus', cool: 'the cool one', frog: 'the frog', money: 'the broke one', dino: 'the dino', party: 'the party animal', poop: 'the party pooper',
    shark: 'the shark', space: 'the space cadet', hotdog: 'the hot dog', ghost: 'the ghost', avocado: 'the avocado', clown: 'the clown', banana: 'the banana', bee: 'the busy bee', pirate: 'the pirate', wizard: 'the wizard',
  },
  you: 'you',

  startTitle: 'One link.\nThe whole crew.',
  startBody: 'You go first. Then send the link to the group chat.',
  bandBody: 'Everybody who opens it picks a costume, takes a selfie and stands on the same wall. When you’re all in, take the group photo.',
  bandButton: 'Start a wall',
  savedSpot: (host) => `${host} saved\nyou a spot`,
  pickHint: 'Tap the costume you want.',
  be: (costume) => `Be ${costume}`,
  linkNote: 'No app, no sign-up. Anyone with this link can see the wall.',
  yourName: 'Your name',
  namePlaceholder: 'What the others call you',
  selfieNote: 'One selfie, just your face.',
  sameFace: 'Same face as on your board',
  otherPhoto: 'Use another photo',
  getOn: 'Get on the wall',
  onTheWay: 'Uploading…',
  privacy: 'Your selfie goes to a third-party image service to be drawn and is deleted there after 24 hours. We only keep the drawing.',

  dressing: 'Getting\nyou dressed',
  dressingNote: 'Takes about a minute.',
  photoFailed: 'That photo\ndidn’t work',
  photoFailedNote: 'Try a well-lit one with just your face. Your costume is still yours.',
  tryAnother: 'Try another selfie',
  youreIn: (n) => `You’re in!\nNumber ${n}`,
  justYou: 'Just you.\nFix that.',
  justYouNote: 'They pick a costume and take one selfie.',
  whosNext: (n) => `${n} in.\nWho’s next?`,
  gettingDressed: (name) => `${name} is\ngetting dressed`,
  oneMore: 'One costume left. First come, first dressed.',
  costumesLeft: (n) => `${n} costumes left. First come, first dressed.`,
  fullHouse: 'Full house!\nSay cheese',
  newCostumes: 'New costumes are open for the next ten.',
  allFull: 'This wall is full. Start another one for the rest.',

  sendLink: 'Send the link',
  getMore: 'Get more people',
  pullIn: 'Pull in someone else',
  startOwn: 'Start your own wall',
  takeMeOff: 'Take me off',
  takePhoto: 'Take the group photo',
  shareText: (name) => `${name} is on the wall. Pick your costume before someone else does`,
  linkCopied: 'Link copied. Drop it in the group chat',
  copyFailed: 'Couldn’t copy. Use the link in your address bar instead',

  crewOf: (host) => `${host}’s crew`,
  personAlt: (name, costume) => `${name}, ${costume}`,
  freeAlt: (costume) => `Nobody is ${costume} yet`,
  cameAs: (costume, when) => `Came as ${costume}, ${when}`,
  thatsYou: (costume) => `That’s you, ${costume}`,
  daily: (name) => `Do this daily with ${name}`,
  dailyNote: 'A new look for the two of you every day.',
  askedTitle: (name) => `Asked ${name}`,
  askedNote: 'They’ll see it on the wall. Faster: send them the link.',
  sendThemLink: (name) => `Send ${name} the link`,
  openBoard: 'Open our board',
  asksYou: (name) => `${name} wants a new look with you every day`,
  imIn: 'I’m in',
  takeOff: (name) => `Take ${name} off the wall`,
  takeOffSure: (name) => `Yes, take ${name} off`,
  report: 'Report',
  reported: 'Thanks. You won’t see this picture any more, and we’ll look at it.',
  retake: 'Retake my selfie',
  rename: 'Rename the wall',
  renameLabel: 'Name of the wall',
  save: 'Save',
  deleteWall: 'Delete the whole wall',
  deleteTitle: 'Delete this wall?',
  deleteBody: 'It disappears for everybody on it and can’t come back. Pictures you already sent stay in your chats.',
  deleteConfirm: 'Delete for everyone',
  leaveTitle: 'Come off the wall?',
  leaveBody: 'Your picture is deleted and your costume is up for grabs again.',
  cancel: 'Never mind',
  close: 'Close',

  sayCheese: 'Say cheese!',
  photoAlt: (n) => `Group photo of ${n} people in costume`,
  photoColor: 'Color behind the photo',
  colors: { sky: 'Sky blue', sun: 'Yellow', rose: 'Pink', leaf: 'Green', lilac: 'Lilac', peach: 'Peach', white: 'White' },
  sendIt: 'Send it',
  savePhoto: 'Save the photo',
  saved: 'Saved',

  gone: 'This wall doesn’t exist or was deleted',
  previewTitle: (n) => (n > 1 ? `${n} in. Who’s next?` : 'There’s a spot for you'),
  previewBody: (left) => (left === 1 ? 'One costume left. Be quick' : `${left} costumes left. Pick yours`),

  errors: {
    offline: 'You’re offline. Check your connection and try again',
    bad_photo: 'That photo won’t open. Try a JPG or PNG',
    name_required: 'Add your name first',
    costume_taken: 'Somebody was faster. Pick another costume',
    wall_full: 'This wall is full. Start your own',
    wall_not_found: 'This wall doesn’t exist or was deleted',
    not_a_member: 'You’re not on this wall any more',
    avatar_not_ready: 'Your picture isn’t ready yet. Give it a moment',
    too_many_photos: 'That was your last retake on this wall',
    too_fast: 'Slow down a little. Try again in a minute',
    daily_limit: 'We’re out of free pictures for today. Come back tomorrow',
    image_service: 'The drawing service isn’t responding. Try again in a bit',
    server_error: 'Something went wrong. Try again',
  },
};

const zh: WallCopy = {
  metaTitle: '多人变装合影墙：一条链接，全员到齐 | Genmoji Online',
  metaDescription: '把一条链接发到群里，每个人挑一套装扮、自拍一张，就站到同一面墙上。免费，不用下载，也不用注册。',
  costumes: {
    fire: '火爆脾气', crown: '女王', unicorn: '独角兽', cactus: '仙人掌', cool: '酷盖', frog: '青蛙', money: '月光族', dino: '恐龙', party: '派对王', poop: '扫兴鬼',
    shark: '鲨鱼', space: '宇航员', hotdog: '热狗', ghost: '小幽灵', avocado: '牛油果', clown: '小丑', banana: '香蕉', bee: '打工蜂', pirate: '海盗', wizard: '巫师',
  },
  you: '你',

  startTitle: '一条链接\n全员到齐',
  startBody: '你先站上去，再把链接发到群里。',
  bandBody: '谁打开链接，谁就挑一套装扮、自拍一张，站到同一面墙上。人齐了，拍张合影发出去。',
  bandButton: '开一面墙',
  savedSpot: (host) => `${host}给你\n留了个位置`,
  pickHint: '点你想要的那套装扮',
  be: (costume) => `我来当${costume}`,
  linkNote: '不用装 App，也不用注册。有链接的人都能看到这面墙。',
  yourName: '你的名字',
  namePlaceholder: '大家怎么叫你',
  selfieNote: '自拍一张，只拍你的脸',
  sameFace: '用你表情板上的那张脸',
  otherPhoto: '换一张照片',
  getOn: '站上墙',
  onTheWay: '正在上传…',
  privacy: '自拍会发给第三方图像服务来画，24 小时后在那边删除。我们只留画好的图。',

  dressing: '正在\n给你换装',
  dressingNote: '大约一分钟',
  photoFailed: '这张照片\n没画出来',
  photoFailedNote: '换一张光线好、只有你一个人的正脸照。装扮还给你留着。',
  tryAnother: '再拍一张',
  youreIn: (n) => `站上来了！\n第 ${n} 个`,
  justYou: '就你一个\n快叫人',
  justYouNote: '他们挑一套装扮，自拍一张就行',
  whosNext: (n) => `到了 ${n} 个\n下一个是谁？`,
  gettingDressed: (name) => `${name}\n正在换装`,
  oneMore: '只剩一套装扮，先到先得',
  costumesLeft: (n) => `还剩 ${n} 套装扮，先到先得`,
  fullHouse: '全员到齐！\n合个影',
  newCostumes: '又开了十套新装扮，接着叫人',
  allFull: '这面墙站满了，剩下的人再开一面吧',

  sendLink: '发链接',
  getMore: '再叫些人',
  pullIn: '再拉一个进来',
  startOwn: '自己开一面墙',
  takeMeOff: '把我撤下来',
  takePhoto: '拍合影',
  shareText: (name) => `${name}已经站上去了，快来挑装扮，晚了就被抢光`,
  linkCopied: '链接已复制，发到群里吧',
  copyFailed: '没能复制，请直接复制地址栏里的链接',

  crewOf: (host) => `${host}的墙`,
  personAlt: (name, costume) => `${name}，${costume}`,
  freeAlt: (costume) => `${costume}还没人选`,
  cameAs: (costume, when) => `${when}，以${costume}的身份到场`,
  thatsYou: (costume) => `这是你，${costume}`,
  daily: (name) => `和${name}每天变一次`,
  dailyNote: '你俩每天一套新造型',
  askedTitle: (name) => `问过${name}了`,
  askedNote: 'TA 打开这面墙就能看到。想快一点，把链接发过去。',
  sendThemLink: (name) => `把链接发给${name}`,
  openBoard: '打开你俩的表情板',
  asksYou: (name) => `${name}想和你每天变一套新造型`,
  imIn: '一起变',
  takeOff: (name) => `把${name}撤下来`,
  takeOffSure: (name) => `确定撤下${name}`,
  report: '举报',
  reported: '收到。你不会再看到这张图，我们会去查看。',
  retake: '重拍我的自拍',
  rename: '给墙改名',
  renameLabel: '墙的名字',
  save: '保存',
  deleteWall: '删除整面墙',
  deleteTitle: '删除这面墙？',
  deleteBody: '墙上所有人都看不到它了，删了就找不回来。已经发出去的图还在聊天里。',
  deleteConfirm: '给所有人删除',
  leaveTitle: '从墙上撤下来？',
  leaveBody: '你的图会删掉，这套装扮别人又能选了。',
  cancel: '算了',
  close: '关闭',

  sayCheese: '茄子！',
  photoAlt: (n) => `${n} 个人的变装合影`,
  photoColor: '合影背景色',
  colors: { sky: '天蓝', sun: '黄色', rose: '粉色', leaf: '绿色', lilac: '淡紫', peach: '蜜桃', white: '白色' },
  sendIt: '发出去',
  savePhoto: '保存合影',
  saved: '已保存',

  gone: '这面墙不存在，或者已经删了',
  previewTitle: (n) => (n > 1 ? `到了 ${n} 个，下一个是谁？` : '给你留了个位置'),
  previewBody: (left) => (left === 1 ? '只剩一套装扮，快来' : `还剩 ${left} 套装扮，来挑一套`),

  errors: {
    offline: '网络断了，检查一下再试',
    bad_photo: '这张照片打不开，换成 JPG 或 PNG 试试',
    name_required: '先填上你的名字',
    costume_taken: '被人抢先了，换一套吧',
    wall_full: '这面墙站满了，自己开一面吧',
    wall_not_found: '这面墙不存在，或者已经删了',
    not_a_member: '你已经不在这面墙上了',
    avatar_not_ready: '你的图还没画好，稍等一下',
    too_many_photos: '在这面墙上重拍的次数用完了',
    too_fast: '太快了，过一分钟再试',
    daily_limit: '今天的免费图片用完了，明天再来',
    image_service: '画图服务没有响应，稍后再试',
    server_error: '出了点问题，请再试一次',
  },
};

const ja: WallCopy = {
  metaTitle: 'みんなの変装集合写真：リンクひとつで全員集合 | Genmoji Online',
  metaDescription: 'リンクをひとつグループに送るだけ。みんなが衣装を選んで自撮りすると、同じウォールに並びます。無料、アプリも登録も不要。',
  costumes: {
    fire: '熱血さん', crown: '女王さま', unicorn: 'ユニコーン', cactus: 'サボテン', cool: 'クール担当', frog: 'カエル', money: '金欠さん', dino: '恐竜', party: '盛り上げ役', poop: 'しらけ役',
    shark: 'サメ', space: '宇宙飛行士', hotdog: 'ホットドッグ', ghost: 'おばけ', avocado: 'アボカド', clown: 'ピエロ', banana: 'バナナ', bee: '働きバチ', pirate: '海賊', wizard: '魔法使い',
  },
  you: 'あなた',

  startTitle: 'リンクひとつで\n全員集合',
  startBody: 'まずはあなたから。そのあとリンクをグループに送ります。',
  bandBody: '開いた人が衣装を選んで自撮りすると、同じウォールに並びます。そろったら集合写真を撮りましょう。',
  bandButton: 'ウォールを作る',
  savedSpot: (host) => `${host}さんが\n場所を取っています`,
  pickHint: '着たい衣装をタップ',
  be: (costume) => `${costume}になる`,
  linkNote: 'アプリも登録も不要。リンクを知っている人はウォールを見られます。',
  yourName: 'あなたの名前',
  namePlaceholder: 'みんなからの呼び名',
  selfieNote: '自撮りを1枚。顔だけでOK',
  sameFace: 'ボードと同じ顔を使います',
  otherPhoto: '別の写真にする',
  getOn: 'ウォールに並ぶ',
  onTheWay: 'アップロード中…',
  privacy: '自撮りは描画のため外部の画像サービスに送られ、24時間後にそこで削除されます。当サイトが残すのは描いた絵だけです。',

  dressing: 'お着替え中\nです',
  dressingNote: '1分ほどかかります',
  photoFailed: 'この写真では\n描けませんでした',
  photoFailedNote: '明るい場所で、顔だけが写った写真を試してください。衣装は取ってあります。',
  tryAnother: 'もう一度自撮りする',
  youreIn: (n) => `参加しました！\n${n}人目です`,
  justYou: 'まだひとり\n呼びましょう',
  justYouNote: '衣装を選んで自撮りを1枚。それだけです',
  whosNext: (n) => `${n}人そろった\n次はだれ？`,
  gettingDressed: (name) => `${name}さんが\nお着替え中です`,
  oneMore: '衣装は残り1着。早い者勝ち',
  costumesLeft: (n) => `衣装は残り${n}着。早い者勝ち`,
  fullHouse: '全員集合！\nはい、チーズ',
  newCostumes: '次の10人に新しい衣装が出ました',
  allFull: 'このウォールは満員です。もうひとつ作りましょう',

  sendLink: 'リンクを送る',
  getMore: 'もっと呼ぶ',
  pullIn: 'もうひとり呼ぶ',
  startOwn: '自分のウォールを作る',
  takeMeOff: '自分を外す',
  takePhoto: '集合写真を撮る',
  shareText: (name) => `${name}さんはもう並んでいます。衣装は早い者勝ち！`,
  linkCopied: 'リンクをコピーしました。グループに貼ってください',
  copyFailed: 'コピーできませんでした。アドレスバーのリンクを使ってください',

  crewOf: (host) => `${host}さんのウォール`,
  personAlt: (name, costume) => `${name}さん、${costume}`,
  freeAlt: (costume) => `${costume}はまだ空いています`,
  cameAs: (costume, when) => `${when}に${costume}として参加`,
  thatsYou: (costume) => `あなたです。${costume}`,
  daily: (name) => `${name}さんと毎日やる`,
  dailyNote: 'ふたりに毎日新しいコーデが届きます',
  askedTitle: (name) => `${name}さんに聞きました`,
  askedNote: '相手がウォールを開くと表示されます。急ぐならリンクを送りましょう。',
  sendThemLink: (name) => `${name}さんにリンクを送る`,
  openBoard: 'ふたりのボードを開く',
  asksYou: (name) => `${name}さんが毎日いっしょに変身したいそうです`,
  imIn: 'やる',
  takeOff: (name) => `${name}さんを外す`,
  takeOffSure: (name) => `${name}さんを本当に外す`,
  report: '報告する',
  reported: 'ありがとうございます。この画像は表示されなくなり、当サイトで確認します。',
  retake: '自撮りを撮り直す',
  rename: 'ウォールの名前を変える',
  renameLabel: 'ウォールの名前',
  save: '保存',
  deleteWall: 'ウォールを削除',
  deleteTitle: 'このウォールを削除しますか？',
  deleteBody: '参加した全員から見えなくなり、元に戻せません。送った画像はチャットに残ります。',
  deleteConfirm: '全員から削除',
  leaveTitle: 'ウォールから外れますか？',
  leaveBody: 'あなたの絵は削除され、衣装はほかの人が選べるようになります。',
  cancel: 'やめておく',
  close: '閉じる',

  sayCheese: 'はい、チーズ！',
  photoAlt: (n) => `変装した${n}人の集合写真`,
  photoColor: '写真の背景色',
  colors: { sky: '空色', sun: '黄色', rose: 'ピンク', leaf: '緑', lilac: 'ライラック', peach: 'ピーチ', white: '白' },
  sendIt: '送る',
  savePhoto: '写真を保存',
  saved: '保存しました',

  gone: 'このウォールは存在しないか、削除されました',
  previewTitle: (n) => (n > 1 ? `${n}人そろった。次はだれ？` : 'あなたの場所、あります'),
  previewBody: (left) => (left === 1 ? '衣装は残り1着。お早めに' : `衣装は残り${left}着。好きなものをどうぞ`),

  errors: {
    offline: 'オフラインです。接続を確認してもう一度お試しください',
    bad_photo: 'この写真は開けません。JPGかPNGでお試しください',
    name_required: '先に名前を入れてください',
    costume_taken: '先に取られてしまいました。別の衣装を選んでください',
    wall_full: 'このウォールは満員です。自分のウォールを作りましょう',
    wall_not_found: 'このウォールは存在しないか、削除されました',
    not_a_member: 'このウォールから外れています',
    avatar_not_ready: 'あなたの絵はまだ準備中です。少しお待ちください',
    too_many_photos: 'このウォールで撮り直せる回数を使い切りました',
    too_fast: '少し早すぎます。1分ほどしてからお試しください',
    daily_limit: '今日の無料分は終了しました。また明日どうぞ',
    image_service: '描画サービスが応答していません。しばらくしてからお試しください',
    server_error: '問題が発生しました。もう一度お試しください',
  },
};

const fr: WallCopy = {
  metaTitle: 'Photo de groupe déguisée : un seul lien pour toute la bande | Genmoji Online',
  metaDescription: 'Envoyez un lien au groupe. Chacun choisit un costume, prend un selfie et rejoint le même mur. Gratuit, sans application ni inscription.',
  costumes: {
    fire: 'la tête brûlée', crown: 'la reine', unicorn: 'la licorne', cactus: 'le cactus', cool: 'la star', frog: 'la grenouille', money: 'le compte à sec', dino: 'le dino', party: 'la bête de fête', poop: 'le rabat-joie',
    shark: 'le requin', space: 'l’astronaute', hotdog: 'le hot-dog', ghost: 'le fantôme', avocado: 'l’avocat', clown: 'le clown', banana: 'la banane', bee: 'l’abeille débordée', pirate: 'le pirate', wizard: 'le magicien',
  },
  you: 'vous',

  startTitle: 'Un seul lien.\nToute la bande.',
  startBody: 'Vous d’abord. Ensuite, envoyez le lien au groupe.',
  bandBody: 'Chaque personne qui l’ouvre choisit un costume, prend un selfie et rejoint le même mur. Une fois au complet, prenez la photo de groupe.',
  bandButton: 'Ouvrir un mur',
  savedSpot: (host) => `${host} vous a\ngardé une place`,
  pickHint: 'Touchez le costume qui vous plaît.',
  be: (costume) => `Je prends ${costume}`,
  linkNote: 'Sans application ni inscription. Toute personne ayant le lien peut voir le mur.',
  yourName: 'Votre prénom',
  namePlaceholder: 'Comment les autres vous appellent',
  selfieNote: 'Un selfie, juste votre visage.',
  sameFace: 'Le même visage que sur votre tableau',
  otherPhoto: 'Prendre une autre photo',
  getOn: 'Rejoindre le mur',
  onTheWay: 'Envoi en cours…',
  privacy: 'Votre selfie est envoyé à un service d’images tiers pour être dessiné, puis supprimé chez lui au bout de 24 heures. Nous ne gardons que le dessin.',

  dressing: 'On vous\nhabille',
  dressingNote: 'Environ une minute.',
  photoFailed: 'Cette photo\nn’a rien donné',
  photoFailedNote: 'Essayez une photo bien éclairée, avec votre visage seul. Votre costume vous attend.',
  tryAnother: 'Refaire un selfie',
  youreIn: (n) => `Vous y êtes !\nNuméro ${n}`,
  justYou: 'Personne d’autre.\nÇa se règle.',
  justYouNote: 'Un costume, un selfie, et c’est tout.',
  whosNext: (n) => `Déjà ${n}.\nÀ qui le tour ?`,
  gettingDressed: (name) => `${name}\ns’habille`,
  oneMore: 'Plus qu’un costume. Premier arrivé, premier habillé.',
  costumesLeft: (n) => `Encore ${n} costumes. Premier arrivé, premier habillé.`,
  fullHouse: 'Au complet !\nSouriez',
  newCostumes: 'De nouveaux costumes pour les dix suivants.',
  allFull: 'Ce mur est plein. Ouvrez-en un autre pour la suite.',

  sendLink: 'Envoyer le lien',
  getMore: 'Faire venir du monde',
  pullIn: 'Ramener quelqu’un',
  startOwn: 'Ouvrir mon propre mur',
  takeMeOff: 'Me retirer du mur',
  takePhoto: 'Prendre la photo de groupe',
  shareText: (name) => `${name} est sur le mur. Choisissez votre costume avant les autres`,
  linkCopied: 'Lien copié. Collez-le dans le groupe',
  copyFailed: 'Copie impossible. Utilisez le lien de la barre d’adresse',

  crewOf: (host) => `La bande de ${host}`,
  personAlt: (name, costume) => `${name}, ${costume}`,
  freeAlt: (costume) => `Encore libre : ${costume}`,
  cameAs: (costume, when) => `Dans le rôle de : ${costume}, ${when}`,
  thatsYou: (costume) => `C’est vous, ${costume}`,
  daily: (name) => `Tous les jours avec ${name}`,
  dailyNote: 'Un nouveau look pour vous deux chaque jour.',
  askedTitle: (name) => `C’est demandé à ${name}`,
  askedNote: 'La question s’affiche sur le mur. Plus rapide : envoyez le lien.',
  sendThemLink: (name) => `Envoyer le lien à ${name}`,
  openBoard: 'Ouvrir notre tableau',
  asksYou: (name) => `${name} veut un nouveau look avec vous chaque jour`,
  imIn: 'J’en suis',
  takeOff: (name) => `Retirer ${name} du mur`,
  takeOffSure: (name) => `Oui, retirer ${name}`,
  report: 'Signaler',
  reported: 'Merci. Vous ne verrez plus cette image et nous allons la vérifier.',
  retake: 'Refaire mon selfie',
  rename: 'Renommer le mur',
  renameLabel: 'Nom du mur',
  save: 'Enregistrer',
  deleteWall: 'Supprimer tout le mur',
  deleteTitle: 'Supprimer ce mur ?',
  deleteBody: 'Il disparaît pour tout le monde, définitivement. Les images déjà envoyées restent dans vos discussions.',
  deleteConfirm: 'Supprimer pour tous',
  leaveTitle: 'Quitter le mur ?',
  leaveBody: 'Votre image est supprimée et votre costume redevient libre.',
  cancel: 'Annuler',
  close: 'Fermer',

  sayCheese: 'Souriez !',
  photoAlt: (n) => `Photo de groupe de ${n} personnes déguisées`,
  photoColor: 'Couleur derrière la photo',
  colors: { sky: 'Bleu ciel', sun: 'Jaune', rose: 'Rose', leaf: 'Vert', lilac: 'Lilas', peach: 'Pêche', white: 'Blanc' },
  sendIt: 'Envoyer',
  savePhoto: 'Enregistrer la photo',
  saved: 'Enregistrée',

  gone: 'Ce mur n’existe pas ou a été supprimé',
  previewTitle: (n) => (n > 1 ? `Déjà ${n}. À qui le tour ?` : 'Une place vous attend'),
  previewBody: (left) => (left === 1 ? 'Plus qu’un costume. Faites vite' : `Encore ${left} costumes. Choisissez le vôtre`),

  errors: {
    offline: 'Vous êtes hors ligne. Vérifiez votre connexion et réessayez',
    bad_photo: 'Impossible d’ouvrir cette photo. Essayez un JPG ou un PNG',
    name_required: 'Ajoutez d’abord votre prénom',
    costume_taken: 'Quelqu’un a été plus rapide. Choisissez un autre costume',
    wall_full: 'Ce mur est plein. Ouvrez le vôtre',
    wall_not_found: 'Ce mur n’existe pas ou a été supprimé',
    not_a_member: 'Vous n’êtes plus sur ce mur',
    avatar_not_ready: 'Votre image n’est pas encore prête. Un instant',
    too_many_photos: 'Vous avez utilisé tous vos essais sur ce mur',
    too_fast: 'Un peu moins vite. Réessayez dans une minute',
    daily_limit: 'Plus d’images gratuites pour aujourd’hui. Revenez demain',
    image_service: 'Le service de dessin ne répond pas. Réessayez dans un moment',
    server_error: 'Un problème est survenu. Réessayez',
  },
};

const ALL: Record<string, WallCopy> = { en, zh, ja, fr };

export const getWallCopy = (locale: string): WallCopy => ALL[locale] ?? en;

export const wallError = (copy: WallCopy, error: unknown): string => copy.errors[(error as Error)?.message] ?? copy.errors.server_error;
