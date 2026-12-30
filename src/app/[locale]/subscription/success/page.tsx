import { setRequestLocale } from 'next-intl/server';
import { getHomeCopy } from '@/components/home/copy';
import { Scene } from '@/components/home/scene';
import { getPricingCopy } from '@/components/pricing/copy';
import { Welcome } from '@/components/pricing/welcome';
import { Band } from '@/components/site/blocks';

export const runtime = 'edge';

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = async ({ params }: Props) => ({ title: `${getPricingCopy((await params).locale).success.title} | Genmoji Online` });

export default async function SuccessPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const home = getHomeCopy(locale);
  return (
    <main>
      <Band className="bg-brand-sun text-coal" inner="flex min-h-[75vh] flex-col items-center justify-center gap-5 py-12 text-center">
        <Scene name="party" alt={home.pairAlt(home.names.party)} eager className="size-64 md:size-80" />
        <h1 className="font-display text-[2.8rem] font-semibold leading-none md:text-[4.5rem]">{getPricingCopy(locale).success.title}</h1>
        <Welcome />
      </Band>
    </main>
  );
}
