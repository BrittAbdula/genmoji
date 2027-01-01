"use client";

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { hasPlaces, moveUrl } from '@/lib/cmere';
import { getMovedCopy } from './copy';

/** For people who made a board or a wall here and come back to the homepage to find it. Nobody else sees it. */
export function MovedNotice() {
  const locale = useLocale();
  const copy = getMovedCopy(locale);
  const [href, setHref] = useState<string | null>(null);

  useEffect(() => { if (hasPlaces()) setHref(moveUrl('/', locale)); }, [locale]);
  if (!href) return null;

  return (
    <p className="bg-ink px-4 py-3 text-center font-medium text-paper">
      {copy.notice}{' '}
      <a href={href} className="whitespace-nowrap rounded font-semibold underline decoration-2 underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring">{copy.open}</a>
    </p>
  );
}
