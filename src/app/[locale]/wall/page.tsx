import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { getWallCopy } from '@/components/wall/copy';
import { NewWall } from '@/components/wall/new-wall';
import { siteConfig } from '@/lib/config';
import { buildAlternates, buildCanonicalUrl } from '@/lib/seo';

export const runtime = 'edge';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { metaTitle: title, metaDescription: description } = getWallCopy(locale);
  const image = { url: `${siteConfig.url}/wall/og.jpg`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: buildAlternates('/wall', locale),
    openGraph: { title, description, type: 'website', siteName: siteConfig.name, url: buildCanonicalUrl('/wall', locale), images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}

export default async function NewWallPage({ params }: Props) {
  setRequestLocale((await params).locale);
  return <NewWall />;
}
