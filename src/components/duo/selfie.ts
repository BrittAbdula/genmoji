/**
 * The photo that was just sent, so the wait for its avatar has something to look at.
 * Lives only as long as the page is open: it is never stored.
 */
let latest: { code: string; url: string } | null = null;

export function keepSelfie(code: string, photo: Blob): void {
  if (latest) URL.revokeObjectURL(latest.url);
  latest = { code, url: URL.createObjectURL(photo) };
}

export const selfieOf = (code: string): string | null => (latest?.code === code ? latest.url : null);
