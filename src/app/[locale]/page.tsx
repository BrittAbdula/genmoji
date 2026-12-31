import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { getCopy } from '@/components/duo/copy';
import { ChatDemo } from '@/components/home/chat-demo';
import { getHomeCopy } from '@/components/home/copy';
import { EMOJIS, emojiOf, type EmojiKey } from '@/components/home/emojis';
import { Pairs } from '@/components/home/pairs';
import { PlayButton } from '@/components/home/play-button';
import { Playground } from '@/components/home/playground';
import { Scene } from '@/components/home/scene';
import { Together } from '@/components/home/together';
import { Band, Faq, faqLd, Heading, JsonLd } from '@/components/site/blocks';
import { Button } from '@/components/ui/button';
import { getWaitlistCopy } from '@/components/waitlist/copy';
import { PhonePicture } from '@/components/waitlist/phone-picture';
import { WaitlistForm } from '@/components/waitlist/waitlist-form';
import { getWallCopy } from '@/components/wall/copy';
import { SampleCrowd } from '@/components/wall/sample-crowd';
import { Link } from '@/i18n/routing';
import { siteConfig } from '@/lib/config';
import { PRO } from '@/lib/plans';
import { buildAlternates, buildCanonicalUrl } from '@/lib/seo';

export const runtime = 'edge';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { metaTitle: title, metaDescription: description } = getHomeCopy(locale);
  const image = { url: `${siteConfig.url}/og-image.png`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: buildAlternates('/', locale),
    openGraph: { title, description, type: 'website', siteName: siteConfig.name, url: buildCanonicalUrl('/', locale), images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getHomeCopy(locale);
  const wall = getWallCopy(locale);
  const app = getWaitlistCopy(locale);
  const alt = (key: EmojiKey) => copy.pairAlt(copy.names[key]);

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

      <Playground />

      <Band id="how" inner="grid items-center gap-x-16 gap-y-10 py-14 md:grid-cols-2 md:py-24">
        <div className="min-w-0">
          <Heading>{copy.how.title}</Heading>
          <ol className="mt-8 flex flex-col gap-7">
            {copy.how.steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-sky font-display text-xl font-semibold text-ink">{i + 1}</span>
                <div className="min-w-0 pt-1">
                  <h3 className="font-display text-[1.4rem] font-semibold leading-tight">{step.title}</h3>
                  <p className="mt-1 max-w-[30em] text-pretty text-lg leading-snug">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <Together copy={copy.how} pairAlt={alt('party')} />
      </Band>

      <Band className="bg-primary text-white" inner="grid items-center gap-x-16 gap-y-8 py-14 md:grid-cols-2 md:py-20">
        <div className="min-w-0 md:order-2">
          <Heading>{copy.chat.title}</Heading>
          <p className="mt-4 max-w-[26em] text-pretty text-lg md:text-xl">{copy.chat.body}</p>
        </div>
        <ChatDemo
          copy={copy.chat}
          names={copy.names}
          friend={copy.friend}
          pairAlts={Object.fromEntries(EMOJIS.map(({ key }) => [key, alt(key)]))}
        />
      </Band>

      <Band className="bg-[hsl(var(--tint-lilac))] text-ink" inner="grid items-center gap-x-16 gap-y-8 py-14 md:grid-cols-2 md:py-20">
        <div className="flex min-w-0 flex-col items-start gap-6">
          <Heading className="whitespace-pre-line md:text-[4rem]">{wall.startTitle}</Heading>
          <p className="max-w-[26em] text-pretty text-lg md:text-xl">{wall.bandBody}</p>
          <Button asChild variant="ink" className="h-[3.75rem] px-9 text-xl"><Link href="/wall">{wall.bandButton}</Link></Button>
        </div>
        <SampleCrowd className="max-w-[24rem] md:max-w-[30rem]" />
      </Band>

      <Band inner="flex flex-col gap-8 py-14 md:py-24">
        <div>
          <Heading>{copy.pairs.title}</Heading>
          <p className="mt-3 max-w-[34em] text-pretty text-lg md:text-xl">{copy.pairs.body}</p>
        </div>
        <Pairs
          items={copy.pairs.items}
          alts={copy.pairs.items.map((it) => alt(it.key))}
          become={copy.pairs.items.map((it) => copy.become(emojiOf(it.key).char))}
        />
      </Band>

      <Faq title={copy.faqTitle} items={copy.faq} />

      <Band id="app" className="overflow-hidden bg-[hsl(var(--tint-sun))] text-ink" inner="grid items-center gap-x-16 gap-y-10 pt-14 md:grid-cols-2 md:pt-20">
        <div className="mx-auto flex w-full min-w-0 max-w-md flex-col gap-5 md:mx-0 md:pb-20">
          <Heading>{app.bandTitle}</Heading>
          <p className="text-pretty text-lg md:text-xl">{app.body}</p>
          <WaitlistForm source="home" />
        </div>
        <div className="h-[25rem] md:h-[34rem] md:self-end"><PhonePicture copy={app} className="md:w-[20rem]" /></div>
      </Band>

      <Band className="bg-brand-sky text-ink" inner="grid items-end gap-x-14 gap-y-6 pt-14 md:grid-cols-2 md:pt-16">
        <div className="flex min-w-0 flex-col items-center gap-6 text-center md:items-start md:self-center md:pb-14 md:text-left">
          <h2 className="text-balance font-display text-[2.6rem] font-semibold leading-[1.04] md:text-[4.2rem]">{copy.closing}</h2>
          <PlayButton emoji="taco" label={copy.become('🌮')} />
          <p className="max-w-[30em] text-pretty text-sm">{getCopy(locale).privacy}</p>
        </div>
        <Scene name="taco" alt={alt('taco')} className="mx-auto -mb-[4%] size-72 md:size-[25rem]" />
      </Band>
    </main>
  );
}
