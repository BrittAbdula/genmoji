"use client";

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { LoginDialog } from '@/components/login-dialog';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { usePlan } from '@/hooks/use-plan';
import { Link } from '@/i18n/routing';
import { cancelSubscription } from '@/lib/api';
import { PRO } from '@/lib/plans';
import { getPricingCopy, money } from './copy';

/** What you pay for, what is left of it, and the way out. */
export function Account() {
  const locale = useLocale();
  const auth = useTranslations('auth');
  const pricing = getPricingCopy(locale);
  const copy = pricing.account;
  const { isLoggedIn, plan, token, left, failed, refresh } = usePlan();
  const [ready, setReady] = useState(false);
  const [asking, setAsking] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // The sign-in is only known in the browser. The numbers are fetched anew: they change while drawing.
  useEffect(() => setReady(true), []);
  useEffect(() => { refresh(); }, [refresh]);

  const date = (iso: string) => new Date(iso).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' });

  if (!ready) return <div className="min-h-64" aria-busy="true" />;
  if (!isLoggedIn) {
    return (
      <Card>
        <p className="text-lg">{copy.signIn}</p>
        <LoginDialog><Button variant="ink" className="mt-5 h-12 px-7 text-base">{auth('login')}</Button></LoginDialog>
      </Card>
    );
  }
  if (!plan) return failed ? <Card><p className="text-lg">{copy.loadFailed}</p></Card> : <div className="min-h-64 animate-pulse rounded-[2.25rem] bg-background/60" aria-busy="true" />;

  const { subscription, usage } = plan;
  if (!subscription) {
    return (
      <Card>
        <h2 className="font-display text-3xl font-semibold">{copy.noPlan}</h2>
        <p className="mt-2 text-lg">{copy.noPlanBody}</p>
        <Button asChild variant="ink" className="mt-6 h-14 px-8 text-lg"><Link href="/pricing">{copy.seePlans}</Link></Button>
      </Card>
    );
  }

  const ends = !!subscription.cancelled_at;
  const until = date(subscription.current_period_end);
  const yearly = subscription.billing_cycle === 'yearly';

  const cancel = async () => {
    setCancelling(true);
    setError(null);
    const result = await cancelSubscription(token!).catch(() => ({ success: false }));
    if (result.success) await refresh();
    else setError(copy.cancelFailed);
    setCancelling(false);
    setAsking(false);
  };

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        <Card>
          <h2 className="font-display text-3xl font-semibold">Pro</h2>
          <p className="mt-2 text-lg">{yearly ? pricing.pro.billedYearly(money(PRO.yearly, locale)) : `${money(PRO.monthly, locale)} ${pricing.pro.perMonth}`}</p>
          <p className="mt-1 text-lg">{ends ? copy.ends(until) : copy.renews(until)}</p>
          {!ends && <Button variant="ink-outline" className="mt-6 h-11 px-5" onClick={() => setAsking(true)}>{copy.cancel}</Button>}
        </Card>
        <Card>
          <h2 className="font-display text-3xl font-semibold">{copy.creditsTitle}</h2>
          <p className="mt-2 text-lg tabular-nums">{copy.creditsLeft(left, usage.limit)}</p>
          <div className="mt-4 h-5 overflow-hidden rounded-full bg-brand-soft" role="progressbar" aria-valuemin={0} aria-valuemax={usage.limit} aria-valuenow={left} aria-label={copy.creditsTitle}>
            <div className="h-full rounded-full bg-brand-sun transition-[width] duration-700" style={{ width: `${(left / usage.limit) * 100}%` }} />
          </div>
          <p className="mt-3">{copy.refills(date(usage.resetTime))}</p>
        </Card>
      </div>
      <p className="mt-6 text-pretty">{copy.billingHelp}</p>
      <p role="alert" className="mt-3 font-semibold empty:hidden">{error}</p>

      <Dialog open={asking} onOpenChange={setAsking}>
        <DialogContent className="max-w-[calc(100vw-2rem)] rounded-[2rem] p-7 sm:max-w-md sm:rounded-[2rem]">
          <DialogTitle className="font-display text-2xl">{copy.cancelTitle}</DialogTitle>
          <DialogDescription className="text-base text-foreground">{copy.cancelBody(until)}</DialogDescription>
          <div className="mt-2 flex flex-wrap justify-end gap-2">
            <Button variant="ink-outline" className="h-11 px-5" disabled={cancelling} onClick={cancel}>{cancelling ? copy.cancelling : copy.cancel}</Button>
            <Button variant="ink" className="h-11 px-5" onClick={() => setAsking(false)}>{copy.keep}</Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return <section className="rounded-[2.25rem] bg-background p-7 text-foreground md:p-9">{children}</section>;
}
