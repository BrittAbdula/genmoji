import { cn } from '@/lib/utils';
import type { SceneKey } from './copy';

/** One of the sample GIFs of our fictional pair. People who asked for less motion get its first frame. */
export function Scene({ name, alt, className, eager }: { name: SceneKey; alt: string; className?: string; eager?: boolean }) {
  return (
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcSet={`/home/duo-${name}-still.webp`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/home/duo-${name}.webp`}
        alt={alt}
        width={448}
        height={448}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        className={cn('object-contain', className)}
      />
    </picture>
  );
}
