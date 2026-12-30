import { getTranslations } from 'next-intl/server';
import { getLocale } from 'next-intl/server';
import { siteConfig } from "@/lib/config";
import { buildAlternates } from '@/lib/seo';

export const runtime = 'edge';

export async function generateMetadata() {
  const t = await getTranslations('legal.privacyPolicy');
  const locale = await getLocale();
  const path = '/privacy-policy';
  const alternates = buildAlternates(path, locale);

  return {
    metadataBase: new URL(siteConfig.url),
    title: `${t('title')} | Genmoji Online`,
    description: "Learn how Genmoji Online collects, uses, and protects your personal information. Read our comprehensive privacy policy.",
    alternates,
    openGraph: {
      title: `${t('title')} | Genmoji Online`,
      description: "Your privacy matters. Read Genmoji Online's privacy policy to understand how we handle your data.",
      url: alternates.canonical,
      images: [
        {
          url: `${siteConfig.url}/og-image.png`,
          width: 1200,
          height: 630,
          alt: 'Genmoji Online Privacy Policy',
        },
      ],
    },
  };
}

export default async function PrivacyPolicy() {
  const t = await getTranslations('legal.privacyPolicy');

  return (
    <main className="container mx-auto max-w-3xl px-4 py-10 md:py-16">
      <h1 className="mb-6 text-balance font-display text-4xl font-semibold md:text-5xl">{t('title')}</h1>
      <section className="mb-8">
        <h2 className="mb-4 font-display font-display text-2xl font-semibold">{t('effectiveDate')}</h2>
        <p className="text-foreground/80">
          {t('introduction')}
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 font-display font-display text-2xl font-semibold">{t('informationWeCollect.title')}</h2>
        <p className="text-foreground/80">
          {t('informationWeCollect.description')}
        </p>
        <ul className="list-disc pl-6 text-foreground/80">
          {t.raw('informationWeCollect.items').map((item: string, index: number) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 font-display font-display text-2xl font-semibold">{t('howWeUse.title')}</h2>
        <p className="text-foreground/80">
          {t('howWeUse.description')}
        </p>
        <ul className="list-disc pl-6 text-foreground/80">
          {t.raw('howWeUse.items').map((item: string, index: number) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 font-display font-display text-2xl font-semibold">{t('dataSharing.title')}</h2>
        <p className="text-foreground/80">
          {t('dataSharing.description')}
        </p>
        <ul className="list-disc pl-6 text-foreground/80">
          {t.raw('dataSharing.items').map((item: string, index: number) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 font-display font-display text-2xl font-semibold">{t('dataSecurity.title')}</h2>
        <p className="text-foreground/80">
          {t('dataSecurity.description')}
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 font-display font-display text-2xl font-semibold">{t('yourRights.title')}</h2>
        <p className="text-foreground/80">
          {t('yourRights.description')}
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 font-display font-display text-2xl font-semibold">{t('changes.title')}</h2>
        <p className="text-foreground/80">
          {t('changes.description')}
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 font-display font-display text-2xl font-semibold">{t('contact.title')}</h2>
        <p className="text-foreground/80">
          {t('contact.description')}
        </p>
      </section>
    </main>
  );
}
