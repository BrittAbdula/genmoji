"use client";

import { useEffect, useRef, useState } from 'react';
import { Download, LoaderCircle, Send, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { TINTS, type Tint } from '@/lib/background';
import { canShareFiles, inWeChat, saveFiles, shareFiles } from '@/lib/sharing';
import { cn } from '@/lib/utils';
import type { WallCopy } from './copy';
import { CREW_SIZE, PERSON_HEIGHT, PLACES, WALL } from './costumes';

type Paper = Tint | 'white';

/** The light colors in every theme: a photo looks the same wherever it is sent. */
export const PAPERS: Record<Paper, string> = { sky: '#9ED8FF', sun: '#FFDF57', rose: '#FFBCCB', leaf: '#BCE9A0', lilac: '#D0C2FF', peach: '#FFCCA3', white: '#FFFFFF' };

const SIZE = { width: 1080, height: 1290 };
const MARGIN = { x: 40, top: 60, bottom: 50 };

/** Where everybody stands: rows behind each other, as many as let people be as large as possible. */
export function lineUp(count: number, isFullCrew: boolean): { x: number; bottom: number; height: number }[] {
  const [width, height] = [SIZE.width - 2 * MARGIN.x, SIZE.height - MARGIN.top - MARGIN.bottom];
  if (isFullCrew && count === CREW_SIZE) {
    const scale = Math.min(width / WALL.width, height / WALL.height);
    const left = (SIZE.width - WALL.width * scale) / 2;
    const top = MARGIN.top + (height - WALL.height * scale) / 2;
    return PLACES.map(([x, y]) => ({ x: left + x * scale, bottom: top + y * scale, height: PERSON_HEIGHT * scale }));
  }
  const [stepX, stepY, widest] = [0.5, 0.54, 0.68];
  const options = Array.from({ length: count }, (_, i) => {
    const rows = i + 1;
    const perRow = Math.ceil(count / rows);
    return { rows, tall: Math.min(width / (stepX * (perRow - 1) + widest), height / (stepY * (rows - 1) + 1), 900) };
  });
  const { rows, tall } = options.reduce((best, option) => (option.tall > best.tall ? option : best));
  const top = MARGIN.top + (height - tall * (stepY * (rows - 1) + 1)) / 2;
  // The shorter rows stand at the back.
  const counts = Array.from({ length: rows }, (_, row) => Math.floor((count + row) / rows));
  return counts.flatMap((n, row) => Array.from({ length: n }, (_, i) => ({
    x: SIZE.width / 2 + (i - (n - 1) / 2) * stepX * tall,
    bottom: top + tall * (1 + stepY * row),
    height: tall,
  })));
}

const loadImage = (src: string) => new Promise<HTMLImageElement>((resolve, reject) => {
  const image = new Image();
  image.crossOrigin = 'anonymous';
  image.onload = () => resolve(image);
  image.onerror = () => reject(new Error('picture'));
  image.src = src;
});

interface GroupPhotoProps {
  copy: WallCopy;
  /** Picture addresses of everybody who is in, in the order of the wall. */
  figures: string[];
  isFullCrew: boolean;
  onUse: (use: 'photo_sent' | 'photo_saved') => void;
  onClose: () => void;
}

/** Everybody on one picture that can be sent. Put together here, so the server never holds such a picture. */
export function GroupPhoto({ copy, figures, isFullCrew, onUse, onClose }: GroupPhotoProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[] | null>(null);
  const [paper, setPaper] = useState<Paper>('lilac');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [failed, setFailed] = useState(false);
  const [holdOnly] = useState(inWeChat);
  const [canSend] = useState(() => canShareFiles([new File([' '], 'a.jpg', { type: 'image/jpeg' })]));
  const key = figures.join(' ');

  useEffect(() => {
    let live = true;
    Promise.all(figures.map(loadImage)).then((loaded) => live && setImages(loaded)).catch(() => live && setFailed(true));
    return () => { live = false; };
    // The key stands for the addresses, whose array is new on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    const context = canvas.current?.getContext('2d');
    if (!images || !context) return;
    context.fillStyle = PAPERS[paper];
    context.fillRect(0, 0, SIZE.width, SIZE.height);
    context.imageSmoothingQuality = 'high';
    lineUp(images.length, isFullCrew).forEach(({ x, bottom, height }, i) => {
      const width = (images[i].naturalWidth * height) / images[i].naturalHeight;
      context.drawImage(images[i], x - width / 2, bottom - height, width, height);
    });
    let live = true;
    // Ready before the tap: Safari only opens its share sheet straight after one.
    canvas.current!.toBlob((blob) => {
      if (live && blob) setFile(new File([blob], 'group-photo.jpg', { type: 'image/jpeg' }));
    }, 'image/jpeg', 0.92);
    return () => { live = false; };
  }, [images, paper, isFullCrew]);

  // A real picture instead of the canvas, so holding it offers to copy or save.
  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  useEffect(() => {
    if (!isSaved) return;
    const timer = setTimeout(() => setIsSaved(false), 1800);
    return () => clearTimeout(timer);
  }, [isSaved]);

  const send = async () => { if (file && await shareFiles([file])) onUse('photo_sent'); };
  const save = async () => {
    if (!file) return;
    await saveFiles([file]);
    setIsSaved(true);
    onUse('photo_saved');
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[100dvh] w-full max-w-md gap-4 overflow-y-auto rounded-none border-0 bg-background px-5 pb-6 pt-5 max-sm:h-[100dvh] max-sm:content-start sm:rounded-[2.5rem] [&>button]:hidden">
        <div className="flex h-12 items-center justify-between">
          <button type="button" onClick={onClose} aria-label={copy.close} className="grid size-12 place-items-center rounded-full bg-brand-soft outline-none focus-visible:ring-2 focus-visible:ring-ring"><X className="size-5" aria-hidden /></button>
          <DialogTitle className="font-display text-3xl font-semibold tracking-normal">{copy.sayCheese}</DialogTitle>
          <span className="size-12" />
        </div>
        <DialogDescription className="sr-only">{copy.photoColor}</DialogDescription>
        <div className="relative mx-auto aspect-[1080/1290] max-h-[58dvh] w-auto max-w-full overflow-hidden rounded-[2.25rem] ring-1 ring-inset ring-ink/10" style={{ backgroundColor: PAPERS[paper] }}>
          <canvas ref={canvas} width={SIZE.width} height={SIZE.height} className="hidden" />
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt={copy.photoAlt(figures.length)} className="size-full animate-[wall-land_0.5s_ease-out] object-contain motion-reduce:animate-none" />
          ) : (
            <span role="status" className="grid size-full place-items-center px-6 text-center font-semibold text-coal">{failed ? copy.errors.offline : <LoaderCircle className="size-8 animate-spin" aria-hidden />}</span>
          )}
        </div>
        <div role="group" aria-label={copy.photoColor} className="flex justify-between gap-1 px-1">
          {([...TINTS, 'white'] as Paper[]).map((color) => (
            <button key={color} type="button" onClick={() => setPaper(color)} aria-label={copy.colors[color]} aria-pressed={color === paper} className="grid size-11 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span style={{ backgroundColor: PAPERS[color] }} className={cn('size-8 rounded-full ring-1 ring-ink/15 ring-offset-2 ring-offset-background', color === paper && 'ring-[3px] ring-ink')} />
            </button>
          ))}
        </div>
        {holdOnly ? null : (
          <div className="flex flex-col gap-2">
            {canSend && <Button variant="ink" disabled={!file} onClick={send} className="h-[3.75rem] w-full text-xl"><Send className="!size-5" aria-hidden />{copy.sendIt}</Button>}
            <Button variant={canSend ? 'ghost' : 'ink'} disabled={!file} onClick={save} className={cn('w-full rounded-full', canSend ? 'h-12 text-base font-semibold' : 'h-[3.75rem] text-xl')}>
              <Download aria-hidden />{isSaved ? copy.saved : copy.savePhoto}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
