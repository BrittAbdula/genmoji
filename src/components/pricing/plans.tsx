"use client";

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Check, LoaderCircle } from 'lucide-react';
import { useLocale } from 'next-intl';
import { getHomeCopy } from '@/components/home/copy';
import { Scene } from '@/components/home/scene';
import { LoginDialog } from '@/components/login-dialog';
import { Button } from '@/components/ui/button';
import { usePlan } from '@/hooks/use-plan';
import { Link } from '@/i18n/routing';
import { createSubscription, getSubscriptionPlans } from '@/lib/api';
import { PRO } from '@/lib/plans';
import { cn } from '@/lib/utils';
import { getPricingCopy, money } from './copy';

type Cycle = 'monthly' | 'yearly';

/** The two plans side by side. Paying needs an account, so visitors sign in on the way. */
export function Plans() {
  const locale = useLocale();
  const copy = getPricingCopy(locale);
  const home = getHomeCopy(locale);
  const { isLoggedIn, isPro, token } = usePlan();
  const [cycle, setCycle] = useState<Cycle>('yearly');
  const [askLogin, setAskLogin] = useState(false);
  const [opening, setOpening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const wanted = useRef(false);

  const checkout = async (withToken: string) => {
    setOpening(true);
    setError(null);
    try {
      const { plans } = await getSubscriptionPlans();
      const plan = plans.find((p) => (cycle === 'yearly' ? p.price_yearly : p.price_monthly));
      const { data } = await createSubscription(plan!.id, cycle, withToken, locale);
      window.location.href = data.checkoutUrl;
    } catch {
      setError(copy.checkoutFailed);
      setOpening(false);
    }
  };

  // Goes on to checkout by itself once someone has signed in for it.
  useEffect(() => {
    if (!isLoggedIn || !token || !wanted.current) return;
    wanted.current = false;
    setAskLogin(false);
    checkout(token);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoggedIn, token]);

  const start = () => {
    if (isLoggedIn && token) return checkout(token);
    wanted.current = true;
    setAskLogin(true);
  };

  const perMonth = cycle === 'yearly' ? PRO.yearly / 12 : PRO.monthly;
  const saved = Math.round((1 - PRO.yearly / (PRO.monthly * 12)) * 100);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex justify-center md:justify-start">
        <div role="radiogroup" className="flex rounded-full bg-background p-1.5">
          {(['monthly', 'yearly'] as const).map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={cycle === value}
              onClick={() => setCycle(value)}
              className={cn('relative rounded-full px-5 py-2.5 font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring', cycle === value ? 'text-coal' : 'text-foreground')}
            >
              {cycle === value && <motion.span layoutId="cycle" className="absolute inset-0 rounded-full bg-brand-sun" transition={{ type: 'spring', stiffness: 480, damping: 34 }} />}
              <span className="relative">{copy[value]}{value === 'yearly' && <span className="ml-2 text-sm">{copy.save(saved)}</span>}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-[1fr_1.25fr] md:gap-5">
        <section className="flex flex-col rounded-[2.25rem] bg-background p-6 text-foreground md:p-9">
          <h2 className="font-display text-2xl font-semibold">{copy.free.name}</h2>
          <p className="mt-3 font-display text-[3.4rem] font-semibold leading-none">{copy.free.price}</p>
          <p className="mt-2 min-h-6">{copy.free.note}</p>
          <Features items={copy.free.features} />
          <Button asChild variant="ink-outline" className="mt-auto h-14 w-full text-lg"><Link href="/">{copy.free.button}</Link></Button>
        </section>

        <section className="relative flex flex-col overflow-hidden rounded-[2.25rem] bg-brand-sun p-6 text-coal md:p-9">
          <Scene name="crown" alt={home.pairAlt(home.names.crown)} eager className="absolute right-1 top-2 size-36 md:hidden lg:right-6 lg:top-4 lg:block lg:size-56" />
          <h2 className="font-display text-2xl font-semibold">{copy.pro.name}</h2>
          <p className="mt-3 flex items-baseline gap-2">
            <span className="inline-flex overflow-hidden font-display text-[3.4rem] font-semibold leading-none tabular-nums">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={cycle} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -40, opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 30 }}>
                  {money(perMonth, locale)}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="font-semibold">{copy.pro.perMonth}</span>
          </p>
          <p className="mt-2 min-h-6">{cycle === 'yearly' ? copy.pro.billedYearly(money(PRO.yearly, locale)) : copy.pro.billedMonthly}</p>
          <Features items={copy.pro.features} />
          {isPro ? (
            <Button asChild className="mt-auto h-14 w-full rounded-full bg-coal text-lg font-semibold text-white hover:bg-coal/85"><Link href="/subscription">{copy.pro.current}</Link></Button>
          ) : (
            <Button onClick={start} disabled={opening} className="mt-auto h-14 w-full rounded-full bg-coal text-lg font-semibold text-white hover:bg-coal/85">
              {opening && <LoaderCircle className="!size-5 animate-spin" aria-hidden />}
              {opening ? copy.opening : copy.pro.button}
            </Button>
          )}
          <p role="alert" className="mt-3 text-center font-semibold empty:hidden">{error}</p>
        </section>
      </div>

      <LoginDialog open={askLogin} onOpenChange={(open) => { setAskLogin(open); if (!open) wanted.current = false; }} />
    </MotionConfig>
  );
}

function Features({ items }: { items: string[] }) {
  return (
    <ul className="mb-8 mt-7 flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-snug"><Check className="mt-0.5 size-5 shrink-0" strokeWidth={3} aria-hidden />{item}</li>
      ))}
    </ul>
  );
}

/** Slide to split the month's credits between GIFs and stills. */
export function CreditMix() {
  const locale = useLocale();
  const copy = getPricingCopy(locale).mix;
  const max = PRO.credits / PRO.cost.gif;
  const [gifs, setGifs] = useState(30);
  const stills = (PRO.credits - gifs * PRO.cost.gif) / PRO.cost.still;

  return (
    <div className="rounded-[2.25rem] bg-brand-soft p-6 md:p-10">
      <div className="grid grid-cols-2 gap-6">
        <p className="min-w-0">
          <span className="block font-display text-[4rem] font-semibold leading-none tabular-nums md:text-[6rem]">{gifs}</span>
          <span className="mt-2 block text-lg leading-tight">{copy.gifs}</span>
        </p>
        <p className="min-w-0 text-right">
          <span className="block font-display text-[4rem] font-semibold leading-none tabular-nums md:text-[6rem]">{stills}</span>
          <span className="mt-2 block text-lg leading-tight">{copy.stills}</span>
        </p>
      </div>
      <input
        type="range"
        min={0}
        max={max}
        value={gifs}
        aria-label={copy.slider}
        onChange={(e) => setGifs(Number(e.target.value))}
        className="chunky-slider mt-8 w-full"
        style={{ '--fill': `${(gifs / max) * 100}%` } as React.CSSProperties}
      />
    </div>
  );
}
