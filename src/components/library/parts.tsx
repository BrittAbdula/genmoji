import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { JsonLd } from '@/components/site/blocks';
import { Link } from '@/i18n/routing';
import { buildCanonicalUrl } from '@/lib/seo';
import { smallPicture } from '@/lib/pictures';
import { cn } from '@/lib/utils';
import type { Emoji } from '@/types/emoji';
import { getLibraryCopy } from './copy';

export interface Crumb { name: string; path: string }

/** Where you are, as links and as structured data. The last crumb is the page itself. */
export function PageCrumbs({ locale, crumbs }: { locale: string; crumbs: Crumb[] }) {
  const trail = [{ name: getLibraryCopy(locale).home, path: '/' }, ...crumbs];
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-[1240px] px-4 pt-3 sm:px-6 md:pt-5 lg:px-12">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: trail.map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, name: crumb.name, item: buildCanonicalUrl(crumb.path, locale) })),
      }} />
      <ol className="flex items-center gap-1 text-sm font-medium">
        {trail.map((crumb, i) => (
          <li key={crumb.path} className={cn('flex items-center gap-1', i < trail.length - 1 ? 'shrink-0' : 'min-w-0')}>
            {i > 0 && <ChevronRight className="size-4 shrink-0 opacity-60" aria-hidden />}
            {i < trail.length - 1
              ? <Link href={crumb.path} className="rounded py-1 underline-offset-4 hover:underline">{crumb.name}</Link>
              : <span aria-current="page" className="truncate py-1 opacity-75">{crumb.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Top of every library page. */
export function PageHead({ locale, crumbs, title, intro, art }: {
  locale: string;
  crumbs: Crumb[];
  title: string;
  intro?: string;
  art?: ReactNode;
}) {
  return (
    <header className="bg-brand-sky text-ink">
      <PageCrumbs locale={locale} crumbs={crumbs} />
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-4 pb-9 pt-4 sm:px-6 md:pb-12 md:pt-6 lg:px-12">
        <div className="min-w-0">
          <h1 className="max-w-[18em] text-balance font-display text-[2.2rem] font-semibold leading-[1.08] md:text-[3.4rem]">{title}</h1>
          {intro && <p className="mt-3 max-w-[36em] text-pretty text-lg md:text-xl">{intro}</p>}
        </div>
        {art}
      </div>
    </header>
  );
}

export function EmojiTile({ emoji, eager }: { emoji: Emoji; eager?: boolean }) {
  return (
    <Link href={`/emoji/${emoji.slug}`} className="group block rounded-[1.75rem] outline-none focus-visible:ring-[3px] focus-visible:ring-ring">
      <span className="grid aspect-square place-items-center overflow-hidden rounded-[1.75rem] bg-brand-soft p-4 transition-colors group-hover:bg-brand-sky">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={smallPicture(emoji.image_url)}
          alt={emoji.prompt ? `${emoji.prompt} genmoji` : 'Genmoji'}
          width={200}
          height={200}
          loading={eager ? 'eager' : 'lazy'}
          className="size-full rounded-2xl object-contain transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transform-none"
        />
      </span>
      <span className="mt-2 line-clamp-2 px-2 text-sm leading-snug">{emoji.prompt}</span>
    </Link>
  );
}

export const tileGrid = 'grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 md:grid-cols-4 md:gap-x-4 lg:grid-cols-6';

const TINTS = ['sun', 'rose', 'leaf', 'sky', 'lilac', 'peach'];

export interface Card { href: string; name: string; note?: string; art: ReactNode }

/** Big colorful doors into a group of pages. */
export function Cards({ items, className }: { items: Card[]; className?: string }) {
  return (
    <ul className={cn('grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4', className)}>
      {items.map((item, i) => (
        <li key={item.href}>
          <Link
            href={item.href}
            data-tint={TINTS[i % TINTS.length]}
            className="tinted group flex h-full flex-col rounded-[2rem] p-5 text-ink outline-none transition-transform duration-200 hover:-translate-y-1 focus-visible:ring-[3px] focus-visible:ring-ring motion-reduce:transform-none md:p-6"
          >
            <span className="grid h-24 place-items-center text-[4rem] leading-none transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transform-none md:h-36 md:text-[6rem]">{item.art}</span>
            <span className="mt-4 font-display text-xl font-semibold leading-tight md:text-2xl">{item.name}</span>
            {item.note && <span className="mt-1 text-sm">{item.note}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Small doors, for long lists and for "the others". */
export function Pills({ items, current }: { items: Card[]; current?: string }) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            aria-current={item.href === current ? 'page' : undefined}
            className="inline-flex h-12 items-center gap-2.5 rounded-full bg-brand-soft px-5 font-semibold outline-none transition-colors hover:bg-brand-sky focus-visible:ring-[3px] focus-visible:ring-ring aria-[current=page]:bg-brand-sun aria-[current=page]:text-coal"
          >
            <span aria-hidden className="grid size-7 place-items-center text-xl leading-none">{item.art}</span>
            {item.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export const LibraryHeading = ({ children, className }: { children: ReactNode; className?: string }) => (
  <h2 className={cn('text-balance font-display text-[1.7rem] font-semibold leading-tight md:text-[2.3rem]', className)}>{children}</h2>
);
