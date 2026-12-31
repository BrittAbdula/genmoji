"use client";

import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { MotionConfig, motion } from 'framer-motion';
import { Link2, LoaderCircle, Lock, Plus, RotateCcw, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { usePlan } from '@/hooks/use-plan';
import { getPlacesCopy } from '@/components/places/copy';
import { PlaceBar } from '@/components/places/place-bar';
import { Link, useRouter } from '@/i18n/routing';
import { useTint } from '@/lib/background';
import { describePlace, savePlace } from '@/lib/places';
import { copyText } from '@/lib/sharing';
import { cn } from '@/lib/utils';
import { APP_STORE_URL } from '@/lib/app';
import { appUrl, deleteRoom, displayUrl, isMoving, openWall, pictureSrc, replaceAvatar, sayIn, shrinkPhoto, track, type Picture, type Role, type Who } from './api';
import { errorText, type DuoCopy } from './copy';
import { EmojiDialog } from './emoji-dialog';
import { MovingPicture } from './moving-picture';
import { Scene } from '@/components/home/scene';
import { keepSelfie, selfieOf } from './selfie';
import { useBoard } from './use-board';
import { TodayStage } from './today-stage';
import { useLoaded } from './use-loaded';
import { WaitingStage } from './waiting-stage';

interface DuoBoardProps {
  code: string;
  token: string;
  copy: DuoCopy;
  onLeave: (reason?: string) => void;
}

interface Wish { who: Who; emoji: string }

/** The emoji picked on the homepage travels in the address. It is used once. */
function wishFromAddress(): Wish[] {
  const emoji = new URLSearchParams(window.location.search).get('emoji');
  return emoji ? [{ who: 'host', emoji }] : [];
}

/** `?app=1` is where the iPhone app sends people who joined in the browser before they had it. */
const cameFromApp = () => new URLSearchParams(window.location.search).has('app');
const isIPhone = () => /iPhone|iPod/.test(navigator.userAgent);

const rolesOf = (who: Who): Role[] => (who === 'duo' ? ['host', 'guest'] : [who]);

export function DuoBoard({ code, token, copy, onLeave }: DuoBoardProps) {
  const { board, error, cook, refresh } = useBoard(code, token);
  const router = useRouter();
  const places = getPlacesCopy(useLocale());
  const [tab, setTab] = useState<Who | null>(null);
  const [open, setOpen] = useState<{ who: Who; emoji: string } | null>(null);
  const [notice, setNotice] = useState<{ text: string; pro?: boolean } | null>(() => (window.location.hash === '#no-app' ? { text: copy.noApp } : null));
  const [offersApp] = useState(() => isIPhone() && (cameFromApp() || !!APP_STORE_URL));
  const [hasApp] = useState(cameFromApp);
  // Tapped while the avatar is still being drawn. They start by themselves.
  const [wishes, setWishes] = useState<Wish[]>(wishFromAddress);
  const { isPro, left: credits, refresh: refreshPlan } = usePlan();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const photoInput = useRef<HTMLInputElement>(null);
  const [sendingPhoto, setSendingPhoto] = useState(false);

  // Arriving from a form further down the page, so start at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.location.search || window.location.hash) window.history.replaceState(null, '', window.location.pathname);
  }, []);

  const errorCode = (error as Error | null)?.message;
  useEffect(() => {
    if (errorCode === 'not_a_member') onLeave();
    if (errorCode === 'room_not_found') onLeave(copy.errors.room_not_found);
  }, [errorCode, onLeave, copy]);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), notice.pro ? 12_000 : 6000);
    return () => clearTimeout(timer);
  }, [notice]);

  const attempt = async (action: () => Promise<unknown>) => {
    setNotice(null);
    try {
      await action();
    } catch (e) {
      const reason = (e as Error)?.message;
      setNotice({ text: errorText(copy, e), pro: ['room_limit', 'pair_only', 'daily_limit'].includes(reason) });
    }
  };

  const draw = (wish: Wish, again = false) =>
    attempt(async () => {
      if (await cook(wish.who, wish.emoji, again)) refreshPlan();
    });

  useEffect(() => {
    if (!board || !wishes.length) return;
    const isReady = (role: Role) => !!pictureSrc(board.members.find((m) => m.role === role)?.avatar);
    const due = wishes.filter((wish) => rolesOf(wish.who).every(isReady));
    if (!due.length) return;
    setWishes(wishes.filter((wish) => !due.includes(wish)));
    for (const wish of due) {
      const known = board.emojis.some((e) => e.key === wish.emoji);
      const drawn = board.images.some((i) => i.who === wish.who && i.emoji === wish.emoji);
      if (known && !drawn) draw(wish);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [board, wishes]);

  const [hostNow, guestNow] = (['host', 'guest'] as const).map((role) => board?.members.find((m) => m.role === role));
  const [meNow, friendNow] = board?.me === 'host' ? [hostNow, guestNow] : [guestNow, hostNow];
  // For the menu on top, the page with all pictures and the settings.
  useEffect(() => {
    if (!meNow) return;
    describePlace('board', code, { name: friendNow?.name ?? '', face: friendNow?.avatar.file ?? null, me: { name: meNow.name, face: meNow.avatar.file } });
  }, [code, meNow?.name, meNow?.avatar.file, friendNow?.name, friendNow?.avatar.file]);
  useTint(board?.today?.look.tint ?? 'sky');

  if (!board) {
    return (
      <main className="grid min-h-[70vh] place-items-center px-4 text-center text-muted-foreground" aria-busy={!error}>
        {error ? errorText(copy, error) : selfieOf(code) && <WaitingStage people={[{ role: 'me', photo: selfieOf(code) }]} coming={[]} onOpen={() => {}} />}
      </main>
    );
  }

  const host = board.members.find((m) => m.role === 'host');
  const guest = board.members.find((m) => m.role === 'guest');
  const me = board.me === 'host' ? host : guest;
  const friend = board.me === 'host' ? guest : host;
  const { today } = board;
  // A guest lands on the emoji they were promised; a host starts with their own.
  const who: Who = tab ?? (board.me === 'guest' ? 'duo' : 'host');
  const person = who === 'host' ? host : who === 'guest' ? guest : null;
  const locked = who !== 'host' && !guest;
  const needed = who === 'duo' ? [host, guest] : [person];
  const ready = needed.every((m) => pictureSrc(m?.avatar));
  const stuck = needed.some((m) => m && m.avatar.status === 'failed' && !m.avatar.file);
  const left = who === 'duo' ? board.left : board.leftSolo;
  const free = left > 0;
  const kept = board.left > left;
  const pictures = board.images.filter((i) => i.who === who);
  const drawing = pictures.filter((i) => i.status === 'drawing').length;
  const charOf = (key: string) => board.emojis.find((e) => e.key === key)?.char ?? '';
  const coming = [
    ...pictures.filter((i) => i.status === 'drawing').map((i) => i.emoji),
    ...wishes.filter((w) => w.who === who).map((w) => w.emoji),
  ].map(charOf).filter(Boolean);
  const finished = pictures.filter((i) => i.file && i.status === 'done').at(-1);
  const faces = needed.flatMap((m) => m?.avatar ?? []);

  const link = () => window.location.origin + window.location.pathname;

  const copyLink = async () => {
    try {
      await copyText(link());
      track(code, token, 'invite_shared');
      setNotice({ text: copy.linkCopied });
    } catch {
      setNotice({ text: copy.copyFailed });
    }
  };

  const invite = async () => {
    if (!navigator.share) return copyLink();
    try {
      await navigator.share({ text: copy.shareText(me?.name ?? ''), url: link() });
      track(code, token, 'invite_shared');
    } catch (e) {
      if ((e as Error).name !== 'AbortError') await copyLink();
    }
  };

  const status = (() => {
    const failed = needed.find((m) => m?.avatar.status === 'failed' && (!m.avatar.file || m.role === board.me));
    if (failed) return failed.role === board.me ? copy.avatarFailed : copy.friendAvatarFailed(failed.name);
    const waiting = needed.find((m) => m && !pictureSrc(m.avatar));
    if (waiting) return `${copy.drawingAvatar(waiting.name)}${copy.stop}${copy.queueHint}`;
    if (drawing) return copy.drawing(drawing);
    const replacing = needed.find((m) => m?.avatar.file && m.avatar.status === 'drawing');
    if (replacing) return copy.replacingAvatar(replacing.name);
    return person ? copy.tapHint(person.name) : copy.tapHintBoth;
  })();

  const inviteBlock = (
    <div className="my-6 text-center">
      {!ready && <p className="mb-3 font-medium">{copy.inviteWhileWaiting}</p>}
      <InviteButtons copy={copy} onInvite={invite} onCopy={copyLink} />
    </div>
  );

  const openPicture = open && board.images.find((i) => i.who === open.who && i.emoji === open.emoji);
  const myAvatarFailed = me?.avatar.status === 'failed';

  return (
    <MotionConfig reducedMotion="user">
      <main className="pb-12">
        <div className="tinted transition-colors duration-500">
        <PlaceBar kind="board" code={code} name={friend?.name ?? places.justYou} face={me?.avatar.file ? displayUrl(me.avatar.file) : null} />
        {board.me === 'host' && (board.asked || board.wall) && (
          <WallCard
            title={board.asked ? places.wantsIn : null}
            note={places.wantsInNote}
            label={board.asked ? places.openWall : places.seeWall}
            onGo={() => attempt(async () => {
              const wall = await openWall(code, token);
              if (wall.token) savePlace('wall', wall.code, wall.token);
              router.push(`/wall/${wall.code}`);
            })}
          />
        )}
        {offersApp && (
          <div className="px-4 pt-3 text-center">
            <Button asChild variant={hasApp ? 'ink' : 'ink-outline'} className="h-12 px-6 text-base">
              <a href={hasApp ? appUrl(code, token) : APP_STORE_URL!}>{hasApp ? copy.openApp : copy.getApp}</a>
            </Button>
          </div>
        )}
        {today && (
          <TodayStage
            code={code}
            me={board.me}
            today={today}
            copy={copy}
            onInvite={invite}
            onUse={(use) => track(code, token, use)}
            onIn={async () => {
              try {
                await sayIn(code, token);
                await refresh();
              } catch (e) {
                setNotice({ text: errorText(copy, e) });
                throw e;
              }
            }}
          />
        )}
        </div>
        <Tabs value={who} onValueChange={(v) => setTab(v as Who)}>
          <div className={cn('tinted px-3 pb-4 text-ink transition-colors duration-500', today ? 'pt-4' : 'pt-3 md:pt-5')}>
          <TabsList className="mx-auto grid h-auto w-full max-w-xl grid-cols-3 gap-1.5 bg-transparent p-0 text-ink">
            <PersonTab value="host" label={host?.name ?? ''} pictures={[host?.avatar]} />
            <PersonTab value="guest" label={guest?.name ?? copy.waitingFriend} pictures={[guest?.avatar]} empty={!guest} />
            <PersonTab value="duo" label={copy.both} pictures={[host?.avatar, guest?.avatar]} locked={!guest} />
          </TabsList>
          </div>

          <TabsContent value={who} className="mx-auto mt-4 max-w-xl px-3">
            {locked ? (
              <section className="flex flex-col items-center px-4 py-4 text-center">
                <figure className="mb-5">
                  <Scene name="cake" alt={copy.example} className="size-52" />
                  <figcaption className="text-xs text-muted-foreground">{copy.example}</figcaption>
                </figure>
                <h2 className="font-display text-2xl font-semibold">{copy.lockedTitle}</h2>
                <p className="mt-2 max-w-xs text-pretty text-muted-foreground">{copy.lockedBody}</p>
                <InviteButtons copy={copy} onInvite={invite} onCopy={copyLink} className="mt-6" />
              </section>
            ) : (
              <>
                {/* The daily look above already shows the two of them waiting. */}
                {!stuck && !(who === 'duo' && today) && (
                  <WaitingStage
                    key={who}
                    people={needed.map((m) => ({ role: m!.role, avatar: m!.avatar, photo: m!.role === board.me ? selfieOf(code) : null }))}
                    coming={coming}
                    latest={finished && { char: charOf(finished.emoji), file: finished.file! }}
                    onOpen={() => finished && setOpen({ who, emoji: finished.emoji })}
                  />
                )}
                <p className="mb-3 min-h-6 text-center text-sm text-muted-foreground" role="status">{status}</p>
                {!ready && friend && pictureSrc(friend.avatar) && (
                  <div className="mb-4 text-center">
                    <Button variant="ink" onClick={() => setTab(friend.role)}>{copy.playMeanwhile(friend.name)}</Button>
                  </div>
                )}
                {/* Waiting for the avatar is the best moment to invite: there is nothing else to do. */}
                {!ready && !guest && inviteBlock}
                <div className={cn('grid gap-2', who === 'duo' ? 'grid-cols-4 sm:grid-cols-5' : 'grid-cols-5 sm:grid-cols-6')}>
                  {board.emojis.map(({ key, char }) => {
                    const picture = board.images.find((i) => i.who === who && i.emoji === key);
                    const queued = wishes.some((w) => w.who === who && w.emoji === key);
                    const tap = () => {
                      if (picture?.file) return setOpen({ who, emoji: key });
                      if (ready) return void draw({ who, emoji: key });
                      setWishes((all) => (queued ? all.filter((w) => w.who !== who || w.emoji !== key) : [...all, { who, emoji: key }]));
                    };
                    return (
                      <EmojiCell
                        key={`${who}-${key}`}
                        char={char}
                        picture={picture}
                        faces={faces}
                        disabled={stuck}
                        retryLabel={copy.retry}
                        queuedLabel={queued ? copy.queued : undefined}
                        drawingLabel={who === 'duo' ? copy.drawingShort : undefined}
                        onClick={tap}
                      />
                    );
                  })}
                </div>
                {free && <p className="mt-3 text-center text-sm text-muted-foreground">{kept ? copy.leftAndOne(left) : copy.left(left)}</p>}
                {!free && isPro && <p className="mt-3 text-center text-sm text-muted-foreground">{copy.onCredits(credits)}</p>}
                {!free && !isPro && (
                  <section className="mt-5 rounded-[2rem] bg-brand-sun px-6 py-6 text-center text-coal">
                    <h2 className="font-display text-xl font-semibold">{kept ? copy.keptTitle : copy.usedUpTitle}</h2>
                    <p className="mx-auto mt-1 max-w-sm text-pretty">{!kept ? copy.usedUpBody : guest ? copy.keptBody : copy.keptBodyAlone}</p>
                    {kept ? (
                      <>
                        {guest && <Button className="mt-4 h-12 rounded-full bg-coal px-7 text-base text-white hover:bg-coal/85" onClick={() => { setTab('duo'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>{copy.keptButton}</Button>}
                        <Link href="/pricing" className="mt-3 inline-block rounded-sm px-2 py-1 text-sm underline underline-offset-4">{copy.goPro}</Link>
                      </>
                    ) : (
                      <Button asChild className="mt-4 h-12 rounded-full bg-coal px-7 text-base text-white hover:bg-coal/85"><Link href="/pricing">{copy.goPro}</Link></Button>
                    )}
                  </section>
                )}
                {ready && !guest && inviteBlock}
              </>
            )}
          </TabsContent>
        </Tabs>

        <p className="mt-10 text-center"><Link href="/app" className="rounded-full px-3 py-2 font-semibold underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring">{places.appLine}</Link></p>
        <footer className="mt-4 flex justify-center gap-2 text-muted-foreground">
          <input
            ref={photoInput}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = '';
              if (!file) return;
              setSendingPhoto(true);
              attempt(async () => {
                const photo = await shrinkPhoto(file).catch(() => { throw new Error('bad_photo'); });
                await replaceAvatar(code, token, photo);
                keepSelfie(code, photo);
                await refresh();
                setTab(board.me);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }).finally(() => setSendingPhoto(false));
            }}
          />
          <Button variant={myAvatarFailed ? 'ink' : 'ghost'} size="sm" disabled={sendingPhoto} onClick={() => photoInput.current?.click()}>
            {sendingPhoto && <LoaderCircle className="animate-spin" aria-hidden />}
            {sendingPhoto ? copy.sending : copy.changeAvatar}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setConfirmDelete(true)}>{copy.deleteRoom}</Button>
        </footer>
      </main>

      {openPicture?.file && (
        <EmojiDialog
          key={openPicture.file}
          copy={copy}
          char={board.emojis.find((e) => e.key === openPicture.emoji)?.char ?? ''}
          emoji={openPicture.emoji}
          file={openPicture.file}
          finished={board.images.flatMap(({ who, emoji, file }) => (who === openPicture.who && file ? [{ emoji, file }] : []))}
          friend={friend?.name}
          pair={openPicture.who === 'duo'}
          redrawing={openPicture.status === 'drawing'}
          canRedraw={free || isPro}
          onRedraw={() => {
            setOpen(null);
            draw(openPicture, true);
          }}
          onUse={(use) => track(code, token, use)}
          onClose={() => setOpen(null)}
        />
      )}

      <Dialog open={confirmDelete} onOpenChange={setConfirmDelete}>
        <DialogContent className="max-w-[calc(100vw-2rem)] rounded-2xl sm:max-w-sm">
          <DialogTitle>{copy.deleteTitle}</DialogTitle>
          <DialogDescription>{copy.deleteBody}</DialogDescription>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setConfirmDelete(false)}>{copy.cancel}</Button>
            <Button
              variant="destructive"
              onClick={() => attempt(async () => {
                setConfirmDelete(false);
                await deleteRoom(code, token);
                onLeave(copy.errors.room_not_found);
              })}
            >
              {copy.deleteConfirm}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {notice && (
        <p
          role="alert"
          className="fixed inset-x-4 bottom-6 z-[60] mx-auto w-fit max-w-sm rounded-full bg-foreground px-5 py-3 text-center text-sm font-medium text-background shadow-lg"
        >
          {notice.text}
          {notice.pro && <Link href="/pricing" className="ml-2 whitespace-nowrap underline underline-offset-2">{copy.goPro}</Link>}
        </p>
      )}
    </MotionConfig>
  );
}

/** Somebody came too late for this board: with a wall there is room for everybody. */
function WallCard({ title, note, label, onGo }: { title: string | null; note: string; label: string; onGo: () => void }) {
  if (!title) return <p className="pt-2 text-center"><button type="button" onClick={onGo} className="rounded-full px-3 py-1.5 font-semibold text-ink underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring">{label}</button></p>;
  return (
    <section className="mx-auto mt-3 flex w-[calc(100%-2rem)] max-w-xl flex-col items-start gap-2 rounded-[2rem] p-5 text-ink" style={{ backgroundColor: 'hsl(var(--tint-lilac))' }}>
      <h2 className="font-display text-2xl font-semibold leading-tight">{title}</h2>
      <p className="text-pretty leading-snug">{note}</p>
      <Button variant="ink" className="mt-1.5 h-12 px-6 text-base" onClick={onGo}>{label}</Button>
    </section>
  );
}

function Avatar({ picture, className }: { picture?: Picture; className?: string }) {
  const src = pictureSrc(picture);
  return (
    <span className={cn('relative block', className)}>
      <span className="block size-full overflow-hidden rounded-full bg-background">
        {src && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt="" className="size-full object-cover" />
        )}
      </span>
      {picture?.status === 'drawing' && (
        <span className="absolute -inset-1 animate-spin rounded-full border-[3px] border-ink/15 border-t-ink motion-reduce:animate-pulse" />
      )}
    </span>
  );
}

function PersonTab({ value, label, pictures, empty, locked }: {
  value: Who;
  label: string;
  pictures: (Picture | undefined)[];
  empty?: boolean;
  locked?: boolean;
}) {
  return (
    <TabsTrigger value={value} className="min-w-0 flex-col gap-1.5 rounded-3xl px-2 py-2.5 font-semibold data-[state=active]:bg-background data-[state=active]:shadow-none">
      <span className="flex h-12 items-center justify-center" aria-hidden>
        {empty || locked ? (
          <span className="grid size-12 place-items-center rounded-full border-2 border-dashed border-current opacity-60">
            {locked ? <Lock className="size-4" /> : <Plus className="size-5" />}
          </span>
        ) : (
          pictures.map((picture, i) => <Avatar key={i} picture={picture} className={cn('size-12', i > 0 && '-ml-4')} />)
        )}
      </span>
      <span className="w-full truncate text-center">{label}</span>
    </TabsTrigger>
  );
}

function EmojiCell({ char, picture, faces, disabled, retryLabel, queuedLabel, drawingLabel, onClick }: {
  char: string;
  picture?: Picture;
  /** Who is about to become this emoji. */
  faces: Picture[];
  disabled: boolean;
  retryLabel: string;
  /** Set while the emoji waits for the avatar. */
  queuedLabel?: string;
  drawingLabel?: string;
  onClick: () => void;
}) {
  const drawing = picture?.status === 'drawing';
  const failed = picture?.status === 'failed' && !picture.file;
  // The old picture (or the plain emoji) stays until the next one has actually arrived.
  const latest = pictureSrc(picture);
  const src = useLoaded(latest);
  const waiting = drawing && (!picture?.preview || src !== latest);
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || (drawing && !picture?.file)}
      aria-label={failed ? `${char} ${retryLabel}` : queuedLabel ? `${char} ${queuedLabel}` : char}
      aria-busy={drawing}
      className={cn(
        'relative grid aspect-square select-none place-items-center overflow-hidden rounded-2xl outline-none transition-[background-color,transform] active:scale-95',
        'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        queuedLabel ? 'bg-brand-sun' : src ? 'bg-transparent hover:bg-brand-soft' : 'bg-brand-soft hover:bg-brand-sky',
        disabled && 'opacity-45',
      )}
    >
      {waiting && (
        // Fills up over the usual drawing time and stops short, so it never claims to be finished.
        <motion.span
          aria-hidden
          className="absolute inset-0 origin-bottom bg-brand-sun"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 0.92 }}
          transition={{ duration: 35, ease: [0.2, 0.6, 0.35, 1] }}
        />
      )}
      {src ? (
        <motion.span
          key={src}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: waiting ? 0.5 : 1 }}
          transition={{ type: 'spring', stiffness: 380, damping: 18 }}
          className="relative size-full"
        >
          {picture?.file && isMoving(picture.file) ? (
            <MovingPicture src={src} alt="" className="size-full object-contain" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt="" draggable={false} className="size-full object-contain" />
          )}
        </motion.span>
      ) : waiting ? (
        <span className={cn('absolute inset-0 flex items-end justify-center', drawingLabel && 'bottom-3.5')}>
          {faces.map((face, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={pictureSrc(face) ?? undefined} alt="" className={cn('w-[64%] origin-bottom animate-[face-catch_1.4s_infinite] object-contain motion-reduce:animate-none', i > 0 && '-ml-[30%]', face.preview && 'rounded-full')} />
          ))}
          <span className="absolute inset-x-0 top-1 animate-[emoji-drop_1.4s_infinite] text-center text-2xl leading-none motion-reduce:animate-none">{char}</span>
        </span>
      ) : (
        <span className={cn('relative text-[2rem] leading-none sm:text-4xl', failed && 'opacity-40 grayscale')}>{char}</span>
      )}
      {(queuedLabel || (waiting && drawingLabel)) && (
        <span className="absolute inset-x-0 bottom-1 truncate px-0.5 text-center text-[11px] font-semibold leading-none text-coal">{queuedLabel ?? drawingLabel}</span>
      )}
      {failed && <RotateCcw className="absolute size-6 text-foreground" aria-hidden />}
    </button>
  );
}

function InviteButtons({ copy, onInvite, onCopy, className }: {
  copy: DuoCopy;
  onInvite: () => void;
  onCopy: () => void;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-wrap justify-center gap-2', className)}>
      <Button variant="ink" className="h-12 px-7 text-base" onClick={onInvite}><Send aria-hidden />{copy.invite}</Button>
      <Button variant="ink-outline" className="h-12 px-5" onClick={onCopy}><Link2 aria-hidden />{copy.copyLink}</Button>
    </div>
  );
}
