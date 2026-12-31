import { cn } from '@/lib/utils';
import { costumesOf, PERSON_HEIGHT, PLACES, sampleUrl, WALL } from './costumes';

/** Ten made-up people, all of them in. For our own pages. */
export function SampleCrowd({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('relative mx-auto block aspect-[390/410] w-full', className)}>
      {costumesOf(0).map((key, slot) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={key}
          src={sampleUrl(key)}
          alt=""
          loading="lazy"
          style={{
            left: `${(PLACES[slot][0] / WALL.width) * 100}%`,
            bottom: `${((WALL.height - PLACES[slot][1]) / WALL.height) * 100}%`,
            height: `${(PERSON_HEIGHT / WALL.height) * 100}%`,
          }}
          className="absolute w-auto max-w-none -translate-x-1/2"
        />
      ))}
    </span>
  );
}
