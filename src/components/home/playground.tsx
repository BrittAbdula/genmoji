"use client";

import { useCallback, useEffect, useId, useRef, useState, type DragEvent, type FormEvent } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { ImagePlus, LoaderCircle } from 'lucide-react';
import { useLocale } from 'next-intl';
import { createRoom, latestRoom, saveToken, shrinkPhoto } from '@/components/duo/api';
import { errorText, getCopy } from '@/components/duo/copy';
import { keepSelfie } from '@/components/duo/selfie';
import { Button } from '@/components/ui/button';
import { Link, useRouter } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import { getHomeCopy } from './copy';
import { EmojiKeyboard } from './emoji-keyboard';
import { emojiOf, type EmojiKey } from './emojis';
import { Stage, type StageHandle } from './stage';
import { usePlayground, wantsLessMotion } from './use-playground';

const FLIGHT_MS = 380;
/** What the page plays by itself until someone touches it. Ends where it began. */
const DEMO: EmojiKey[] = ['boba', 'crown', 'rocket', 'dino'];

/** The whole product at the top of the page: pick an emoji, see it happen, add your own photo. */
export function Playground() {
  const locale = useLocale();
  const copy = getHomeCopy(locale);
  const duo = getCopy(locale);
  const router = useRouter();
  const id = useId();
  const { picked, turn, touched, pick, touch } = usePlayground();

  const root = useRef<HTMLElement>(null);
  const stage = useRef<StageHandle>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const [photo, setPhoto] = useState<{ blob: Blob; url: string } | null>(null);
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dropping, setDropping] = useState(false);
  const [lastRoom, setLastRoom] = useState<string | null>(null);
  const [landsIn, setLandsIn] = useState(0);

  useEffect(() => setLastRoom(latestRoom()), []);

  // The page takes on the color of the emoji, header included.
  useEffect(() => {
    document.documentElement.dataset.tint = emojiOf(picked).tint;
  }, [picked]);
  useEffect(() => () => { delete document.documentElement.dataset.tint; }, []);

  const pickFrom = useCallback((key: EmojiKey, byVisitor = true) => {
    const button = root.current?.querySelector(`[data-emoji="${key}"]`);
    const target = stage.current?.center();
    const flies = !!button && !!target && !wantsLessMotion();
    if (flies) fly(emojiOf(key).char, button.getBoundingClientRect(), target);
    setLandsIn(flies ? FLIGHT_MS : 0);
    pick(key, byVisitor);
  }, [pick]);

  useEffect(() => {
    if (touched || wantsLessMotion()) return;
    let step = 0;
    const timer = setInterval(() => {
      if (document.hidden || window.scrollY > 200) return;
      pickFrom(DEMO[step++], false);
      if (step === DEMO.length) clearInterval(timer);
    }, 3400);
    return () => clearInterval(timer);
  }, [touched, pickFrom]);

  const choose = async (file?: File) => {
    if (!file) return;
    touch();
    setError(null);
    try {
      const blob = await shrinkPhoto(file);
      setPhoto((old) => {
        if (old) URL.revokeObjectURL(old.url);
        return { blob, url: URL.createObjectURL(blob) };
      });
      setTimeout(() => nameInput.current?.focus({ preventScroll: true }), 50);
    } catch {
      setError(duo.errors.bad_photo);
    }
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!photo || busy) return;
    if (!name.trim()) {
      nameInput.current?.focus();
      return setError(duo.errors.name_required);
    }
    setBusy(true);
    setError(null);
    try {
      const { code, token } = await createRoom(photo.blob, name.trim());
      saveToken(code, token);
      keepSelfie(code, photo.blob);
      router.push(`/duo/${code}?emoji=${picked}`);
    } catch (e) {
      setError(errorText(duo, e));
      setBusy(false);
    }
  };

  const drag = {
    onDragOver: (event: DragEvent) => {
      if (!event.dataTransfer.types.includes('Files')) return;
      event.preventDefault();
      setDropping(true);
    },
    onDragLeave: (event: DragEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node)) setDropping(false);
    },
    onDrop: (event: DragEvent) => {
      if (!event.dataTransfer.types.includes('Files')) return;
      event.preventDefault();
      setDropping(false);
      choose(event.dataTransfer.files[0]);
    },
  };

  const char = emojiOf(picked).char;
  const compact = locale === 'zh' || locale === 'ja';

  return (
    <MotionConfig reducedMotion="user">
      <section ref={root} id="play" {...drag} className="tinted relative scroll-mt-16 overflow-hidden text-ink">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-4 pb-6 pt-1 sm:px-6 md:grid md:grid-cols-[1fr_1.02fr] md:items-center md:gap-x-10 md:gap-y-7 md:pb-10 md:pt-3 lg:px-12">
          <div className="contents md:flex md:min-w-0 md:flex-col md:items-start md:gap-5">
            <h1
              className={cn(
                'order-1 text-balance text-center font-display font-semibold tracking-tight md:text-left',
                compact ? 'text-[2.2rem] leading-[1.15] md:text-[3.4rem] lg:text-[4.4rem]' : 'text-[2.35rem] leading-[1.02] md:text-[3.8rem] lg:text-[5rem]',
              )}
            >
              {copy.title}
            </h1>
            <p className="order-2 text-balance text-center text-[1.05rem] leading-snug md:max-w-[26em] md:text-pretty md:text-left md:text-xl">{copy.subtitle}</p>

            <form onSubmit={submit} className="order-5 flex w-full flex-col items-center gap-3 md:max-w-md md:items-start">
              <input
                ref={fileInput}
                id={`${id}-photo`}
                type="file"
                accept="image/*"
                className="sr-only"
                tabIndex={-1}
                aria-hidden
                onChange={(e) => {
                  choose(e.target.files?.[0]);
                  e.target.value = '';
                }}
              />
              {photo ? (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex w-full flex-col gap-3">
                  <label htmlFor={`${id}-name`} className="sr-only">{duo.nameLabel}</label>
                  {/* 16px text keeps iOS Safari from zooming in on focus. */}
                  <input
                    ref={nameInput}
                    id={`${id}-name`}
                    value={name}
                    maxLength={20}
                    autoComplete="given-name"
                    placeholder={`${duo.nameLabel} · ${duo.namePlaceholder}`}
                    disabled={busy}
                    onChange={(e) => setName(e.target.value)}
                    className="h-14 w-full rounded-full border-2 border-ink bg-background px-6 text-base font-medium outline-none placeholder:text-foreground/60 focus-visible:ring-[3px] focus-visible:ring-ring md:text-lg"
                  />
                  <Button type="submit" variant="ink" disabled={busy} className="h-14 w-full text-lg">
                    {busy && <LoaderCircle className="!size-5 animate-spin" aria-hidden />}
                    {busy ? duo.sending : copy.become(char)}
                  </Button>
                  <p className="text-center text-[13px] leading-relaxed md:text-left">
                    {duo.privacy}{' '}
                    <button type="button" onClick={() => fileInput.current?.click()} className="font-semibold underline underline-offset-2">{duo.changePhoto}</button>
                  </p>
                </motion.div>
              ) : (
                <>
                  <Button
                    type="button"
                    variant="ink"
                    onClick={() => { touch(); fileInput.current?.click(); }}
                    className="h-[3.75rem] w-full max-w-sm px-8 text-lg transition-transform active:scale-[0.97] md:w-auto md:text-xl"
                  >
                    <ImagePlus className="!size-6" aria-hidden />
                    <span>{copy.become(char)}</span>
                  </Button>
                  <p className="text-center text-[15px] font-medium md:text-left">
                    {copy.promise}
                    {lastRoom && (
                      <>
                        {' '}
                        <Link href={`/duo/${lastRoom}`} className="whitespace-nowrap font-semibold underline decoration-2 underline-offset-4">{copy.resume}</Link>
                      </>
                    )}
                  </p>
                </>
              )}
              <p role="alert" className="text-sm font-semibold empty:hidden">{error}</p>
            </form>
          </div>

          <div className="order-3 min-w-0">
            <Stage ref={stage} copy={copy} picked={picked} turn={turn} landsIn={landsIn} photo={photo?.url ?? null} sending={busy} />
          </div>

          <div className="order-4 min-w-0 rounded-[1.75rem] bg-background px-4 py-2.5 text-foreground md:col-span-2 md:rounded-[2.25rem] md:px-5 md:py-4">
            <EmojiKeyboard copy={copy} picked={picked} onPick={pickFrom} />
          </div>
        </div>

        {dropping && (
          <div className="pointer-events-none absolute inset-3 grid place-items-center rounded-[2.5rem] border-4 border-dashed border-ink bg-background/80 font-display text-4xl font-semibold text-foreground">
            {copy.drop}
          </div>
        )}
      </section>
    </MotionConfig>
  );
}

/** Throws the tapped emoji from its key onto the stage. Drawn outside React: it lives for a third of a second. */
function fly(char: string, from: DOMRect, to: { x: number; y: number; size: number }) {
  const ghost = document.createElement('span');
  ghost.textContent = char;
  ghost.setAttribute('aria-hidden', 'true');
  ghost.style.cssText = 'position:fixed;left:0;top:0;z-index:60;font-size:32px;line-height:1;pointer-events:none;will-change:transform';
  document.body.append(ghost);
  const at = (x: number, y: number, scale: number, turn: number) =>
    `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${scale}) rotate(${turn}deg)`;
  const start = { x: from.left + from.width / 2, y: from.top + from.height / 2 };
  const lean = to.x > start.x ? 1 : -1;
  ghost.animate(
    [
      { transform: at(start.x, start.y, 1, 0) },
      { transform: at((start.x + to.x) / 2, Math.min(start.y, to.y) - 30, 2.4, lean * 160), offset: 0.55 },
      { transform: at(to.x, to.y, to.size / 70, lean * 360) },
    ],
    { duration: FLIGHT_MS, easing: 'cubic-bezier(.35,.1,.6,1)' },
  ).finished.catch(() => {}).then(() => ghost.remove());
}
