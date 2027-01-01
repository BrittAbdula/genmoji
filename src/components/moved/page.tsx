import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { cmereUrl } from '@/lib/cmere';
import { getMovedCopy } from './copy';
import { Forward } from './forward';

type Props = { params: Promise<{ locale: string; code?: string[] }> };

/** Every page that now lives on cmere.app. Old links get passed around in chats, so they keep a preview. */
export function movedPage(path: string) {
  async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale, code = [] } = await params;
    const url = cmereUrl([path, ...code].join('/'), locale);
    const { description } = getMovedCopy(locale);
    const images = [{ url: 'https://cmere.app/og-image.png', width: 1200, height: 630, alt: 'C’mere' }];
    return {
      title: 'C’mere',
      description,
      robots: { index: false, follow: true },
      alternates: { canonical: url },
      openGraph: { title: 'C’mere', description, url, siteName: 'C’mere', type: 'website', images },
      twitter: { card: 'summary_large_image', title: 'C’mere', description, images },
    };
  }

  async function Page({ params }: Props) {
    setRequestLocale((await params).locale);
    return <Forward />;
  }

  return { generateMetadata, Page };
}
