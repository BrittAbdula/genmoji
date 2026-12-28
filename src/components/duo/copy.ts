/**
 * Text for the duo prototype, in Chinese and English only.
 * Move it to /messages once the prototype has proven itself.
 */
const zh = {
  startTitle: '把你和朋友做成表情',
  startBody: '各传一张照片，点哪个表情就变成哪个。两个人都到齐，还能解锁合体款。',
  pickPhoto: '选一张正脸照片',
  changePhoto: '换一张',
  nameLabel: '你的名字',
  namePlaceholder: '朋友怎么叫你',
  create: '画我的头像',
  join: '加入并解锁合体款',
  sending: '正在上传…',
  privacy: '照片会发给第三方图像服务来画头像，24 小时后删除。我们不保存原图。',
  joinConsent: '加入后，你们都可以把对方的头像做成表情。',
  resume: '回到上次的房间',

  inviteTitle: (name: string) => `${name}想和你一起变表情`,
  inviteBody: '传一张照片，解锁你俩的 30 个合体表情。',
  inviteFull: '这个房间已经有两个人了',
  startOwn: '自己开一个',

  both: '你俩',
  waitingFriend: '等朋友',
  tapHint: (name: string) => `点一个表情，把${name}变进去`,
  tapHintBoth: '点一个表情，把你俩一起变进去',
  replacingAvatar: (name: string) => `正在画${name}的新头像，画好会自动换上`,
  drawingAvatar: (name: string) => `正在画${name}的头像，大约半分钟`,
  drawing: (n: number) => `正在画 ${n} 个，每个大约半分钟。可以接着点别的`,
  inviteWhileWaiting: '趁现在，把链接发给朋友',
  playMeanwhile: (name: string) => `先把${name}变着玩`,
  avatarFailed: '这张照片没画出来。换一张光线好、只有一个人的正脸照。',
  friendAvatarFailed: (name: string) => `${name}的头像没画出来，请 TA 换一张照片。`,

  lockedTitle: '合体款要两个人',
  lockedBody: '把链接发给朋友。TA 传一张照片，你俩的 30 个合体表情就解锁了。',
  invite: '邀请朋友',
  copyLink: '复制链接',
  imageCopyFailed: '这个浏览器不能复制图片，请点旁边的下载',
  linkCopied: '链接已复制，发给朋友吧',
  copyFailed: '没能复制，请直接复制浏览器地址栏里的链接',
  shareText: (name: string) => `${name}把自己做成了表情，就差你了`,

  send: '发送',
  copyImage: '复制图片',
  download: '下载',
  imageCopied: '图片已复制，去聊天里粘贴',
  redraw: '再画一次',
  retry: '重试',
  left: (n: number) => `这个房间还能画 ${n} 个`,

  changeAvatar: '换我的照片',
  deleteRoom: '删除房间',
  deleteTitle: '删除这个房间？',
  deleteBody: '你俩的头像和所有表情都会永久删除，朋友那边也会看不到。',
  deleteConfirm: '全部删除',
  cancel: '取消',

  errors: {
    offline: '网络断了，检查一下再试',
    bad_photo: '这张照片打不开，换一张 JPG 或 PNG 试试',
    name_required: '先写上你的名字',
    room_full: '晚了一步，这个房间已经有两个人了',
    room_not_found: '这个房间不存在，或者已经被删除',
    friend_missing: '朋友还没加入',
    avatar_not_ready: '头像还没画好，稍等一下',
    room_limit: '这个房间的次数用完了',
    daily_limit: '今天的名额用完了，明天再来',
    image_service: '画图服务暂时没响应，过一会儿再试',
    server_error: '出了点问题，再试一次',
  } as Record<string, string>,
};

const en: typeof zh = {
  startTitle: 'Turn you and a friend into emoji',
  startBody: 'Add a photo each, then tap any emoji to become it. Once you’re both in, you unlock the ones with two of you.',
  pickPhoto: 'Choose a photo of your face',
  changePhoto: 'Change',
  nameLabel: 'Your name',
  namePlaceholder: 'What your friend calls you',
  create: 'Draw my avatar',
  join: 'Join and unlock us two',
  sending: 'Uploading…',
  privacy: 'Your photo goes to a third-party image service to draw the avatar and is deleted after 24 hours. We don’t keep it.',
  joinConsent: 'Once you join, you can each turn the other’s avatar into emoji.',
  resume: 'Back to your last room',

  inviteTitle: (name) => `${name} wants to be emoji with you`,
  inviteBody: 'Add a photo to unlock 30 emoji of the two of you.',
  inviteFull: 'This room already has two people',
  startOwn: 'Start your own',

  both: 'Us two',
  waitingFriend: 'Friend',
  tapHint: (name) => `Tap an emoji to put ${name} in it`,
  tapHintBoth: 'Tap an emoji to put you both in it',
  replacingAvatar: (name) => `Drawing ${name}’s new avatar. It swaps in when ready`,
  drawingAvatar: (name) => `Drawing ${name}’s avatar, about half a minute`,
  drawing: (n) => `Drawing ${n}, about half a minute each. Keep tapping`,
  inviteWhileWaiting: 'Meanwhile, send your friend the link',
  playMeanwhile: (name) => `Play with ${name} meanwhile`,
  avatarFailed: 'That photo didn’t work. Try a well-lit one with just your face.',
  friendAvatarFailed: (name) => `${name}’s photo didn’t work. Ask them to try another one.`,

  lockedTitle: 'These take two',
  lockedBody: 'Send your friend the link. Their photo unlocks 30 emoji of the two of you.',
  invite: 'Invite a friend',
  copyLink: 'Copy link',
  imageCopyFailed: 'This browser can’t copy images. Use the download button instead',
  linkCopied: 'Link copied. Send it to your friend',
  copyFailed: 'Couldn’t copy. Use the link in your address bar instead',
  shareText: (name) => `${name} turned into emoji. You’re next`,

  send: 'Send',
  copyImage: 'Copy image',
  download: 'Download',
  imageCopied: 'Image copied. Paste it in a chat',
  redraw: 'Redraw',
  retry: 'Retry',
  left: (n) => `${n} left in this room`,

  changeAvatar: 'Change my photo',
  deleteRoom: 'Delete room',
  deleteTitle: 'Delete this room?',
  deleteBody: 'Both avatars and every emoji will be deleted for good, for your friend too.',
  deleteConfirm: 'Delete everything',
  cancel: 'Cancel',

  errors: {
    offline: 'You’re offline. Check your connection and try again',
    bad_photo: 'That photo won’t open. Try a JPG or PNG',
    name_required: 'Add your name first',
    room_full: 'Too late, this room already has two people',
    room_not_found: 'This room doesn’t exist or was deleted',
    friend_missing: 'Your friend hasn’t joined yet',
    avatar_not_ready: 'The avatar isn’t ready yet. Give it a moment',
    room_limit: 'This room has used all its drawings',
    daily_limit: 'We’re out of drawings for today. Come back tomorrow',
    image_service: 'The drawing service isn’t responding. Try again in a bit',
    server_error: 'Something went wrong. Try again',
  },
};

export type DuoCopy = typeof zh;

export const getCopy = (locale: string): DuoCopy => (locale === 'zh' ? zh : en);

export function errorText(copy: DuoCopy, error: unknown): string {
  return copy.errors[(error as Error)?.message] ?? copy.errors.server_error;
}
