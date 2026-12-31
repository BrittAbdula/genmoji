"use client";

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { chooseFace, getNewFace, imageUrl, type Picture } from '@/components/duo/api';
import { BrushRing } from '@/components/duo/brush-ring';
import { selfieOf } from '@/components/duo/selfie';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { MineCopy } from './copy';

interface NewFaceProps {
  copy: MineCopy;
  code: string;
  token: string;
  /** The face of now. */
  face: string;
  /** Changes with every new photo, so the wait starts again. */
  attempt: number;
  photoId: string;
  onBack: () => void;
  onChosen: (takesNew: boolean) => void;
}

/** The old face next to the new one. The old one stays until somebody chooses. */
export function NewFace({ copy, code, token, face, attempt, photoId, onBack, onChosen }: NewFaceProps) {
  const [draft, setDraft] = useState<Picture | null>(null);
  const [takesNew, setTakesNew] = useState(true);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState(false);
  const back = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let stopped = false;
    setDraft(null);
    const load = async () => {
      const picture = await getNewFace(code, token).catch(() => undefined);
      if (stopped) return;
      if (picture) setDraft(picture);
      if (picture?.status !== 'done' && picture?.status !== 'failed') timer = setTimeout(load, 2000);
    };
    load();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [code, token, attempt]);
  useEffect(() => { back.current?.focus({ preventScroll: true }); }, []);

  const choose = useCallback(async (isNew: boolean) => {
    setIsBusy(true);
    setError(false);
    try {
      await chooseFace(code, token, isNew);
      onChosen(isNew);
    } catch {
      setError(true);
      setIsBusy(false);
    }
  }, [code, token, onChosen]);

  const isReady = draft?.status === 'done' && !!draft.file;
  const hasFailed = draft?.status === 'failed';
  const selfie = selfieOf(code);

  return (
    <div className="mx-auto max-w-md px-4 pb-14 pt-1 text-center">
      <button ref={back} type="button" onClick={onBack} aria-label={copy.back} className="grid size-12 place-items-center rounded-full bg-background/60 outline-none hover:bg-background/80 focus-visible:ring-2 focus-visible:ring-ring"><ArrowLeft className="size-5" aria-hidden /></button>
      <h1 aria-live="polite" className="mt-3 whitespace-pre-line text-balance font-display text-[2.35rem] font-semibold leading-[1.13] tracking-tight">{isReady || hasFailed ? copy.moreYou : copy.drawingFace}</h1>
      <div className="mt-9 grid grid-cols-2 gap-3.5">
        {[false, true].map((isNew) => {
          const src = isNew ? (draft?.file ? imageUrl(draft.file) : draft?.preview ?? selfie) : imageUrl(face);
          const isOn = isReady ? takesNew === isNew : !isNew;
          return (
            <button key={String(isNew)} type="button" aria-pressed={isOn} disabled={isBusy || (isNew && !isReady)} onClick={() => setTakesNew(isNew)} className="group flex flex-col items-center gap-5 outline-none">
              <span className={cn('relative block aspect-square w-full max-w-40 rounded-full transition-shadow group-focus-visible:ring-4 group-focus-visible:ring-ring', isOn ? 'bg-background ring-[5px] ring-ink' : 'bg-background/50')}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {src && <img src={src} alt="" className={cn('size-full rounded-full', isNew && !draft?.file ? 'object-cover' : 'object-contain p-2', hasFailed && isNew && 'opacity-40')} />}
                {isNew && !isReady && !hasFailed && <BrushRing className="text-white" />}
              </span>
              <span className="text-lg font-bold">{isNew ? copy.newFace : copy.oldFace}</span>
            </button>
          );
        })}
      </div>
      <p role="status" className="mx-auto mt-7 min-h-12 max-w-xs text-pretty">{hasFailed ? copy.faceFailed : !isReady ? copy.drawingFaceNote : takesNew ? copy.newNote : copy.oldNote}</p>
      <div className="mx-auto mt-7 flex max-w-sm flex-col gap-1.5">
        {isReady && <Button variant="ink" disabled={isBusy} onClick={() => choose(takesNew)} className="h-[3.75rem] w-full text-xl">{takesNew ? copy.takeNew : copy.keepOld}</Button>}
        {hasFailed && <Button variant="ink" disabled={isBusy} onClick={() => choose(false)} className="h-[3.75rem] w-full text-xl">{copy.keepOld}</Button>}
        {(isReady || hasFailed) && <label htmlFor={photoId} className="grid h-12 cursor-pointer place-items-center rounded-full font-semibold hover:bg-ink/10">{copy.another}</label>}
        {error && <p role="alert" className="text-sm font-semibold">{copy.retry}</p>}
      </div>
    </div>
  );
}
