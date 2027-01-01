"use client";

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { Button } from '@/components/ui/button';
import { usePlan } from '@/hooks/use-plan';
import { Link } from '@/i18n/routing';
import { getPricingCopy } from './copy';

/** After paying. Stripe tells our server separately, usually within a few seconds, so this checks until it has. */
export function Welcome() {
  const copy = getPricingCopy(useLocale()).success;
  const { isPro, refresh } = usePlan();
  const [checks, setChecks] = useState(0);

  useEffect(() => {
    if (isPro || checks >= 15) return;
    const timer = setTimeout(() => refresh().then(() => setChecks((n) => n + 1)), checks ? 2000 : 0);
    return () => clearTimeout(timer);
  }, [isPro, checks, refresh]);

  return (
    <>
      <p role="status" className="max-w-[28em] text-pretty text-lg md:text-xl">{isPro ? copy.body : checks < 15 ? copy.waiting : copy.slow}</p>
      <Button asChild variant="ink" className="h-14 px-8 text-lg"><Link href="/">{copy.start}</Link></Button>
    </>
  );
}
