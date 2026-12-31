import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { EmojiDetailContainer } from '@/components/emoji-detail-container';
import { getLibraryCopy } from '@/components/library/copy';
import { PageCrumbs } from '@/components/library/parts';
import { ScrollToTop } from '@/components/scroll-to-top';
import { getEmoji } from '@/lib/api';
import { buildCanonicalUrl, buildOgImageUrl, localePath } from '@/lib/seo';
import { resultPath } from '@/lib/url';
import { constructMetadata } from '@/lib/utils';

export const runtime = 'edge';

type Props = { params: Promise<{ slug: string }> };

const robots = { index: false, follow: false };

/** One typed emoji, for its maker and whoever they send the link to. Search engines stay out. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const { slug } = await params;
    const locale = await getLocale();
    const emoji = await getEmoji(slug, locale);
    const t = await getTranslations('emoji.detail.meta');
    const picture = emoji.image_url?.trim() || undefined;
    const card = buildOgImageUrl({ locale, title: t('ogTitle', { prompt: emoji.prompt }), image: picture });
    return constructMetadata({
      title: t('title', { prompt: emoji.prompt }),
      description: t('description', { prompt: emoji.prompt }),
      openGraph: {
        title: t('ogTitle', { prompt: emoji.prompt }),
        description: t('ogDescription', { prompt: emoji.prompt }),
        type: 'article',
        url: buildCanonicalUrl(resultPath(emoji.slug), locale),
        images: [{ url: card, width: 1200, height: 630, alt: `${emoji.prompt} genmoji` }],
      },
      twitter: {
        card: 'summary_large_image',
        title: t('twitterTitle', { prompt: emoji.prompt }),
        description: t('twitterDescription', { prompt: emoji.prompt }),
        images: [card],
      },
      path: localePath(resultPath(emoji.slug), locale),
      ...(picture && { icons: { icon: picture, shortcut: picture, apple: picture } }),
      robots,
    });
  } catch (error) {
    console.error('Error generating metadata:', error);
    return constructMetadata({ title: 'Genmoji Not Found | Genmoji Online', path: '404', robots });
  }
}

export default async function ResultPage({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale();
  // Gone for good is a real 404. Anything else is the API having a bad moment.
  const emoji = await getEmoji(slug, locale).catch((error: unknown) => {
    if (error instanceof Error && error.message.startsWith('Failed to fetch emoji: 404')) notFound();
    throw error;
  });

  return (
    <main className="pb-12 md:pb-16">
      <ScrollToTop />
      <PageCrumbs locale={locale} crumbs={[
        { name: getLibraryCopy(locale).makers.genmoji.name, path: '/genmoji-maker' },
        { name: emoji.prompt, path: resultPath(emoji.slug) },
      ]} />
      <EmojiDetailContainer emoji={emoji} />
    </main>
  );
}
