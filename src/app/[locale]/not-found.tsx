import { getLocale } from 'next-intl/server';
import { getLibraryCopy } from '@/components/library/copy';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/routing';

export default async function NotFound() {
  const { notFound, makers } = getLibraryCopy(await getLocale());
  return (
    <main className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-24 text-center">
      <span aria-hidden className="text-7xl">🫥</span>
      <h1 className="text-balance font-display text-4xl font-semibold">{notFound.title}</h1>
      <p className="text-lg">{notFound.body}</p>
      <Button asChild variant="ink" className="h-12 px-7 text-base"><Link href="/genmoji-maker">{makers.genmoji.name}</Link></Button>
    </main>
  );
}
