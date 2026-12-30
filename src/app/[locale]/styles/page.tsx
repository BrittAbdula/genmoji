import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getLibraryCopy } from '@/components/library/copy';
import { styleCards } from '@/components/library/groups';
import { Cards, PageHead } from '@/components/library/parts';
import { Band } from '@/components/site/blocks';
import { pageMetadata } from '@/lib/seo';

export const runtime = 'edge';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const page = getLibraryCopy(locale).pages.styles;
  return pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: '/styles', locale });
}

export default async function StylesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getLibraryCopy(locale);
  const { name, title, intro } = copy.pages.styles;
  return (
    <main>
      <PageHead locale={locale} crumbs={[{ name: copy.pages.explore.name, path: '/explore' }, { name, path: '/styles' }]} title={title} intro={intro} />
      <Band inner="py-10 md:py-14"><Cards items={styleCards(await getTranslations({ locale, namespace: 'generator.models' }))} /></Band>
    </main>
  );
}
