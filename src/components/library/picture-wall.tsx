"use client";

import { useEffect, useRef, useState } from 'react';
import { LoaderCircle } from 'lucide-react';
import { useLocale } from 'next-intl';
import { useInView } from 'react-intersection-observer';
import { Button } from '@/components/ui/button';
import { getPictures, type Pictures, type Query, type Sort } from '@/lib/pictures';
import { cn } from '@/lib/utils';
import { getLibraryCopy } from './copy';
import { EmojiTile, tileGrid } from './parts';

/** Loads this many pages while scrolling, then waits for a tap, so the footer stays within reach. */
const AUTO_PAGES = 3;

/** Pictures that keep coming as you scroll. The first ones arrive with the page. */
export function PictureWall({ query = {}, first, sort: startSort = 'quality', sortable = true }: {
  query?: Query;
  first: Pictures | null;
  sort?: Sort;
  sortable?: boolean;
}) {
  const locale = useLocale();
  const copy = getLibraryCopy(locale);
  const [sort, setSort] = useState<Sort>(startSort);
  const [pictures, setPictures] = useState<Pictures>(first ?? { emojis: [], read: 0, end: false });
  const [pages, setPages] = useState(0);
  const [state, setState] = useState<'idle' | 'loading' | 'failed'>('idle');
  // Answers to an older question (another order) are thrown away.
  const asked = useRef(0);

  const load = async (order: Sort, from: number) => {
    const mine = ++asked.current;
    setState('loading');
    try {
      const next = await getPictures(query, locale, order, from);
      if (mine !== asked.current) return;
      setPictures((old) => {
        const known = new Set(from ? old.emojis.map((e) => e.slug) : []);
        return { ...next, emojis: [...(from ? old.emojis : []), ...next.emojis.filter((e) => !known.has(e.slug))] };
      });
      setPages((n) => (from ? n + 1 : 0));
      setState('idle');
    } catch {
      if (mine === asked.current) setState('failed');
    }
  };

  const { ref, inView } = useInView({ rootMargin: '400px' });
  useEffect(() => {
    if (inView && state === 'idle' && !pictures.end && pages < AUTO_PAGES) load(sort, pictures.read);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, state, pictures, pages]);

  const order = (next: Sort) => {
    if (next === sort) return;
    setSort(next);
    load(next, 0);
  };

  const { emojis, end, read } = pictures;
  return (
    <div>
      {sortable && emojis.length > 0 && (
        <div role="group" aria-label={copy.sort.label} className="mb-6 flex w-fit gap-1 rounded-full bg-brand-soft p-1.5">
          {(['quality', 'latest', 'popular'] as const).map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={sort === value}
              onClick={() => order(value)}
              className={cn('rounded-full px-4 py-2 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring sm:px-5 sm:text-base', sort === value ? 'bg-brand-sun text-coal' : 'hover:bg-brand-sky')}
            >
              {copy.sort[value]}
            </button>
          ))}
        </div>
      )}

      <ul className={cn(tileGrid, 'transition-opacity', state === 'loading' && !pages && emojis.length > 0 && read <= 36 && 'opacity-60')}>
        {emojis.map((emoji, i) => <li key={emoji.slug}><EmojiTile emoji={emoji} eager={i < 6} /></li>)}
      </ul>

      <div ref={ref} className="mt-10 grid min-h-14 place-items-center text-center" aria-live="polite">
        {state === 'loading' && <LoaderCircle className="size-7 animate-spin" aria-hidden />}
        {state === 'failed' && <p className="mb-3">{copy.failed}</p>}
        {state !== 'loading' && !end && (pages >= AUTO_PAGES || state === 'failed') && (
          <Button variant="ink-outline" className="h-12 px-7 text-base" onClick={() => load(sort, read)}>{copy.more}</Button>
        )}
        {state === 'idle' && end && !emojis.length && <p>{copy.empty}</p>}
      </div>
    </div>
  );
}
