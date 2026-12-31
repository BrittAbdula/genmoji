import { callApi, DUO_API_URL, imageUrl, json, type ImageStatus } from '@/components/duo/api';
import { forgetPlace, savePlace, tokenOf } from '@/lib/places';
import type { CostumeKey } from './costumes';

export interface WallPerson {
  id: string;
  name: string;
  costume: CostumeKey;
  /** Ten people each. The first crew is 0. */
  crew: number;
  /** The how manieth they are. */
  number: number;
  at: number;
  isHost: boolean;
  /** Reported by me or by several people. */
  hidden: boolean;
  status: ImageStatus;
  file: string | null;
  canRetake: boolean;
}

export interface Wall {
  code: string;
  name: string | null;
  host: string;
  /** Null for people who only look. */
  me: string | null;
  isHost: boolean;
  /** Whose costumes can be picked now. Null when nobody else fits on the wall. */
  crew: number | null;
  costumes: { key: CostumeKey; name: string; taken: boolean }[];
  count: number;
  left: number;
  people: WallPerson[];
  card: string;
  /** Boards for two that came out of this wall. */
  pairs: { person: string; state: 'to' | 'from' | 'both'; code: string | null }[];
}

/** A new selfie, or the face from a board on this device. */
export type Visitor = { name: string; costume: CostumeKey } & ({ photo: Blob } | { board: string; boardToken: string });

function visitorForm(visitor: Visitor): RequestInit {
  const form = new FormData();
  for (const [key, value] of Object.entries(visitor)) {
    if (value instanceof Blob) form.append(key, value, 'photo.jpg');
    else form.append(key, value);
  }
  return { method: 'POST', body: form };
}

export const createWall = (visitor: Visitor) => callApi<{ code: string; token: string }>('/walls', visitorForm(visitor));

export const joinWall = (code: string, visitor: Visitor) => callApi<{ token: string }>(`/walls/${code}/join`, visitorForm(visitor));

export const getWall = (code: string, token?: string | null, opened = false) =>
  callApi<{ wall: Wall }>(`/walls/${code}${opened ? '?opened=1' : ''}`, {}, token ?? undefined).then((r) => r.wall);

export function retakeSelfie(code: string, token: string, photo: Blob) {
  const form = new FormData();
  form.append('photo', photo, 'photo.jpg');
  return callApi(`/walls/${code}/photo`, { method: 'POST', body: form }, token);
}

export const renameWall = (code: string, token: string, name: string) => callApi(`/walls/${code}/name`, json({ name }), token);

export const deleteWall = (code: string, token: string) => callApi(`/walls/${code}`, { method: 'DELETE' }, token);

export const takeOff = (code: string, token: string, person: string) => callApi(`/walls/${code}/people/${person}`, { method: 'DELETE' }, token);

export const reportPerson = (code: string, token: string | null, person: string) =>
  callApi(`/walls/${code}/people/${person}/report`, { method: 'POST' }, token ?? undefined);

/** Asks somebody for a new look every day, or says yes to them. No token if this device has it already. */
export const askDaily = (code: string, token: string, person: string) =>
  callApi<{ code: string; token: string | null }>(
    `/walls/${code}/people/${person}/daily`, json({ tz: Intl.DateTimeFormat().resolvedOptions().timeZone }), token);

export const trackWall = (code: string, token: string | null, type: 'wall_shared' | 'photo_taken' | 'photo_sent' | 'photo_saved') => {
  if (token) void callApi(`/walls/${code}/event`, json({ type }), token).catch(() => {});
};

/** Light copy of somebody's picture, for the page and for the group photo. */
export const figureUrl = (file: string) => imageUrl(file.replace('.png', '.webp'));

export const cardUrl = (wall: Wall) => DUO_API_URL + wall.card;

export const wallToken = (code: string) => tokenOf('wall', code);
export const saveWallToken = (code: string, token: string) => savePlace('wall', code, token);
export const forgetWall = (code: string) => forgetPlace('wall', code);
