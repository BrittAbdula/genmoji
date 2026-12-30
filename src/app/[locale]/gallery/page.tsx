import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { getLibraryCopy } from '@/components/library/copy';
import { PageHead } from '@/components/library/parts';
import { PictureWall } from '@/components/library/picture-wall';
import { Band } from '@/components/site/blocks';
import { tryPictures } from '@/lib/pictures';
import { pageMetadata } from '@/lib/seo';

export const runtime = 'edge';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const page = getLibraryCopy(locale).pages.gallery;
  return pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: '/gallery', locale });
}

export default async function GalleryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getLibraryCopy(locale);
  const { name, title, intro } = copy.pages.gallery;
  return (
    <main>
      <PageHead locale={locale} crumbs={[{ name: copy.pages.explore.name, path: '/explore' }, { name, path: '/gallery' }]} title={title} intro={intro} />
      <Band inner="py-8 md:py-12"><PictureWall first={await tryPictures({}, locale, 'latest')} sort="latest" sortable={false} /></Band>
    </main>
  );
}
