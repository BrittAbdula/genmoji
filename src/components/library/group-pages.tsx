import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Band } from '@/components/site/blocks';
import { tryPictures } from '@/lib/pictures';
import { pageMetadata } from '@/lib/seo';
import { getLibraryCopy } from './copy';
import { groupCards, nameOf, type List } from './groups';
import { Cards, LibraryHeading, PageHead, Pills } from './parts';
import { PictureWall } from './picture-wall';

type IndexProps = { params: Promise<{ locale: string }> };
type DetailProps = { params: Promise<{ locale: string; slug: string }> };

const styles = (locale: string) => getTranslations({ locale, namespace: 'generator.models' });

/** /category, /color and /model are the same page about different groups. */
export function groupIndex(list: List) {
  async function generateMetadata({ params }: IndexProps): Promise<Metadata> {
    const { locale } = await params;
    const page = getLibraryCopy(locale).pages[list];
    return pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: `/${list}`, locale });
  }

  async function Page({ params }: IndexProps) {
    const { locale } = await params;
    setRequestLocale(locale);
    const copy = getLibraryCopy(locale);
    const { name, title, intro } = copy.pages[list];
    return (
      <main>
        <PageHead locale={locale} crumbs={[{ name: copy.pages.explore.name, path: '/explore' }, { name, path: `/${list}` }]} title={title} intro={intro} />
        <Band inner="py-10 md:py-14"><Cards items={await groupCards(list, locale, copy, await styles(locale))} /></Band>
      </main>
    );
  }

  return { generateMetadata, Page };
}

/** One category, color or style: its pictures, then the way to the others. */
export function groupDetail(list: List) {
  async function generateMetadata({ params }: DetailProps): Promise<Metadata> {
    const { locale, slug } = await params;
    const copy = getLibraryCopy(locale);
    const name = nameOf(list, slug, copy, await styles(locale));
    return pageMetadata({ title: copy.detail[list].metaTitle(name), description: copy.detail[list].metaDescription(name), path: `/${list}/${slug}`, locale });
  }

  async function Page({ params }: DetailProps) {
    const { locale, slug } = await params;
    setRequestLocale(locale);
    const copy = getLibraryCopy(locale);
    const t = await styles(locale);
    const [first, cards] = await Promise.all([tryPictures({ [list]: slug }, locale, 'quality'), groupCards(list, locale, copy, t)]);
    const path = `/${list}/${slug}`;
    const known = cards.find((card) => card.href === path);
    if (!known && cards.length && first && !first.emojis.length) notFound();
    const name = nameOf(list, slug, copy, t);
    return (
      <main>
        <PageHead
          locale={locale}
          crumbs={[{ name: copy.pages[list].name, path: `/${list}` }, { name, path }]}
          title={copy.detail[list].title(name)}
          intro={copy.detail[list].intro(name)}
          art={known && <span aria-hidden className="hidden shrink-0 text-[8rem] leading-none sm:block">{known.art}</span>}
        />
        <Band inner="py-8 md:py-12"><PictureWall query={{ [list]: slug }} first={first} /></Band>
        <Band className="border-t-2 border-brand-soft" inner="py-10 md:py-14">
          <LibraryHeading className="mb-6">{copy.others[list]}</LibraryHeading>
          <Pills items={cards} current={path} />
        </Band>
      </main>
    );
  }

  return { generateMetadata, Page };
}
