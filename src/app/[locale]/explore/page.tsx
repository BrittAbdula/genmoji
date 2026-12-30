import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getLibraryCopy, type Maker } from '@/components/library/copy';
import { groupCards, promptCards, styleCards } from '@/components/library/groups';
import { Cards, EmojiTile, LibraryHeading, PageHead, Pills, tileGrid } from '@/components/library/parts';
import { Band } from '@/components/site/blocks';
import { Link } from '@/i18n/routing';
import { tryPictures } from '@/lib/pictures';
import { pageMetadata } from '@/lib/seo';

export const runtime = 'edge';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const page = getLibraryCopy(locale).pages.explore;
  return pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: '/explore', locale });
}

const MAKER_ART: Record<Maker, string> = { genmoji: '✨', sticker: '🏷️', mascot: '🐻' };

/** The way into every older page. Linked from the footer, for search engines and the curious. */
export default async function ExplorePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getLibraryCopy(locale);
  const t = await getTranslations({ locale, namespace: 'generator.models' });
  const [latest, categories, colors, models] = await Promise.all([
    tryPictures({}, locale, 'latest'),
    groupCards('category', locale, copy, t),
    groupCards('color', locale, copy, t),
    groupCards('model', locale, copy, t),
  ]);
  const makers = (Object.keys(copy.makers) as Maker[]).map((id) => ({ href: `/${id}-maker`, name: copy.makers[id].name, note: copy.makers[id].intro, art: MAKER_ART[id] }));

  return (
    <main>
      <PageHead locale={locale} crumbs={[{ name: copy.pages.explore.name, path: '/explore' }]} title={copy.pages.explore.title} intro={copy.pages.explore.intro} />
      <Band inner="flex flex-col gap-14 py-10 md:gap-20 md:py-16">
        {!!latest?.emojis.length && (
          <Shelf title={copy.pages.gallery.name} href="/gallery" more={copy.seeAll}>
            <ul className={tileGrid}>{latest.emojis.slice(0, 12).map((emoji) => <li key={emoji.slug}><EmojiTile emoji={emoji} /></li>)}</ul>
          </Shelf>
        )}
        <Shelf title={copy.pages.category.name} href="/category" more={copy.seeAll}><Cards items={categories} /></Shelf>
        <Shelf title={copy.makersTitle}><Cards items={makers} className="grid-cols-1 sm:grid-cols-3 lg:grid-cols-3" /></Shelf>
        <Shelf title={copy.pages.color.name} href="/color" more={copy.seeAll}><Pills items={colors} /></Shelf>
        <Shelf title={copy.pages.styles.name} href="/styles" more={copy.seeAll}><Pills items={styleCards(t)} /></Shelf>
        <Shelf title={copy.pages.model.name} href="/model" more={copy.seeAll}><Pills items={models} /></Shelf>
        <Shelf title={copy.pages.prompts.name} href="/prompts" more={copy.seeAll}><Pills items={promptCards(copy)} /></Shelf>
      </Band>
    </main>
  );
}

function Shelf({ title, href, more, children }: { title: string; href?: string; more?: string; children: ReactNode }) {
  return (
    <section>
      <div className="mb-5 flex items-end justify-between gap-4 md:mb-7">
        <LibraryHeading>{title}</LibraryHeading>
        {href && <Link href={href} className="flex shrink-0 items-center gap-1.5 rounded pb-1 font-semibold underline-offset-4 hover:underline">{more}<ArrowRight className="size-4" aria-hidden /></Link>}
      </div>
      {children}
    </section>
  );
}
