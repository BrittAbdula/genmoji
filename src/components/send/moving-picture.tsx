"use client";

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface MovingPictureProps {
  src: string;
  alt: string;
  className?: string;
  /** Lets people hold or drag the picture to copy, save or send it. */
  pressable?: boolean;
  /** For long lists: waits with loading until it is nearly in view. */
  lazy?: boolean;
}

/** An animated picture that shows only its first frame to people who asked their device for less motion. */
export function MovingPicture({ src, alt, className, pressable = false, lazy = false }: MovingPictureProps) {
  const still = useReducedMotion();
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!still) return;
    const image = new Image();
    image.onload = () => {
      const target = canvas.current;
      if (!target) return;
      target.width = image.naturalWidth;
      target.height = image.naturalHeight;
      target.getContext('2d')!.drawImage(image, 0, 0);
    };
    image.src = src;
    return () => { image.onload = null; };
  }, [still, src]);

  // eslint-disable-next-line @next/next/no-img-element
  const image = (name: string, look?: string) => <img src={src} alt={name} draggable={pressable} loading={lazy ? 'lazy' : undefined} className={look} />;
  if (!still) return image(alt, className);

  const frame = <canvas ref={canvas} role={alt ? 'img' : undefined} aria-label={alt || undefined} className={pressable ? 'size-full object-contain' : className} />;
  if (!pressable) return frame;
  // A canvas cannot be held to save it, so the real picture lies on top, unseen.
  return (
    <div className={cn('relative', className)}>
      {frame}
      {image('', 'absolute inset-0 size-full opacity-0')}
    </div>
  );
}
