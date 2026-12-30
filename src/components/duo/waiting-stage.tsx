"use client";

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { UserRound } from 'lucide-react';
import { cn } from '@/lib/utils';
import { displayUrl, isMoving, pictureSrc, type Picture } from './api';
import { BrushRing } from './brush-ring';
import { MovingPicture } from './moving-picture';
import { useLoaded } from './use-loaded';

export interface StagePerson {
  role: string;
  avatar?: Picture;
  /** The photo this person just sent from this device. */
  photo: string | null;
}

interface WaitingStageProps {
  people: StagePerson[];
  /** Emoji on their way to these people: being drawn, or picked for when the avatar is ready. */
  coming: string[];
  /** The last picture that was finished. */
  latest?: { char: string; file: string };
  onOpen: () => void;
}

const POP = { type: 'spring', stiffness: 320, damping: 17 } as const;

/**
 * What there is to look at on a board that has nothing to show yet: the photo while it is drawn,
 * then the finished faces catching the emoji they are about to become, then the first pictures.
 */
export function WaitingStage({ people, coming, latest, onOpen }: WaitingStageProps) {
  // Stays for the whole visit once it was needed, so the emoji below never jump away from a finger.
  const [isNeeded] = useState(!latest);
  if (!isNeeded) return null;

  const isReady = people.every((person) => pictureSrc(person.avatar));
  const isDone = isReady && !coming.length && latest;
  return (
    <div className="relative mx-auto mb-3 h-52 max-w-sm sm:h-60" aria-hidden={!isDone}>
      <AnimatePresence mode="popLayout" initial={false}>
        {isDone ? (
          <motion.button
            key={latest.file}
            type="button"
            onClick={onOpen}
            aria-label={latest.char}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0, transition: { duration: 0.15 } }}
            transition={POP}
            className="absolute inset-0 rounded-[2rem] outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {isMoving(latest.file) ? (
              <MovingPicture src={displayUrl(latest.file)} alt="" className="absolute inset-0 size-full object-contain" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={displayUrl(latest.file)} alt="" className="absolute inset-0 size-full object-contain" />
            )}
          </motion.button>
        ) : (
          <motion.div
            key="faces"
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0, transition: { duration: 0.15 } }}
            className="absolute inset-0 flex items-end justify-center"
          >
            {people.map((person, i) => <Face key={person.role} person={person} order={i} catches={isReady && coming.length > 0} small={people.length > 1} />)}
            {isReady && coming.length > 0 && <Falling chars={coming} />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Face({ person, order, catches, small }: { person: StagePerson; order: number; catches: boolean; small: boolean }) {
  // The photo stays until the finished face has actually arrived.
  const avatar = useLoaded(pictureSrc(person.avatar));
  const size = small ? 'size-32 sm:size-36' : 'size-40 sm:size-44';
  return (
    <div className={cn('relative mb-3', size, order > 0 && (avatar ? '-ml-4' : 'ml-5'))}>
      <AnimatePresence initial={false}>
        {avatar ? (
          <motion.div key="avatar" initial={{ scale: 0.3, rotate: -14, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={POP} className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={avatar}
              alt=""
              style={{ animationDelay: `${order * -0.35}s` }}
              className={cn('size-full origin-bottom object-contain motion-reduce:animate-none', avatar === person.avatar?.preview && 'rounded-full', catches ? 'animate-[face-catch_1.4s_infinite]' : 'animate-[face-sway_2.6s_ease-in-out_infinite]')}
            />
          </motion.div>
        ) : (
          <motion.div key="photo" exit={{ scale: 0.6, opacity: 0 }} transition={{ duration: 0.2 }} className="absolute inset-0 animate-[face-sway_2.6s_ease-in-out_infinite] motion-reduce:animate-none">
            {person.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={person.photo} alt="" className="size-full rounded-full border-[6px] border-brand-soft object-cover" />
            ) : (
              <span className="grid size-full place-items-center rounded-full bg-brand-soft text-ink/40"><UserRound className="size-1/2" /></span>
            )}
            <BrushRing className="text-brand-sky" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** The emoji drop onto the faces one after the other, again and again. */
function Falling({ chars }: { chars: string[] }) {
  const shown = chars.slice(0, 3);
  return (
    <span className="pointer-events-none absolute inset-x-0 top-0 flex justify-center gap-5 text-5xl leading-none sm:text-6xl">
      {shown.map((char, i) => (
        <span key={char} style={{ animationDelay: `${i * -0.45}s` }} className="animate-[emoji-drop_1.4s_infinite] motion-reduce:animate-none">{char}</span>
      ))}
    </span>
  );
}
