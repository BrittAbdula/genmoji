import { create } from 'zustand';
import type { EmojiKey } from './emojis';

interface Playground {
  picked: EmojiKey;
  /** Counts picks, so picking the same emoji again still plays. */
  turn: number;
  /** False while the page is only demonstrating itself. */
  touched: boolean;
  pick: (key: EmojiKey, byVisitor?: boolean) => void;
  touch: () => void;
}

/** The emoji on the big stage. Shared, because sections further down the page can pick one too. */
export const usePlayground = create<Playground>((set) => ({
  picked: 'dino',
  turn: 0,
  touched: false,
  pick: (key, byVisitor = true) =>
    set((s) => ({ picked: key, turn: s.turn + 1, touched: s.touched || byVisitor })),
  touch: () => set({ touched: true }),
}));

export const wantsLessMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
