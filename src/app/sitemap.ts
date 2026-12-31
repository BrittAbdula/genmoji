import type { MetadataRoute } from 'next';
import { getEmojiGroups, getEmojis } from '@/lib/api';
import { routing } from '@/i18n/routing';
import { CATEGORY_LABELS } from '@/lib/categories';
import { buildCanonicalUrl } from '@/lib/seo';
import { filterSfw } from '@/lib/sfw-filter';
import { STYLES } from '@/lib/styles';
import type { Emoji } from '@/types/emoji';

const PAGES = [
  '', 'wall', 'app', 'pricing', 'explore', 'genmoji-maker', 'sticker-maker', 'mascot-maker',
  'gallery', 'category', 'color', 'model', 'styles', 'prompts',
  'privacy-policy', 'terms-of-service', 'refund-policy',
];

/** The API answers at most this many at a time. */
const BATCH = 100;
const PARALLEL = 6;

/** The best emoji that have a page worth finding. A slug with "--" is a repeat of another one. */
async function bestEmojis(max: number): Promise<Emoji[]> {
  const found: Emoji[] = [];
  for (let from = 0; found.length < max; from += BATCH * PARALLEL) {
    const batches = await Promise.all(Array.from({ length: PARALLEL }, (_, i) =>
      getEmojis(from + i * BATCH, BATCH, 'en', { isIndexable: true, sort: 'quality' }).catch((error) => {
        console.error('Sitemap: a batch of emoji is missing', from + i * BATCH, error);
        return null;
      })));
    const rows = batches.flatMap((batch) => batch ?? []);
    found.push(...filterSfw(rows).filter((emoji) => !emoji.slug.includes('--')));
    // Either the end of the list or an API that is down.
    if (batches.at(-1) === null ? !rows.length : batches.at(-1)!.length < BATCH) break;
  }
  return found.slice(0, max);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [emojis, groups] = await Promise.all([
    bestEmojis(Number(process.env.SITEMAP_MAX_EMOJIS || 3000)),
    getEmojiGroups('en').catch((error) => {
      console.error('Sitemap: groups are missing', error);
      return { models: [], categories: [], colors: [] };
    }),
  ]);
  const names = (list: { name: string }[]) => list.map((item) => item.name).filter(Boolean);
  const paths = [
    ...PAGES,
    ...STYLES.map(({ id }) => `styles/${id}`),
    // "all" repeats /prompts and is not indexed.
    ...Object.keys(CATEGORY_LABELS).filter((name) => name !== 'all').map((name) => `prompts/${name}`),
    ...names(groups.categories).map((name) => `category/${name}`),
    ...names(groups.colors).map((name) => `color/${name}`),
    ...names(groups.models).map((name) => `model/${name}`),
  ];

  return [
    ...routing.locales.flatMap((locale) => paths.map((path) => ({ url: buildCanonicalUrl(path, locale) }))),
    ...routing.locales.flatMap((locale) => emojis.map((emoji) => ({
      url: buildCanonicalUrl(`/emoji/${emoji.slug}`, locale),
      ...(emoji.created_at && { lastModified: new Date(emoji.created_at) }),
    }))),
  ];
}
