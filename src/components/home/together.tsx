"use client";

import { useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import type { HomeCopy } from './copy';
import { Scene } from './scene';

const pop = { type: 'spring', stiffness: 360, damping: 17 } as const;

/** Drag (or tap) the friend in, and the still emoji becomes a moving pair. */
export function Together({ copy, pairAlt }: { copy: HomeCopy['how']; pairAlt: string }) {
  const [joined, setJoined] = useState(false);
  const target = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);

  const drop = (x: number, y: number) => {
    const box = target.current?.getBoundingClientRect();
    if (box && x > box.left && x < box.right && y > box.top && y < box.bottom) setJoined(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-sun px-5 pb-6 pt-6 text-coal md:px-8 md:pb-8">
        <div ref={target} className="relative mx-auto aspect-square w-full max-w-[25rem]">
          <AnimatePresence initial={false}>
            {joined ? (
              <motion.div key="pair" initial={{ scale: 0.86 }} animate={{ scale: 1 }} transition={pop} className="absolute inset-0">
                <Scene name="party" alt={pairAlt} eager className="size-full" />
              </motion.div>
            ) : (
              <motion.div key="solo" className="absolute inset-0" exit={{ opacity: 0, transition: { duration: 0.05 } }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/home/solo-party.webp" alt={copy.soloAlt} width={448} height={448} loading="lazy" draggable={false} className="size-full select-none object-contain" />
                <span aria-hidden className="absolute left-[55%] top-[24%] grid h-[62%] w-[36%] place-items-center rounded-[2rem] border-[3px] border-dashed border-coal/50" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-2 flex min-h-20 items-center justify-center gap-3">
          {joined ? (
            <motion.div key="done" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-center" role="status">
              <p className="font-display text-2xl font-semibold">{copy.joined}</p>
              <button type="button" onClick={() => setJoined(false)} className="mt-1 rounded py-1 font-semibold underline decoration-2 underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-coal">{copy.reset}</button>
            </motion.div>
          ) : (
            <motion.button
              key="friend"
              type="button"
              drag
              dragSnapToOrigin
              dragElastic={0.9}
              dragMomentum={false}
              whileDrag={{ scale: 1.25, rotate: 6, zIndex: 20 }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 1.12 }}
              onDragStart={() => { dragged.current = true; }}
              onDragEnd={(event) => {
                const point = 'changedTouches' in event ? (event as TouchEvent).changedTouches[0] : (event as PointerEvent);
                drop(point.clientX, point.clientY);
              }}
              // A drag ends in a click too, and only a real tap should count as one.
              onPointerDown={() => { dragged.current = false; }}
              onClick={() => { if (!dragged.current) setJoined(true); }}
              className="flex cursor-grab touch-none items-center gap-3 rounded-full bg-white py-2 pl-2 pr-6 font-display text-xl font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-coal active:cursor-grabbing"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/home/avatar-guest.webp" alt="" width={256} height={256} loading="lazy" draggable={false} className="size-16 rounded-full bg-[#9FD8FF] object-cover" />
              {copy.drag}
            </motion.button>
          )}
        </div>
      </div>
    </MotionConfig>
  );
}
