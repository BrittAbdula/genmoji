"use client";

import type { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { useTint } from '@/lib/background';

/** The frame all states of a wall share: two lines of title, the crowd, and what to do next. */
export function WallPage({ bar, title, note, children, footer, below }: {
  bar?: ReactNode;
  title: string;
  note?: ReactNode;
  children: ReactNode;
  footer: ReactNode;
  /** Further crowds, so the buttons stay within reach. */
  below?: ReactNode;
}) {
  useTint('lilac');
  return (
    <MotionConfig reducedMotion="user">
      <main data-page-tint="lilac" className="tinted min-h-[calc(100dvh-3.75rem)] pb-12 text-ink">
        {bar}
        <div className="mx-auto max-w-[62rem] px-4 pt-3 md:grid md:grid-cols-[1fr_30rem] md:items-center md:gap-x-12 md:pt-8">
          <div className="md:col-start-1 md:row-start-1 md:self-end">
            <h1 aria-live="polite" className="flex min-h-[2.3em] items-end justify-center whitespace-pre-line text-balance text-center font-display text-[2.35rem] font-semibold leading-[1.13] tracking-tight md:justify-start md:text-left md:text-[3.6rem]">{title}</h1>
          </div>
          <div className="mx-auto mt-2 w-full max-w-[25rem] md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0 md:max-w-none">{children}</div>
          <div className="mx-auto mt-4 flex w-full max-w-sm flex-col gap-2.5 text-center md:col-start-1 md:row-start-2 md:mx-0 md:mt-6 md:self-start">
            {footer}
            {note && <p className="text-pretty text-[15px] leading-snug">{note}</p>}
          </div>
          {below && <div className="mx-auto mt-8 flex w-full max-w-[25rem] flex-col gap-6 md:col-start-2 md:row-start-3 md:max-w-none">{below}</div>}
        </div>
      </main>
    </MotionConfig>
  );
}
