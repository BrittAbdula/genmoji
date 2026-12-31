import type { Metadata } from 'next';
import { Bell, LayoutGrid, Sparkles } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';
import { PageTint } from '@/components/site/page-tint';
import { getWaitlistCopy } from '@/components/waitlist/copy';
import { PhonePicture } from '@/components/waitlist/phone-picture';
import { WaitlistForm } from '@/components/waitlist/waitlist-form';
import { siteConfig } from '@/lib/config';
import { buildAlternates, buildCanonicalUrl } from '@/lib/seo';

export const runtime = 'edge';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { metaTitle: title, metaDescription: description } = getWaitlistCopy(locale);
  const image = `${siteConfig.url}/og-image.png`;
  return {
    title,
    description,
    alternates: buildAlternates('/app', locale),
    openGraph: { title, description, type: 'website', siteName: siteConfig.name, url: buildCanonicalUrl('/app', locale), images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

const ICONS = [Bell, LayoutGrid, Sparkles];

export default async function AppPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getWaitlistCopy(locale);

  return (
    <main data-page-tint="sun" className="tinted text-ink">
      <PageTint tint="sun" />
      <div className="mx-auto grid max-w-[1240px] items-center gap-x-16 gap-y-12 px-4 pb-16 pt-8 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pt-14 lg:px-12">
        <div className="mx-auto flex w-full max-w-md min-w-0 flex-col gap-6 md:mx-0">
          <h1 className="whitespace-pre-line text-balance font-display text-[2.8rem] font-semibold leading-[1.04] tracking-tight md:text-[4.4rem]">{copy.title}</h1>
          <p className="text-pretty text-lg leading-snug md:text-xl">{copy.body}</p>
          <ul className="flex flex-col gap-2.5 text-lg font-medium">
            {copy.perks.map((perk, i) => {
              const Icon = ICONS[i];
              return <li key={perk} className="flex items-center gap-3"><span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-background/60"><Icon className="size-5" /></span>{perk}</li>;
            })}
          </ul>
          <WaitlistForm source="app" className="mt-2" />
        </div>
        <PhonePicture copy={copy} className="md:w-[20rem]" />
      </div>
    </main>
  );
}
