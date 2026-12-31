"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Camera, LoaderCircle } from 'lucide-react';
import { imageUrl, shrinkPhoto } from '@/components/duo/api';
import { BrushRing } from '@/components/duo/brush-ring';
import { Button } from '@/components/ui/button';
import { describeBoards } from '@/components/places/describe';
import { knownFace, type Place } from '@/lib/places';
import { cn } from '@/lib/utils';
import type { Visitor } from './api';
import { wallError, type WallCopy } from './copy';
import type { CostumeKey } from './costumes';

interface FaceStepProps {
  copy: WallCopy;
  costume: CostumeKey;
  /** What to do with somebody who has a face, a name and a costume. Resolves once they are on their way. */
  onSubmit: (visitor: Visitor, photo: Blob | null) => Promise<void>;
  /** Somebody else took the costume meanwhile. */
  onTaken: () => void;
}

/**
 * The big button "Be the unicorn" asks for a selfie, then for a name.
 * People who have a face on a board here already get straight to the name, which is filled in.
 */
export function FaceStep({ copy, costume, onSubmit, onTaken }: FaceStepProps) {
  const id = useId();
  const nameInput = useRef<HTMLInputElement>(null);
  const [known, setKnown] = useState<Place | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [photo, setPhoto] = useState<{ blob: Blob; url: string } | null>(null);
  const [name, setName] = useState('');
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    const read = () => {
      const place = knownFace();
      setKnown(place);
      if (place?.me) setName((typed) => typed || place.me!.name);
    };
    read();
    describeBoards().then(() => live && read());
    return () => { live = false; };
  }, []);
  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo.url); }, [photo]);

  const choose = async (file?: File) => {
    if (!file) return;
    setError(null);
    try {
      const blob = await shrinkPhoto(file);
      setPhoto({ blob, url: URL.createObjectURL(blob) });
      setIsOpen(true);
      if (!name) setTimeout(() => nameInput.current?.focus({ preventScroll: true }), 50);
    } catch {
      setError(copy.errors.bad_photo);
    }
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (isBusy) return;
    if (!name.trim()) {
      nameInput.current?.focus();
      return setError(copy.errors.name_required);
    }
    const face = photo ? { photo: photo.blob } : { board: known!.code, boardToken: known!.token };
    setIsBusy(true);
    setError(null);
    try {
      await onSubmit({ name: name.trim(), costume, ...face }, photo?.blob ?? null);
    } catch (e) {
      setError(wallError(copy, e));
      setIsBusy(false);
      if ((e as Error).message === 'costume_taken') {
        setIsOpen(false);
        onTaken();
      }
    }
  };

  const input = (
    <input
      id={`${id}-photo`}
      type="file"
      accept="image/*"
      className="sr-only"
      disabled={isBusy}
      onChange={(e) => {
        choose(e.target.files?.[0]);
        e.target.value = '';
      }}
    />
  );
  const bigButton = 'flex h-[3.75rem] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-ink px-6 text-center text-xl font-semibold leading-tight text-paper transition-transform focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 active:scale-[0.97]';
  const label = copy.be(copy.costumes[costume]);
  const alert = <p role="alert" className="text-center text-sm font-semibold empty:hidden">{error}</p>;

  if (!isOpen) {
    return (
      <div className="mx-auto flex w-full max-w-sm flex-col gap-3">
        {known ? (
          <button type="button" className={bigButton} onClick={() => setIsOpen(true)}>{label}</button>
        ) : (
          <label htmlFor={`${id}-photo`} className={bigButton}>{input}<Camera className="size-6 shrink-0" aria-hidden />{label}</label>
        )}
        {alert}
      </div>
    );
  }

  const face = photo?.url ?? (known?.me?.face ? imageUrl(known.me.face) : null);
  return (
    <form onSubmit={submit} className="mx-auto flex w-full max-w-sm flex-col gap-3">
      <div className="flex items-center gap-4">
        <label htmlFor={`${id}-photo`} className="relative size-20 shrink-0 cursor-pointer rounded-full bg-background focus-within:ring-2 focus-within:ring-ring" aria-label={copy.otherPhoto}>
          {input}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {face && <img src={face} alt="" className={cn('size-full rounded-full object-cover', !photo && 'object-contain p-1')} />}
          {isBusy && <BrushRing />}
        </label>
        <div className="min-w-0 flex-1">
          <label htmlFor={`${id}-name`} className="mb-1 block pl-5 text-left text-sm font-semibold">{copy.yourName}</label>
          {/* 16px text keeps iOS Safari from zooming in on focus. */}
          <input
            ref={nameInput}
            id={`${id}-name`}
            value={name}
            maxLength={20}
            autoComplete="given-name"
            placeholder={copy.namePlaceholder}
            disabled={isBusy}
            onChange={(e) => setName(e.target.value)}
            className="h-12 w-full rounded-full border-2 border-ink bg-background px-5 text-base font-medium text-foreground outline-none placeholder:text-foreground/60 focus-visible:ring-[3px] focus-visible:ring-ring"
          />
        </div>
      </div>
      <Button type="submit" variant="ink" disabled={isBusy} className="h-[3.75rem] w-full text-xl">
        {isBusy && <LoaderCircle className="!size-5 animate-spin" aria-hidden />}
        {isBusy ? copy.onTheWay : label}
      </Button>
      {alert}
      <p className="text-center text-[13px] leading-relaxed">
        {photo && `${copy.privacy} `}
        {!photo && `${copy.sameFace}. `}
        <label htmlFor={`${id}-photo`} className="cursor-pointer whitespace-nowrap font-semibold underline underline-offset-2">{copy.otherPhoto}</label>
      </p>
    </form>
  );
}
