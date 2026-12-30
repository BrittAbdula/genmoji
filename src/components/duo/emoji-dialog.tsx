"use client";

import { RotateCcw } from 'lucide-react';
import { PictureDialog } from '@/components/send/picture-dialog';
import { Button } from '@/components/ui/button';
import type { PictureUse, SendPicture } from '@/lib/sharing';
import { chatUrl, imageUrl, isMoving } from './api';
import type { DuoCopy } from './copy';

export interface FinishedEmoji { emoji: string; file: string }

interface EmojiDialogProps {
  copy: DuoCopy;
  char: string;
  emoji: string;
  file: string;
  /** Every finished picture of the same person or pair, this one included. */
  finished: FinishedEmoji[];
  /** Name of the other person, once there is one. */
  friend?: string;
  pair: boolean;
  redrawing: boolean;
  canRedraw: boolean;
  onRedraw: () => void;
  onUse: (use: PictureUse) => void;
  onClose: () => void;
}

const forChat = ({ emoji, file }: FinishedEmoji): SendPicture => ({ src: chatUrl(file), name: emoji });

export function EmojiDialog({ copy, char, emoji, file, finished, friend, pair, redrawing, canRedraw, onRedraw, onUse, onClose }: EmojiDialogProps) {
  const moving = isMoving(file);
  return (
    <PictureDialog
      title={char}
      picture={forChat({ emoji, file })}
      original={moving ? undefined : { src: imageUrl(file), name: emoji }}
      set={finished.map(forChat)}
      friend={friend}
      onUse={onUse}
      onClose={onClose}
    >
      <Button variant="ghost" size="sm" className="rounded-full" disabled={redrawing || !canRedraw} onClick={onRedraw}>
        <RotateCcw aria-hidden />{pair && !moving ? copy.makeMove : copy.redraw}
      </Button>
    </PictureDialog>
  );
}
