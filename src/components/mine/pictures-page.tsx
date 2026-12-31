"use client";

import { useMemo, useState } from 'react';
import { ArrowLeft, Check, LoaderCircle, Settings, Trash2 } from 'lucide-react';
import { useLocale } from 'next-intl';
import { chatUrl, deletePictures, displayUrl, getToken, imageUrl, isMoving, track } from '@/components/duo/api';
import { MovingPicture } from '@/components/duo/moving-picture';
import { getHomeCopy } from '@/components/home/copy';
import { EMOJIS } from '@/components/home/emojis';
import { PictureDialog } from '@/components/send/picture-dialog';
import { usePictures } from '@/components/send/use-pictures';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { figureUrl } from '@/components/wall/api';
import { getWallCopy } from '@/components/wall/copy';
import { Crowd } from '@/components/wall/crowd';
import { Link, useRouter } from '@/i18n/routing';
import { useTint } from '@/lib/background';
import { listPlaces, pathOf } from '@/lib/places';
import { canShareFiles, saveFiles, shareFiles, type SendPicture } from '@/lib/sharing';
import { cn } from '@/lib/utils';
import { getMineCopy } from './copy';
import { useMade, type Made } from './use-made';

type Filter = 'all' | 'solo' | 'walls' | `friend:${string}`;

const forChat = (p: Made): SendPicture => ({ src: chatUrl(p.file), name: p.look?.key ?? p.emoji ?? 'picture' });
const round = 'grid size-12 place-items-center rounded-full bg-brand-soft outline-none transition-colors hover:bg-brand-sky focus-visible:ring-2 focus-visible:ring-ring';

/** Everything this device has made, by month. */
export function PicturesPage() {
  const locale = useLocale();
  const copy = getMineCopy(locale);
  const wallCopy = getWallCopy(locale);
  const names: Record<string, string> = getHomeCopy(locale).names;
  const router = useRouter();
  const { made, failed, load } = useMade();
  useTint('sky');
  const [filter, setFilter] = useState<Filter>('all');
  const [isSelecting, setIsSelecting] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const [doomed, setDoomed] = useState<string[]>([]);
  const [isBusy, setIsBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const pictures = made?.pictures ?? [];
  const chosen = pictures.filter((p) => picked.includes(p.id));
  // Loaded while they are being picked, so the share sheet can open straight after the tap.
  const { files, done } = usePictures(chosen.map(forChat), chosen.length > 0);
  const isReady = files.length === chosen.length && done === chosen.length;
  const [canSend] = useState(() => typeof navigator !== 'undefined' && canShareFiles([new File([' '], 'a.png', { type: 'image/png' })]));

  const friends = [...new Set(pictures.filter((p) => p.who === 'duo' && p.friend).map((p) => p.friend!))];
  const hasSolo = pictures.some((p) => p.who !== 'duo');
  const hasWalls = !!made?.walls.length;
  const filters: { key: Filter; name: string }[] = [
    { key: 'all' as const, name: copy.all },
    ...friends.map((name) => ({ key: `friend:${name}` as const, name })),
    ...(hasSolo ? [{ key: 'solo' as const, name: copy.solo }] : []),
    ...(hasWalls ? [{ key: 'walls' as const, name: copy.walls }] : []),
  ];

  const months = useMemo(() => {
    const isShown = (p: Made) => filter === 'all' || (filter === 'solo' ? p.who !== 'duo' : filter === `friend:${p.friend}` && p.who === 'duo');
    const items = [
      ...(filter === 'all' || filter === 'walls' ? (made?.walls ?? []).map((wall) => ({ at: wall.at, wall, picture: null })) : []),
      ...(made?.pictures ?? []).filter(isShown).map((picture) => ({ at: picture.at, wall: null, picture })),
    ].sort((a, b) => b.at - a.at);
    const groups = new Map<string, typeof items>();
    const thisYear = new Date().getFullYear();
    for (const item of items) {
      const date = new Date(item.at);
      const name = new Intl.DateTimeFormat(locale, { month: 'long', ...(date.getFullYear() !== thisYear && { year: 'numeric' }) }).format(date);
      groups.set(name, [...(groups.get(name) ?? []), item]);
    }
    return [...groups];
  }, [made, filter, locale]);

  const nameOf = (p: Made) => (p.look ? (locale === 'en' ? p.look.name : names[p.look.key] ?? p.look.name) : names[p.emoji ?? ''] ?? '');
  const tintOf = (p: Made) => p.look?.tint ?? EMOJIS.find((e) => e.key === p.emoji)?.tint ?? 'sky';
  const captionOf = (p: Made) => {
    const date = new Intl.DateTimeFormat(locale, { month: 'long', day: 'numeric' }).format(p.at);
    return p.who === 'duo' ? copy.withFriend(p.friend ?? '', date) : p.who === p.me ? copy.onlyYou(date) : copy.only(p.friend ?? '', date);
  };
  const report = (list: Made[], use: 'sent' | 'saved') => list.forEach((p) => {
    const token = getToken(p.board);
    if (token) track(p.board, token, use);
  });

  const stopSelecting = () => {
    setIsSelecting(false);
    setPicked([]);
  };
  const remove = async () => {
    setIsBusy(true);
    try {
      const boards = new Map<string, string[]>();
      for (const p of pictures.filter((it) => doomed.includes(it.id))) boards.set(p.board, [...(boards.get(p.board) ?? []), p.id]);
      for (const [board, ids] of boards) await deletePictures(board, getToken(board)!, ids);
      setDoomed([]);
      setOpen(null);
      stopSelecting();
    } catch {
      setDoomed([]);
      setNotice(copy.deleteFailed);
      setTimeout(() => setNotice(null), 5000);
    }
    await load();
    setIsBusy(false);
  };

  const opened = pictures.find((p) => p.id === open);
  const leaving = pictures.filter((p) => doomed.includes(p.id));
  const shared = leaving.filter((p) => p.who === 'duo');
  const back = () => {
    const [last] = listPlaces();
    router.push(last ? pathOf(last) : '/');
  };

  return (
    <main className="mx-auto min-h-[calc(100dvh-3.75rem)] max-w-[62rem] px-4 pb-32 pt-1">
      <div className="flex items-center justify-between">
        <button type="button" onClick={back} aria-label={copy.back} className={round}><ArrowLeft className="size-5" aria-hidden /></button>
        <Link href="/settings" aria-label={copy.settings} title={copy.settings} className={round}><Settings className="size-5" aria-hidden /></Link>
      </div>
      <h1 className="mt-3 text-center font-display text-[2.35rem] font-semibold leading-tight md:text-5xl">{copy.picturesTitle}</h1>

      {!made && !failed && <LoaderCircle className="mx-auto mt-24 size-8 animate-spin" aria-hidden />}
      {failed && (
        <div className="mt-24 flex flex-col items-center gap-4 text-center">
          <p role="alert" className="text-lg">{copy.loadFailed}</p>
          <Button variant="ink" className="h-12 px-7 text-base" onClick={load}>{copy.retry}</Button>
        </div>
      )}
      {made && !failed && !months.length && (
        <div className="mt-24 flex flex-col items-center gap-5 text-center">
          <p className="text-lg">{copy.empty}</p>
          <Button asChild variant="ink" className="h-[3.75rem] px-9 text-xl"><Link href="/">{copy.makeOne}</Link></Button>
        </div>
      )}

      {filters.length > 2 && (
        <div role="group" aria-label={copy.show} className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:justify-center">
          {filters.map(({ key, name }) => (
            <button
              key={key}
              type="button"
              aria-pressed={key === filter}
              onClick={() => setFilter(key)}
              className={cn('h-11 shrink-0 rounded-full px-5 font-semibold outline-none transition-colors first:ml-auto last:mr-auto focus-visible:ring-2 focus-visible:ring-ring', key === filter ? 'bg-ink text-paper' : 'bg-brand-soft hover:bg-brand-sky')}
            >
              {name}
            </button>
          ))}
        </div>
      )}

      {months.map(([month, items], i) => (
        <section key={month} className="mt-4">
          <div className="flex min-h-12 items-center justify-between px-1">
            <h2 className="font-display text-[1.4rem] font-semibold first-letter:uppercase">{month}</h2>
            {i === 0 && items.some((it) => it.picture) && (
              <button type="button" onClick={() => (isSelecting ? stopSelecting() : setIsSelecting(true))} className="min-h-11 rounded-full px-3 font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {isSelecting ? copy.done : copy.select}
              </button>
            )}
          </div>
          <div className="grid grid-flow-dense grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
            {items.map(({ at, wall, picture }) => {
              const day = <span aria-hidden className="absolute left-3 top-2 z-[1] font-display text-[15px] font-semibold leading-tight">{new Date(at).getDate()}</span>;
              const tile = 'relative block aspect-square overflow-hidden rounded-[1.6rem] text-ink outline-none transition-transform focus-visible:ring-[3px] focus-visible:ring-ring active:scale-[0.97]';
              if (wall) {
                const name = wallCopy.crewOf(wall.host);
                const crew = Math.max(...wall.people.map((p) => p.crew));
                return (
                  <Link
                    key={wall.code}
                    href={`/wall/${wall.code}`}
                    aria-label={copy.wallCount(wall.name ?? name, wall.count)}
                    style={{ backgroundColor: 'hsl(var(--tint-lilac))' }}
                    className={cn(tile, 'col-span-2 row-span-2', isSelecting && 'pointer-events-none opacity-40')}
                  >
                    {day}
                    <span aria-hidden inert className="pointer-events-none mx-auto block w-[82%] pt-[4%]">
                      <Crowd
                        crew={crew}
                        figures={wall.people.filter((p) => p.crew === crew && p.file && !p.hidden).map((p) => ({ costume: p.costume, src: figureUrl(p.file!), label: '' }))}
                        freeLabel={() => ''}
                      />
                    </span>
                    <span className="absolute inset-x-3.5 bottom-2.5 truncate font-bold leading-snug">{copy.wallCount(wall.name ?? name, wall.count)}</span>
                  </Link>
                );
              }
              const isPicked = picked.includes(picture.id);
              return (
                <button
                  key={picture.id}
                  type="button"
                  aria-label={`${nameOf(picture)}. ${captionOf(picture)}`}
                  aria-pressed={isSelecting ? isPicked : undefined}
                  onClick={() => (isSelecting ? setPicked(isPicked ? picked.filter((id) => id !== picture.id) : [...picked, picture.id]) : setOpen(picture.id))}
                  style={{ backgroundColor: `hsl(var(--tint-${tintOf(picture)}))` }}
                  className={cn(tile, isPicked && 'ring-4 ring-inset ring-ink')}
                >
                  {day}
                  <MovingPicture lazy src={displayUrl(picture.file)} alt="" className="size-full object-contain p-[5%]" />
                  {isSelecting && (
                    <span aria-hidden className={cn('absolute right-2 top-2 grid size-[1.65rem] place-items-center rounded-full ring-2 ring-background', isPicked ? 'bg-ink text-paper' : 'bg-background/60')}>
                      {isPicked && <Check className="size-4" strokeWidth={3} />}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      ))}

      {isSelecting && picked.length > 0 && (
        <div className="fixed inset-x-4 bottom-6 z-40 mx-auto flex max-w-md items-center justify-between rounded-full bg-coal py-2 pl-6 pr-2.5 text-white shadow-xl dark:bg-white dark:text-coal">
          <span role="status" className="font-bold">{isReady ? copy.picked(picked.length) : copy.preparing}</span>
          <span className="flex">
            {canSend && <BarButton disabled={!isReady} onClick={async () => { if (await shareFiles(files)) report(chosen, 'sent'); }}>{copy.send}</BarButton>}
            <BarButton disabled={!isReady} onClick={async () => { await saveFiles(files); report(chosen, 'saved'); }}>{copy.save}</BarButton>
            <BarButton onClick={() => setDoomed(picked)}>{copy.remove}</BarButton>
          </span>
        </div>
      )}

      {opened && !doomed.length && (
        <PictureDialog
          key={opened.file}
          title={nameOf(opened)}
          caption={captionOf(opened)}
          picture={forChat(opened)}
          original={isMoving(opened.file) ? undefined : { src: imageUrl(opened.file), name: opened.look?.key ?? opened.emoji ?? 'picture' }}
          friend={opened.friend ?? undefined}
          onUse={(use) => {
            const token = getToken(opened.board);
            if (token) track(opened.board, token, use);
          }}
          onClose={() => setOpen(null)}
        >
          <Button variant="ghost" size="sm" className="rounded-full" onClick={() => setDoomed([opened.id])}><Trash2 aria-hidden />{copy.remove}</Button>
        </PictureDialog>
      )}

      <Dialog open={leaving.length > 0} onOpenChange={(isOpen) => !isOpen && !isBusy && setDoomed([])}>
        <DialogContent className="max-w-[calc(100vw-1.5rem)] gap-0 rounded-[2.5rem] border-0 p-6 text-center sm:max-w-sm sm:rounded-[2.5rem] [&>button]:hidden">
          <div className="mb-5 flex justify-center gap-2.5" aria-hidden>
            {leaving.slice(0, 3).map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.id} src={displayUrl(p.file)} alt="" style={{ backgroundColor: `hsl(var(--tint-${tintOf(p)}))` }} className="size-[5.25rem] rounded-3xl object-contain p-1" />
            ))}
          </div>
          <DialogTitle className="font-display text-[1.9rem] font-semibold leading-tight tracking-normal">{copy.deleteTitle(leaving.length)}</DialogTitle>
          <DialogDescription className="mb-5 mt-2 text-pretty text-base text-foreground/80">
            {shared.length ? copy.deleteShared([...new Set(shared.map((p) => p.friend))].join(', '), shared.length, leaving.length) : copy.deleteAlone}
          </DialogDescription>
          <div>
          <Button variant="ink" disabled={isBusy} onClick={remove} className="h-[3.75rem] w-full text-xl">
            {isBusy && <LoaderCircle className="!size-5 animate-spin" aria-hidden />}{shared.length ? copy.deleteBoth : copy.deleteOne}
          </Button>
          <Button variant="ghost" disabled={isBusy} onClick={() => setDoomed([])} className="mt-1.5 h-12 w-full rounded-full text-base font-semibold">{copy.cancel}</Button>
          </div>
        </DialogContent>
      </Dialog>

      {notice && <p role="alert" className="fixed inset-x-4 bottom-6 z-[60] mx-auto w-fit max-w-sm rounded-full bg-foreground px-5 py-3 text-center text-sm font-medium text-background shadow-lg">{notice}</p>}
    </main>
  );
}

function BarButton({ children, disabled, onClick }: { children: string; disabled?: boolean; onClick: () => void }) {
  return (
    <button type="button" disabled={disabled} onClick={onClick} className="h-12 rounded-full px-3 font-semibold outline-none focus-visible:ring-2 focus-visible:ring-current disabled:opacity-50">{children}</button>
  );
}
