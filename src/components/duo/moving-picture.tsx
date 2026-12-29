"use client";

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/** An animated picture that shows only its first frame to people who asked their device for less motion. */
export function MovingPicture({ src, alt, className }: { src: string; alt: string; className?: string }) {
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

  if (still) return <canvas ref={canvas} role={alt ? 'img' : undefined} aria-label={alt || undefined} className={className} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} draggable={false} className={className} />;
}
