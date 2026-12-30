import { setRequestLocale } from 'next-intl/server';
import { getHomeCopy } from '@/components/home/copy';
import { Scene } from '@/components/home/scene';
import { getPricingCopy } from '@/components/pricing/copy';
import { Band } from '@/components/site/blocks';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/routing';

export const runtime = 'edge';

type Props = { params: Promise<{ locale: string }> };

export const generateMetadata = async ({ params }: Props) => ({ title: `${getPricingCopy((await params).locale).cancelled.title} | Genmoji Online` });

/** Where Stripe sends people who left checkout. Not about ending a plan: that happens on /subscription. */
export default async function CheckoutLeftPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getPricingCopy(locale);
  const home = getHomeCopy(locale);
  return (
    <main>
      <Band className="bg-brand-sky text-ink" inner="flex min-h-[75vh] flex-col items-center justify-center gap-5 py-12 text-center">
        <Scene name="cat" alt={home.pairAlt(home.names.cat)} eager className="size-60 md:size-72" />
        <h1 className="font-display text-[2.4rem] font-semibold leading-tight md:text-[3.8rem]">{copy.cancelled.title}</h1>
        <p className="max-w-[28em] text-pretty text-lg md:text-xl">{copy.cancelled.body}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild variant="ink" className="h-14 px-8 text-lg"><Link href="/">{copy.free.button}</Link></Button>
          <Button asChild variant="ink-outline" className="h-14 px-7 text-lg"><Link href="/pricing">{copy.cancelled.back}</Link></Button>
        </div>
      </Band>
    </main>
  );
}
