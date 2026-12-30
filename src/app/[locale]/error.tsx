"use client";

import { useLocale } from 'next-intl';
import { getLibraryCopy } from '@/components/library/copy';
import { Button } from '@/components/ui/button';

export default function PageError({ reset }: { error: Error; reset: () => void }) {
  const copy = getLibraryCopy(useLocale());
  return (
    <main className="mx-auto flex max-w-lg flex-col items-center gap-5 px-4 py-24 text-center">
      <span aria-hidden className="text-7xl">🫠</span>
      <h1 className="text-balance font-display text-3xl font-semibold">{copy.failed}</h1>
      <Button variant="ink" className="h-12 px-7 text-base" onClick={reset}>{copy.retry}</Button>
    </main>
  );
}
