/**
 * Boards, group walls and the iPhone app were part of this site until 2027-01-01. They are now a product of their own.
 * There is no login: only the browser knows which boards and walls are somebody's. So it takes that list along, behind
 * the #, which never reaches a server. cmere.app only accepts it from this site.
 */
const CMERE = 'https://cmere.app';
const KEYS = { board: 'duo:rooms', wall: 'duo:walls' };

function read(key: string): Record<string, unknown> {
  try {
    return JSON.parse(localStorage.getItem(key) || '{}') ?? {};
  } catch {
    return {};
  }
}

const inLanguage = (locale: string) => `${CMERE}${locale === 'en' ? '' : `/${locale}`}`;

/** The new address of one of our old pages. /duo only ever led to the start. */
export function newPath(path: string): string {
  const clean = path.replace(/\/+$/, '');
  return !clean || clean === '/duo' ? '/' : clean;
}

export const cmereUrl = (path: string, locale: string): string => `${inLanguage(locale)}${newPath(path)}`.replace(/\/?$/, '/');

/** Only for browsers. */
export const hasPlaces = (): boolean => Object.values(KEYS).some((key) => Object.keys(read(key)).length > 0);

/** Only for browsers: the same, with everything this browser knows. */
export const moveUrl = (path: string, locale: string): string =>
  `${inLanguage(locale)}/moved/#${encodeURIComponent(JSON.stringify({ to: newPath(path), board: read(KEYS.board), wall: read(KEYS.wall) }))}`;
