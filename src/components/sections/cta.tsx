import { useLocale, useTranslations } from 'next-intl';
import { getHomeCopy } from '@/components/home/copy';
import { Scene } from '@/components/home/scene';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/routing';

/** Closing block of a page. Pages with their own generator at the top pass href="#". */
export function CTA({ href = '/#describe' }: { href?: string }) {
  const t = useTranslations('cta');
  const copy = getHomeCopy(useLocale());

  return (
    <section id="cta" className="mx-auto max-w-[1000px] px-4 py-14">
      <div className="grid items-end gap-x-10 gap-y-4 overflow-hidden rounded-[2rem] bg-brand-sky px-6 pt-10 text-ink md:grid-cols-[1.3fr_1fr] md:px-12 md:pt-12">
        <div className="flex min-w-0 flex-col items-center gap-4 text-center md:items-start md:self-center md:pb-12 md:text-left">
          <h2 className="text-balance font-display text-3xl font-semibold leading-tight md:text-4xl">{t('title')}</h2>
          <p className="max-w-[34em] text-pretty">{t('description')}</p>
          <Button asChild variant="ink" className="mt-1 h-auto min-h-12 max-w-full whitespace-normal px-6 py-2.5 text-base leading-tight">
            <Link href={href}>{t('button')}</Link>
          </Button>
        </div>
        <Scene name="taco" alt={copy.scenes.taco.alt} className="mx-auto size-52 md:size-64" />
      </div>
    </section>
  );
}
