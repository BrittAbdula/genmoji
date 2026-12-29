"use client";

import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { SCENES, type HomeCopy, type SceneKey } from './copy';
import { Scene } from './scene';

/** Tap an emoji and the pair turns into it: the product, before you have given it a photo. */
export function HeroStage({ copy }: { copy: Pick<HomeCopy, 'pickEmoji' | 'selfieAlt' | 'scenes'> }) {
  const [picked, setPicked] = useState<SceneKey>('dino');
  const [shown, setShown] = useState<SceneKey>('dino');
  const latest = useRef<SceneKey>('dino');

  const pick = (key: SceneKey) => {
    latest.current = key;
    setPicked(key);
    // Swap once it has loaded, so the stage is never empty.
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const image = new Image();
    image.onload = () => latest.current === key && setShown(key);
    image.src = `/home/duo-${key}${still ? '-still' : ''}.webp`;
  };

  return (
    <div className="flex min-w-0 flex-col items-center gap-5">
      <div className="relative aspect-square w-full max-w-[21rem] md:max-w-[29rem]">
        <div className="absolute inset-0 rounded-full bg-background" />
        <Scene
          name={shown}
          alt={copy.scenes[shown].alt}
          eager
          className={cn('absolute left-[6%] top-[7%] size-[88%] transition-opacity', shown !== picked && 'opacity-60')}
        />
        {(['host', 'guest'] as const).map((who, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={who}
            src={`/home/selfie-${who}.webp`}
            alt={copy.selfieAlt[i]}
            width={160}
            height={160}
            className={cn('absolute top-0 size-[23%] rounded-full border-[5px] border-background object-cover', i === 0 ? 'left-0' : 'right-0')}
          />
        ))}
      </div>
      <div role="group" aria-label={copy.pickEmoji} className="grid w-full grid-cols-[repeat(6,minmax(0,3.75rem))] justify-center gap-1.5 md:gap-2.5">
        {SCENES.map(({ key, char }) => (
          <button
            key={key}
            type="button"
            aria-label={copy.scenes[key].name}
            aria-pressed={picked === key}
            onClick={() => pick(key)}
            className={cn(
              'aspect-square min-w-0 rounded-[1.25rem] border-[3px] text-[1.7rem] leading-none outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none md:text-[1.95rem]',
              picked === key ? 'border-coal bg-brand-sun' : 'border-background bg-background',
            )}
          >
            {char}
          </button>
        ))}
      </div>
    </div>
  );
}
