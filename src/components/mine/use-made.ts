import { useCallback, useEffect, useState } from 'react';
import { forgetRoom, getPictures, type MadePicture, type Role } from '@/components/duo/api';
import { isGone } from '@/components/places/describe';
import { forgetWall, getWall, type Wall } from '@/components/wall/api';
import { listPlaces } from '@/lib/places';

export interface Made extends MadePicture {
  board: string;
  me: Role;
  friend: string | null;
}

interface Everything { pictures: Made[]; walls: (Wall & { at: number })[] }


/** Everything made on this device's boards and walls, newest first. */
export function useMade() {
  const [made, setMade] = useState<Everything | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    setFailed(false);
    let misses = 0;
    // One board that does not answer should not hide the others.
    const skip = (forget: () => void) => (e: unknown) => {
      if (isGone(e)) forget();
      else misses++;
      return null;
    };
    const [boards, walls] = await Promise.all([
      Promise.all(listPlaces('board').map(({ code, token }) =>
        getPictures(code, token)
          .then(({ me, friend, pictures }) => pictures.map((p): Made => ({ ...p, board: code, me, friend })))
          .catch(skip(() => forgetRoom(code))))),
      Promise.all(listPlaces('wall').map(({ code, token }) =>
        getWall(code, token)
          .then((wall) => ({ ...wall, at: Math.max(...wall.people.map((p) => p.at)) }))
          .catch(skip(() => forgetWall(code))))),
    ]);
    const next = {
      pictures: boards.flatMap((b) => b ?? []).sort((a, b) => b.at - a.at),
      walls: walls.filter((w) => !!w).filter((w) => w.me),
    };
    setMade(next);
    setFailed(misses > 0 && !next.pictures.length && !next.walls.length);
  }, []);

  useEffect(() => { void load(); }, [load]);

  return { made, failed, load };
}
