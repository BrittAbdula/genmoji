/**
 * The boards and walls this device belongs to. The token is the only proof of membership: there is no login.
 * Names and faces are kept next to it, so the menu can show them without asking the server.
 */
export type PlaceKind = 'board' | 'wall';

export interface Place {
  kind: PlaceKind;
  code: string;
  token: string;
  /** Last opened. */
  at: number;
  /** The friend on a board, or the name of a wall. Empty until known. */
  name?: string;
  /** Picture file next to the name. */
  face?: string | null;
  /** Who this device's person is there. */
  me?: { name: string; face: string | null };
  isHost?: boolean;
}

type Stored = Record<string, Omit<Place, 'kind' | 'code'>>;

/** The first one is older than this file and holds the boards people made before there were walls. */
const KEYS: Record<PlaceKind, string> = { board: 'duo:rooms', wall: 'duo:walls' };

function read(kind: PlaceKind): Stored {
  try {
    return JSON.parse(localStorage.getItem(KEYS[kind]) || '{}');
  } catch {
    return {};
  }
}

function write(kind: PlaceKind, places: Stored): void {
  try {
    localStorage.setItem(KEYS[kind], JSON.stringify(places));
  } catch {
    // Private windows may refuse. The page works until it is closed.
  }
}

export const tokenOf = (kind: PlaceKind, code: string): string | null => read(kind)[code]?.token ?? null;

export function savePlace(kind: PlaceKind, code: string, token: string): void {
  const places = read(kind);
  write(kind, { ...places, [code]: { ...places[code], token, at: Date.now() } });
}

/** Adds what the server says about a place this device knows. It only counts as opened by `savePlace` and `openPlace`. */
export function describePlace(kind: PlaceKind, code: string, details: Pick<Place, 'name' | 'face' | 'me' | 'isHost'>): void {
  const places = read(kind);
  if (places[code]) write(kind, { ...places, [code]: { ...places[code], ...details } });
}

/** Puts a place first in the menu. */
export function openPlace(kind: PlaceKind, code: string): void {
  const places = read(kind);
  if (places[code]) write(kind, { ...places, [code]: { ...places[code], at: Date.now() } });
}

export function forgetPlace(kind: PlaceKind, code: string): void {
  const places = read(kind);
  delete places[code];
  write(kind, places);
}

/** Newest first. */
export function listPlaces(kind?: PlaceKind): Place[] {
  return (kind ? [kind] : (['board', 'wall'] as const))
    .flatMap((k) => Object.entries(read(k)).map(([code, place]) => ({ kind: k, code, ...place })))
    .sort((a, b) => b.at - a.at);
}

export const pathOf = ({ kind, code }: Pick<Place, 'kind' | 'code'>) => `/${kind === 'board' ? 'duo' : 'wall'}/${code}`;

/** A face this person already has here, so they need no second selfie for a wall. */
export const knownFace = (): Place | null => listPlaces('board').find((place) => place.me?.face) ?? null;
