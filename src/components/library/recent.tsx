import { Suspense } from 'react';
import { Band } from '@/components/site/blocks';
import { tryPictures } from '@/lib/pictures';
import { getLibraryCopy, type Maker } from './copy';
import { EmojiTile, LibraryHeading, tileGrid } from './parts';

interface RecentProps {
  locale: string;
  model: Maker;
  count: number;
  /** Leaves out pictures without words. Those were drawn from a photo, often of somebody's face. */
  typedOnly?: boolean;
}

/** The list can take several seconds. After this long the page does without it. */
const PATIENCE = 8000;

async function Pictures({ locale, model, count, typedOnly }: RecentProps) {
  const found = await Promise.race([
    tryPictures({ model }, locale, 'quality', count * 2 + (typedOnly ? 12 : 0)),
    new Promise<null>((resolve) => setTimeout(resolve, PATIENCE, null)),
  ]);
  const emojis = found?.emojis.filter((emoji) => !typedOnly || emoji.prompt?.trim()).slice(0, count);
  if (!emojis?.length) return null;
  return (
    <Band inner="pb-14 pt-4 md:pb-20">
      <LibraryHeading className="mb-6">{getLibraryCopy(locale).recent}</LibraryHeading>
      <ul className={tileGrid}>{emojis.map((emoji) => <li key={emoji.slug}><EmojiTile emoji={emoji} /></li>)}</ul>
    </Band>
  );
}

/** Empty tiles of the same size, so nothing below jumps when the pictures arrive. */
const Waiting = ({ locale, count }: RecentProps) => (
  <Band inner="pb-14 pt-4 md:pb-20">
    <LibraryHeading className="mb-6">{getLibraryCopy(locale).recent}</LibraryHeading>
    <ul aria-hidden className={tileGrid}>
      {Array.from({ length: count }, (_, i) => <li key={i}><span className="block aspect-square rounded-[1.75rem] bg-brand-soft" /><span className="mt-2 block h-[2.4rem]" /></li>)}
    </ul>
  </Band>
);

/** What people made here. The rest of the page does not wait for it. */
export const Recent = (props: RecentProps) => <Suspense fallback={<Waiting {...props} />}><Pictures {...props} /></Suspense>;
