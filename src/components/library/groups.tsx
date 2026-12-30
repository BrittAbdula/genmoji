import { CATEGORY_LABELS } from '@/lib/categories';
import { STYLES, styleImage } from '@/lib/styles';
import { getEmojiGroups } from '@/lib/api';
import type { LibraryCopy } from './copy';
import type { Card } from './parts';

export type List = 'category' | 'color' | 'model';

const HEX: Record<string, string> = {
  yellow: '#FFD43B', green: '#5CC96F', brown: '#9C6B4A', blue: '#3F83F8', pink: '#FF8FB4', orange: '#FF9838', red: '#EF4444',
  black: '#1B1D24', purple: '#8F5CF0', gray: '#9BA1AE', cyan: '#35CDE0', white: '#FFFFFF',
  metallic: 'linear-gradient(135deg,#F4F6FA 10%,#9AA3B2 45%,#E9ECF2 60%,#7C8596 95%)',
};

const Swatch = ({ name }: { name: string }) => (
  <span className="block size-[1.05em] rounded-full border-[3px] border-background" style={{ background: HEX[name] ?? HEX.gray }} />
);

// eslint-disable-next-line @next/next/no-img-element
const Picture = ({ src }: { src: string }) => <img src={src} alt="" width={144} height={144} loading="lazy" className="size-[1.35em] rounded-[22%] object-contain" />;

/** "liquid-metal" → "Liquid Metal", for styles without a translated name. */
export const readable = (slug: string) => slug.split(/[-_]/).map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

/** Reads `generator.models`. Takes the translator, so it works in pages and in components. */
export type Translate = ((key: string) => string) & { has: (key: never) => boolean };
export const styleName = (t: Translate, id: string) => (t.has(`${id}.name` as never) ? t(`${id}.name`) : readable(id));

export function nameOf(list: List, slug: string, copy: LibraryCopy, t: Translate): string {
  if (list === 'category') return copy.categories[slug] ?? readable(slug);
  if (list === 'color') return copy.colors[slug] ?? readable(slug);
  return styleName(t, slug);
}

function artOf(list: List, slug: string) {
  if (list === 'category') return CATEGORY_LABELS[slug]?.emoji ?? '🎨';
  if (list === 'color') return <Swatch name={slug} />;
  if (STYLES.some((s) => s.id === slug)) return <Picture src={styleImage(slug)} />;
  const sub = STYLES.flatMap((s) => s.subStyles ?? []).find((s) => s.id === slug);
  return sub ? <Picture src={sub.image} /> : '🎨';
}

const FIELD = { category: 'categories', color: 'colors', model: 'models' } as const;

/** Every category, color or style that has pictures, as links. */
export async function groupCards(list: List, locale: string, copy: LibraryCopy, t: Translate): Promise<Card[]> {
  const groups = await getEmojiGroups(locale).catch(() => null);
  return (groups?.[FIELD[list]] ?? []).filter((g) => g.name).map((g) => ({
    href: `/${list}/${g.name}`,
    name: nameOf(list, g.name, copy, t),
    note: g.count ? copy.count(g.count.toLocaleString(locale)) : undefined,
    art: artOf(list, g.name),
  }));
}

export const styleCards = (t: Translate): Card[] =>
  STYLES.map((s) => ({ href: `/styles/${s.id}`, name: styleName(t, s.id), note: t(`${s.id}.description`), art: <Picture src={styleImage(s.id)} /> }));

export const promptCards = (copy: LibraryCopy): Card[] =>
  Object.keys(copy.categories).map((slug) => ({ href: `/prompts/${slug}`, name: copy.categories[slug], art: artOf('category', slug) }));
