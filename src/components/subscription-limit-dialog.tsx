"use client";

import { useLocale } from 'next-intl';
import { getPricingCopy } from '@/components/pricing/copy';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Link } from '@/i18n/routing';

export interface LimitInfo {
  resetTime: string;
  /** daily: free emoji used up. monthly: Pro credits used up. private: a Pro feature was tapped. */
  type?: 'daily' | 'monthly' | 'private';
}

/** Says what ran out and what to do next. Paying itself happens on the pricing page. */
export function SubscriptionLimitDialog({ open, onOpenChange, limitInfo }: { open: boolean; onOpenChange: (open: boolean) => void; limitInfo: LimitInfo }) {
  const locale = useLocale();
  const copy = getPricingCopy(locale).limit;
  const type = limitInfo.type ?? 'daily';
  const resets = new Date(limitInfo.resetTime);
  const [title, body] = {
    daily: [copy.today, copy.todayBody],
    monthly: [copy.month, Number.isNaN(resets.getTime()) ? '' : copy.monthBody(resets.toLocaleDateString(locale, { month: 'long', day: 'numeric' }))],
    private: [copy.private, copy.privateBody],
  }[type];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[calc(100vw-2rem)] gap-3 rounded-[2rem] border-0 p-7 sm:max-w-md sm:rounded-[2rem]">
        <DialogTitle className="text-balance pr-6 font-display text-2xl font-semibold leading-tight">{title}</DialogTitle>
        <DialogDescription className="text-pretty text-base text-foreground">{body}</DialogDescription>
        <div className="mt-3 flex flex-col gap-2.5">
          {type !== 'monthly' && <Button asChild variant="ink" className="h-12 text-base"><Link href="/pricing">{copy.see}</Link></Button>}
          <Button asChild variant="ink-outline" className="h-12 text-base"><Link href="/">{copy.own}</Link></Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
