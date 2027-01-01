import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { getHomeCopy } from '@/components/home/copy';
import { getLibraryCopy, type Maker } from '@/components/library/copy';
import { MakerForm, MakerSteps } from '@/components/library/maker';
import { Recent } from '@/components/library/recent';
import { MovedNotice } from '@/components/moved/notice';
import { Band, Faq, faqLd, Heading, JsonLd } from '@/components/site/blocks';
import { StylePicture, type StyleName } from '@/components/site/style-picture';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/routing';
import { siteConfig } from '@/lib/config';
import { PRO } from '@/lib/plans';
import { buildCanonicalUrl, pageMetadata } from '@/lib/seo';

export const runtime = 'edge';

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ prompt?: string | string[] }> };

const MAKERS: { id: Maker; picture: StyleName; color: string }[] = [
  { id: 'genmoji', picture: 'genmoji', color: 'bg-[hsl(var(--tint-lilac))]' },
  { id: 'sticker', picture: 'sticker', color: 'bg-[hsl(var(--tint-rose))]' },
  { id: 'mascot', picture: 'plushie', color: 'bg-[hsl(var(--tint-leaf))]' },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { metaTitle, metaDescription } = getHomeCopy(locale);
  return pageMetadata({ title: metaTitle, description: metaDescription, path: '/', locale });
}

export default async function Home({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { prompt } = await searchParams;
  const copy = getHomeCopy(locale);
  const library = getLibraryCopy(locale);

  return (
    <main>
      <JsonLd data={faqLd(copy.faq)} />
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'Organization', '@id': `${siteConfig.url}/#organization`, name: siteConfig.name, url: siteConfig.url, logo: `${siteConfig.url}/logo.png`, sameAs: ['https://x.com/genmojionline'] },
          { '@type': 'WebSite', '@id': `${siteConfig.url}/#website`, name: siteConfig.name, url: siteConfig.url, inLanguage: locale, publisher: { '@id': `${siteConfig.url}/#organization` } },
          {
            '@type': 'WebApplication',
            name: siteConfig.name,
            url: buildCanonicalUrl('/', locale),
            description: copy.metaDescription,
            applicationCategory: 'MultimediaApplication',
            operatingSystem: 'Any',
            browserRequirements: 'Requires JavaScript',
            inLanguage: locale,
            image: `${siteConfig.url}/og-image.png`,
            offers: [
              { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD' },
              { '@type': 'Offer', name: 'Pro', price: String(PRO.monthly), priceCurrency: 'USD', url: buildCanonicalUrl('/pricing', locale) },
            ],
          },
        ],
      }} />

      <MovedNotice />
      <Band className="bg-brand-sky text-ink" inner="pb-8 pt-7 text-center md:pb-10 md:pt-10">
        <h1 className="text-balance font-display text-[2.3rem] font-semibold leading-[1.06] md:text-[4rem]">{copy.title}</h1>
        <p className="mx-auto mt-3 max-w-[36em] text-pretty text-lg md:text-xl">{copy.subtitle}</p>
      </Band>
      <MakerForm copy={library} model="genmoji" path="/" prompt={typeof prompt === 'string' ? prompt.slice(0, 200) : undefined} />

      <Recent locale={locale} model="genmoji" count={18} typedOnly />

      <Band inner="pb-14 md:pb-20">
        <Heading>{copy.makersTitle}</Heading>
        <ul className="mt-7 grid gap-4 md:grid-cols-3 md:gap-5">
          {MAKERS.map(({ id, picture, color }) => (
            <li key={id}>
              <Link href={`/${id}-maker`} className={`group flex h-full items-center gap-5 rounded-[2.25rem] p-6 text-ink outline-none focus-visible:ring-[3px] focus-visible:ring-ring md:flex-col md:items-start md:p-8 ${color}`}>
                <StylePicture name={picture} className="size-24 shrink-0 transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transform-none md:size-40 md:self-center" />
                <span className="min-w-0">
                  <span className="block font-display text-2xl font-semibold">{library.makers[id].name}</span>
                  <span className="mt-1 block text-pretty text-lg leading-snug">{library.makers[id].intro}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Band>

      <MakerSteps copy={library} />
      <Faq title={copy.faqTitle} items={copy.faq} />

      <Band className="overflow-hidden bg-brand-sky text-ink" inner="grid items-center gap-x-14 gap-y-8 py-14 md:grid-cols-[1.25fr_1fr] md:py-20">
        <div className="flex min-w-0 flex-col items-center gap-6 text-center md:items-start md:text-left">
          <h2 className="text-balance font-display text-[2.6rem] font-semibold leading-[1.04] md:text-[4.2rem]">{copy.closing}</h2>
          <Button asChild variant="ink" className="h-[3.75rem] px-9 text-xl"><a href="#make">{copy.start}</a></Button>
        </div>
        <StylePicture name="origami" className="mx-auto size-52 md:size-72" />
      </Band>
    </main>
  );
}
