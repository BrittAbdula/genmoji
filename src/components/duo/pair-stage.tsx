"use client";

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { displayUrl, imageUrl, type Gap, type Role } from './api';
import { MovingPicture } from './moving-picture';
import { useLoaded } from './use-loaded';

interface PairStageProps {
  gap: Gap;
  /** Who is in. Everyone else is an outline. */
  present: Record<Role, boolean>;
  /** Said by the outline that waits for this person. */
  word?: { role: Role; text: string };
  /** Only head and shoulders, so the word sits lower. */
  isFace?: boolean;
  /** Plays once both are in. */
  file?: string | null;
  alt: string;
  onTap?: () => void;
  className?: string;
}

/** Time to watch somebody pop in before the two of them start to move. */
const PAUSE_MS = 600;
const COLORS = ['#1F5FE0', '#FFDF57', '#FF7F6B', '#FFFFFF'];

/** Two people, or one and the outline of the other. */
export function PairStage({ gap, present, word, isFace, file, alt, onTap, className }: PairStageProps) {
  const isComplete = present.host && present.guest;
  const moving = useLoaded(file ? displayUrl(file) : null);
  const [isPlaying, setIsPlaying] = useState(isComplete);
  const [arrivals, setArrivals] = useState(0);
  const count = Number(present.host) + Number(present.guest);
  const [seen, setSeen] = useState(count);

  useEffect(() => {
    if (count > seen) setArrivals((n) => n + 1);
    setSeen(count);
  }, [count, seen]);

  useEffect(() => {
    if (!isComplete) return setIsPlaying(false);
    const timer = setTimeout(() => setIsPlaying(true), PAUSE_MS);
    return () => clearTimeout(timer);
  }, [isComplete]);

  const Tag = onTap ? 'button' : 'div';
  return (
    <MotionConfig reducedMotion="user">
      <Tag
        {...(onTap ? { type: 'button' as const, onClick: onTap, 'aria-label': alt } : { role: 'img', 'aria-label': alt })}
        className={cn('relative mx-auto block aspect-square w-full select-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring', className)}
      >
        <span className="absolute inset-[5%] rounded-full bg-white/35 dark:bg-white/10" />
        {isPlaying && isComplete && moving ? (
          <MovingPicture src={moving} alt="" className="absolute inset-0 size-full object-contain" />
        ) : (
          (['host', 'guest'] as const).map((role) => (
            <Half key={role} src={imageUrl(role === 'host' ? gap.left : gap.right)} isIn={present[role]} onLeft={role === 'host'} />
          ))
        )}
        {word && !present[word.role] && (
          <span
            aria-hidden
            style={{ left: word.role === 'host' ? '27.5%' : '72.5%', top: isFace ? '46%' : '30%' }}
            className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[1.75rem] font-semibold leading-none text-white"
          >
            {word.text}
          </span>
        )}
        {arrivals > 0 && <Sparks key={arrivals} />}
      </Tag>
    </MotionConfig>
  );
}

function Half({ src, isIn, onLeft }: { src: string; isIn: boolean; onLeft: boolean }) {
  return (
    <AnimatePresence initial={false}>
      {isIn ? (
        // eslint-disable-next-line @next/next/no-img-element
        <motion.img
          key="in"
          src={src}
          alt=""
          draggable={false}
          style={{ originX: onLeft ? 0.28 : 0.72, originY: 0.85 }}
          initial={{ scale: 0.55, rotate: onLeft ? -8 : 8, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 320, damping: 15 }}
          className="absolute inset-0 size-full"
        />
      ) : (
        <motion.span key="out" exit={{ opacity: 0 }} className="absolute inset-0 animate-[outline-breathe_2.4s_ease-in-out_infinite] opacity-30 motion-reduce:animate-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" draggable={false} className="size-full brightness-0 dark:invert" />
        </motion.span>
      )}
    </AnimatePresence>
  );
}

/** Ten little strokes that fly outwards when somebody comes in. */
function Sparks() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 motion-reduce:hidden">
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} style={{ rotate: `${i * 36}deg` }} className="absolute left-1/2 top-1/2 size-0">
          <span
            style={{ backgroundColor: COLORS[i % COLORS.length] }}
            className="absolute -ml-1 -mt-3 block h-6 w-2 animate-[spark-fly_0.7s_ease-out_both] rounded-full"
          />
        </span>
      ))}
    </span>
  );
}
