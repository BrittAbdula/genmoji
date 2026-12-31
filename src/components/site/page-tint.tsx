"use client";

import { useTint, type Tint } from '@/lib/background';

/** Gives a page and its header a color. Put `data-page-tint` on the page as well, so it has it from the first moment. */
export function PageTint({ tint }: { tint: Tint }) {
  useTint(tint);
  return null;
}
