"use client";

import { useEffect, useState } from 'react';
import { Copy, Download, RotateCcw, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { displayUrl, imageUrl, isMoving } from './api';
import type { DuoCopy } from './copy';
import { MovingPicture } from './moving-picture';

interface EmojiDialogProps {
  copy: DuoCopy;
  char: string;
  file: string;
  /** Name of the other person, once there is one. */
  friend?: string;
  pair: boolean;
  redrawing: boolean;
  canRedraw: boolean;
  onRedraw: () => void;
  onSaved: () => void;
  onClose: () => void;
}

/** Fixed colors: they stand for chat apps, not for our own theme. Same order as copy.backgrounds. */
const BACKGROUNDS = ['#9FD8FF', '#FFFFFF', '#1B1D24'];

export function EmojiDialog({ copy, char, file, friend, pair, redrawing, canRedraw, onRedraw, onSaved, onClose }: EmojiDialogProps) {
  const [picture, setPicture] = useState<File | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [background, setBackground] = useState(0);
  const moving = isMoving(file);

  // Loaded up front: Safari only opens the share sheet straight after a tap, not after a download.
  useEffect(() => {
    let live = true;
    const url = imageUrl(file);
    fetch(url)
      // A copy cached before the server allowed reading it from our pages has to be loaded again.
      .catch(() => fetch(url, { cache: 'reload' }))
      .then((r) => r.blob())
      .then((blob) => live && setPicture(new File([blob], `emoji.${file.split('.').pop()}`, { type: blob.type })))
      .catch(() => {});
    return () => { live = false; };
  }, [file]);

  const canShare = !!picture && typeof navigator.canShare === 'function' && navigator.canShare({ files: [picture] });
  // Clipboards take PNG only, so a GIF has to be sent or saved.
  const canCopy = picture?.type === 'image/png' && typeof ClipboardItem !== 'undefined';

  const send = async () => {
    try {
      await navigator.share({ files: [picture!] });
      onSaved();
    } catch {
      // Closing the share sheet is not an error.
    }
  };

  const copyImage = async () => {
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': picture! })]);
      setMessage(copy.imageCopied);
      onSaved();
    } catch {
      setMessage(copy.imageCopyFailed);
    }
  };

  const download = () => {
    const url = URL.createObjectURL(picture!);
    const a = document.createElement('a');
    a.href = url;
    a.download = picture!.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    onSaved();
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className={cn(
          'max-w-[calc(100vw-2rem)] gap-0 overflow-hidden rounded-[2rem] border-0 p-0 sm:max-w-sm sm:rounded-[2rem]',
          // The close button sits on the chat background, so it follows that color instead of the theme.
          background === 2 ? '[&>button]:text-white' : '[&>button]:text-coal',
        )}
      >
        <DialogTitle className="sr-only">{char}</DialogTitle>
        <DialogDescription className="sr-only">{copy.send}</DialogDescription>

        <div className="px-6 pb-5 pt-10 transition-colors" style={{ backgroundColor: BACKGROUNDS[background] }}>
          <MovingPicture src={displayUrl(file)} alt={char} className="mx-auto aspect-square w-full max-w-72 object-contain" />
          <div className="mt-4 flex items-center justify-center gap-2.5" role="group" aria-label={copy.chatBackground}>
            <span className={cn('mr-1 text-sm font-semibold', background === 2 ? 'text-white' : 'text-coal')}>{copy.chatBackground}</span>
            {BACKGROUNDS.map((color, i) => (
              <button
                key={color}
                type="button"
                aria-label={copy.backgrounds[i]}
                aria-pressed={i === background}
                onClick={() => setBackground(i)}
                className={cn(
                  'size-9 rounded-full border-[3px] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                  i === background ? 'border-brand-sun' : 'border-[#C9CCD4]',
                )}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        <div className="space-y-2.5 px-5 pb-4 pt-5">
          <div className="flex gap-2.5">
            {canShare && (
              <Button variant="ink" className="h-12 min-w-0 flex-1 text-base" onClick={send}>
                <Send aria-hidden /><span className="truncate">{friend ? copy.sendTo(friend) : copy.send}</span>
              </Button>
            )}
            {canCopy && (
              <Button variant={canShare ? 'ink-outline' : 'ink'} className="h-12 min-w-0 flex-1 text-base" onClick={copyImage}>
                <Copy aria-hidden />{copy.copyImage}
              </Button>
            )}
            {canShare || canCopy ? (
              <Button variant="ink-outline" className="h-12 px-4" disabled={!picture} onClick={download} aria-label={moving ? copy.saveGif : copy.download} title={moving ? copy.saveGif : copy.download}>
                <Download aria-hidden />
              </Button>
            ) : (
              <Button variant="ink" className="h-12 flex-1 text-base" disabled={!picture} onClick={download}>
                <Download aria-hidden />{moving ? copy.saveGif : copy.download}
              </Button>
            )}
          </div>
          <div className="flex min-h-9 items-center justify-center text-sm" role="status">
            {message ?? (
              <Button variant="ghost" size="sm" className="rounded-full" disabled={redrawing || !canRedraw} onClick={onRedraw}>
                <RotateCcw aria-hidden />{pair && !moving ? copy.makeMove : copy.redraw}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
