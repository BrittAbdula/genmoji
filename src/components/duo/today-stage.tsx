"use client";

import { useState } from 'react';
import { LoaderCircle, Send } from 'lucide-react';
import { PictureDialog } from '@/components/send/picture-dialog';
import { Button } from '@/components/ui/button';
import type { PictureUse } from '@/lib/sharing';
import { chatUrl, imageUrl, isMoving, type Role, type Today } from './api';
import type { DuoCopy } from './copy';
import { PairStage } from './pair-stage';
import { selfieOf } from './selfie';
import { WaitingStage } from './waiting-stage';

interface TodayStageProps {
  code: string;
  me: Role;
  today: Today;
  copy: DuoCopy;
  onIn: () => Promise<void>;
  onInvite: () => void;
  onUse: (use: PictureUse) => void;
}

/** The daily look, for pairs where one of them has the iPhone app and the other one is here. */
export function TodayStage({ code, me, today, copy, onIn, onInvite, onUse }: TodayStageProps) {
  // Shown at once. The server hears about it afterwards.
  const [tapped, setTapped] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const mine = today.people.find((p) => p.role === me);
  const friend = today.people.find((p) => p.role !== me);
  if (!mine || !friend) return null;

  const amIn = mine.in || tapped === today.day;
  const present = { [me]: amIn, [friend.role]: friend.in } as Record<Role, boolean>;
  const { status, file } = today.picture;
  const isDrawing = status === 'drawing' && !file;
  // Joining counts as coming in, so on their first day both are in before there is a picture.
  const isFirst = today.together === 0 || (today.together === 1 && mine.in && friend.in);

  const sayIn = async () => {
    if (amIn || isBusy) return;
    setTapped(today.day);
    setIsBusy(true);
    await onIn().catch(() => setTapped(null));
    setIsBusy(false);
  };

  if (!isDrawing && (!file || !today.gap)) {
    return <p className="bg-brand-sky px-6 pb-3 pt-1 text-center text-sm font-medium text-ink">{copy.noLookToday}</p>;
  }

  const title = isDrawing
    ? isFirst ? copy.dressing : copy.dressingAgain
    : amIn && friend.in ? (isFirst ? copy.firstDay : copy.together)
    : amIn ? copy.waitingFor(friend.name)
    : friend.in ? copy.gapTitle(friend.name)
    : copy.newLook;
  const note = isDrawing ? copy.dressingNote
    : amIn && friend.in ? copy.dayCount(Math.max(1, today.together), friend.name)
    : copy.bothNeeded;

  return (
    <section className="px-4 pb-6 pt-4 text-ink transition-colors duration-500 md:pt-6" style={{ backgroundColor: `hsl(var(--tint-${today.look.tint}))` }}>
      <div className="mx-auto flex max-w-sm flex-col items-center text-center">
        {/* Always two lines high, so nothing jumps when somebody comes in. */}
        <h1 className="flex min-h-[2.3em] items-end whitespace-pre-line text-balance font-display text-[2rem] font-semibold leading-[1.15] md:text-4xl md:leading-[1.15]" aria-live="polite">{title}</h1>
        <p className="mt-1.5 text-pretty">{note}</p>
        {isDrawing || !today.gap ? (
          <div className="mt-4 w-full">
            <WaitingStage
              people={today.people.map((p) => ({ role: p.role, avatar: p.avatar, photo: p.role === me ? selfieOf(code) : null })).sort((a) => (a.role === 'host' ? -1 : 1))}
              coming={[]}
              onOpen={() => {}}
            />
          </div>
        ) : (
          <PairStage
            gap={today.gap}
            present={present}
            word={{ role: me, text: copy.you }}
            file={file}
            alt={title.replace('\n', ' ')}
            onTap={amIn ? undefined : sayIn}
            className="mt-3 max-w-[20rem]"
          />
        )}
        {!isDrawing && (
          <>
            {!amIn ? (
              <Button variant="ink" className="mt-4 h-14 w-full max-w-xs text-lg" onClick={sayIn}>{copy.imIn}</Button>
            ) : friend.in ? (
              <Button variant="ink" className="mt-4 h-14 w-full max-w-xs text-lg" onClick={() => setIsSending(true)}><Send aria-hidden />{copy.sendIt}</Button>
            ) : (
              <Button variant="ink" className="mt-4 h-14 w-full max-w-xs text-lg" disabled={isBusy} onClick={onInvite}>
                {isBusy && <LoaderCircle className="animate-spin" aria-hidden />}{copy.goGet(friend.name)}
              </Button>
            )}
            {amIn && friend.in && <p className="mt-3 text-pretty text-sm">{copy.tomorrow}</p>}
          </>
        )}
      </div>
      {isSending && file && (
        <PictureDialog
          title={copy.both}
          picture={{ src: chatUrl(file), name: today.look.key }}
          original={isMoving(file) ? undefined : { src: imageUrl(file), name: today.look.key }}
          friend={friend.name}
          onUse={onUse}
          onClose={() => setIsSending(false)}
        />
      )}
    </section>
  );
}
