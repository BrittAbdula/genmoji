import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { getLibraryCopy } from '@/components/library/copy';
import { promptCards } from '@/components/library/groups';
import { Cards, EmojiTile, LibraryHeading, PageHead, tileGrid } from '@/components/library/parts';
import { Band, Faq, faqLd, JsonLd } from '@/components/site/blocks';
import { Link } from '@/i18n/routing';
import { API_BASE_URL } from '@/lib/api-config';
import { KEYWORDS_ENDPOINT, selectKeywords, selectTrending, TRENDING_ENDPOINT } from '@/lib/prompts';
import { pageMetadata } from '@/lib/seo';
import type { Emoji } from '@/types/emoji';

export const runtime = 'edge';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const page = getLibraryCopy(locale).pages.prompts;
  return pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: '/prompts', locale });
}

async function read<T>(endpoint: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, { next: { revalidate: 3600 } });
    const body = (await res.json()) as { success: boolean; data: T };
    return body.success ? body.data : null;
  } catch (error) {
    console.error('Failed to load prompts:', endpoint, error);
    return null;
  }
}

export default async function PromptsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getLibraryCopy(locale);
  const { name, title, intro } = copy.pages.prompts;
  const [trending, keywords] = await Promise.all([
    read<Parameters<typeof selectTrending>[0]>(TRENDING_ENDPOINT).then(selectTrending),
    read<Parameters<typeof selectKeywords>[0]>(KEYWORDS_ENDPOINT).then(selectKeywords),
  ]);

  return (
    <main>
      <JsonLd data={faqLd(copy.faq)} />
      <PageHead locale={locale} crumbs={[{ name: copy.pages.explore.name, path: '/explore' }, { name, path: '/prompts' }]} title={title} intro={intro} />
      <Band inner="flex flex-col gap-14 py-10 md:gap-20 md:py-16">
        {trending.length > 0 && (
          <section>
            <LibraryHeading className="mb-6">{copy.promptsTrending}</LibraryHeading>
            <ul className={tileGrid}>{trending.map((item, i) => <li key={item.slug}><EmojiTile emoji={item as unknown as Emoji} eager={i < 6} /></li>)}</ul>
          </section>
        )}
        <section>
          <LibraryHeading className="mb-6">{copy.others.prompts}</LibraryHeading>
          <Cards items={promptCards(copy)} />
        </section>
        {keywords.length > 0 && (
          <section>
            <LibraryHeading>{copy.promptsKeywords}</LibraryHeading>
            <p className="mb-6 mt-2 text-lg">{copy.promptsKeywordsHint}</p>
            <ul className="flex flex-wrap gap-2.5">
              {keywords.map(({ keyword }) => (
                <li key={keyword}>
                  <Link href={`/genmoji-maker?prompt=${encodeURIComponent(keyword)}`} rel="nofollow" className="block rounded-full bg-brand-soft px-4 py-2.5 font-medium outline-none transition-colors hover:bg-brand-sky focus-visible:ring-2 focus-visible:ring-ring">{keyword}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </Band>
      <Faq title={copy.faqTitle} items={copy.faq} />
    </main>
  );
}
