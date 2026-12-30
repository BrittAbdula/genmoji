import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { getPricingCopy } from '@/components/pricing/copy';
import { CreditMix, Plans } from '@/components/pricing/plans';
import { Band, Faq, faqLd, Heading, JsonLd } from '@/components/site/blocks';
import { siteConfig } from '@/lib/config';
import { PRO } from '@/lib/plans';
import { buildAlternates, buildCanonicalUrl } from '@/lib/seo';

export const runtime = 'edge';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { metaTitle: title, metaDescription: description } = getPricingCopy(locale);
  const image = `${siteConfig.url}/og-image.png`;
  return {
    title,
    description,
    alternates: buildAlternates('/pricing', locale),
    openGraph: { title, description, type: 'website', url: buildCanonicalUrl('/pricing', locale), images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default async function PricingPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getPricingCopy(locale);
  const url = buildCanonicalUrl('/pricing', locale);

  return (
    <main>
      <JsonLd data={faqLd(copy.faq)} />
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: 'Genmoji Online Pro',
        description: copy.metaDescription,
        image: `${siteConfig.url}/og-image.png`,
        brand: { '@type': 'Brand', name: siteConfig.name },
        offers: [
          { '@type': 'Offer', name: copy.monthly, price: String(PRO.monthly), priceCurrency: 'USD', availability: 'https://schema.org/InStock', url },
          { '@type': 'Offer', name: copy.yearly, price: String(PRO.yearly), priceCurrency: 'USD', availability: 'https://schema.org/InStock', url },
        ],
      }} />
      <Band className="bg-brand-sky text-ink" inner="pb-14 pt-6 md:pb-20 md:pt-12">
        <h1 className="mx-auto max-w-[17em] text-balance text-center font-display text-[2.2rem] font-semibold leading-[1.06] md:mx-0 md:text-left md:text-[3.8rem]">{copy.title}</h1>
        <p className="mx-auto mb-7 mt-4 max-w-[34em] text-pretty text-center text-lg md:mx-0 md:text-left md:text-xl">{copy.subtitle}</p>
        <Plans />
      </Band>
      <Band inner="grid items-center gap-x-14 gap-y-8 py-14 md:grid-cols-[1fr_1.35fr] md:py-24">
        <div>
          <Heading>{copy.mix.title}</Heading>
          <p className="mt-4 max-w-[28em] text-pretty text-lg">{copy.mix.body}</p>
          <p className="mt-3 max-w-[28em] text-pretty text-lg">{copy.mix.typed}</p>
        </div>
        <CreditMix />
      </Band>
      <Faq title={copy.faqTitle} items={copy.faq} />
    </main>
  );
}
