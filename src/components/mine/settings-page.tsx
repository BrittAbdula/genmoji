"use client";

import { useEffect, useId, useState, type ReactNode } from 'react';
import { ArrowLeft, Camera, ChevronRight, LoaderCircle } from 'lucide-react';
import { useLocale } from 'next-intl';
import { deleteRoom, drawNewFace, forgetRoom, getNewFace, getBoard, imageUrl, shrinkPhoto } from '@/components/duo/api';
import { errorText, getCopy } from '@/components/duo/copy';
import { keepSelfie } from '@/components/duo/selfie';
import { getPlacesCopy } from '@/components/places/copy';
import { describeBoards, isGone } from '@/components/places/describe';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { deleteWall, forgetWall, getWall, takeOff } from '@/components/wall/api';
import { Link } from '@/i18n/routing';
import { BACKGROUNDS, tintColor, TINTS, useBackground, useTint } from '@/lib/background';
import { describePlace, listPlaces, pathOf, type Place } from '@/lib/places';
import { cn } from '@/lib/utils';
import { getMineCopy } from './copy';
import { NewFace } from './new-face';

const row = 'flex min-h-14 w-full items-center gap-3 rounded-2xl text-left text-lg font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring';
const wheel = `conic-gradient(${TINTS.map((tint, i) => `hsl(var(--tint-${tint})) ${i ? '0' : '0deg'} ${(i + 1) * 60}deg`).join(', ')})`;

/** Deletes what can be deleted and says whether anything is left. */
async function deleteEverything(): Promise<boolean> {
  const results = await Promise.all([
    ...listPlaces('board').map(({ code, token }) => deleteRoom(code, token).catch((e) => { if (!isGone(e)) throw e; }).then(() => forgetRoom(code))),
    ...listPlaces('wall').map(async ({ code, token }) => {
      try {
        const wall = await getWall(code, token);
        if (wall.isHost) await deleteWall(code, token);
        else if (wall.me) await takeOff(code, token, wall.me);
      } catch (e) {
        if (!isGone(e)) throw e;
      }
      forgetWall(code);
    }),
  ].map((work) => work.then(() => true, () => false)));
  return results.every(Boolean);
}

export function SettingsPage() {
  const locale = useLocale();
  const copy = getMineCopy(locale);
  const duo = getCopy(locale);
  const id = useId();
  const { background, choose } = useBackground();
  const [boards, setBoards] = useState<Place[] | null>(null);
  const [current, setCurrent] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [isChoosing, setIsChoosing] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isAsking, setIsAsking] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [onWall, setOnWall] = useState<Place | null>(null);
  const [hasAnything, setHasAnything] = useState(false);
  useTint(isChoosing ? 'rose' : 'sky');

  const board = boards?.find((b) => b.code === current) ?? boards?.find((b) => b.me?.face) ?? boards?.[0];

  const reload = async () => {
    await describeBoards();
    setBoards(listPlaces('board').filter((b) => b.me));
    setOnWall(listPlaces('wall').find((w) => w.face) ?? null);
    setHasAnything(listPlaces().length > 0);
  };
  useEffect(() => { void reload(); }, []);

  // A new face that was drawn earlier and never chosen.
  useEffect(() => {
    if (!board) return;
    let live = true;
    getNewFace(board.code, board.token).then((picture) => { if (live && picture) setIsChoosing(true); }).catch(() => {});
    return () => { live = false; };
  }, [board?.code, board?.token]);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 6000);
    return () => clearTimeout(timer);
  }, [notice]);

  const retake = async (file?: File) => {
    if (!file || !board) return;
    setIsSending(true);
    try {
      const photo = await shrinkPhoto(file).catch(() => { throw new Error('bad_photo'); });
      await drawNewFace(board.code, board.token, photo);
      keepSelfie(board.code, photo);
      setAttempt((n) => n + 1);
      setIsChoosing(true);
      window.scrollTo(0, 0);
    } catch (e) {
      setNotice(errorText(duo, e));
    } finally {
      setIsSending(false);
    }
  };

  const photoId = `${id}-photo`;
  const face = board?.me?.face;
  // Somebody who has only been on a wall: their costume is the only face there is.
  const wall = face ? null : onWall;

  return (
    <main className="tinted min-h-[calc(100dvh-3.75rem)] text-ink transition-colors duration-500">
      <input
        id={photoId}
        type="file"
        accept="image/*"
        className="peer sr-only"
        disabled={isSending}
        aria-label={copy.retake}
        onChange={(e) => {
          void retake(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
      {isChoosing && board && face ? (
        <NewFace
          copy={copy}
          code={board.code}
          token={board.token}
          face={face}
          attempt={attempt}
          photoId={photoId}
          onBack={() => setIsChoosing(false)}
          onChosen={async (takesNew) => {
            if (takesNew) {
              const next = await getBoard(board.code, board.token).catch(() => null);
              const me = next?.members.find((m) => m.role === next.me);
              if (me?.avatar.file) describePlace('board', board.code, { me: { name: me.name, face: me.avatar.file } });
            }
            setIsChoosing(false);
            await reload();
          }}
        />
      ) : (
        <div className="mx-auto max-w-xl">
          <div className="px-4 pb-6 pt-1">
            <Link href="/pictures" aria-label={copy.back} className="grid size-12 place-items-center rounded-full bg-background/60 outline-none hover:bg-background/80 focus-visible:ring-2 focus-visible:ring-ring"><ArrowLeft className="size-5" aria-hidden /></Link>
            <div className="mt-4 flex items-center gap-4 px-2">
              <span className="block size-[6.5rem] shrink-0 overflow-hidden rounded-full bg-background/60">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {face && <img src={imageUrl(face)} alt="" className="size-full object-cover" />}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {wall?.face && <img src={imageUrl(wall.face.replace('.png', '.webp'))} alt="" className="size-full object-cover object-[50%_10%]" />}
              </span>
              <div className="min-w-0">
                <h1 className="truncate font-display text-[2.2rem] font-semibold leading-tight">{board?.me?.name ?? wall?.me?.name ?? (boards ? copy.noFace : '\u00a0')}</h1>
                {board && face ? (
                  <label htmlFor={photoId} className={cn('mt-1.5 inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-ink pl-4 pr-5 text-lg font-bold text-paper', isSending && 'pointer-events-none opacity-60')}>
                    {isSending ? <LoaderCircle className="size-5 animate-spin" aria-hidden /> : <Camera className="size-5" aria-hidden />}{isSending ? copy.sending : copy.retake}
                  </label>
                ) : wall ? (
                  <Link href={pathOf(wall)} className="mt-1.5 inline-flex h-12 items-center rounded-full bg-ink px-5 text-lg font-bold text-paper outline-none focus-visible:ring-[3px] focus-visible:ring-ring">{getPlacesCopy(locale).seeWall}</Link>
                ) : boards && !board && <p className="text-pretty leading-snug">{copy.noFaceNote}</p>}
              </div>
            </div>
            {boards && boards.length > 1 && (
              // Every board has its own face: a friend sees the one made for them.
              <div role="group" aria-label={copy.faceOnBoard} className="mt-4 flex items-center gap-2 overflow-x-auto px-2 [scrollbar-width:none]">
                <span className="shrink-0 text-sm font-semibold">{copy.faceOnBoard}</span>
                {boards.map((b) => (
                  <button key={b.code} type="button" aria-pressed={b === board} onClick={() => setCurrent(b.code)} className={cn('h-10 shrink-0 rounded-full px-4 font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring', b === board ? 'bg-ink text-paper' : 'bg-background/60')}>{b.name || getPlacesCopy(locale).justYou}</button>
                ))}
              </div>
            )}
          </div>

          <div className="min-h-[60vh] rounded-t-[2.5rem] bg-background px-6 pb-16 pt-5 text-foreground sm:mb-12 sm:min-h-0 sm:rounded-[2.5rem] sm:pb-8">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-display text-2xl font-semibold">{copy.background}</h2>
              <span aria-live="polite" className="text-foreground/75">{copy.backgrounds[background]}</span>
            </div>
            <div role="group" aria-label={copy.background} className="mt-3.5 grid grid-cols-4 justify-items-center gap-x-2.5 gap-y-3 min-[480px]:grid-cols-8">
              {BACKGROUNDS.map((it) => (
                <button
                  key={it}
                  type="button"
                  aria-label={copy.backgrounds[it]}
                  aria-pressed={it === background}
                  onClick={() => choose(it)}
                  style={{ background: it === 'auto' ? wheel : tintColor(it) }}
                  className={cn('grid size-16 place-items-center rounded-full font-display font-semibold text-ink outline-none ring-offset-4 ring-offset-background transition-shadow focus-visible:ring-[3px] focus-visible:ring-ring min-[480px]:size-[3.4rem]', it === background ? 'ring-[3px] ring-ink' : 'ring-1 ring-ink/15 ring-offset-0')}
                >
                  {it === 'auto' && copy.auto}
                </button>
              ))}
            </div>
            <p className="mb-5 mt-4 text-[15px] text-foreground/75">{copy.onlyYouSee}</p>

            <Rows>
              <Link href="/app" className={cn(row, 'py-2')}>
                <span className="flex-1">{copy.app}<span className="block text-[15px] font-normal leading-snug text-foreground/75">{copy.appNote}</span></span>
                <ChevronRight className="size-5 shrink-0" aria-hidden />
              </Link>
              <details className="group">
                <summary className={cn(row, 'cursor-pointer list-none [&::-webkit-details-marker]:hidden')}>
                  <span className="flex-1">{copy.myFace}</span><ChevronRight className="size-5 shrink-0 transition-transform group-open:rotate-90 motion-reduce:transition-none" aria-hidden />
                </summary>
                <div className="flex flex-col gap-2.5 pb-4 text-pretty leading-relaxed">
                  {copy.myFaceBody.map((line) => <p key={line}>{line}</p>)}
                  <Link href="/privacy-policy" className="w-fit font-semibold underline underline-offset-4">{copy.privacyPolicy}</Link>
                </div>
              </details>
              {hasAnything && <button type="button" onClick={() => setIsAsking(true)} className={cn(row, 'text-[#B3261E] dark:text-[#FF9A8F]')}>{copy.deleteAll}</button>}
            </Rows>
          </div>
        </div>
      )}

      <Dialog open={isAsking} onOpenChange={(isOpen) => !isDeleting && setIsAsking(isOpen)}>
        <DialogContent className="max-w-[calc(100vw-1.5rem)] gap-0 rounded-[2.5rem] border-0 p-6 text-center sm:max-w-sm sm:rounded-[2.5rem] [&>button]:hidden">
          <DialogTitle className="font-display text-[1.9rem] font-semibold leading-tight tracking-normal">{copy.deleteAllTitle}</DialogTitle>
          <DialogDescription className="mb-5 mt-2 text-pretty text-base text-foreground/80">{copy.deleteAllBody}</DialogDescription>
          <div>
          <Button
            variant="ink"
            disabled={isDeleting}
            className="h-[3.75rem] w-full text-xl"
            onClick={async () => {
              setIsDeleting(true);
              const isDone = await deleteEverything();
              await reload();
              setIsDeleting(false);
              setIsAsking(false);
              setNotice(isDone ? copy.deletedAll : copy.deletedSome);
            }}
          >
            {isDeleting && <LoaderCircle className="!size-5 animate-spin" aria-hidden />}{isDeleting ? copy.deleting : copy.deleteAllConfirm}
          </Button>
          <Button variant="ghost" disabled={isDeleting} onClick={() => setIsAsking(false)} className="mt-1.5 h-12 w-full rounded-full text-base font-semibold">{copy.cancel}</Button>
          </div>
        </DialogContent>
      </Dialog>
      {notice && <p role="alert" className="fixed inset-x-4 bottom-6 z-[60] mx-auto w-fit max-w-sm rounded-full bg-foreground px-5 py-3 text-center text-sm font-medium text-background shadow-lg">{notice}</p>}
    </main>
  );
}

const Rows = ({ children }: { children: ReactNode }) => <div className="flex flex-col gap-1 border-t-2 border-brand-soft pt-3">{children}</div>;
