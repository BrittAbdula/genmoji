import { forgetRoom, getBoard } from '@/components/duo/api';
import { describePlace, listPlaces } from '@/lib/places';

export const isGone = (e: unknown) => ['not_a_member', 'room_not_found', 'wall_not_found'].includes((e as Error)?.message);

/** Boards from before the menu existed, or without a face when they were last open, have no name or face stored next to them. */
export async function describeBoards(): Promise<void> {
  await Promise.all(listPlaces('board').filter((b) => !b.me?.face || !b.name).map(async ({ code, token }) => {
    try {
      const board = await getBoard(code, token);
      const me = board.members.find((m) => m.role === board.me)!;
      const friend = board.members.find((m) => m.role !== board.me);
      describePlace('board', code, { name: friend?.name ?? '', face: friend?.avatar.file ?? null, me: { name: me.name, face: me.avatar.file } });
    } catch (e) {
      if (isGone(e)) forgetRoom(code);
    }
  }));
}
