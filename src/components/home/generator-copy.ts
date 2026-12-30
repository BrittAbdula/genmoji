/** Text of the typed-emoji form on /genmoji-maker. */
export interface GeneratorCopy {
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
}

const en: GeneratorCopy = {
  title: 'Type any emoji you can think of',
  placeholder: 'a capybara wearing sunglasses',
  sampleAlt: 'Genmoji of a capybara wearing sunglasses',
  uploadFailed: 'That photo didn’t upload. Try a JPG or PNG.',
  generate: 'Generate',
  generating: 'Drawing your emoji…',
  addPhoto: 'Start from a photo',
  removePhoto: 'Remove photo',
  moreStyles: 'More styles',
  fewerStyles: 'Fewer styles',
};

const zh: GeneratorCopy = {
  title: '想到什么，打字就能画',
  placeholder: '一只戴墨镜的水豚',
  sampleAlt: '戴墨镜的水豚 Genmoji',
  uploadFailed: '照片没传上去，换一张 JPG 或 PNG 试试。',
  generate: '生成',
  generating: '正在画你的表情…',
  addPhoto: '用照片来画',
  removePhoto: '去掉照片',
  moreStyles: '更多风格',
  fewerStyles: '收起',
};

const ja: GeneratorCopy = {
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
};

const fr: GeneratorCopy = {
  title: 'Décrivez l’emoji de votre choix',
  placeholder: 'un capybara à lunettes',
  sampleAlt: 'Genmoji d’un capybara avec des lunettes de soleil',
  uploadFailed: 'L’envoi de la photo a échoué. Essayez un JPG ou un PNG.',
  generate: 'Générer',
  generating: 'Votre emoji se dessine…',
  addPhoto: 'Partir d’une photo',
  removePhoto: 'Retirer la photo',
  moreStyles: 'Plus de styles',
  fewerStyles: 'Moins de styles',
};

const ALL: Record<string, GeneratorCopy> = { en, zh, ja, fr };

export const getGeneratorCopy = (locale: string): GeneratorCopy => ALL[locale] ?? en;
