"use client";

import type { ReactNode } from 'react';
import { BrushRing } from '@/components/duo/brush-ring';
import { useLoaded } from '@/components/duo/use-loaded';
import { cn } from '@/lib/utils';
import { costumesOf, outlineUrl, PERSON_HEIGHT, PLACES, WALL, type CostumeKey } from './costumes';

export interface Figure {
  costume: CostumeKey;
  /** The drawn person, or null while they are still being dressed. */
  src: string | null;
  label: string;
  /** Their name, shown on the outline until the picture is there. */
  name?: string;
  /** The photo this device just sent, to look at during the wait. */
  photo?: string | null;
  isMe?: boolean;
}

interface CrowdProps {
  crew: number;
  figures: Figure[];
  /** The free costume that is picked right now. */
  picked?: CostumeKey | null;
  you?: string;
  freeLabel: (costume: CostumeKey) => string;
  onFigure?: (costume: CostumeKey) => void;
  onFree?: (costume: CostumeKey) => void;
  className?: string;
}

const percent = (part: number, whole: number) => `${(part / whole) * 100}%`;
const placeOf = (slot: number) => ({
  left: percent(PLACES[slot][0], WALL.width),
  bottom: percent(WALL.height - PLACES[slot][1], WALL.height),
  height: percent(PERSON_HEIGHT, WALL.height),
});

/** Ten people, or the outlines of those who are missing. Nothing here is one big picture: everybody can come and go. */
export function Crowd({ crew, figures, picked, you, freeLabel, onFigure, onFree, className }: CrowdProps) {
  const costumes = costumesOf(crew);
  const figureOf = (key: CostumeKey) => figures.find((f) => f.costume === key);
  const isWaiting = (key: CostumeKey) => !figureOf(key)?.src;

  return (
    <div className={cn('relative mx-auto aspect-[390/410] w-full max-w-[30rem] select-none', className)}>
      {/* All outlines share one opacity, so they do not get darker where two of them meet. */}
      <div aria-hidden className="absolute inset-0 animate-[outline-breathe_2.4s_ease-in-out_infinite] opacity-30 motion-reduce:animate-none">
        {costumes.map((key, slot) => (isWaiting(key) && key !== picked && !figureOf(key)?.isMe) && <Outline key={key} costume={key} slot={slot} />)}
      </div>
      {costumes.map((key, slot) => {
        const figure = figureOf(key);
        const isMine = key === picked || (!!figure?.isMe && !figure.src);
        return isMine && isWaiting(key) && (
          <div key={key} aria-hidden className={cn('absolute inset-0 motion-reduce:animate-none', figure ? 'animate-[pulse_1.2s_ease-in-out_infinite]' : 'animate-[pulse_2.4s_ease-in-out_infinite]')}>
            <Outline costume={key} slot={slot} className="invert" />
          </div>
        );
      })}
      {costumes.map((key, slot) => {
        const figure = figureOf(key);
        if (figure?.src) return <Person key={key} figure={figure} slot={slot} onTap={onFigure && (() => onFigure(key))} />;
        if (figure) return <OnTheWay key={key} figure={figure} slot={slot} />;
        const isPicked = key === picked;
        return (
          <Spot key={key} slot={slot} label={freeLabel(key)} pressed={onFree ? isPicked : undefined} onTap={onFree && (() => onFree(key))}>
            <span className={cn('font-display font-semibold leading-none', isPicked ? 'text-[clamp(1.1rem,6cqw,1.7rem)] text-coal' : 'text-[clamp(1.6rem,9cqw,2.4rem)] text-white')}>{isPicked ? you : '?'}</span>
          </Spot>
        );
      })}
    </div>
  );
}

function Outline({ costume, slot, className }: { costume: CostumeKey; slot: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={outlineUrl(costume)} alt="" draggable={false} style={placeOf(slot)} className={cn('absolute w-auto max-w-none -translate-x-1/2 dark:invert', className)} />
  );
}

/** Lies on top of an outline. The word sits where the face will be. */
function Spot({ slot, label, pressed, onTap, children }: { slot: number; label: string; pressed?: boolean; onTap?: () => void; children: ReactNode }) {
  const inner = <span aria-hidden className="absolute left-1/2 top-[31%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap">{children}</span>;
  const className = 'absolute w-[23%] -translate-x-1/2 rounded-[2rem] outline-none [container-type:size] focus-visible:ring-[3px] focus-visible:ring-ring';
  return onTap
    ? <button type="button" onClick={onTap} aria-label={label} aria-pressed={pressed} style={placeOf(slot)} className={className}>{inner}</button>
    : <span role="img" aria-label={label} style={placeOf(slot)} className={className}>{inner}</span>;
}

/** Somebody who is being dressed: with their own photo on this device, with their name everywhere else. */
function OnTheWay({ figure, slot }: { figure: Figure; slot: number }) {
  return (
    <span role="img" aria-label={figure.label} style={placeOf(slot)} className="absolute w-[23%] -translate-x-1/2">
      <span className="absolute left-1/2 top-[28%] -translate-x-1/2 -translate-y-1/2">
        {figure.photo ? (
          <span className="relative block size-[min(4.75rem,17vw)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={figure.photo} alt="" className="size-full animate-[face-sway_2.6s_ease-in-out_infinite] rounded-full border-4 border-white object-cover motion-reduce:animate-none" />
            <BrushRing className="text-white" />
          </span>
        ) : (
          <span className={cn('block max-w-[5.5rem] truncate font-display text-lg font-semibold leading-none', figure.isMe ? 'text-coal' : 'animate-pulse text-white')}>{figure.name}</span>
        )}
      </span>
    </span>
  );
}

function Person({ figure, slot, onTap }: { figure: Figure; slot: number; onTap?: () => void }) {
  // Pops in once the picture is really there.
  const src = useLoaded(figure.src);
  if (!src) return null;
  const image = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={onTap ? '' : figure.label}
      draggable={false}
      style={{ animationDuration: `${2.4 + (slot % 4) * 0.35}s`, animationDelay: `${slot * -0.7}s` }}
      className="h-full w-auto max-w-none origin-bottom animate-[wall-sway_2.4s_ease-in-out_infinite] motion-reduce:animate-none"
    />
  );
  const className = 'absolute w-max -translate-x-1/2';
  return (
    <span style={placeOf(slot)} className={className}>
      <span key={src} className="block h-full origin-bottom animate-[wall-land_0.55s_ease-out] motion-reduce:animate-none">
        {onTap ? (
          <button type="button" onClick={onTap} aria-label={figure.label} className="block h-full origin-bottom rounded-3xl outline-none transition-transform hover:-translate-y-1 focus-visible:ring-[3px] focus-visible:ring-ring active:scale-95">{image}</button>
        ) : image}
      </span>
    </span>
  );
}
