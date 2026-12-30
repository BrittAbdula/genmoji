"use client";

import { useEffect, useId, useState, type ReactNode } from 'react';
import { Camera, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { shrinkPhoto } from './api';
import { BrushRing } from './brush-ring';
import { errorText, type DuoCopy } from './copy';

interface PhotoFormProps {
  copy: DuoCopy;
  submitLabel: string;
  note?: string;
  /** What to see before a photo is picked. The form follows once there is one. */
  intro?: ReactNode;
  /** The button below the intro. It asks for the photo. */
  introLabel?: string;
  /** Shown next to the photo circle, as the other half of the pair. */
  beside?: ReactNode;
  onSubmit: (photo: Blob, name: string) => Promise<void>;
}

export function PhotoForm({ copy, submitLabel, note, intro, introLabel, beside, onSubmit }: PhotoFormProps) {
  const id = useId();
  const [photo, setPhoto] = useState<Blob | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!photo) return;
    const url = URL.createObjectURL(photo);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [photo]);

  const choose = async (file?: File) => {
    if (!file) return;
    setError(null);
    try {
      setPhoto(await shrinkPhoto(file));
    } catch {
      setError(copy.errors.bad_photo);
    }
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!photo || busy) return;
    if (!name.trim()) return setError(copy.errors.name_required);
    setBusy(true);
    setError(null);
    try {
      await onSubmit(photo, name.trim());
    } catch (e) {
      setError(errorText(copy, e));
      setBusy(false);
    }
  };

  if (intro && !photo) {
    return (
      <div className="mx-auto flex w-full max-w-sm flex-col items-center gap-3 text-center">
        <label htmlFor={`${id}-photo`} className="block w-full max-w-[20rem] cursor-pointer">{intro}</label>
        <label
          htmlFor={`${id}-photo`}
          className="flex h-14 w-full max-w-xs cursor-pointer items-center justify-center gap-2 rounded-full bg-ink px-6 text-lg font-semibold text-paper transition-transform focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 active:scale-[0.97]"
        >
          <input id={`${id}-photo`} type="file" accept="image/*" className="sr-only" onChange={(e) => choose(e.target.files?.[0])} />
          <Camera className="size-5" aria-hidden />
          {introLabel}
        </label>
        <p className="text-sm">{copy.gapNote}</p>
        <p role="alert" className="text-sm font-semibold empty:hidden">{error}</p>
        <p className="max-w-xs text-pretty text-xs leading-relaxed text-ink/80">{copy.privacy}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mx-auto flex w-full max-w-xs flex-col items-center gap-5">
      <div className="flex items-center justify-center">
      {beside}
      <div className="relative shrink-0">
      <label
        htmlFor={`${id}-photo`}
        className="relative grid size-40 cursor-pointer place-items-center overflow-hidden rounded-full border-[3px] border-dashed border-coal bg-brand-sun text-center text-coal transition-transform focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 hover:scale-[1.03]"
      >
        <input
          id={`${id}-photo`}
          type="file"
          accept="image/*"
          className="sr-only"
          disabled={busy}
          onChange={(e) => {
            choose(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
        {preview ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview} alt="" className="size-full object-cover" />
            {!busy && <span className="absolute inset-x-0 bottom-0 bg-black/55 pb-3 pt-1.5 text-xs font-medium text-white">{copy.changePhoto}</span>}
          </>
        ) : (
          <span className="flex flex-col items-center gap-2 px-5 text-sm font-semibold">
            <Camera className="size-7" aria-hidden />
            {copy.pickPhoto}
          </span>
        )}
      </label>
      {busy && <BrushRing />}
      </div>
      </div>

      <div className="w-full space-y-1.5">
        <label htmlFor={`${id}-name`} className="text-sm font-semibold">{copy.nameLabel}</label>
        {/* 16px text keeps iOS Safari from zooming in on focus. */}
        <Input
          id={`${id}-name`}
          value={name}
          maxLength={20}
          autoComplete="given-name"
          placeholder={copy.namePlaceholder}
          disabled={busy}
          onChange={(e) => setName(e.target.value)}
          className="h-12 rounded-2xl border-2 border-ink bg-background text-base"
        />
      </div>

      <div className="w-full space-y-2">
        <Button type="submit" variant="ink" className="h-14 w-full whitespace-normal text-base leading-tight" disabled={!photo || busy}>
          {busy && <LoaderCircle className="!size-5 animate-spin" aria-hidden />}
          {busy ? copy.sending : submitLabel}
        </Button>
        <p role="alert" className="min-h-5 text-center text-sm font-semibold">{error}</p>
      </div>

      <p className="text-center text-xs leading-relaxed text-ink/80">
        {note && <>{note}<br /></>}
        {copy.privacy}
      </p>
    </form>
  );
}
