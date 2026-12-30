import { Brush } from 'lucide-react';
import { cn } from '@/lib/utils';

/** A brush going round and round a photo while it is sent and drawn. Goes on top of a round picture. The text color is that of the dots. */
export function BrushRing({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('pointer-events-none absolute -inset-[7%] block text-background animate-[spin_2.1s_linear_infinite] motion-reduce:animate-none', className)}>
      <svg viewBox="0 0 100 100" className="size-full overflow-visible" fill="none" strokeLinecap="round">
        <circle cx="50" cy="50" r="48" className="stroke-current" strokeWidth="2.4" strokeDasharray="0.1 5.93" />
        <circle cx="50" cy="50" r="48" className="stroke-ink" strokeWidth="2.8" pathLength={100} strokeDasharray="30 70" transform="rotate(-198 50 50)" />
      </svg>
      <span className="absolute left-1/2 top-[2%] grid size-[max(1.5rem,17%)] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink text-background">
        <Brush className="size-[58%] rotate-90" strokeWidth={2.4} />
      </span>
    </span>
  );
}
