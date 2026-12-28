"use client";

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { Link, useRouter } from '@/i18n/routing';
import { createRoom, latestRoom, saveToken } from './api';
import { getCopy } from './copy';
import { PhotoForm } from './photo-form';

export function DuoStart() {
  const copy = getCopy(useLocale());
  const router = useRouter();
  const [lastRoom, setLastRoom] = useState<string | null>(null);

  useEffect(() => setLastRoom(latestRoom()), []);

  return (
    <main className="mx-auto max-w-lg px-4 pb-16 pt-8 md:pt-14">
      <header className="mb-8 text-center">
        <h1 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">{copy.startTitle}</h1>
        <p className="mx-auto mt-3 max-w-sm text-pretty text-muted-foreground">{copy.startBody}</p>
        {lastRoom && (
          <Link href={`/duo/${lastRoom}`} className="mt-3 inline-block text-sm font-medium text-primary dark:text-violet-300 underline-offset-4 hover:underline">
            {copy.resume}
          </Link>
        )}
      </header>
      <PhotoForm
        copy={copy}
        submitLabel={copy.create}
        onSubmit={async (photo, name) => {
          const { code, token } = await createRoom(photo, name);
          saveToken(code, token);
          router.push(`/duo/${code}`);
        }}
      />
    </main>
  );
}
