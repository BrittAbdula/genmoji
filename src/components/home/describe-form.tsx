"use client";

import { useRef, useState, type ChangeEvent, type ReactNode, type RefObject } from 'react';
import { ImagePlus, LoaderCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { GeneratorCopy } from './generator-copy';

interface DescribeFormProps {
  copy: GeneratorCopy;
  pickStyle: string;
  prompt: string;
  onPrompt: (prompt: string) => void;
  styles: { id: string; name: string; image: string }[];
  style: string;
  onStyle: (id: string) => void;
  photo: string | null;
  uploading: boolean;
  onPhoto: (event: ChangeEvent<HTMLInputElement>) => void;
  onRemovePhoto: () => void;
  fileInput: RefObject<HTMLInputElement>;
  drawing: boolean;
  error: string | null;
  onSubmit: () => void;
  /** Extra choices that only some styles have. */
  styleOptions: ReactNode;
  visibility: ReactNode;
}

const FIRST_STYLES = 8;
const pill = 'inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-full border-2 border-coal px-7 text-lg font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed';

export function DescribeForm({
  copy, pickStyle, prompt, onPrompt, styles, style, onStyle, photo, uploading, onPhoto, onRemovePhoto,
  fileInput, drawing, error, onSubmit, styleOptions, visibility,
}: DescribeFormProps) {
  const [allStyles, setAllStyles] = useState<boolean | null>(null);
  // Until people choose, unfold the list only if the style remembered from last time is further down.
  const showAll = allStyles ?? styles.findIndex((s) => s.id === style) >= FIRST_STYLES;
  const input = useRef<HTMLInputElement>(null);

  return (
    <div className="grid gap-x-14 gap-y-8 text-coal md:grid-cols-[1.15fr_1fr]">
      <form
        className="flex min-w-0 flex-col gap-5 pb-12 md:pb-16"
        onSubmit={(event) => {
          event.preventDefault();
          if (photo || prompt.trim()) onSubmit();
          else input.current?.focus();
        }}
      >
        <h2 className="text-balance font-display text-[2rem] font-semibold leading-[1.1] md:text-[2.8rem]">{copy.title}</h2>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <input
            ref={input}
            type="text"
            value={prompt}
            onChange={(event) => onPrompt(event.target.value)}
            placeholder={copy.placeholder}
            aria-label={copy.title}
            className="h-14 w-full min-w-0 rounded-full border-2 border-coal bg-white px-6 text-lg text-coal outline-none placeholder:text-coal/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
          <button type="submit" disabled={uploading || drawing} className={cn(pill, 'bg-coal text-white hover:bg-coal/85 disabled:bg-coal/70')}>
            {drawing && <LoaderCircle className="size-5 animate-spin" aria-hidden />}
            {copy.generate}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border-2 border-coal px-4 font-semibold transition-colors focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 hover:bg-white/50">
            {uploading ? <LoaderCircle className="size-5 animate-spin" aria-hidden /> : <ImagePlus className="size-5" aria-hidden />}
            {copy.addPhoto}
            <input ref={fileInput} type="file" accept="image/*" className="sr-only" disabled={uploading || drawing} onChange={onPhoto} />
          </label>
          {/* Shared with the full generator, which sits on a plain page. Here everything is coal on yellow. */}
          <div className="[&_button]:text-coal [&_span]:text-coal [&_svg]:text-coal">{visibility}</div>
        </div>
        <p role="status" className="empty:hidden font-semibold">{drawing ? copy.generating : error}</p>

        <fieldset className="min-w-0">
          <legend className="mb-2.5 font-semibold">{pickStyle}</legend>
          <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
            {styles.slice(0, showAll ? undefined : FIRST_STYLES).map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={s.id === style}
                onClick={() => onStyle(s.id)}
                className={cn(
                  'flex min-w-0 flex-col items-center gap-1 rounded-2xl border-2 px-1 pb-1.5 pt-2 text-[0.8rem] font-semibold leading-tight outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:text-sm',
                  s.id === style ? 'border-coal bg-white' : 'border-transparent hover:bg-white/50',
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image} alt="" width={56} height={56} loading="lazy" className="size-12 object-contain sm:size-14" />
                <span className="w-full text-balance">{s.name}</span>
              </button>
            ))}
          </div>
          {styles.length > FIRST_STYLES && (
            <button
              type="button"
              aria-expanded={showAll}
              onClick={() => setAllStyles(!showAll)}
              className="mt-3 rounded font-semibold underline decoration-2 underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {showAll ? copy.fewerStyles : copy.moreStyles}
            </button>
          )}
        </fieldset>
        {styleOptions}
      </form>

      <div className="flex min-w-0 items-end justify-center">
        {photo ? (
          <div className="relative mb-12 self-center md:mb-16">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo} alt="" className="aspect-square w-64 rounded-[2rem] border-4 border-white object-cover md:w-80" />
            <button
              type="button"
              onClick={onRemovePhoto}
              aria-label={copy.removePhoto}
              title={copy.removePhoto}
              className="absolute -right-3 -top-3 grid size-11 place-items-center rounded-full bg-coal text-white outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>
        ) : (
          // Cut off at the chest, so it looks out from behind the next section.
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/home/sample.webp" alt={copy.sampleAlt} width={640} height={623} loading="lazy" className="block h-auto w-full max-w-[17rem] md:max-w-[26rem]" />
        )}
      </div>
    </div>
  );
}
