"use client";

import { useCallback, useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { DuoBoard } from './duo-board';
import { PhotoForm } from './photo-form';
import { forgetRoom, getInvite, getToken, imageUrl, joinRoom, saveToken, type Invite } from './api';
import { errorText, getCopy } from './copy';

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
        <Link href="/duo" className="font-medium text-primary dark:text-violet-300 underline-offset-4 hover:underline">{copy.startOwn}</Link>
      </main>
    );
  }

  if (!invite) return <main className="min-h-[70vh]" aria-busy="true" />;

  return (
    <main className="mx-auto max-w-lg px-4 pb-16 pt-6 md:pt-12">
      <header className="mb-7 text-center">
        <div className="mb-4 flex items-end justify-center">
          {/* The host's own emoji are the invitation: they show what you are about to become. */}
          {[...(invite.avatar ? [invite.avatar] : []), ...invite.samples].map((file, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={file} src={imageUrl(file)} alt="" className={i === 0 ? 'size-24 object-contain' : '-ml-2 size-20 object-contain'} />
          ))}
        </div>
        <h1 className="text-balance text-2xl font-bold tracking-tight md:text-3xl">{copy.inviteTitle(invite.name)}</h1>
        <p className="mt-2 text-pretty text-muted-foreground">{copy.inviteBody}</p>
      </header>
      <PhotoForm
        copy={copy}
        submitLabel={copy.join}
        note={copy.joinConsent}
        onSubmit={async (photo, name) => {
          const joined = await joinRoom(code, photo, name);
          saveToken(code, joined.token);
          setToken(joined.token);
        }}
      />
    </main>
  );
}
