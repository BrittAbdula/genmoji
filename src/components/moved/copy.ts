export interface MovedCopy { moving: string; open: string; notice: string; description: string }

const ALL: Record<string, MovedCopy> = {
  en: {
    moving: 'This page is now on cmere.app',
    open: 'Go there',
    notice: 'Your boards and walls are now on cmere.app.',
    description: 'Two people add a selfie each and become one moving emoji.',
  },
  zh: {
    moving: '这个页面搬到 cmere.app 了',
    open: '前往',
    notice: '你的表情板和多人墙搬到 cmere.app 了。',
    description: '两个人各传一张自拍，合成一个会动的表情。',
  },
  ja: {
    moving: 'このページは cmere.app に移りました',
    open: '移動する',
    notice: 'ボードとウォールは cmere.app に移りました。',
    description: 'ふたりがそれぞれ自撮りを追加すると、ひとつの動く絵文字になります。',
  },
  fr: {
    moving: 'Cette page est maintenant sur cmere.app',
    open: 'Y aller',
    notice: 'Vos tableaux et vos murs sont maintenant sur cmere.app.',
    description: 'Deux personnes ajoutent chacune un selfie et deviennent un seul emoji animé.',
  },
};

export const getMovedCopy = (locale: string): MovedCopy => ALL[locale] ?? ALL.en;
