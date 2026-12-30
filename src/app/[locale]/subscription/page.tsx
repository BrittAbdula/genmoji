import { setRequestLocale } from 'next-intl/server';
import { Account } from '@/components/pricing/account';
import { getPricingCopy } from '@/components/pricing/copy';
import { Band } from '@/components/site/blocks';

export const runtime = 'edge';

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = async ({ params }: Props) => ({ title: `${getPricingCopy((await params).locale).account.title} | Genmoji Online` });

export default async function SubscriptionPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <main>
      <Band className="bg-brand-sky text-ink" inner="min-h-[70vh] max-w-[980px] pb-16 pt-6 md:pt-12">
        <h1 className="mb-7 font-display text-[2.4rem] font-semibold leading-tight md:text-[3.6rem]">{getPricingCopy(locale).account.title}</h1>
        <Account />
      </Band>
    </main>
  );
}
