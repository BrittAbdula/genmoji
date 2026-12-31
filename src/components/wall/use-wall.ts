import { useCallback, useEffect, useRef, useState } from 'react';
import { describePlace } from '@/lib/places';
import { getWall, type Wall } from './api';

const FAST_MS = 2000;
const SLOW_MS = 8000;

/** Keeps the wall in step with the server, quickly while somebody is being dressed and slowly otherwise. */
export function useWall(code: string, token: string | null | undefined) {
  const [seen, setSeen] = useState<{ wall: Wall; by: string | null } | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const latest = useRef<Wall | null>(null);
  const current = useRef(token);
  current.current = token;
  const opened = useRef(false);

  const refresh = useCallback(async () => {
    if (token === undefined) return;
    try {
      const next = await getWall(code, token, !token && !opened.current);
      // Asked before somebody got on the wall, answered after.
      if (current.current !== token) return;
      opened.current = true;
      latest.current = next;
      setSeen({ wall: next, by: token });
      setError(null);
      const me = next.people.find((p) => p.id === next.me);
      // `name` stays empty until the wall has one: every language says "the crew of" in its own way.
      if (me) describePlace('wall', code, { name: next.name ?? '', face: me.file, me: { name: me.name, face: null }, isHost: next.isHost });
    } catch (e) {
      if (current.current === token) setError(e as Error);
    }
  }, [code, token]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let stopped = false;
    const loop = async () => {
      if (!document.hidden) await refresh();
      const isBusy = !latest.current || latest.current.people.some((p) => p.status === 'drawing');
      if (!stopped) timer = setTimeout(loop, isBusy ? FAST_MS : SLOW_MS);
    };
    const wake = () => {
      if (document.hidden) return;
      clearTimeout(timer);
      loop();
    };
    loop();
    document.addEventListener('visibilitychange', wake);
    return () => {
      stopped = true;
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', wake);
    };
  }, [refresh]);

  return { wall: seen?.wall ?? null, seenBy: seen?.by, error, refresh };
}
