import { getLocale } from 'next-intl/server';
import { EmojiTile, tileGrid } from '@/components/library/parts';
import { getRelatedEmojis } from '@/lib/api';
import { filterSfw } from '@/lib/sfw-filter';

export async function RelatedEmojis({ slug }: { slug: string }) {
  const emojis = filterSfw(await getRelatedEmojis(slug, await getLocale()));
  return <ul className={tileGrid}>{emojis.map((emoji) => <li key={emoji.slug}><EmojiTile emoji={emoji} /></li>)}</ul>;
}
