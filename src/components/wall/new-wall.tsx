"use client";

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { keepSelfie } from '@/components/duo/selfie';
import { useRouter } from '@/i18n/routing';
import { createWall, saveWallToken } from './api';
import { getWallCopy } from './copy';
import type { CostumeKey } from './costumes';
import { Crowd } from './crowd';
import { FaceStep } from './face-step';
import { WallPage } from './wall-page';

/** An empty wall. Whoever starts it is the first one on it. */
export function NewWall() {
  const copy = getWallCopy(useLocale());
  const router = useRouter();
  const [picked, setPicked] = useState<CostumeKey>('frog');

  return (
    <WallPage
      title={copy.startTitle}
      note={copy.linkNote}
      footer={(
        <>
          <p className="text-base font-medium">{copy.startBody}</p>
          <FaceStep
            copy={copy}
            costume={picked}
            onTaken={() => {}}
            onSubmit={async (visitor, photo) => {
              const { code, token } = await createWall(visitor);
              saveWallToken(code, token);
              if (photo) keepSelfie(code, photo);
              router.push(`/wall/${code}`);
            }}
          />
        </>
      )}
    >
      <Crowd crew={0} figures={[]} picked={picked} you={copy.you} freeLabel={(key) => copy.be(copy.costumes[key])} onFree={setPicked} />
    </WallPage>
  );
}
