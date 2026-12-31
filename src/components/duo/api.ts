import { API_BASE_URL } from '@/lib/api-config';
import type { Tint } from '@/lib/background';
import { forgetPlace, listPlaces, savePlace, tokenOf } from '@/lib/places';
import type { PictureUse } from '@/lib/sharing';
import { useAuthStore } from '@/store/auth-store';

export const DUO_API_URL = process.env.NEXT_PUBLIC_DUO_API_URL || API_BASE_URL;

export type Role = 'host' | 'guest';
export type Who = Role | 'duo';
export type ImageStatus = 'drawing' | 'done' | 'failed';

export interface Picture {
  status: ImageStatus;
  file: string | null;
  /** The drawing with its background still on, while the background is being removed. */
  preview: string | null;
}

/** The two halves of a picture, as files. Whoever is missing is shown as an outline of their half. */
export interface Gap {
  left: string;
  right: string;
}

/** The daily look of a pair where one of them uses the iPhone app. */
export interface Today {
  day: string;
  look: { key: string; name: string; tint: Tint };
  people: { role: Role; name: string; avatar: Picture; in: boolean }[];
  picture: Picture;
  gap: Gap | null;
  /** Days on which both came in. */
  together: number;
}


export interface Board {
  code: string;
  me: Role;
  members: { role: Role; name: string; avatar: Picture }[];
  emojis: { key: string; char: string }[];
  images: (Picture & { who: Who; emoji: string })[];
  /** Free pictures left for the two together. One of them is kept for that until it is drawn. */
  left: number;
  /** Free pictures left for one person alone. */
  leftSolo: number;
  /** Null for pairs without the app. */
  today: Today | null;
  /** Somebody opened the link too late and wants in. */
  asked: boolean;
  /** The wall this board opened for everybody else. */
  wall: string | null;
}

export interface Invite {
  name: string;
  full: boolean;
  avatar: string | null;
  /** The host and the outline of whoever comes next. `isFace`: only head and shoulders. */
  gap: (Gap & { isFace: boolean }) | null;
  /** The same as one picture, for link previews. */
  card: string | null;
  /** Once both have joined: who is in today, and who is still missing. */
  ready?: string | null;
  waitingFor?: string | null;
  samples: string[];
  /** Whoever took the place first, for people who come too late. */
  friend: { name: string; avatar: string | null } | null;
  asked: boolean;
  wall: string | null;
}

/** Something this board made, for the page with all pictures. */
export interface MadePicture {
  id: string;
  who: Who;
  file: string;
  at: number;
  emoji: string | null;
  look: { key: string; name: string; tint: Tint } | null;
}

export class DuoApiError extends Error {}

export const imageUrl = (file: string) => `${DUO_API_URL}/duo/img/${file}`;

/** Two people together come as GIFs. */
export const isMoving = (file: string) => file.endsWith('.gif');

/** GIF edges are jagged, so our own pages show its smooth copy. Chats still get the GIF. */
export const displayUrl = (file: string) => imageUrl(file.replace('.gif', '.webp'));

/** The copy for chats: small enough for them to play it and to take it as a sticker. */
export const chatUrl = (file: string) => imageUrl(file.replace(/\.(gif|png)$/, '-chat.$1'));

/** Best version of a picture that can be shown right now. */
export const pictureSrc = (picture?: Picture) => picture?.preview ?? (picture?.file ? displayUrl(picture.file) : null);

export async function callApi<T>(path: string, init: RequestInit = {}, token?: string): Promise<T> {
  let res: Response;
  try {
    res = await fetch(DUO_API_URL + path, {
      ...init,
      cache: 'no-store',
      headers: { ...init.headers, ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    });
  } catch {
    throw new DuoApiError('offline');
  }
  const body = await res.json().catch(() => null);
  if (!res.ok || !body?.success) throw new DuoApiError(body?.error || 'server_error');
  return body as T;
}

const request = <T>(path: string, init?: RequestInit, token?: string) => callApi<T>(`/duo${path}`, init, token);

export const json = (data: unknown): RequestInit => ({
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
});

function photoForm(photo: Blob, name = ''): RequestInit {
  const form = new FormData();
  form.append('photo', photo, 'photo.jpg');
  form.append('name', name);
  return { method: 'POST', body: form };
}

export const createRoom = (photo: Blob, name: string) =>
  request<{ code: string; token: string }>('/rooms', photoForm(photo, name));

export const joinRoom = (code: string, photo: Blob, name: string) =>
  request<{ token: string }>(`/rooms/${code}/join`, photoForm(photo, name));

export const getInvite = (code: string, opened = false) =>
  request<{ invite: Invite }>(`/invite/${code}${opened ? '?opened=1' : ''}`).then((r) => r.invite);

export const getBoard = (code: string, token: string) =>
  request<{ board: Board }>(`/rooms/${code}`, {}, token).then((r) => r.board);

/** Starts a picture. Past the free ones it is paid with the credits of the signed-in account, if that has Pro. */
export const cook = (code: string, token: string, who: Who, emoji: string, again: boolean) =>
  request<{ credits: number }>(
    `/rooms/${code}/cook`,
    json({ who, emoji, again, account: useAuthStore.getState().token ?? undefined }),
    token,
  ).then((r) => r.credits);

/** The place was taken. Lets the host know that one more would like to come. */
export const askIn = (code: string) => request(`/invite/${code}/ask`, { method: 'POST' });

/** Opens a wall for everybody else, with the host already on it. No token if it was open before. */
export const openWall = (code: string, token: string) =>
  request<{ code: string; token: string | null }>(`/rooms/${code}/wall`, { method: 'POST' }, token);

export const getPictures = (code: string, token: string) =>
  request<{ me: Role; friend: string | null; pictures: MadePicture[] }>(`/rooms/${code}/pictures`, {}, token);

export const deletePictures = (code: string, token: string, ids: string[]) => request(`/rooms/${code}/pictures/delete`, json({ ids }), token);

/** A new face next to the old one. Nobody sees it until it is chosen. */
export const drawNewFace = (code: string, token: string, photo: Blob) => request(`/rooms/${code}/avatar/new`, photoForm(photo), token);

export const getNewFace = (code: string, token: string) =>
  request<{ picture: Picture | null }>(`/rooms/${code}/avatar/new`, {}, token).then((r) => r.picture);

export const chooseFace = (code: string, token: string, takesNew: boolean) => request(`/rooms/${code}/avatar/choose`, json({ takesNew }), token);

/** "I'm in" for today's look. */
export const sayIn = (code: string, token: string) => request(`/rooms/${code}/today`, { method: 'POST' }, token);

export const replaceAvatar = (code: string, token: string, photo: Blob) =>
  request(`/rooms/${code}/avatar`, photoForm(photo), token);

/**
 * Opens this board in the iPhone app. The token travels behind the #, which browsers never send to a server.
 * Without the app the API sends people back here with #no-app.
 */
export const appUrl = (code: string, token: string) => `${DUO_API_URL}/duo/app/${code}#${token}`;

export const deleteRoom = (code: string, token: string) => request(`/rooms/${code}`, { method: 'DELETE' }, token);

/** Usage events decide whether the prototype lives, but must never get in the user's way. */
export const track = (code: string, token: string, type: 'invite_shared' | PictureUse) =>
  void request(`/rooms/${code}/event`, json({ type }), token).catch(() => {});

export const getToken = (code: string) => tokenOf('board', code);
export const saveToken = (code: string, token: string) => savePlace('board', code, token);
export const forgetRoom = (code: string) => forgetPlace('board', code);
export const latestRoom = (): string | null => listPlaces('board')[0]?.code ?? null;

/** Shrinks a photo in the browser so uploads stay quick on mobile data. */
export async function shrinkPhoto(file: File, maxSide = 1024): Promise<Blob> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('encode failed'))), 'image/jpeg', 0.88)
  );
}
