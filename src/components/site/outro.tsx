"use client";

import { useLocale } from 'next-intl';
import { getHomeCopy } from '@/components/home/copy';
import { Scene } from '@/components/home/scene';
import { Button } from '@/components/ui/button';
import { Link, usePathname } from '@/i18n/routing';
import { getSiteCopy } from './copy';

const LIBRARY = /^\/(explore|gallery|category|color|model|styles|prompts|emoji|genmoji-maker|sticker-maker|mascot-maker)(\/|$)/;

/** People reach the older pages from search. Each of them ends by showing what the site does now. */
export function Outro() {
  const locale = useLocale();
  const pathname = usePathname();
  if (!LIBRARY.test(pathname)) return null;
  const copy = getSiteCopy(locale);
  const home = getHomeCopy(locale);

  return (
    <section className="bg-brand-sun text-coal">
      <div className="mx-auto grid max-w-[1240px] items-end gap-x-14 px-4 pt-12 sm:px-6 md:grid-cols-[1.25fr_1fr] lg:px-12">
        <div className="flex min-w-0 flex-col items-center gap-5 text-center md:items-start md:self-center md:pb-12 md:text-left">
          <h2 className="text-balance font-display text-[2.2rem] font-semibold leading-[1.05] md:text-[3.4rem]">{copy.outro.title}</h2>
          <p className="max-w-[30em] text-pretty text-lg">{copy.outro.body}</p>
          <Button asChild variant="ink" className="h-14 bg-coal px-8 text-lg text-white hover:bg-coal/85"><Link href="/">{copy.outro.button}</Link></Button>
        </div>
        <Scene name="boba" alt={home.pairAlt(home.names.boba)} className="mx-auto size-64 md:size-80" />
      </div>
    </section>
  );
}
