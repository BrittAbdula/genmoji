/** Background of the playground for each emoji. The colors are in globals.css. */
export type Tint = 'sky' | 'sun' | 'rose' | 'leaf' | 'lilac' | 'peach';

/** The 30 emoji of the duo board, best ones first: phones show only the first few without scrolling. */
export const EMOJIS = [
  { key: 'dino', char: '🦖', tint: 'sky' },
  { key: 'boba', char: '🧋', tint: 'rose' },
  { key: 'crown', char: '👑', tint: 'lilac' },
  { key: 'rocket', char: '🚀', tint: 'sun' },
  { key: 'heart', char: '❤️', tint: 'sky' },
  { key: 'taco', char: '🌮', tint: 'leaf' },
  { key: 'party', char: '🥳', tint: 'peach' },
  { key: 'melt', char: '🫠', tint: 'lilac' },
  { key: 'cat', char: '🐱', tint: 'leaf' },
  { key: 'cake', char: '🎂', tint: 'sky' },
  { key: 'joy', char: '😂', tint: 'sky' },
  { key: 'rage', char: '😡', tint: 'sun' },
  { key: 'unicorn', char: '🦄', tint: 'sun' },
  { key: 'ghost', char: '👻', tint: 'lilac' },
  { key: 'pizza', char: '🍕', tint: 'leaf' },
  { key: 'sob', char: '😭', tint: 'peach' },
  { key: 'hearteyes', char: '😍', tint: 'rose' },
  { key: 'frog', char: '🐸', tint: 'sun' },
  { key: 'scream', char: '😱', tint: 'sky' },
  { key: 'cool', char: '😎', tint: 'peach' },
  { key: 'clown', char: '🤡', tint: 'leaf' },
  { key: 'think', char: '🤔', tint: 'rose' },
  { key: 'sleep', char: '😴', tint: 'peach' },
  { key: 'eyeroll', char: '🙄', tint: 'sky' },
  { key: 'avocado', char: '🥑', tint: 'peach' },
  { key: 'ramen', char: '🍜', tint: 'leaf' },
  { key: 'cactus', char: '🌵', tint: 'sun' },
  { key: 'money', char: '💸', tint: 'rose' },
  { key: 'fire', char: '🔥', tint: 'sky' },
  { key: 'poop', char: '💩', tint: 'leaf' },
] as const satisfies readonly { key: string; char: string; tint: Tint }[];

export type EmojiKey = (typeof EMOJIS)[number]['key'];

export const emojiOf = (key: EmojiKey) => EMOJIS.find((e) => e.key === key)!;
