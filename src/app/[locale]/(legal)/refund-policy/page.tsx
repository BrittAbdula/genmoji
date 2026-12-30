import { getTranslations } from 'next-intl/server';
import { getLocale } from 'next-intl/server';
import { siteConfig } from "@/lib/config";
import { buildAlternates } from '@/lib/seo';

export const runtime = 'edge';

export async function generateMetadata() {
  const t = await getTranslations('legal.refundPolicy');
  const locale = await getLocale();
  const path = '/refund-policy';
  const alternates = buildAlternates(path, locale);

  return {
    metadataBase: new URL(siteConfig.url),
    title: `${t('title')} | Genmoji Online`,
    description: t('metaDescription'),
    alternates,
    openGraph: {
      title: `${t('title')} | Genmoji Online`,
      description: t('metaDescription'),
      url: alternates.canonical,
      images: [
        {
          url: `${siteConfig.url}/og-image.png`,
          width: 1200,
          height: 630,
          alt: 'Genmoji Online Refund Policy',
        },
      ],
    },
  };
}

export default async function RefundPolicyPage() {
  const t = await getTranslations('legal.refundPolicy');

  return (
    <main className="container mx-auto max-w-3xl px-4 py-10 md:py-16">
      <h1 className="mb-4 text-balance font-display text-4xl font-semibold md:text-5xl">{t('title')}</h1>
      <p className="mb-10 text-foreground/80">{t('lastRevised')}</p>

      <section className="mb-8">
        <h2 className="mb-3 font-display text-2xl font-semibold">{t('ourRefundPolicy.title')}</h2>
        <p className="text-foreground/80">{t('ourRefundPolicy.description')}</p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 font-display text-2xl font-semibold">{t('eligibility.title')}</h2>
        <ul className="list-disc pl-6 text-foreground/80 space-y-2">
          {t.raw('eligibility.items').map((item: string, index: number) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 font-display text-2xl font-semibold">{t('howToRequest.title')}</h2>
        <ol className="list-decimal pl-6 text-foreground/80 space-y-2">
          {t.raw('howToRequest.steps').map((step: string, index: number) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 font-display text-2xl font-semibold">{t('processing.title')}</h2>
        <p className="text-foreground/80">{t('processing.description')}</p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 font-display text-2xl font-semibold">{t('changes.title')}</h2>
        <p className="text-foreground/80">{t('changes.description')}</p>
      </section>
    </main>
  );
}
