import { useCallback, useEffect, useRef, useState } from 'react';
import { cook as cookRequest, getBoard, type Board, type Who } from './api';

const FAST_MS = 2000;
const SLOW_MS = 8000;

const isBusy = (board: Board | null) =>
  !board || board.today?.picture.status === 'drawing' || board.images.some((i) => i.status === 'drawing') || board.members.some((m) => m.avatar.status === 'drawing');

/** Keeps the board in step with the server, quickly while something is being drawn and slowly otherwise. */
export function useBoard(code: string, token: string) {
  const [board, setBoard] = useState<Board | null>(null);
  const [error, setError] = useState<unknown>(null);
  const boardRef = useRef<Board | null>(null);
  // Bumped by local changes, so a slower response from before the change is thrown away.
  const version = useRef(0);

  const refresh = useCallback(async () => {
    const started = version.current;
    try {
      const next = await getBoard(code, token);
      if (started !== version.current) return;
      boardRef.current = next;
      setBoard(next);
      setError(null);
    } catch (e) {
      setError(e);
    }
  }, [code, token]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let stopped = false;
    const loop = async () => {
      if (!document.hidden) await refresh();
      if (!stopped) timer = setTimeout(loop, isBusy(boardRef.current) ? FAST_MS : SLOW_MS);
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

  const cook = useCallback(async (who: Who, emoji: string, again = false) => {
    const current = boardRef.current;
    if (!current) return 0;
    version.current++;
    const old = current.images.find((i) => i.who === who && i.emoji === emoji);
    const next: Board = {
      ...current,
      images: [
        ...current.images.filter((i) => i !== old),
        { who, emoji, status: 'drawing', file: old?.file ?? null, preview: null },
      ],
    };
    boardRef.current = next;
    setBoard(next);
    try {
      return await cookRequest(code, token, who, emoji, again);
    } finally {
      version.current++;
      await refresh();
    }
  }, [code, token, refresh]);

  return { board, error, cook, refresh };
}
