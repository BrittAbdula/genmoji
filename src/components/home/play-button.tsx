"use client";

import { Button } from '@/components/ui/button';
import type { EmojiKey } from './emojis';
import { goPlay } from './pairs';

export function PlayButton({ emoji, label }: { emoji: EmojiKey; label: string }) {
  return (
    <Button variant="ink" onClick={() => goPlay(emoji)} className="h-[3.75rem] px-9 text-xl transition-transform active:scale-[0.97]">{label}</Button>
  );
}
