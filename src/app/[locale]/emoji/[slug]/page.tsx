import { EmojiDetailContainer } from "@/components/emoji-detail-container";
import { constructMetadata } from "@/lib/utils";
import type { Metadata } from "next";
import { getLibraryCopy } from '@/components/library/copy';
import { styleName } from '@/components/library/groups';
import { LibraryHeading, PageCrumbs } from '@/components/library/parts';
import { Band, JsonLd } from '@/components/site/blocks';
import { getEmoji } from '@/lib/api';
import { getLocale, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { RelatedEmojis } from '@/components/related-emojis';
import { siteConfig } from "@/lib/config";
import { ScrollToTop } from '@/components/scroll-to-top';
import { buildAlternates, buildCanonicalUrl, buildOgImageUrl, isIndexableEmoji } from '@/lib/seo';

// Add Edge Runtime configuration
export const runtime = 'edge';

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
    try {
        const {slug} = await props.params;
        const locale = await getLocale();
        const emoji = await getEmoji(slug, locale);
        const t = await getTranslations('emoji.detail.meta');
        const hasImage = !!emoji.image_url && emoji.image_url.trim() !== '';
         // 检查 slug 是否包含 '--'，如果包含则添加 robots 元标签阻止搜索引擎收录
         const shouldIndex = isIndexableEmoji(emoji);
         const robotsMeta = shouldIndex ? {} : { robots: { index: false, follow: false } };
        const ogImageUrl = buildOgImageUrl({
          locale,
          title: t('ogTitle', { prompt: emoji.prompt }),
          image: hasImage ? emoji.image_url : undefined,
        });
        //  const robotsMeta = { robots: 'noindex' };


        return constructMetadata({
            title: t('title', { prompt: emoji.prompt }),
            description: t('description', { prompt: emoji.prompt }),
            openGraph: {
                title: t('ogTitle', { prompt: emoji.prompt }),
                description: t('ogDescription', { prompt: emoji.prompt }),
                type: 'article',
                url: buildCanonicalUrl(`/emoji/${emoji.slug}`, locale),
                images: [{
                    url: ogImageUrl,
                    width: 1200,
                    height: 630,
                    alt: `${emoji.prompt} genmoji`,
                }],
            },
            twitter: {
                card: 'summary_large_image',
                title: t('twitterTitle', { prompt: emoji.prompt }),
                description: t('twitterDescription', { prompt: emoji.prompt }),
                images: [ogImageUrl],
            },
            ...(hasImage ? {
                icons: {
                    icon: emoji.image_url,
                    shortcut: emoji.image_url,
                    apple: emoji.image_url,
                    other: {
                        rel: 'apple-touch-icon-precomposed',
                        url: emoji.image_url,
                    },
                },
            } : {}),
            alternates: buildAlternates(`/emoji/${emoji.slug}`, locale),
            path: locale === 'en' ? `emoji/${emoji.slug}/` : `${locale}/emoji/${emoji.slug}/`,
            ...robotsMeta,
        });
    } catch (error) {
        console.error('Error generating metadata:', error);
        return constructMetadata({
            title: `Genmoji Not Found | Genmoji Online`,
            description: 'The requested genmoji could not be found. Create your own custom genmojis with Genmoji Online.',
            path: '404',
        });
    }
}

export default async function EmojiPage(props: Props) {
    try {
        const {slug} = await props.params;
        const locale = await getLocale();
        const emoji = await getEmoji(slug, locale);
        const library = getLibraryCopy(locale);

        const jsonLd = {
            '@context': 'https://schema.org',
            '@type': 'ImageObject',
            name: `${emoji.prompt} Genmoji`,
            description: `A custom genmoji of ${emoji.prompt} created with Genmoji Online`,
            contentUrl: emoji.image_url,
            thumbnailUrl: emoji.image_url,
            datePublished: emoji.created_at,
            creator: {
                '@type': 'Organization',
                name: 'Genmoji Online',
                url: 'https://genmojionline.com'
            },
            interactionStatistic: {
                '@type': 'InteractionCounter',
                interactionType: 'https://schema.org/LikeAction',
                userInteractionCount: emoji.likes_count
            },
            license: 'https://creativecommons.org/publicdomain/zero/1.0/',
            acquireLicensePage: 'https://genmojionline.com/terms-of-service',
            creditText: 'Created with Genmoji Online - Free for any use',
            copyrightNotice: 'No Copyright - Generated with Genmoji Online',
            encodingFormat: 'image/png',
            width: '256px',
            height: '256px',
            uploadDate: emoji.created_at,
            isAccessibleForFree: true,
            usageTerms: 'Free for any use - no attribution required. You can use, modify, and distribute this genmoji without any restrictions.'
        };
        return (
            <main>
                <ScrollToTop />
                <JsonLd data={jsonLd} />
                <PageCrumbs locale={locale} crumbs={[
                    { name: library.pages.styles.name, path: '/styles' },
                    { name: styleName(await getTranslations('generator.models'), emoji.model), path: `/model/${emoji.model}` },
                    { name: emoji.prompt, path: `/emoji/${emoji.slug}` },
                ]} />

                <EmojiDetailContainer emoji={emoji} />
                
                <Band inner="py-12 md:py-16">
                    <LibraryHeading className="mb-6">{library.similar}</LibraryHeading>
                    <RelatedEmojis slug={slug} />
                </Band>
            </main>
        );
    } catch (error) {
        console.error('Error loading emoji:', error);
        // Gone for good is a real 404. Anything else is the API having a bad moment, which must not cost the page its place in search.
        if (error instanceof Error && error.message.startsWith('Failed to fetch emoji: 404')) notFound();
        throw error;
    }
} 
