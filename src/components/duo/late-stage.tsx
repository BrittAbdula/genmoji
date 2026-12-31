"use client";

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { getPlacesCopy } from '@/components/places/copy';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/routing';
import { useTint } from '@/lib/background';
import { askIn, displayUrl, type Invite } from './api';
import { errorText, getCopy } from './copy';

/** The link was for one person, and somebody else was faster. */
export function LateStage({ code, invite, onAsked }: { code: string; invite: Invite; onAsked: () => void }) {
  const locale = useLocale();
  const copy = getPlacesCopy(locale);
  const [hasAsked, setHasAsked] = useState(invite.asked);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useTint('sky');

  const ask = async () => {
    setIsBusy(true);
    setError(null);
    try {
      await askIn(code);
      setHasAsked(true);
      onAsked();
    } catch (e) {
      setError(errorText(getCopy(locale), e));
    } finally {
      setIsBusy(false);
    }
  };
  const faces = [invite.avatar, invite.friend?.avatar].filter((f) => !!f);

  return (
    <main className="tinted flex min-h-[calc(100dvh-3.75rem)] flex-col items-center px-4 pb-12 pt-8 text-center text-ink">
      <h1 aria-live="polite" className="whitespace-pre-line text-balance font-display text-[2.35rem] font-semibold leading-[1.13] tracking-tight md:text-5xl">
        {hasAsked ? copy.asked(invite.name) : copy.beatYou(invite.friend?.name ?? '')}
      </h1>
      <div aria-hidden className="my-8 flex justify-center">
        {faces.map((file, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={file} src={displayUrl(file!)} alt="" className={`size-44 rounded-full border-[6px] border-[hsl(var(--tint,var(--sky)))] bg-background object-contain p-2 md:size-56 ${i ? '-ml-8' : ''}`} />
        ))}
      </div>
      <div className="flex w-full max-w-sm flex-col gap-2">
        {hasAsked ? (
          <>
            <p role="status" className="mb-3 text-pretty text-lg leading-snug">{copy.askedNote(invite.name)}</p>
            <Button asChild variant="ink" className="h-[3.75rem] w-full text-xl"><Link href="/wall">{copy.meanwhile}</Link></Button>
          </>
        ) : (
          <>
            <Button variant="ink" disabled={isBusy} onClick={ask} className="h-[3.75rem] w-full text-xl">{copy.wantIn}</Button>
            <Button asChild variant="ghost" className="h-12 w-full rounded-full text-base font-semibold hover:bg-ink/10 hover:text-ink"><Link href="/">{copy.startOwn}</Link></Button>
          </>
        )}
        {error && <p role="alert" className="font-semibold">{error}</p>}
      </div>
    </main>
  );
}
