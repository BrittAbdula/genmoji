"use client";

import { useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { HomeCopy } from './copy';
import { emojiOf, type EmojiKey } from './emojis';
import { Scene } from './scene';

type Message = { id: number; mine: boolean } & ({ text: string } | { emoji: EmojiKey });

interface ChatDemoProps {
  copy: HomeCopy['chat'];
  names: HomeCopy['names'];
  friend: string;
  pairAlts: Record<string, string>;
}

/** A chat to play with: every tap sends a GIF of the two of them, and the friend answers. */
export function ChatDemo({ copy, names, friend, pairAlts }: ChatDemoProps) {
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, mine: false, text: copy.opening[0] },
    { id: 1, mine: true, text: copy.opening[1] },
    { id: 2, mine: true, emoji: 'crown' },
  ]);
  const [typing, setTyping] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const nextId = useRef(3);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (nextId.current > 3) list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const send = (key: EmojiKey, reply: string) => {
    setMessages((old) => [...old.slice(-12), { id: nextId.current++, mine: true, emoji: key }]);
    setTyping(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setTyping(false);
      setMessages((old) => [...old, { id: nextId.current++, mine: false, text: reply }]);
    }, 1300);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto flex w-full max-w-[25rem] flex-col overflow-hidden rounded-[2.5rem] bg-white text-coal">
        <div className="flex items-center gap-3 px-5 pb-3 pt-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/home/avatar-guest.webp" alt="" width={256} height={256} loading="lazy" className="size-11 rounded-full bg-[#9FD8FF] object-cover" />
          <p className="font-display text-lg font-semibold">{friend}</p>
        </div>
        <div ref={list} role="log" aria-label={copy.label} className="hide-scrollbar flex h-[21rem] flex-col gap-2.5 overflow-y-auto px-4 py-2 md:h-[24rem]">
          <span className="mt-auto" />
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={message.id < 3 ? false : { opacity: 0, scale: 0.7, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className={cn('shrink-0', message.mine ? 'origin-bottom-right self-end' : 'origin-bottom-left self-start')}
            >
              {'emoji' in message ? (
                <Scene name={message.emoji} alt={pairAlts[message.emoji]} className="size-40 md:size-44" />
              ) : (
                <p className={cn('max-w-[17rem] rounded-[1.4rem] px-4 py-2.5', message.mine ? 'rounded-br-md bg-primary text-white' : 'rounded-bl-md bg-[#ECEEF2]')}>{message.text}</p>
              )}
            </motion.div>
          ))}
          {typing && (
            <div aria-hidden className="flex gap-1 self-start rounded-[1.4rem] rounded-bl-md bg-[#ECEEF2] px-4 py-4">
              {[0, 1, 2].map((i) => <span key={i} className="size-2 animate-bounce rounded-full bg-coal/50" style={{ animationDelay: `${i * 0.14}s` }} />)}
            </div>
          )}
        </div>
        <div className="grid grid-cols-6 gap-1 bg-[#ECEEF2] px-3 pb-4 pt-3">
          {copy.replies.map(({ key, reply }) => (
            <motion.button
              key={key}
              type="button"
              aria-label={names[key]}
              whileHover={{ y: -5, scale: 1.12 }}
              whileTap={{ scale: 0.85 }}
              onClick={() => send(key, reply)}
              className="grid aspect-square place-items-center rounded-2xl bg-white text-[1.7rem] leading-none outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
            >
              {emojiOf(key).char}
            </motion.button>
          ))}
        </div>
      </div>
    </MotionConfig>
  );
}
