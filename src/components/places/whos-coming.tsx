"use client";

import { useLocale } from 'next-intl';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { SampleCrowd } from '@/components/wall/sample-crowd';
import { Link } from '@/i18n/routing';
import { getPlacesCopy } from './copy';

const card = 'relative block overflow-hidden rounded-[2rem] text-ink outline-none transition-transform focus-visible:ring-[3px] focus-visible:ring-ring active:scale-[0.98]';

/** One person or a whole crowd. */
export function WhosComing({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const copy = getPlacesCopy(useLocale());
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-1.5rem)] max-w-[calc(100vw-1.5rem)] gap-3 overflow-y-auto rounded-[2.5rem] border-0 p-4 pt-6 sm:max-w-md sm:rounded-[2.5rem]">
        <DialogTitle className="mb-1 text-center font-display text-3xl font-semibold tracking-normal">{copy.whosComing}</DialogTitle>
        <DialogDescription className="sr-only">{copy.wholeCrewNote}</DialogDescription>
        <Link href="/" className={card} style={{ backgroundColor: 'hsl(var(--tint-sky))' }}>
          <span className="block px-5 pt-4 font-display text-2xl font-semibold leading-tight">{copy.onePerson}</span>
          <span className="block px-5">{copy.onePersonNote}</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/home/duo-dino-still.webp" alt="" className="mx-auto -mb-1 mt-1 h-40 w-auto" />
        </Link>
        <Link href="/wall" className={card} style={{ backgroundColor: 'hsl(var(--tint-lilac))' }}>
          <span className="block px-5 pt-4 font-display text-2xl font-semibold leading-tight">{copy.wholeCrew}</span>
          <span className="block px-5">{copy.wholeCrewNote}</span>
          <span className="block h-48 overflow-hidden"><SampleCrowd className="max-w-[17rem]" /></span>
        </Link>
      </DialogContent>
    </Dialog>
  );
}
