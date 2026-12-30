import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';
import { Band } from '@/components/site/blocks';
import { Link } from '@/i18n/routing';
import { tryPictures } from '@/lib/pictures';
import { pageMetadata } from '@/lib/seo';
import { getLibraryCopy, type Maker } from './copy';
import { MakerForm, MakerSteps } from './maker';
import { EmojiTile, LibraryHeading, PageHead, tileGrid } from './parts';

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ prompt?: string | string[] }> };

/** /genmoji-maker, /sticker-maker and /mascot-maker. */
export function makerPage(maker: Maker) {
  const path = `/${maker}-maker`;

  async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const { metaTitle, metaDescription } = getLibraryCopy(locale).makers[maker];
    return pageMetadata({ title: metaTitle, description: metaDescription, path, locale });
  }

  async function Page({ params, searchParams }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);
    const { prompt } = await searchParams;
    const copy = getLibraryCopy(locale);
    const page = copy.makers[maker];
    const pictures = await tryPictures({ model: maker }, locale, 'quality', 24);
    return (
      <main>
        <PageHead locale={locale} crumbs={[{ name: copy.pages.explore.name, path: '/explore' }, { name: page.name, path }]} title={page.title} intro={page.intro} />
        <MakerForm copy={copy} model={maker} path={path} prompt={typeof prompt === 'string' ? prompt.slice(0, 200) : undefined} />
        {!!pictures?.emojis.length && (
          <Band inner="pb-14 pt-4 md:pb-20">
            <div className="mb-6 flex items-end justify-between gap-4">
              <LibraryHeading>{copy.recent}</LibraryHeading>
              <Link href={`/model/${maker}`} className="flex shrink-0 items-center gap-1.5 rounded pb-1 font-semibold underline-offset-4 hover:underline">{copy.seeAll}<ArrowRight className="size-4" aria-hidden /></Link>
            </div>
            <ul className={tileGrid}>{pictures.emojis.slice(0, 12).map((emoji) => <li key={emoji.slug}><EmojiTile emoji={emoji} /></li>)}</ul>
          </Band>
        )}
        <MakerSteps copy={copy} />
        <Band inner="grid gap-8 py-12 md:grid-cols-3 md:py-16">
          {page.points.map((point) => (
            <div key={point.title}><h2 className="font-display text-2xl font-semibold">{point.title}</h2><p className="mt-2 text-pretty text-lg">{point.body}</p></div>
          ))}
        </Band>
      </main>
    );
  }

  return { generateMetadata, Page };
}
