import { Emoji } from '@/types/emoji';

const DENYLIST = [
  'butthole', 'butt-hole', 'asshole', 'ass-hole', 'anus', 'anal', 'gaping',
  'butt', 'butts', 'buttcheek', 'buttcheeks', 'ass',
  'blowjob', 'blow-job', 'deepthroat', 'deep-throat', 'suck', 'sucking',
  'cock', 'cocks', 'dick', 'dicks',
  'penis', 'penises', 'boner', 'dildo', 'testicles', 'ballsack', 'scrotum',
  'porn', 'naked', 'nude', 'nudity', 'topless', 'hentai', 'ahegao',
  'sexy', 'horny', 'bdsm', 'orgasm', 'masturbate', 'masturbating', 'masturbation',
  'semen', 'cum', 'cumming', 'cumshot', 'jizz', 'spunk', 'sperm', 'creampie',
  'white-liquid', 'cream-on-the-mouth', 'cream-on-mouth',
  'fingering', 'pussy', 'pussies', 'vagina', 'vaginas', 'vulva', 'clit',
  'boob', 'boobs', 'tit', 'tits', 'titty', 'titties', 'tities', 'titfuck',
  'nipple', 'nipples', 'cleavage',
  'doggy-style', 'doggystyle',
  'fuck', 'fucking', 'fucked',
  'hitler', 'hitlers', 'adolf', 'heil', 'nazi', 'nazis', 'swastika', 'swastikas',
  'kkk', 'ku-klux', 'klansman',
  'racist', 'nigger', 'niggers', 'nigga', 'faggot', 'faggots', 'kike', 'kikes',
  'rape', 'molest',
  // French
  'pénis', 'vagin', 'sperme', 'fellation', 'nichons',
];

// Chinese and Japanese have no word boundaries, so these match anywhere.
// Keep them specific: "ナチ" would also hit "ナチュラル", "フェラ" hits "フェラーリ".
const CJK_DENYLIST = [
  '希特勒', '纳粹', '三k党', '精液', '阴道', '阴茎', '口交', '肛门', '裸体', '强奸',
  'ヒトラー', 'ナチス', '膣', 'ペニス', 'フェラチオ', '肛門', 'おっぱい', 'ちんこ', 'まんこ',
];

const word = (terms: string) => `(^|[^a-z])(${terms})([^a-z]|$)`;

const PATTERN = new RegExp(`${word(DENYLIST.join('|'))}|${CJK_DENYLIST.join('|')}`, 'i');

// Each half is fine on its own; together they are a caricature or an innuendo.
const DENY_PAIRS = [
  ['jew|jews|jewish', 'nose|greedy|stereotyp[a-z]*'],
  ['black-(man|men|woman|person|people|guy|boy|girl)', 'watermelons?|fried-chicken'],
  ['eggplant|aubergine', 'peach|pêche|fentes?'],
  ['weiner|wiener', 'kiss|kissing|lick|licking|mouth'],
].map((pair) => pair.map((terms) => new RegExp(word(terms), 'i')));

export function isSfwText(value: string | null | undefined): boolean {
  // Treat "butt hole", "butt_hole" and "butt-hole" the same.
  const text = (value ?? '').toLowerCase().replace(/[\s_]+/g, '-');
  if (PATTERN.test(text)) return false;
  return !DENY_PAIRS.some((pair) => pair.every((re) => re.test(text)));
}

export function isSfwEmoji(e: Pick<Emoji, 'slug' | 'prompt'>): boolean {
  if (!e) return false;
  return isSfwText(`${e.slug ?? ''} ${e.prompt ?? ''}`);
}

export function filterSfw<T extends Pick<Emoji, 'slug' | 'prompt'>>(list: T[] | null | undefined): T[] {
  if (!list) return [];
  return list.filter(isSfwEmoji);
}
