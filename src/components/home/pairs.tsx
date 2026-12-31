"use client";

import { useState } from 'react';
import { cn } from '@/lib/utils';
import type { HomeCopy } from './copy';
import type { Tint } from '@/lib/background';
import { emojiOf, type EmojiKey } from './emojis';
import { Scene } from './scene';
import { usePlayground } from './use-playground';

const TINTS: Record<Tint, string> = {
  sky: 'bg-[hsl(var(--tint-sky))]',
  sun: 'bg-[hsl(var(--tint-sun))]',
  rose: 'bg-[hsl(var(--tint-rose))]',
  leaf: 'bg-[hsl(var(--tint-leaf))]',
  lilac: 'bg-[hsl(var(--tint-lilac))]',
  peach: 'bg-[hsl(var(--tint-peach))]',
};

/** Up to the stage at the top of the page, with this emoji on it. */
export function goPlay(key: EmojiKey) {
  document.getElementById('play')?.scrollIntoView({ behavior: 'smooth' });
  usePlayground.getState().pick(key);
}

export function Pairs({ items, alts, become }: { items: HomeCopy['pairs']['items']; alts: string[]; become: string[] }) {
  // Pictures move only while pointed at, so six of them don't compete.
  const [awake, setAwake] = useState<EmojiKey | null>(null);

  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
      {items.map(({ key, title, body }, i) => (
        <li key={key} className="flex">
          <button
            type="button"
            onPointerEnter={() => setAwake(key)}
            onPointerLeave={() => setAwake(null)}
            onFocus={() => setAwake(key)}
            onClick={() => goPlay(key)}
            className={cn('group flex w-full items-center gap-3 overflow-hidden rounded-[2rem] py-3 pl-3 pr-5 text-left text-ink outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-[3px] focus-visible:ring-ring motion-reduce:transition-none lg:flex-col lg:items-start lg:p-6 lg:pt-4', TINTS[emojiOf(key).tint])}
          >
            <Scene name={key} still={awake !== key} alt={alts[i]} className="size-28 shrink-0 transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none lg:size-48 lg:self-center" />
            <span className="min-w-0">
              <span className="block font-display text-[1.6rem] font-semibold leading-tight">{title}</span>
              <span className="mt-1 block text-pretty leading-snug">{body}</span>
              <span className="mt-2 inline-block font-semibold underline decoration-2 underline-offset-4">{become[i]}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
