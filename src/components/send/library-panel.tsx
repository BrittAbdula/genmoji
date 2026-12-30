"use client";

import { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { SiApple, SiWechat, SiWhatsapp } from 'react-icons/si';
import { Button } from '@/components/ui/button';
import { canShareFiles, saveFiles, shareFiles, type Device, type LibraryApp, type PictureUse, type SendPicture } from '@/lib/sharing';
import { cn } from '@/lib/utils';
import type { SendCopy } from './copy';
import { usePictures } from './use-pictures';

const ICONS = { wechat: SiWechat, iphone: SiApple, whatsapp: SiWhatsapp };

interface LibraryPanelProps {
  copy: SendCopy;
  locale: string;
  device: Device;
  moving: boolean;
  file?: File;
  /** Every finished picture, when there is more than one. */
  set: SendPicture[];
  onUse: (use: PictureUse) => void;
  onBack: () => void;
}

/** No chat app lets a website write into its stickers, so every row does the first step and names the next. */
export function LibraryPanel({ copy, locale, device, moving, file, set, onUse, onBack }: LibraryPanelProps) {
  const [all, setAll] = useState(false);
  const [used, setUsed] = useState<LibraryApp | null>(null);
  const [saving, setSaving] = useState(false);
  const whole = usePictures(set, all);
  const files = all ? whole.files : file ? [file] : [];
  const ready = files.length > 0;

  const order: LibraryApp[] = locale === 'zh' ? ['wechat', 'iphone', 'whatsapp'] : ['iphone', 'whatsapp', 'wechat'];
  const apps = order.filter((app) => (app === 'iphone' ? device === 'ios' : app === 'whatsapp' ? device !== 'desktop' : true));

  const step = (app: LibraryApp) => {
    if (app === 'wechat' && device === 'desktop') return copy.apps.wechat.desktop;
    return all ? copy.apps[app].all : copy.apps[app].one;
  };

  const start = async (app: LibraryApp) => {
    // On an iPhone only the share sheet reaches Photos. Elsewhere a download ends up in the gallery.
    const share = (device === 'ios' || (device === 'android' && app === 'wechat' && !all)) && canShareFiles(files);
    setSaving(true);
    const finished = share ? await shareFiles(files) : await saveFiles(files).then(() => true);
    setSaving(false);
    if (!finished) return;
    setUsed(app);
    onUse(all ? `library_${app}_all` : `library_${app}`);
  };

  const pick = (next: boolean) => {
    setAll(next);
    setUsed(null);
  };

  return (
    <div className="px-5 pb-5 pt-4">
      <div className="flex items-center gap-1 pr-8">
        <Button variant="ghost" size="icon" className="-ml-2 shrink-0 rounded-full" aria-label={copy.back} onClick={onBack}>
          <ArrowLeft className="size-5" aria-hidden />
        </Button>
        <h2 className="font-display text-xl font-semibold">{copy.library}</h2>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{copy.libraryHint}</p>

      {set.length > 1 && (
        <div role="group" className="mt-4 grid grid-cols-2 gap-1 rounded-full bg-brand-soft p-1 text-sm font-semibold">
          {[false, true].map((value) => (
            <button
              key={String(value)}
              type="button"
              aria-pressed={all === value}
              onClick={() => pick(value)}
              className={cn(
                'rounded-full px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                all === value ? 'bg-ink text-paper' : 'text-ink',
              )}
            >
              {value ? copy.all(set.length) : copy.one}
            </button>
          ))}
        </div>
      )}

      <ul className="mt-3 divide-y divide-border">
        {apps.map((app) => {
          const Icon = used === app ? Check : ICONS[app];
          return (
            <li key={app}>
              <button
                type="button"
                disabled={!ready || saving}
                onClick={() => start(app)}
                className="flex w-full items-center gap-4 rounded-xl px-1 py-3.5 text-left outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-45"
              >
                <span className={cn('grid size-11 shrink-0 place-items-center rounded-full', used === app ? 'bg-brand-sun text-coal' : 'bg-brand-soft text-ink')}>
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-2 font-semibold">
                    {copy.apps[app].name}
                    {/* The iPhone only animates stickers made from Live Photos. */}
                    {app === 'iphone' && (moving || all) && (
                      <span className="rounded-full border border-current px-2 text-xs font-medium text-muted-foreground">{copy.still}</span>
                    )}
                  </span>
                  <span className="mt-0.5 block text-pretty text-sm text-muted-foreground">{step(app)}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-2 text-center text-sm text-muted-foreground" role="status">
        {all && whole.failed ? (
          <>
            {copy.loadFailed}
            <Button variant="link" size="sm" onClick={whole.retry}>{copy.retry}</Button>
          </>
        ) : all && !ready ? (
          copy.preparing(whole.done, set.length)
        ) : device === 'desktop' ? (
          copy.phoneOnly
        ) : null}
      </div>
    </div>
  );
}
