"use client";

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { Link, useRouter } from '@/i18n/routing';
import { createRoom, latestRoom, saveToken } from './api';
import { getCopy } from './copy';
import { MovingPicture } from './moving-picture';
import { PhotoForm } from './photo-form';

export function DuoStart() {
  const copy = getCopy(useLocale());
  const router = useRouter();
  const [lastRoom, setLastRoom] = useState<string | null>(null);

  useEffect(() => setLastRoom(latestRoom()), []);

  return (
    <main className="bg-brand-sky text-ink">
      <div className="mx-auto grid max-w-lg gap-6 px-4 pb-14 pt-6 md:max-w-4xl md:grid-cols-2 md:items-center md:gap-12 md:pb-20 md:pt-12">
      <header className="text-center md:text-left">
        <h1 className="text-balance font-display text-[2rem] font-semibold leading-tight md:text-5xl">{copy.startTitle}</h1>
        <p className="mx-auto mt-3 max-w-sm text-pretty text-lg md:mx-0">{copy.startBody}</p>
        <MovingPicture src="/home/duo-dino.webp" alt={copy.example} className="mx-auto mt-4 size-44 object-contain md:mx-0 md:size-72" />
        {lastRoom && (
          <Link href={`/duo/${lastRoom}`} className="mt-3 inline-block font-semibold underline underline-offset-4">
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
      </div>
    </main>
  );
}
