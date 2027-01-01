import { cn } from '@/lib/utils';

export type StyleName = 'genmoji' | 'sticker' | 'plushie' | 'origami' | 'pixel' | '3d' | 'claymation' | 'chibi';

/** One of the sample pictures from the list of styles. Only for decoration, so it is not read out. */
export function StylePicture({ name, className, eager }: { name: StyleName; className?: string; eager?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/home/styles/${name}.webp`} alt="" width={240} height={240} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable={false} className={cn('select-none object-contain', className)} />;
}
