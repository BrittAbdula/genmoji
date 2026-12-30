"use client";

import { useEffect, useState } from 'react';
import { loadPicture, type SendPicture } from '@/lib/sharing';

/**
 * Downloads pictures before they are needed: Safari only opens the share sheet
 * straight after a tap, not after a download.
 */
export function usePictures(pictures: SendPicture[], wanted = true) {
  const [files, setFiles] = useState<File[]>([]);
  const [done, setDone] = useState(0);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const key = pictures.map((p) => p.src).join(' ');

  useEffect(() => {
    if (!wanted) return;
    let live = true;
    setFiles([]);
    setDone(0);
    setFailed(false);
    const loaded: File[] = [];
    const queue = pictures.entries();
    const work = async () => {
      for (const [i, picture] of queue) {
        loaded[i] = await loadPicture(picture);
        if (!live) return;
        setDone((n) => n + 1);
      }
    };
    Promise.all(Array.from({ length: Math.min(4, pictures.length) }, work))
      .then(() => live && setFiles(loaded))
      .catch(() => live && setFailed(true));
    return () => { live = false; };
    // The key stands for the pictures, whose array is new on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, wanted, attempt]);

  return { files, done, failed, retry: () => setAttempt((n) => n + 1) };
}
