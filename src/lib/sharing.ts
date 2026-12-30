import { performAction } from '@/lib/api';

/** A picture as it goes into chats. `name` has no extension. */
export interface SendPicture {
  src: string;
  name: string;
}

export type LibraryApp = 'wechat' | 'iphone' | 'whatsapp';

/** What someone did with a picture. `_all` means the whole set at once. */
export type PictureUse = 'sent' | 'copied' | 'saved' | `library_${LibraryApp}` | `library_${LibraryApp}_all`;

export type Device = 'ios' | 'android' | 'desktop';

export function detectDevice(): Device {
  const ua = navigator.userAgent;
  // iPads introduce themselves as Macs, but no Mac has a touch screen.
  if (/iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
  return /Android/i.test(ua) ? 'android' : 'desktop';
}

/** WeChat's own browser blocks sharing, copying and downloading. Only holding a picture works there. */
export const inWeChat = () => /MicroMessenger/i.test(navigator.userAgent);

const EXTENSIONS: Record<string, string> = { 'image/gif': 'gif', 'image/png': 'png', 'image/webp': 'webp', 'image/jpeg': 'jpg' };

export async function loadPicture({ src, name }: SendPicture): Promise<File> {
  const load = async (init?: RequestInit) => {
    const res = await fetch(src, init);
    if (!res.ok) throw new Error(`picture: ${res.status}`);
    return res.blob();
  };
  // A copy cached before the server allowed reading it from our pages has to be loaded again.
  const blob = await load().catch(() => load({ cache: 'reload' }));
  return new File([blob], `${name}.${EXTENSIONS[blob.type] ?? 'png'}`, { type: blob.type });
}

export const canShareFiles = (files: File[]) =>
  files.length > 0 && typeof navigator.canShare === 'function' && navigator.canShare({ files });

/** Only the pictures, without text or a link. Has to run straight after a tap, or Safari refuses. */
export async function shareFiles(files: File[]): Promise<boolean> {
  try {
    await navigator.share({ files });
    return true;
  } catch {
    // Closing the share sheet is not an error.
    return false;
  }
}

export async function saveFiles(files: File[]): Promise<void> {
  for (const [i, file] of files.entries()) {
    // Browsers drop downloads that start at the same moment.
    if (i) await new Promise((resolve) => setTimeout(resolve, 350));
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  }
}

/** Clipboards take PNG only, so a GIF has to be sent or saved. */
export const canCopyFile = (file?: File) =>
  file?.type === 'image/png' && typeof ClipboardItem !== 'undefined' && !!navigator.clipboard?.write;

export const copyFile = (file: File) => navigator.clipboard.write([new ClipboardItem({ [file.type]: file })]);

/** Browsers built into chat apps often block the clipboard API, but still allow the older way. */
export async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const field = document.createElement('textarea');
    field.value = text;
    field.readOnly = true;
    field.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.append(field);
    field.select();
    const copied = document.execCommand('copy');
    field.remove();
    if (!copied) throw new Error('copy_failed');
  }
}

/** For the public emoji pages. Their table knows no "share", so the details carry what happened. */
export function trackPictureUse(slug: string, locale: string, use: PictureUse | 'copy-link' | 'embed'): void {
  performAction(slug, locale, use === 'saved' ? 'download' : 'copy', { type: 'share', platform: use }).catch((err) => {
    console.error('Failed to record picture use:', err);
  });
}

export function buildEmbedSnippet(emoji: { prompt: string; image_url: string }, pageUrl: string): string {
  const safePrompt = emoji.prompt.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return `<a href="${pageUrl}" target="_blank" rel="noopener"><img src="${emoji.image_url}" alt="${safePrompt}" width="128" height="128" style="display:inline-block" /></a>`;
}
