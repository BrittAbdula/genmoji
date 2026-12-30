"use client";

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { Check, Code2, Link2 } from 'lucide-react';
import { PictureDialog } from '@/components/send/picture-dialog';
import { getSendCopy } from '@/components/send/copy';
import { Button } from '@/components/ui/button';
import { buildEmbedSnippet, copyText, trackPictureUse } from '@/lib/sharing';
import type { Emoji } from '@/types/emoji';

interface ShareSheetProps {
  emoji: Emoji;
  onClose: () => void;
}

/** Browsers get AVIF from the plain address, which chat apps do not take. This one is always a PNG of sticker size. */
const stickerUrl = (url: string) => url.replace(/(\/imagedelivery\/[^/]+\/[^/]+)\/[^/]+$/, '$1/w=512,format=png');

/** The dialog for pictures from the public emoji pages. */
export function ShareSheet({ emoji, onClose }: ShareSheetProps) {
  const locale = useLocale();
  const copy = getSendCopy(locale);
  const [copied, setCopied] = useState<'copy-link' | 'embed' | null>(null);
  const [failed, setFailed] = useState(false);
  const name = emoji.slug.slice(0, 60);

  const copyAs = async (kind: 'copy-link' | 'embed') => {
    const page = window.location.href;
    try {
      await copyText(kind === 'embed' ? buildEmbedSnippet(emoji, page) : page);
      setFailed(false);
      setCopied(kind);
      trackPictureUse(emoji.slug, locale, kind);
    } catch {
      setCopied(null);
      setFailed(true);
    }
  };

  return (
    <PictureDialog
      title={emoji.prompt}
      picture={{ src: stickerUrl(emoji.image_url), name }}
      original={{ src: emoji.image_url, name }}
      onUse={(use) => trackPictureUse(emoji.slug, locale, use)}
      onClose={onClose}
    >
      <Button variant="ghost" size="sm" className="rounded-full" onClick={() => copyAs('copy-link')}>
        {copied === 'copy-link' ? <Check aria-hidden /> : <Link2 aria-hidden />}
        {copied === 'copy-link' ? copy.linkCopied : copy.copyLink}
      </Button>
      <Button variant="ghost" size="sm" className="rounded-full" onClick={() => copyAs('embed')}>
        {copied === 'embed' ? <Check aria-hidden /> : <Code2 aria-hidden />}
        {copied === 'embed' ? copy.embedCopied : copy.embed}
      </Button>
      <span className="sr-only" role="status">
        {failed ? copy.copyFailed : copied === 'embed' ? copy.embedCopied : copied ? copy.linkCopied : ''}
      </span>
      {failed && <p className="basis-full text-center text-sm text-muted-foreground" aria-hidden>{copy.copyFailed}</p>}
    </PictureDialog>
  );
}
