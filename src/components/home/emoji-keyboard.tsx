"use client";

import { useRef, type PointerEvent } from 'react';
import { cn } from '@/lib/utils';
import type { HomeCopy } from './copy';
import { EMOJIS, type EmojiKey } from './emojis';
import { sceneSrc } from './scene';
import { wantsLessMotion } from './use-playground';

interface EmojiKeyboardProps {
  copy: Pick<HomeCopy, 'pickEmoji' | 'names'>;
  picked: EmojiKey;
  onPick: (key: EmojiKey) => void;
}

const REACH = 120;

/** All 30 emoji. Under a mouse they swell towards the pointer, like the Dock. */
export function EmojiKeyboard({ copy, picked, onPick }: EmojiKeyboardProps) {
  const list = useRef<HTMLDivElement>(null);

  const swell = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || !list.current || wantsLessMotion()) return;
    const box = list.current.getBoundingClientRect();
    const x = event.clientX - box.left + list.current.scrollLeft;
    const y = event.clientY - box.top;
    for (const key of list.current.children as HTMLCollectionOf<HTMLElement>) {
      const distance = Math.hypot(key.offsetLeft + key.offsetWidth / 2 - x, key.offsetTop + key.offsetHeight / 2 - y);
      const near = Math.max(0, 1 - distance / REACH);
      key.style.setProperty('--near', (near * near * (3 - 2 * near)).toFixed(3));
    }
  };

  const settle = () => {
    for (const key of (list.current?.children ?? []) as HTMLCollectionOf<HTMLElement>) key.style.removeProperty('--near');
  };

  return (
    <div
      ref={list}
      role="group"
      aria-label={copy.pickEmoji}
      onPointerMove={swell}
      onPointerLeave={settle}
      className="hide-scrollbar relative -mx-4 grid snap-x scroll-px-4 auto-cols-[3.25rem] grid-flow-col grid-rows-2 gap-1 overflow-x-auto px-4 md:mx-0 md:grid-flow-row md:auto-cols-auto md:grid-cols-[repeat(15,minmax(0,1fr))] md:grid-rows-none md:overflow-visible md:px-0"
    >
      {EMOJIS.map(({ key, char }) => (
        <button
          key={key}
          type="button"
          data-emoji={key}
          aria-label={copy.names[key]}
          aria-pressed={picked === key}
          title={copy.names[key]}
          // Starts the download a moment before the tap lands.
          onPointerEnter={() => { if (!wantsLessMotion()) new Image().src = sceneSrc(key); }}
          onClick={() => onPick(key)}
          className={cn(
            'relative grid h-[3.25rem] snap-start place-items-center rounded-2xl outline-none transition-colors duration-200 hover:z-10 focus-visible:ring-[3px] focus-visible:ring-ring md:h-[3.6rem]',
            picked === key ? 'bg-brand-sun' : 'hover:bg-foreground/5',
          )}
        >
          <span
            aria-hidden
            className="block text-[1.85rem] leading-none transition-transform duration-100 ease-out will-change-transform [transform:translateY(calc(var(--near,0)*-0.7rem))_scale(calc(1+var(--near,0)*0.65))] active:duration-75 md:text-[2rem]"
          >
            {char}
          </span>
        </button>
      ))}
    </div>
  );
}
