import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getLibraryCopy } from '@/components/library/copy';
import { promptCards } from '@/components/library/groups';
import { LibraryHeading, PageHead, Pills } from '@/components/library/parts';
import { PictureWall } from '@/components/library/picture-wall';
import { Band } from '@/components/site/blocks';
import { CATEGORY_LABELS } from '@/lib/categories';
import { tryPictures } from '@/lib/pictures';
import { pageMetadata } from '@/lib/seo';

export const runtime = 'edge';

type Props = { params: Promise<{ locale: string; category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, category } = await params;
  const copy = getLibraryCopy(locale);
  // "all" repeats /prompts, so search engines are sent there.
  if (category === 'all') {
    const page = copy.pages.prompts;
    return { ...pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: '/prompts', locale }), robots: { index: false, follow: true } };
  }
  const name = copy.categories[category];
  if (!name) return { title: 'Not found', robots: { index: false } };
  const text = copy.detail.prompts;
  return pageMetadata({ title: text.metaTitle(name), description: text.metaDescription(name), path: `/prompts/${category}`, locale });
}

export default async function PromptsCategoryPage({ params }: Props) {
  const { locale, category } = await params;
  setRequestLocale(locale);
  const copy = getLibraryCopy(locale);
  const all = category === 'all';
  const name = copy.categories[category];
  if (!name && !all) notFound();
  const query = all ? {} : { category };
  const path = `/prompts/${category}`;
  const { prompts } = copy.pages;

  return (
    <main>
      <PageHead
        locale={locale}
        crumbs={all ? [{ name: prompts.name, path: '/prompts' }] : [{ name: prompts.name, path: '/prompts' }, { name, path }]}
        title={all ? prompts.title : copy.detail.prompts.title(name)}
        intro={all ? prompts.intro : copy.detail.prompts.intro(name)}
        art={!all && <span aria-hidden className="hidden shrink-0 text-[8rem] leading-none sm:block">{CATEGORY_LABELS[category]?.emoji}</span>}
      />
      <Band inner="py-8 md:py-12"><PictureWall query={query} first={await tryPictures(query, locale, 'quality')} /></Band>
      <Band className="border-t-2 border-brand-soft" inner="py-10 md:py-14">
        <LibraryHeading className="mb-6">{copy.others.prompts}</LibraryHeading>
        <Pills items={promptCards(copy)} current={path} />
      </Band>
    </main>
  );
}
