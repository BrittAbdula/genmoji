"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Check, LoaderCircle } from 'lucide-react';
import { useLocale } from 'next-intl';
import { callApi, json } from '@/components/duo/api';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/routing';
import { detectDevice } from '@/lib/sharing';
import { cn } from '@/lib/utils';
import { getWaitlistCopy, PHONES, type Phone } from './copy';

const KEYS = Object.keys(PHONES) as Phone[];

/** A phone and an e-mail address. `source` tells the lists apart later: which page people came from. */
export function WaitlistForm({ source, className }: { source: 'app' | 'home'; className?: string }) {
  const locale = useLocale();
  const copy = getWaitlistCopy(locale);
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [phone, setPhone] = useState<Phone | null>(null);
  const [email, setEmail] = useState('');
  /** Real people never see this field. */
  const [website, setWebsite] = useState('');
  const [joined, setJoined] = useState<Phone[]>([]);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Whoever is here on a phone most likely means that one.
  useEffect(() => {
    const device = detectDevice();
    if (device !== 'desktop') setPhone(device);
  }, []);

  const join = async (platform: Phone) => {
    setIsBusy(true);
    setError(null);
    try {
      await callApi('/waitlist', json({ email: email.trim(), platform, locale, source, website }));
      setJoined((all) => [...all, platform]);
    } catch (e) {
      const reason = (e as Error).message;
      setError(copy.errors[reason] ?? copy.errors.server_error);
      if (reason === 'bad_email') input.current?.focus();
    } finally {
      setIsBusy(false);
    }
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (isBusy) return;
    if (!phone) return setError(copy.which);
    if (!input.current?.checkValidity() || !email.trim()) {
      input.current?.focus();
      return setError(copy.errors.bad_email);
    }
    void join(phone);
  };

  if (joined.length) {
    const other = KEYS.find((key) => !joined.includes(key));
    return (
      <div role="status" className={cn('flex w-full max-w-md flex-col items-start gap-4 rounded-[2.25rem] bg-background p-6 text-foreground', className)}>
        <span aria-hidden className="grid size-14 animate-[wall-land_0.55s_ease-out] place-items-center rounded-full bg-ink text-paper motion-reduce:animate-none"><Check className="size-7" strokeWidth={3} /></span>
        <p className="whitespace-pre-line font-display text-[1.9rem] font-semibold leading-tight">{copy.doneTitle}</p>
        <p className="text-pretty text-lg leading-snug [overflow-wrap:anywhere]">{copy.doneBody(email.trim(), joined.map((key) => PHONES[key]).join(' + '))}</p>
        <div className="flex w-full flex-col gap-1.5">
          <Button asChild variant="ink" className="h-14 w-full text-lg"><Link href="/">{copy.meanwhile}</Link></Button>
          {other && <Button variant="ghost" disabled={isBusy} onClick={() => join(other)} className="h-12 w-full rounded-full text-base font-semibold">{copy.bothToo(PHONES[other])}</Button>}
        </div>
        {error && <p role="alert" className="text-sm font-semibold">{error}</p>}
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={cn('flex w-full max-w-md flex-col gap-3.5', className)}>
      <fieldset>
        <legend className="mb-2 font-semibold">{copy.which}</legend>
        <div className="grid grid-cols-2 gap-3">
          {KEYS.map((key) => (
            <label
              key={key}
              className={cn(
                'relative flex h-[5.5rem] cursor-pointer flex-col items-center justify-center gap-1 rounded-[1.75rem] border-[3px] text-lg font-bold transition-colors focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2',
                key === phone ? 'border-ink bg-ink text-paper' : 'border-ink/20 bg-background text-foreground hover:border-ink/50',
              )}
            >
              <input type="radio" name={`${id}-phone`} value={key} checked={key === phone} onChange={() => { setPhone(key); setError(null); }} className="sr-only" />
              {key === 'ios' ? <AppleMark /> : <AndroidMark />}{PHONES[key]}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor={`${id}-email`} className="mb-2 block font-semibold">{copy.email}</label>
        {/* 16px text keeps iOS Safari from zooming in on focus. */}
        <input
          ref={input}
          id={`${id}-email`}
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={254}
          required
          value={email}
          placeholder={copy.emailPlaceholder}
          aria-invalid={!!error && error === copy.errors.bad_email}
          aria-describedby={`${id}-error`}
          disabled={isBusy}
          onChange={(e) => setEmail(e.target.value)}
          className="h-14 w-full rounded-full border-2 border-ink bg-background px-6 text-lg font-medium text-foreground outline-none placeholder:text-foreground/50 focus-visible:ring-[3px] focus-visible:ring-ring"
        />
        <input name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] size-px opacity-0" />
      </div>
      <Button type="submit" variant="ink" disabled={isBusy} className="h-[3.75rem] w-full whitespace-normal text-xl leading-tight">
        {isBusy && <LoaderCircle className="!size-5 animate-spin" aria-hidden />}{isBusy ? copy.sending : copy.button}
      </Button>
      <p id={`${id}-error`} role="alert" className="text-center font-semibold empty:hidden">{error}</p>
      <p className="text-center text-[15px]">{copy.promise}</p>
    </form>
  );
}

const AppleMark = () => (
  <svg aria-hidden viewBox="0 0 24 24" className="size-7 fill-current"><path d="M16.37 12.63c.02 2.4 2.1 3.2 2.13 3.21-.02.06-.33 1.14-1.1 2.26-.66.97-1.35 1.93-2.43 1.95-1.07.02-1.41-.63-2.63-.63s-1.6.61-2.61.65c-1.05.04-1.84-1.05-2.51-2.01-1.37-1.98-2.41-5.59-1.01-8.03.7-1.21 1.94-1.98 3.3-2 1.03-.02 2 .69 2.63.69.63 0 1.81-.86 3.05-.73.52.02 1.98.21 2.92 1.58-.08.05-1.74 1.02-1.74 3.06ZM14.36 6.72c.56-.67.93-1.61.83-2.54-.8.03-1.77.53-2.34 1.2-.51.6-.96 1.55-.84 2.46.89.07 1.8-.45 2.35-1.12Z" /></svg>
);

const AndroidMark = () => (
  <svg aria-hidden viewBox="0 0 24 24" className="size-7 fill-current"><path d="M18.44 5.56 16.41 9.06l-.11-.04a12.3 12.3 0 0 0-4.42-.79c-1.86.02-3.35.47-4.26.82L5.6 5.57a1.15 1.15 0 0 0-1.52-.4c-.47.29-.71.94-.39 1.5l1.95 3.37c.02.03-.5.26-1.39 1.01C2.9 12.18.45 14.77 0 18.99h24a12.3 12.3 0 0 0-.75-3.07 11.8 11.8 0 0 0-2.74-4.18 12.1 12.1 0 0 0-2.13-1.69l1.97-3.38c.2-.36.18-.8-.01-1.12a1.1 1.1 0 0 0-1.9.01ZM18.4 14.02c.4.59.32 1.33-.16 1.65-.48.32-1.19.1-1.58-.5-.4-.59-.32-1.33.16-1.65.47-.31 1.18-.1 1.58.5ZM7.2 13.53c.49.32.56 1.05.16 1.65-.39.59-1.1.81-1.58.49-.48-.32-.55-1.06-.16-1.65.4-.6 1.11-.81 1.59-.49Z" /></svg>
);
