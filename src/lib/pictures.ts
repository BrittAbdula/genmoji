import { getEmojis } from '@/lib/api';
import { filterSfw } from '@/lib/sfw-filter';
import type { Emoji } from '@/types/emoji';

export type Sort = 'latest' | 'popular' | 'quality';
export interface Query { category?: string; color?: string; model?: string }
export interface Pictures {
  emojis: Emoji[];
  /** Rows read before filtering. The next page starts after them. */
  read: number;
  /** The last request came back short, so there is nothing after it. */
  end: boolean;
}

/** The image host makes smaller copies on request. The original weighs three times as much. */
export const smallPicture = (url: string) => url.replace(/\/public$/, '/w=320');

export async function getPictures(query: Query, locale: string, sort: Sort, offset = 0, limit = 36): Promise<Pictures> {
  const rows = await getEmojis(offset, limit, locale, { ...query, sort, isIndexable: true });
  return { emojis: filterSfw(rows).filter((e) => e.image_url), read: offset + rows.length, end: rows.length < limit };
}

/** For pages rendered on the server: a slow API must not take the page down with it. */
export const tryPictures = (query: Query, locale: string, sort: Sort, limit?: number): Promise<Pictures | null> =>
  getPictures(query, locale, sort, 0, limit).catch((error) => {
    console.error('Failed to load pictures:', query, error);
    return null;
  });
