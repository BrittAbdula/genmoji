import { useEffect } from 'react';
import { create } from 'zustand';

export type Tint = 'sky' | 'sun' | 'rose' | 'leaf' | 'lilac' | 'peach';
/** 'auto' follows whatever is on the page. */
export type Background = 'auto' | Tint | 'white';

export const TINTS: Tint[] = ['sky', 'sun', 'rose', 'leaf', 'lilac', 'peach'];
export const BACKGROUNDS: Background[] = ['auto', ...TINTS, 'white'];

const KEY = 'duo:background';

interface Store {
  background: Background;
  choose: (background: Background) => void;
  load: () => void;
}

/** The color behind everything. Only on this device: what people send stays the same. */
export const useBackground = create<Store>((set) => ({
  background: 'auto',
  choose: (background) => {
    set({ background });
    try {
      localStorage.setItem(KEY, background);
    } catch {
      // Then it lasts until the page is closed.
    }
  },
  load: () => {
    try {
      const stored = localStorage.getItem(KEY) as Background;
      if (BACKGROUNDS.includes(stored)) set({ background: stored });
    } catch {
      // Stays on auto.
    }
  },
}));

/** Colors the page and its header (everything with the class "tinted"): with the chosen color, or with this one. */
export function useTint(auto: Tint): void {
  const { background, load } = useBackground();
  useEffect(load, [load]);
  useEffect(() => {
    document.documentElement.dataset.tint = background === 'auto' ? auto : background;
  }, [auto, background]);
  useEffect(() => () => { delete document.documentElement.dataset.tint; }, []);
}

export const tintColor = (tint: Tint | 'white') => (tint === 'white' ? 'hsl(var(--background))' : `hsl(var(--tint-${tint}))`);
