import { cn } from '@/lib/utils';
import type { EmojiKey } from './emojis';

interface SceneProps {
  name: EmojiKey;
  alt: string;
  className?: string;
  /** Only the first frame: for pictures that start moving later, or never. */
  still?: boolean;
  eager?: boolean;
}

export const sceneSrc = (name: EmojiKey, still?: boolean) => `/home/duo-${name}${still ? '-still' : ''}.webp`;

/** One of the sample GIFs of our fictional pair. People who asked for less motion get a still frame. */
export function Scene({ name, alt, className, still, eager }: SceneProps) {
  return (
    <picture className="contents">
      <source className="hidden" media="(prefers-reduced-motion: reduce)" srcSet={sceneSrc(name, true)} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={sceneSrc(name, still)}
        alt={alt}
        width={448}
        height={448}
        draggable={false}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        className={cn('select-none object-contain', className)}
      />
    </picture>
  );
}
