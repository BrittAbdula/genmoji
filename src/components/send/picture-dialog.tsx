"use client";

import { useState, type ReactNode } from 'react';
import { useLocale } from 'next-intl';
import { Copy, Download, Send, SmilePlus, type LucideIcon } from 'lucide-react';
import { MovingPicture } from '@/components/duo/moving-picture';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import {
  canCopyFile, canShareFiles, copyFile, detectDevice, inWeChat, loadPicture, saveFiles, shareFiles,
  type PictureUse, type SendPicture,
} from '@/lib/sharing';
import { cn } from '@/lib/utils';
import { getSendCopy } from './copy';
import { LibraryPanel } from './library-panel';
import { usePictures } from './use-pictures';

interface PictureDialogProps {
  title: string;
  /** Puts the title and this line above the picture. Otherwise the title is only read out. */
  caption?: string;
  /** Shown, sent and saved as it is, so holding it in the browser gives the same picture as the buttons. */
  picture: SendPicture;
  /** A larger version for saving, if there is one. */
  original?: SendPicture;
  /** Everything that can be added to a sticker library at once. */
  set?: SendPicture[];
  friend?: string;
  onUse: (use: PictureUse) => void;
  onClose: () => void;
  /** More small actions. */
  children?: ReactNode;
}

/** Fixed colors: they stand for chat apps, not for our own theme. Same order as copy.backgrounds. */
const BACKGROUNDS = ['#9FD8FF', '#FFFFFF', '#1B1D24'];

export function PictureDialog({ title, caption, picture, original, set = [], friend, onUse, onClose, children }: PictureDialogProps) {
  const locale = useLocale();
  const copy = getSendCopy(locale);
  const [device] = useState(detectDevice);
  const [holdOnly] = useState(inWeChat);
  const [background, setBackground] = useState(0);
  const [inLibrary, setInLibrary] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const { files: [file], failed, retry } = usePictures([picture], !holdOnly);

  const moving = picture.src.endsWith('.gif');
  // Asked with an empty stand-in, so the buttons do not change places once the picture has arrived.
  const [can] = useState(() => {
    const sample = new File([' '], moving ? 'a.gif' : 'a.png', { type: moving ? 'image/gif' : 'image/png' });
    return { share: canShareFiles([sample]), copy: canCopyFile(sample) };
  });

  const actions: Record<'send' | 'copy' | 'save', { Icon: LucideIcon; label: string; run: () => Promise<unknown> }> = {
    send: {
      Icon: Send,
      label: friend ? copy.sendTo(friend) : copy.send,
      run: async () => { if (await shareFiles([file])) onUse('sent'); },
    },
    copy: {
      Icon: Copy,
      label: copy.copyImage,
      run: async () => {
        try {
          await copyFile(file);
          setMessage(copy.imageCopied);
          onUse('copied');
        } catch {
          setMessage(copy.imageCopyFailed);
        }
      },
    },
    save: {
      Icon: Download,
      label: moving ? copy.saveGif : copy.save,
      run: async () => {
        await saveFiles([original ? await loadPicture(original).catch(() => file) : file]);
        onUse('saved');
      },
    },
  };

  // The first one that works here gets the big button. An iPhone would download into Files,
  // where nobody looks for pictures, so there the hint about holding the picture takes its place.
  const [main, ...others] = [
    device === 'desktop' && can.copy && actions.copy,
    can.share && actions.send,
    (device !== 'ios' || !can.share) && actions.save,
    device !== 'desktop' && can.copy && actions.copy,
  ].filter((action) => !!action);

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className={cn(
          'max-h-[calc(100dvh-1.5rem)] max-w-[calc(100vw-2rem)] gap-0 overflow-y-auto overflow-x-hidden rounded-[2rem] border-0 p-0 sm:max-w-sm sm:rounded-[2rem]',
          // The close button sits on the chat background, so it follows that color instead of the theme.
          !inLibrary && (background === 2 ? '[&>button]:text-white' : '[&>button]:text-coal'),
        )}
      >
        {(!caption || inLibrary) && <DialogTitle className="sr-only">{title}</DialogTitle>}
        <DialogDescription className="sr-only">{inLibrary ? copy.library : copy.send}</DialogDescription>

        {inLibrary ? (
          <LibraryPanel
            copy={copy}
            locale={locale}
            device={device}
            moving={moving}
            file={file}
            set={set}
            onUse={onUse}
            onBack={() => setInLibrary(false)}
          />
        ) : (
          <>
            <div className="px-6 pb-5 pt-10 transition-colors" style={{ backgroundColor: BACKGROUNDS[background] }}>
              {caption && (
                <div className={cn('-mt-3 mb-4 text-center', background === 2 ? 'text-white' : 'text-coal')}>
                  <DialogTitle className="text-balance px-4 font-display text-[1.7rem] font-semibold leading-tight tracking-normal first-letter:uppercase">{title}</DialogTitle>
                  <p>{caption}</p>
                </div>
              )}
              <MovingPicture pressable src={picture.src} alt={title} className="mx-auto aspect-square w-52 max-w-full object-contain" />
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
              {holdOnly ? (
                <div className="space-y-1.5 px-2 text-center text-pretty">
                  <p className="font-display text-lg font-semibold">{copy.holdToSend}</p>
                  <p className="text-sm text-muted-foreground">{copy.holdToKeep}</p>
                </div>
              ) : (
                <>
                  <Button variant="ink" className="h-12 w-full text-base" disabled={!file} onClick={main.run}>
                    <main.Icon aria-hidden /><span className="truncate">{main.label}</span>
                  </Button>
                  <Button variant="ink-outline" className="h-12 w-full text-base" onClick={() => setInLibrary(true)}>
                    <SmilePlus aria-hidden />{copy.library}
                  </Button>
                </>
              )}
              <div className="flex min-h-9 flex-wrap items-center justify-center gap-x-1">
                {!holdOnly && others.map(({ Icon, label, run }) => (
                  <Button key={label} variant="ghost" size="sm" className="rounded-full" disabled={!file} onClick={run}>
                    <Icon aria-hidden />{label}
                  </Button>
                ))}
                {children}
              </div>
              <div className="text-center text-sm text-muted-foreground" role="status">
                {failed ? (
                  <>
                    {copy.loadFailed}
                    <Button variant="link" size="sm" onClick={retry}>{copy.retry}</Button>
                  </>
                ) : message ?? (device === 'ios' && !holdOnly ? copy.holdHint : null)}
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
