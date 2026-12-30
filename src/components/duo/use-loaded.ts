import { useEffect, useState } from 'react';

/** Returns the newest of the given sources that has finished downloading. */
export function useLoaded(src: string | null): string | null {
  const [loaded, setLoaded] = useState<string | null>(null);
  useEffect(() => {
    if (!src) return setLoaded(null);
    const image = new Image();
    image.onload = () => setLoaded(src);
    image.src = src;
    return () => { image.onload = null; };
  }, [src]);
  return loaded;
}
