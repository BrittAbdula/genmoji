"use client";

import { useCallback, useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { DuoBoard } from './duo-board';
import { PhotoForm } from './photo-form';
import { forgetRoom, getInvite, getToken, imageUrl, joinRoom, saveToken, type Invite } from './api';
import { errorText, getCopy } from './copy';
import { keepSelfie } from './selfie';

/** One link does both jobs: members see the board, anyone else sees the invitation. */
export function DuoRoom({ code }: { code: string }) {
  const copy = getCopy(useLocale());
  // undefined = not read from storage yet
  const [token, setToken] = useState<string | null | undefined>(undefined);
  const [invite, setInvite] = useState<Invite | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => setToken(getToken(code)), [code]);

  useEffect(() => {
    if (token !== null) return;
    getInvite(code, true).then(setInvite).catch((e) => setError(errorText(copy, e)));
  }, [code, token, copy]);

  const leave = useCallback((reason?: string) => {
    forgetRoom(code);
    setInvite(null);
    setError(reason ?? null);
    setToken(null);
  }, [code]);

  if (token) return <DuoBoard code={code} token={token} copy={copy} onLeave={leave} />;

  if (error || invite?.full) {
    return (
      <main className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-24 text-center">
        <p className="text-lg font-medium">{error ?? copy.inviteFull}</p>
        <Button asChild variant="ink" className="h-12 px-7 text-base"><Link href="/">{copy.startOwn}</Link></Button>
      </main>
    );
  }

  if (!invite) return <main className="min-h-[70vh]" aria-busy="true" />;

  return (
    <main className="bg-brand-sky px-4 pb-16 pt-6 text-ink md:pt-12">
      <header className="mx-auto mb-6 max-w-lg text-center">
        <h1 className="text-balance font-display text-[1.75rem] font-semibold leading-tight md:text-4xl">{copy.inviteTitle(invite.name)}</h1>
        <p className="mt-2 text-pretty text-lg">{copy.inviteBody}</p>
      </header>
      <PhotoForm
        copy={copy}
        submitLabel={copy.join}
        note={copy.joinConsent}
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
