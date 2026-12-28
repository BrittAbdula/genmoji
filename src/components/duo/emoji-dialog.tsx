"use client";

import { useEffect, useState } from 'react';
import { Copy, Download, RotateCcw, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { imageUrl } from './api';
import type { DuoCopy } from './copy';

interface EmojiDialogProps {
  copy: DuoCopy;
  char: string;
  file: string;
  redrawing: boolean;
  canRedraw: boolean;
  onRedraw: () => void;
  onSaved: () => void;
  onClose: () => void;
}

export function EmojiDialog({ copy, char, file, redrawing, canRedraw, onRedraw, onSaved, onClose }: EmojiDialogProps) {
  const [picture, setPicture] = useState<File | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const src = imageUrl(file);

  // Loaded up front: Safari only opens the share sheet straight after a tap, not after a download.
  useEffect(() => {
    let live = true;
    fetch(src)
      .then((r) => r.blob())
      .then((blob) => live && setPicture(new File([blob], `emoji.${file.split('.').pop()}`, { type: blob.type })))
      .catch(() => {});
    return () => { live = false; };
  }, [src, file]);

  const canShare = !!picture && typeof navigator.canShare === 'function' && navigator.canShare({ files: [picture] });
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
      <DialogContent className="max-w-[calc(100vw-2rem)] gap-5 rounded-3xl sm:max-w-sm">
        <DialogTitle className="text-2xl leading-none">{char}</DialogTitle>
        <DialogDescription className="sr-only">{copy.send}</DialogDescription>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={char} className="mx-auto aspect-square w-full max-w-72 object-contain" />
        <div className="flex gap-2">
          {canShare && <Button className="h-12 flex-1 text-base text-white" onClick={send}><Send aria-hidden />{copy.send}</Button>}
          {canCopy && (
            <Button variant={canShare ? 'outline' : 'default'} className={cn('h-12 flex-1 text-base', !canShare && 'text-white')} onClick={copyImage}>
              <Copy aria-hidden />{copy.copyImage}
            </Button>
          )}
          <Button variant="outline" className="h-12 px-4" disabled={!picture} onClick={download} aria-label={copy.download} title={copy.download}>
            <Download aria-hidden />
          </Button>
        </div>
        <div className="flex min-h-9 items-center justify-center text-sm" role="status">
          {message ?? (
            <Button variant="ghost" size="sm" className="text-muted-foreground" disabled={redrawing || !canRedraw} onClick={onRedraw}>
              <RotateCcw aria-hidden />{copy.redraw}
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
