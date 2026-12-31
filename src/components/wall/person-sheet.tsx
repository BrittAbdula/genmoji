"use client";

import { useId, useState, type FormEvent } from 'react';
import { LoaderCircle } from 'lucide-react';
import { shrinkPhoto } from '@/components/duo/api';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Link } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import { figureUrl, type Wall, type WallPerson } from './api';
import { wallError, type WallCopy } from './copy';

export interface PersonActions {
  /** Resolves with the code of the board for the two. */
  daily: (person: WallPerson) => Promise<string>;
  shareBoard: (code: string, person: WallPerson) => void;
  takeOff: (person: WallPerson) => Promise<unknown>;
  report: (person: WallPerson) => Promise<unknown>;
  retake: (photo: Blob) => Promise<unknown>;
  rename: (name: string) => Promise<unknown>;
  deleteWall: () => Promise<unknown>;
}

interface PersonSheetProps {
  copy: WallCopy;
  locale: string;
  wall: Wall;
  person: WallPerson;
  actions: PersonActions;
  onClose: () => void;
}

type Step = 'start' | 'asked' | 'off' | 'rename' | 'delete' | 'leave';

const main = 'h-[3.75rem] w-full whitespace-normal text-xl leading-tight';
const quiet = 'h-12 w-full rounded-full text-base font-semibold';

/** Everything that can be done with one person: for somebody else, for oneself, and for the whole wall if it is one's own. */
export function PersonSheet({ copy, locale, wall, person, actions, onClose }: PersonSheetProps) {
  const id = useId();
  const [step, setStep] = useState<Step>('start');
  const [board, setBoard] = useState<string | null>(null);
  const [name, setName] = useState(wall.name ?? '');
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isMe = person.id === wall.me;
  const pair = wall.pairs.find((p) => p.person === person.id);
  const costume = copy.costumes[person.costume];

  const run = (work: () => Promise<unknown>, then: () => void) => async () => {
    setIsBusy(true);
    setError(null);
    try {
      await work();
      then();
    } catch (e) {
      setError(wallError(copy, e));
    } finally {
      setIsBusy(false);
    }
  };
  const isToday = new Date(person.at).toDateString() === new Date().toDateString();
  const when = new Intl.DateTimeFormat(locale, isToday ? { hour: 'numeric', minute: '2-digit' } : { month: 'long', day: 'numeric' }).format(person.at);
  const daily = run(async () => setBoard(await actions.daily(person)), () => setStep('asked'));
  const boardCode = board ?? pair?.code ?? null;

  const title = step === 'asked' ? copy.askedTitle(person.name) : step === 'delete' ? copy.deleteTitle : step === 'leave' ? copy.leaveTitle : person.name;
  const note = step === 'asked' ? copy.askedNote
    : step === 'delete' ? copy.deleteBody
    : step === 'leave' ? copy.leaveBody
    : isMe ? copy.thatsYou(costume) : copy.cameAs(costume, when);

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent aria-describedby={`${id}-note`} className="max-w-[calc(100vw-1.5rem)] gap-0 overflow-visible rounded-[2.5rem] border-0 px-6 pb-6 pt-28 text-center sm:max-w-sm sm:rounded-[2.5rem]">
        <span aria-hidden className="absolute -top-24 left-1/2 size-48 -translate-x-1/2 rounded-full border-8 border-background" style={{ backgroundColor: 'hsl(var(--tint-lilac))' }} />
        {person.file && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={figureUrl(person.file)} alt="" className="absolute -top-28 left-1/2 h-[13.25rem] w-auto max-w-none -translate-x-1/2" />
        )}
        <DialogTitle className="font-display text-[2rem] font-semibold leading-tight tracking-normal">{title}</DialogTitle>
        <DialogDescription id={`${id}-note`} className="mb-4 mt-1 text-pretty text-base text-foreground/75">{note}</DialogDescription>

        <div className="flex flex-col gap-1.5">
          {step === 'start' && !isMe && wall.me && (
            <>
              {pair?.state === 'both' || pair?.state === 'to' ? (
                <Button asChild variant="ink" className={main}><Link href={`/duo/${pair.code}`}>{copy.openBoard}</Link></Button>
              ) : (
                <>
                  <Button variant="ink" disabled={isBusy || !person.file} onClick={daily} className={main}>
                    {isBusy && <LoaderCircle className="!size-5 animate-spin" aria-hidden />}{copy.daily(person.name)}
                  </Button>
                  <p className="mb-1 mt-0.5 text-sm text-foreground/75">{copy.dailyNote}</p>
                </>
              )}
            </>
          )}
          {step === 'start' && !isMe && wall.isHost && <Button variant="ghost" className={quiet} onClick={() => setStep('off')}>{copy.takeOff(person.name)}</Button>}
          {step === 'start' && !isMe && (
            <Button variant="ghost" className={cn(quiet, 'h-11 font-medium text-foreground/75')} disabled={isBusy} onClick={run(() => actions.report(person), onClose)}>{copy.report}</Button>
          )}

          {step === 'start' && isMe && (
            <>
              {person.canRetake && person.status !== 'drawing' && (
                <label htmlFor={`${id}-photo`} className={cn('inline-flex cursor-pointer items-center justify-center rounded-full bg-ink font-semibold text-paper focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2', main)}>
                  <input
                    id={`${id}-photo`}
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    disabled={isBusy}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      e.target.value = '';
                      if (file) run(async () => actions.retake(await shrinkPhoto(file).catch(() => { throw new Error('bad_photo'); })), onClose)();
                    }}
                  />
                  {isBusy ? copy.onTheWay : copy.retake}
                </label>
              )}
              {wall.isHost ? (
                <>
                  <Button variant="ghost" className={quiet} onClick={() => setStep('rename')}>{copy.rename}</Button>
                  <Button variant="ghost" className={cn(quiet, 'h-11 font-medium text-destructive hover:text-destructive')} onClick={() => setStep('delete')}>{copy.deleteWall}</Button>
                </>
              ) : (
                <Button variant="ghost" className={quiet} onClick={() => setStep('leave')}>{copy.takeMeOff}</Button>
              )}
            </>
          )}

          {step === 'asked' && boardCode && (
            <>
              <Button variant="ink" className={main} onClick={() => actions.shareBoard(boardCode, person)}>{copy.sendThemLink(person.name)}</Button>
              <Button asChild variant="ghost" className={quiet}><Link href={`/duo/${boardCode}`}>{copy.openBoard}</Link></Button>
            </>
          )}

          {step === 'rename' && (
            <form onSubmit={(e: FormEvent) => { e.preventDefault(); run(() => actions.rename(name.trim()), onClose)(); }} className="flex flex-col gap-2">
              <label htmlFor={`${id}-name`} className="sr-only">{copy.renameLabel}</label>
              <input
                id={`${id}-name`}
                autoFocus
                value={name}
                maxLength={20}
                placeholder={copy.crewOf(wall.host)}
                onChange={(e) => setName(e.target.value)}
                className="h-14 w-full rounded-full border-2 border-ink bg-background px-5 text-center text-lg font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
              />
              <Button type="submit" variant="ink" disabled={isBusy} className={main}>{copy.save}</Button>
            </form>
          )}

          {(step === 'off' || step === 'delete' || step === 'leave') && (
            <>
              <Button
                variant="ink"
                disabled={isBusy}
                className={main}
                onClick={run(step === 'delete' ? actions.deleteWall : () => actions.takeOff(person), onClose)}
              >
                {step === 'off' ? copy.takeOffSure(person.name) : step === 'delete' ? copy.deleteConfirm : copy.takeMeOff}
              </Button>
              <Button variant="ghost" className={quiet} onClick={() => setStep('start')}>{copy.cancel}</Button>
            </>
          )}
          <p role="alert" className="text-sm font-semibold empty:hidden">{error}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
