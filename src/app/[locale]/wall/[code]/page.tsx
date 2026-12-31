import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { cardUrl, getWall } from '@/components/wall/api';
import { getWallCopy } from '@/components/wall/copy';
import { WallRoom } from '@/components/wall/wall-room';
import { siteConfig } from '@/lib/config';

export const runtime = 'edge';

type Props = { params: Promise<{ locale: string; code: string }> };

// Mostly seen as a preview in a group chat: who is in, and which costumes are still free.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, code } = await params;
  const copy = getWallCopy(locale);
  const wall = await getWall(code).catch(() => null);
  const left = wall?.costumes.filter((c) => !c.taken).length ?? 0;
  const title = wall ? copy.previewTitle(wall.count) : copy.metaTitle;
  const description = !wall ? copy.metaDescription : left ? copy.previewBody(left) : copy.allFull;
  const images = wall ? [{ url: cardUrl(wall), width: 1200, height: 630, alt: title }] : undefined;
  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: { title, description, images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

export default async function WallRoomPage({ params }: Props) {
  const { locale, code } = await params;
  setRequestLocale(locale);
  return <WallRoom code={code} />;
}
