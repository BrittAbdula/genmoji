"use client";

import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrushRing } from '@/components/duo/brush-ring';
import { cn } from '@/lib/utils';
import type { HomeCopy } from './copy';
import { emojiOf, type EmojiKey } from './emojis';
import { Scene, sceneSrc } from './scene';
import { wantsLessMotion } from './use-playground';

export interface StageHandle {
  center: () => { x: number; y: number; size: number } | null;
}

interface StageProps {
  copy: Pick<HomeCopy, 'names' | 'pairAlt' | 'selfieAlt' | 'you' | 'friend' | 'friendJoins'>;
  picked: EmojiKey;
  turn: number;
  /** Milliseconds until the tapped emoji arrives from the keyboard. */
  landsIn: number;
  photo: string | null;
  /** The photo is on its way to be drawn. */
  sending: boolean;
  ref: Ref<StageHandle>;
}

const SPARKS = Array.from({ length: 9 }, (_, i) => {
  const angle = (i / 9) * Math.PI * 2 - Math.PI / 2;
  return { x: Math.cos(angle) * 46, y: Math.sin(angle) * 42, turn: (i % 2 ? 1 : -1) * (30 + i * 9) };
});

/** The two of them, as the emoji that was picked. With a photo chosen, it shows that person instead. */
export function Stage({ copy, picked, turn, landsIn, photo, sending, ref }: StageProps) {
  const box = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<{ key: EmojiKey; turn: number }>({ key: 'dino', turn: 0 });
  // The first picture is still, so the page appears fast. It moves once its animation has arrived.
  const [moving, setMoving] = useState(false);
  const [landed, setLanded] = useState(0);

  useImperativeHandle(ref, () => ({
    center: () => {
      const rect = box.current?.getBoundingClientRect();
      return rect ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, size: rect.width } : null;
    },
  }), []);

  useEffect(() => {
    if (wantsLessMotion()) return;
    const image = new Image();
    image.onload = () => setMoving(true);
    image.src = sceneSrc('dino');
    return () => { image.onload = null; };
  }, []);

  useEffect(() => {
    if (!turn) return;
    let live = true;
    const image = new Image();
    image.src = sceneSrc(picked, wantsLessMotion());
    const landing = setTimeout(() => live && setLanded(turn), landsIn);
    const wait = new Promise((done) => setTimeout(done, landsIn));
    Promise.all([image.decode().catch(() => {}), wait]).then(() => {
      if (!live) return;
      setMoving(true);
      setShown({ key: picked, turn });
    });
    return () => { live = false; clearTimeout(landing); };
  }, [picked, turn, landsIn]);

  const char = emojiOf(picked).char;
  // The emoji has landed but its picture is still on the way: the plain emoji holds the stage.
  const waiting = landed === turn && shown.turn !== turn;

  return (
    <div ref={box} className="relative mx-auto aspect-square w-full max-w-[min(16rem,34svh)] sm:max-w-[20rem] md:max-w-[27rem] lg:max-w-[29rem]">
      {photo ? (
        <div className="absolute inset-0">
          <motion.div
            initial={{ scale: 0.5, rotate: -10, opacity: 0 }}
            animate={{ scale: 1, rotate: -4, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 16 }}
            className="absolute left-0 top-[14%] size-[62%]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo} alt={copy.you} className="size-full rounded-full border-[7px] border-background object-cover md:border-[10px]" />
            {sending && <BrushRing />}
          </motion.div>
          <AnimatePresence mode="popLayout">
            <motion.span
              key={turn}
              aria-hidden
              initial={{ scale: 0.2, rotate: -40 }}
              animate={{ scale: 1, rotate: 8 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 15, delay: landsIn / 1000 }}
              className="absolute bottom-[2%] left-[46%] text-[5.5rem] leading-none md:text-[8.5rem]"
            >
              <span className={cn('block', sending && 'animate-bounce motion-reduce:animate-none')}>{char}</span>
            </motion.span>
          </AnimatePresence>
          <div className="absolute right-0 top-0 flex w-[34%] flex-col items-center gap-1.5 text-center text-[13px] font-semibold leading-tight md:text-sm">
            <span className="grid aspect-square w-[72%] place-items-center rounded-full border-[3px] border-dashed border-ink/60 font-display text-3xl md:text-5xl">?</span>
            <span>{copy.friend}<br /><span className="font-medium">{copy.friendJoins}</span></span>
          </div>
        </div>
      ) : (
        <>
          <AnimatePresence initial={false}>
            <motion.div
              key={shown.turn}
              initial={{ scale: 0.35, rotate: shown.turn % 2 ? -9 : 9, opacity: 0 }}
              animate={{ scale: waiting ? 0.92 : 1, rotate: 0, opacity: waiting ? 0.25 : 1 }}
              exit={{ scale: 0.7, opacity: 0, transition: { duration: 0.12 } }}
              transition={{ type: 'spring', stiffness: 420, damping: 19 }}
              className="absolute inset-[3%]"
            >
              <Scene name={shown.key} still={!moving} alt={copy.pairAlt(copy.names[shown.key])} eager className="size-full" />
            </motion.div>
          </AnimatePresence>
          {waiting && (
            <span aria-hidden className="absolute inset-0 grid animate-bounce place-items-center text-[7rem] leading-none md:text-[10rem]">{char}</span>
          )}
          {(['host', 'guest'] as const).map((who, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={who}
              src={`/home/selfie-${who}.webp`}
              alt={copy.selfieAlt[i]}
              width={224}
              height={224}
              className={cn(
                'absolute top-0 size-[21%] rounded-[28%] border-4 border-background object-cover md:border-[6px]',
                i === 0 ? 'left-0 -rotate-[7deg]' : 'right-0 rotate-[7deg]',
              )}
            />
          ))}
        </>
      )}

      {landed > 0 && (
        <div key={landed} aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center motion-reduce:hidden">
          {SPARKS.map((spark, i) => (
            <motion.span
              key={i}
              className="absolute text-2xl md:text-4xl"
              initial={{ left: '50%', top: '50%', x: '-50%', y: '-50%', scale: 0.4, opacity: 1, rotate: 0 }}
              animate={{ left: `${50 + spark.x}%`, top: `${50 + spark.y}%`, scale: [0.4, 1.1, 0.5], opacity: [1, 1, 0], rotate: spark.turn }}
              transition={{ duration: 0.75, ease: [0.15, 0.7, 0.3, 1] }}
            >
              {char}
            </motion.span>
          ))}
        </div>
      )}
    </div>
  );
}
