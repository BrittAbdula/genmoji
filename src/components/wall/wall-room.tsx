"use client";

import { useCallback, useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { Camera, Link2 } from 'lucide-react';
import { shrinkPhoto } from '@/components/duo/api';
import { keepSelfie, selfieOf } from '@/components/duo/selfie';
import { PlaceBar } from '@/components/places/place-bar';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/routing';
import { savePlace } from '@/lib/places';
import { copyText } from '@/lib/sharing';
import { cn } from '@/lib/utils';
import {
  askDaily, deleteWall, figureUrl, forgetWall, joinWall, renameWall, reportPerson, retakeSelfie, saveWallToken, takeOff, trackWall, wallToken,
  type WallPerson,
} from './api';
import { getWallCopy, wallError } from './copy';
import { costumesOf, CREW_SIZE, type CostumeKey } from './costumes';
import { Crowd, type Figure } from './crowd';
import { FaceStep } from './face-step';
import { GroupPhoto } from './group-photo';
import { PersonSheet, type PersonActions } from './person-sheet';
import { useWall } from './use-wall';
import { WallPage } from './wall-page';

const big = 'h-[3.75rem] w-full whitespace-normal text-xl leading-tight';

/** One link for everybody. People on the wall see it and look after it, anyone else is asked onto it. */
export function WallRoom({ code }: { code: string }) {
  const locale = useLocale();
  const copy = getWallCopy(locale);
  // undefined = not read from storage yet
  const [token, setToken] = useState<string | null | undefined>(undefined);
  const { wall, seenBy, error, refresh } = useWall(code, token);
  const [picked, setPicked] = useState<CostumeKey | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  /** True from getting on the wall until the page is left. */
  const [isNew, setIsNew] = useState(false);
  /** Reported from here by somebody who is not on the wall. The server only remembers the others. */
  const [unseen, setUnseen] = useState<string[]>([]);
  const [isBusy, setIsBusy] = useState(false);

  useEffect(() => setToken(wallToken(code)), [code]);
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const me = wall?.people.find((p) => p.id === wall.me);
  // Taken off by the host, or by themselves on another tab.
  useEffect(() => {
    if (!wall || !token || wall.me || seenBy !== token) return;
    forgetWall(code);
    setToken(null);
    setIsNew(false);
  }, [wall, seenBy, token, code]);
  useEffect(() => {
    if (error?.message === 'wall_not_found') forgetWall(code);
  }, [error, code]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 5000);
    return () => clearTimeout(timer);
  }, [notice]);

  const share = useCallback(async (text: string, path = window.location.pathname) => {
    const url = window.location.origin + path;
    const copyLink = () => copyText(url).then(() => setNotice(copy.linkCopied), () => setNotice(copy.copyFailed));
    if (!navigator.share) return copyLink();
    try {
      await navigator.share({ text, url });
    } catch (e) {
      if ((e as Error).name !== 'AbortError') await copyLink();
    }
  }, [copy]);

  if (error?.message === 'wall_not_found') {
    return (
      <WallPage title={copy.gone} footer={<Button asChild variant="ink" className={big}><Link href="/wall">{copy.startOwn}</Link></Button>}>
        <Crowd crew={0} figures={[]} freeLabel={(key) => copy.freeAlt(copy.costumes[key])} />
      </WallPage>
    );
  }
  if (!wall || token === undefined) {
    return <WallPage title="" footer={error && <p role="alert">{wallError(copy, error)}</p>}><div className="aspect-[390/410]" aria-busy="true" /></WallPage>;
  }

  const isVisible = (p: WallPerson) => !p.hidden && !unseen.includes(p.id);
  const labelOf = (p: WallPerson) => copy.personAlt(p.name, copy.costumes[p.costume]);
  const figuresOf = (crew: number): Figure[] => wall.people.filter((p) => p.crew === crew && isVisible(p)).map((p) => ({
    costume: p.costume,
    src: p.file ? figureUrl(p.file) : null,
    label: labelOf(p),
    name: p.name,
    isMe: p.id === wall.me,
    photo: p.id === wall.me ? selfieOf(code) : null,
  }));
  const freeLabel = (key: CostumeKey) => copy.freeAlt(copy.costumes[key]);
  const openPerson = (crew: number) => (key: CostumeKey) => setOpen(wall.people.find((p) => p.crew === crew && p.costume === key)?.id ?? null);
  const sheetFor = wall.people.find((p) => p.id === open);

  const crews = [...new Set(wall.people.map((p) => p.crew))].sort((a, b) => b - a);
  const freeCostumes = wall.costumes.filter((c) => !c.taken).map((c) => c.key);
  const isFull = wall.crew === null;
  /** Ten are in and nobody has started the next ten. */
  const isFullHouse = isFull || (!crews.includes(wall.crew!) && wall.count > 0);

  const actions: PersonActions = {
    daily: async (person) => {
      const board = await askDaily(code, token!, person.id);
      if (board.token) savePlace('board', board.code, board.token);
      await refresh();
      return board.code;
    },
    shareBoard: (board) => share('', `${window.location.pathname.replace(/\/wall\/.*$/, '')}/duo/${board}/`),
    takeOff: async (person) => {
      await takeOff(code, token!, person.id);
      if (person.id === wall.me) {
        forgetWall(code);
        setIsNew(false);
        setToken(null);
      } else await refresh();
    },
    report: async (person) => {
      await reportPerson(code, token ?? null, person.id);
      setUnseen((all) => [...all, person.id]);
      setNotice(copy.reported);
    },
    retake: async (photo) => {
      await retakeSelfie(code, token!, photo);
      keepSelfie(code, photo);
      await refresh();
    },
    rename: async (name) => {
      await renameWall(code, token!, name);
      await refresh();
    },
    deleteWall: async () => {
      await deleteWall(code, token!);
      forgetWall(code);
      await refresh();
    },
  };

  const overlays = (
    <>
      {sheetFor && <PersonSheet copy={copy} locale={locale} wall={wall} person={sheetFor} actions={actions} onClose={() => setOpen(null)} />}
      {isPhotoOpen && (
        <GroupPhoto
          copy={copy}
          figures={wall.people.filter((p) => p.file && isVisible(p)).map((p) => ({ p, slot: costumesOf(p.crew).indexOf(p.costume) }))
            .sort((a, b) => a.p.crew - b.p.crew || a.slot - b.slot).map(({ p }) => figureUrl(p.file!))}
          isFullCrew={wall.count === CREW_SIZE && crews.length === 1}
          onUse={(use) => trackWall(code, token, use)}
          onClose={() => setIsPhotoOpen(false)}
        />
      )}
      {notice && <p role="alert" className="fixed inset-x-4 bottom-6 z-[60] mx-auto w-fit max-w-sm rounded-full bg-foreground px-5 py-3 text-center text-sm font-medium text-background shadow-lg">{notice}</p>}
    </>
  );

  // Somebody with the link who is not on the wall yet.
  if (!me) {
    const choice = picked && freeCostumes.includes(picked) ? picked : freeCostumes[0] ?? null;
    const crowds = [...(isFull ? [] : [wall.crew!]), ...crews.filter((c) => c !== wall.crew)].map((crew) => (
      <Crowd
        key={crew}
        crew={crew}
        figures={figuresOf(crew)}
        picked={crew === wall.crew ? choice : null}
        you={copy.you}
        freeLabel={freeLabel}
        onFigure={openPerson(crew)}
        onFree={crew === wall.crew ? setPicked : undefined}
      />
    ));
    return (
      <WallPage
        title={isFull ? copy.allFull : copy.savedSpot(wall.host)}
        note={isFull ? null : copy.linkNote}
        below={crowds.slice(1)}
        footer={choice ? (
          <>
            <p className="text-base font-medium">{copy.pickHint}</p>
            <FaceStep
              copy={copy}
              costume={choice}
              onTaken={refresh}
              onSubmit={async (visitor, photo) => {
                const joined = await joinWall(code, visitor);
                saveWallToken(code, joined.token);
                if (photo) keepSelfie(code, photo);
                setIsNew(true);
                setToken(joined.token);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </>
        ) : (
          <Button asChild variant="ink" className={big}><Link href="/wall">{copy.startOwn}</Link></Button>
        )}
      >
        {crowds[0]}
        {overlays}
      </WallPage>
    );
  }

  const myself = me.status === 'failed' ? 'failed' : me.file ? 'in' : 'drawing';
  const isAlone = wall.people.length === 1;
  const onTheirWay = wall.people.find((p) => p.id !== wall.me && p.status === 'drawing');
  const left = freeCostumes.length;
  const title = myself === 'failed' ? copy.photoFailed
    : myself === 'drawing' ? copy.dressing
    : isNew && !wall.isHost ? copy.youreIn(me.number)
    : isFullHouse ? copy.fullHouse
    : isAlone ? copy.justYou
    : wall.count === 1 && onTheirWay ? copy.gettingDressed(onTheirWay.name)
    : copy.whosNext(wall.count);
  const note = myself === 'failed' ? copy.photoFailedNote
    : isFull ? copy.allFull
    : isFullHouse ? copy.newCostumes
    : isAlone ? copy.justYouNote
    : left === 1 ? copy.oneMore : copy.costumesLeft(left);
  const invite = async () => {
    trackWall(code, token, 'wall_shared');
    await share(copy.shareText(me.name));
  };
  const takePhoto = () => {
    trackWall(code, token, 'photo_taken');
    setIsPhotoOpen(true);
  };
  // The newest ten first. The next ten only show up once somebody has started them.
  const crowds = crews.map((crew) => <Crowd key={crew} crew={crew} figures={figuresOf(crew)} freeLabel={freeLabel} onFigure={openPerson(crew)} onFree={invite} />);
  const asking = wall.pairs.filter((p) => p.state === 'from').map((p) => wall.people.find((person) => person.id === p.person)).filter((p) => !!p);

  return (
    <WallPage
      bar={<PlaceBar kind="wall" code={code} name={wall.name ?? copy.crewOf(wall.host)} face={me.file ? figureUrl(me.file) : null} />}
      title={title}
      note={myself === 'drawing' ? copy.dressingNote : note}
      below={crowds.slice(1)}
      footer={(
        <>
          {asking.map((person) => (
            <div key={person.id} className="flex items-center gap-3 rounded-[1.75rem] bg-background p-2.5 pl-4 text-left text-foreground">
              <p className="min-w-0 flex-1 text-pretty font-semibold leading-snug">{copy.asksYou(person.name)}</p>
              <Button
                variant="ink"
                className="h-11 shrink-0 px-5 text-base"
                disabled={isBusy || !me.file}
                onClick={async () => {
                  setIsBusy(true);
                  try {
                    window.location.assign(`${window.location.pathname.replace(/\/wall\/.*$/, '')}/duo/${await actions.daily(person)}/`);
                  } catch (e) {
                    setNotice(wallError(copy, e));
                    setIsBusy(false);
                  }
                }}
              >
                {copy.imIn}
              </Button>
            </div>
          ))}
          {myself === 'failed' && me.canRetake && <RetakeButton label={isBusy ? copy.onTheWay : copy.tryAnother} onPhoto={async (file) => {
            setIsBusy(true);
            try {
              await actions.retake(await shrinkPhoto(file).catch(() => { throw new Error('bad_photo'); }));
            } catch (e) {
              setNotice(wallError(copy, e));
            } finally {
              setIsBusy(false);
            }
          }} />}
          {isFullHouse && myself === 'in' && <Button variant="ink" className={big} onClick={takePhoto}><Camera className="!size-6" aria-hidden />{copy.takePhoto}</Button>}
          {!isFull && myself !== 'failed' && (
            <Button variant={isFullHouse && myself === 'in' ? 'ink-outline' : 'ink'} className={cn(big, isFullHouse && myself === 'in' && 'h-12 text-base')} onClick={invite}>
              <Link2 className={isFullHouse ? undefined : '!size-6'} aria-hidden />{isAlone ? copy.sendLink : isNew && !wall.isHost ? copy.pullIn : copy.getMore}
            </Button>
          )}
          {!isFullHouse && wall.count > 1 && <Button variant="ink-outline" className="h-12 w-full text-base" onClick={takePhoto}><Camera aria-hidden />{copy.takePhoto}</Button>}
          {!wall.isHost && myself === 'in' && (
            <div className="flex flex-wrap items-center justify-center gap-x-1">
              <Button asChild variant="ghost" className="h-11 rounded-full px-4 text-base font-semibold hover:bg-ink/10 hover:text-ink"><Link href="/wall">{copy.startOwn}</Link></Button>
              <Button variant="ghost" className="h-11 rounded-full px-4 text-base hover:bg-ink/10 hover:text-ink" onClick={() => setOpen(me.id)}>{copy.takeMeOff}</Button>
            </div>
          )}
        </>
      )}
    >
      {crowds[0]}
      {overlays}
    </WallPage>
  );
}

function RetakeButton({ label, onPhoto }: { label: string; onPhoto: (file: File) => void }) {
  return (
    <label className={cn('inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-ink px-6 font-semibold text-paper focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2', big)}>
      <input
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (file) onPhoto(file);
        }}
      />
      <Camera className="size-6" aria-hidden />{label}
    </label>
  );
}
