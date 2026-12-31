"use client";

import { useEffect, useState } from 'react';
import { ChevronDown, Plus, Settings } from 'lucide-react';
import { useLocale } from 'next-intl';
import { imageUrl } from '@/components/duo/api';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { getWallCopy } from '@/components/wall/copy';
import { Link } from '@/i18n/routing';
import { listPlaces, openPlace, pathOf, type Place, type PlaceKind } from '@/lib/places';
import { cn } from '@/lib/utils';
import { getPlacesCopy } from './copy';
import { describeBoards } from './describe';
import { WhosComing } from './whos-coming';

interface PlaceBarProps {
  kind: PlaceKind;
  code: string;
  /** What this board or wall is called. */
  name: string;
  /** My own picture here. */
  face: string | null;
}

const round = 'grid size-12 shrink-0 place-items-center rounded-full bg-background/60 outline-none transition-colors hover:bg-background/80 focus-visible:ring-2 focus-visible:ring-ring';

/** Me on the left, where I am in the middle, somebody new on the right. */
export function PlaceBar({ kind, code, name, face }: PlaceBarProps) {
  const locale = useLocale();
  const copy = getPlacesCopy(locale);
  const wallCopy = getWallCopy(locale);
  const [places, setPlaces] = useState<Place[]>([]);
  const [isAsking, setIsAsking] = useState(false);

  useEffect(() => openPlace(kind, code), [kind, code]);
  const showPlaces = () => {
    const read = () => setPlaces(listPlaces().slice(0, 8));
    read();
    void describeBoards().then(read);
  };
  const nameOf = (place: Place) => place.name || (place.kind === 'wall' ? (place.isHost && place.me ? wallCopy.crewOf(place.me.name) : copy.wallNote) : copy.justYou);
  const pictureOf = (place: Place) => place.face && imageUrl(place.kind === 'wall' ? place.face.replace('.png', '.webp') : place.face);

  return (
    <nav aria-label={copy.switchTo} className="mx-auto flex max-w-[62rem] items-center justify-between gap-2 px-4 pt-1">
      <Link href="/pictures" aria-label={copy.yourPictures} title={copy.yourPictures} className={round}>
        {face ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={face} alt="" className={cn('size-10 rounded-full bg-background object-cover', kind === 'wall' && 'object-[50%_10%]')} />
        ) : <Settings className="size-5" aria-hidden />}
      </Link>

      <DropdownMenu onOpenChange={(isOpen) => { if (isOpen) showPlaces(); }}>
        <DropdownMenuTrigger className="flex h-12 min-w-0 items-center gap-1.5 rounded-full bg-background/60 pl-5 pr-3.5 font-semibold outline-none transition-colors hover:bg-background/80 focus-visible:ring-2 focus-visible:ring-ring">
          <span className="truncate">{name}</span><ChevronDown className="size-4 shrink-0" strokeWidth={2.8} aria-hidden />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="center" className="w-[min(22rem,calc(100vw-2rem))] rounded-[2rem] border-0 p-2 shadow-xl">
          {places.map((place) => {
            const picture = pictureOf(place);
            const isHere = place.kind === kind && place.code === code;
            return (
              <DropdownMenuItem key={place.kind + place.code} asChild className={cn('gap-3.5 rounded-3xl p-2', isHere && 'bg-accent')}>
                <Link href={pathOf(place)} aria-current={isHere ? 'page' : undefined}>
                  <span className="size-14 shrink-0 overflow-hidden rounded-[1.25rem]" style={{ backgroundColor: `hsl(var(--tint-${place.kind === 'wall' ? 'lilac' : 'sky'}))` }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {picture && <img src={picture} alt="" className={cn('size-full object-cover', place.kind === 'wall' && 'object-[50%_8%]')} />}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-lg font-bold leading-tight">{isHere ? name : nameOf(place)}</span>
                    <span className="block text-sm text-foreground/70">{place.kind === 'wall' ? copy.wallNote : copy.boardNote}</span>
                  </span>
                </Link>
              </DropdownMenuItem>
            );
          })}
          <DropdownMenuItem onSelect={() => setIsAsking(true)} className="gap-3.5 rounded-3xl p-2 text-lg font-bold">
            <span className="grid size-14 shrink-0 place-items-center rounded-[1.25rem] bg-brand-soft"><Plus className="!size-6" aria-hidden /></span>{copy.someoneNew}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <button type="button" onClick={() => setIsAsking(true)} aria-label={copy.someoneNew} title={copy.someoneNew} className={round}><Plus className="size-6" aria-hidden /></button>
      <WhosComing open={isAsking} onOpenChange={setIsAsking} />
    </nav>
  );
}
