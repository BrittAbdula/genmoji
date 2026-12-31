import { sceneSrc } from '@/components/home/scene';
import { cn } from '@/lib/utils';
import type { WaitlistCopy } from './copy';

/** The app as it will look, drawn with our own sample pair. */
export function PhonePicture({ copy, className }: { copy: WaitlistCopy; className?: string }) {
  return (
    <div aria-hidden className={cn('relative mx-auto w-[17rem] select-none', className)}>
      <div className="flex aspect-[9/18.5] flex-col items-center overflow-hidden rounded-[3rem] border-[10px] border-coal bg-[#9ED8FF] px-4 pb-6 text-center text-coal shadow-xl">
        <span className="mt-2.5 h-6 w-[5.5rem] shrink-0 rounded-full bg-coal" />
        <p className="mt-[5.6rem] whitespace-pre-line font-display text-[1.7rem] font-semibold leading-[1.12]">{copy.screenTitle}</p>
        {/* One of the two is still missing. */}
        <span className="relative -mx-2 my-auto block aspect-square w-[15rem]">
          {['[clip-path:inset(0_50%_0_0)]', '[clip-path:inset(0_0_0_50%)] animate-[outline-breathe_2.4s_ease-in-out_infinite] opacity-30 brightness-0 motion-reduce:animate-none'].map((half) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={half} src={sceneSrc('dino', true)} alt="" loading="lazy" className={cn('absolute inset-0 size-full', half)} />
          ))}
        </span>
        <span className="grid h-12 w-full shrink-0 place-items-center rounded-full bg-coal text-lg font-semibold text-white">{copy.screenButton}</span>
      </div>
      <div className="absolute -left-6 -right-6 top-[3.4rem] flex items-center gap-3 rounded-[1.4rem] bg-white/95 p-3 text-left text-coal shadow-lg">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="" className="size-10 shrink-0 rounded-xl" />
        <span className="min-w-0 flex-1 text-[15px] leading-tight"><b className="block truncate">{copy.nudgeFrom}</b><span className="block truncate">{copy.nudge}</span></span>
        <span className="self-start text-xs text-coal/70">{copy.now}</span>
      </div>
    </div>
  );
}
