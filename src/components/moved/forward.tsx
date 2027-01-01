"use client";

import { useEffect } from 'react';
import { useLocale } from 'next-intl';
import { Button } from '@/components/ui/button';
import { usePathname } from '@/i18n/routing';
import { cmereUrl, moveUrl } from '@/lib/cmere';
import { getMovedCopy } from './copy';

/** Takes people on to the same page of cmere.app. Without scripts the button does. */
export function Forward() {
  const locale = useLocale();
  const path = usePathname();
  const copy = getMovedCopy(locale);

  useEffect(() => window.location.replace(moveUrl(path, locale)), [path, locale]);

  return (
    <main className="grid min-h-[60dvh] place-content-center justify-items-center gap-6 px-4 text-center">
      <p role="status" className="text-balance font-display text-3xl font-semibold">{copy.moving}</p>
      <Button asChild variant="ink" className="h-12 px-7 text-base"><a href={cmereUrl(path, locale)}>{copy.open}</a></Button>
    </main>
  );
}
