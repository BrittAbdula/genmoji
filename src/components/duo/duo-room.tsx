"use client";

import { useCallback, useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { Link, useRouter } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { DuoBoard } from './duo-board';
import { PairStage } from './pair-stage';
import { PhotoForm } from './photo-form';
import { forgetRoom, getInvite, getToken, imageUrl, joinRoom, saveToken, type Invite } from './api';
import { errorText, getCopy } from './copy';
import { LateStage } from './late-stage';
import { keepSelfie } from './selfie';

/** One link does both jobs: members see the board, anyone else sees the invitation. */
export function DuoRoom({ code }: { code: string }) {
  const copy = getCopy(useLocale());
  // undefined = not read from storage yet
  const [token, setToken] = useState<string | null | undefined>(undefined);
  const [invite, setInvite] = useState<Invite | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  /** Starts the page over, now looking out for the wall. */
  const [hasAsked, setHasAsked] = useState(false);

  useEffect(() => setToken(getToken(code)), [code]);

  useEffect(() => {
    if (token !== null) return;
    let timer: ReturnType<typeof setTimeout>;
    let stopped = false;
    const load = async (isFirst: boolean) => {
      try {
        const next = await getInvite(code, isFirst);
        if (stopped) return;
        setInvite(next);
        if (next.wall) return router.replace(`/wall/${next.wall}`);
        // The host's face is still being drawn, or somebody waits for a wall.
        if (next.full ? next.asked : !next.gap) timer = setTimeout(() => load(false), 4000);
      } catch (e) {
        if (!stopped && isFirst) setError(errorText(copy, e));
      }
    };
    load(true);
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [code, token, copy, router, hasAsked]);

  const leave = useCallback((reason?: string) => {
    forgetRoom(code);
    setInvite(null);
    setError(reason ?? null);
    setToken(null);
  }, [code]);

  if (token) return <DuoBoard code={code} token={token} copy={copy} onLeave={leave} />;

  if (invite?.full && !error) return <LateStage code={code} invite={invite} onAsked={() => setHasAsked(true)} />;

  if (error) {
    return (
      <main className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-24 text-center">
        <p className="text-lg font-medium">{error}</p>
        <Button asChild variant="ink" className="h-12 px-7 text-base"><Link href="/">{copy.startOwn}</Link></Button>
      </main>
    );
  }

  if (!invite) return <main className="min-h-[70vh]" aria-busy="true" />;

  return (
    <main className="tinted px-4 pb-16 pt-6 text-ink md:pt-12">
      <header className="mx-auto mb-4 max-w-lg text-center">
        {invite.gap ? (
          <h1 className="whitespace-pre-line text-balance font-display text-[2.25rem] font-semibold leading-[1.15] md:text-5xl md:leading-[1.15]">{copy.gapTitle(invite.name)}</h1>
        ) : (
          <>
            <h1 className="text-balance font-display text-[1.75rem] font-semibold leading-tight md:text-4xl">{copy.inviteTitle(invite.name)}</h1>
            <p className="mt-2 text-pretty text-lg">{copy.inviteBody}</p>
          </>
        )}
      </header>
      <PhotoForm
        copy={copy}
        submitLabel={copy.join}
        note={copy.joinConsent}
        introLabel={copy.gapButton}
        intro={invite.gap && (
          <PairStage gap={invite.gap} isFace={invite.gap.isFace} present={{ host: true, guest: false }} word={{ role: 'guest', text: copy.you }} alt={copy.inviteBody} />
        )}
        beside={invite.avatar && (
          <span className="-mr-4 grid size-40 shrink-0 place-items-center overflow-hidden rounded-full bg-background">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageUrl(invite.avatar)} alt={invite.name} className="size-full object-contain p-2" />
          </span>
        )}
        onSubmit={async (photo, name) => {
          const joined = await joinRoom(code, photo, name);
          saveToken(code, joined.token);
          keepSelfie(code, photo);
          setToken(joined.token);
        }}
      />
      {invite.samples.length > 0 && (
        // What the host could make alone, next to the moving pairs a friend unlocks.
        <section className="mx-auto mt-8 max-w-xs rounded-[2rem] bg-background p-5 text-center">
          <div className="grid grid-cols-3 gap-2">
            {invite.samples.map((file) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={file} src={imageUrl(file)} alt="" className="aspect-square w-full object-contain" />
            ))}
          </div>
          <p className="mt-3 text-sm font-semibold">{copy.aloneStill(invite.name)}</p>
        </section>
      )}
    </main>
  );
}
