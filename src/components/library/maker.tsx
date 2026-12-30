import { UnifiedGenmojiGenerator } from '@/components/unified-genmoji-generator';
import { Band } from '@/components/site/blocks';
import { Link } from '@/i18n/routing';
import type { LibraryCopy } from './copy';

/** The typed-emoji form with a few ideas under it. An idea fills in the form through the address. */
export function MakerForm({ copy, model, prompt, path }: { copy: LibraryCopy; model: string; prompt?: string; path: string }) {
  return (
    <>
      <Band id="make" className="overflow-hidden bg-brand-sun" inner="pt-10 md:pt-14">
        <UnifiedGenmojiGenerator variant="home" initialPrompt={prompt} init_model={model as never} />
      </Band>
      <Band inner="flex flex-wrap items-center gap-2.5 py-8">
        <h2 className="mr-2 font-display text-xl font-semibold">{copy.ideasTitle}</h2>
        {copy.ideas.map((idea) => (
          <Link key={idea} href={`${path}?prompt=${encodeURIComponent(idea)}`} scroll={false} rel="nofollow" className="rounded-full bg-brand-soft px-4 py-2.5 font-medium outline-none transition-colors hover:bg-brand-sky focus-visible:ring-2 focus-visible:ring-ring">{idea}</Link>
        ))}
      </Band>
    </>
  );
}

export function MakerSteps({ copy }: { copy: LibraryCopy }) {
  return (
    <Band className="bg-brand-soft" inner="py-12 md:py-16">
      <h2 className="font-display text-[1.7rem] font-semibold leading-tight md:text-[2.3rem]">{copy.stepsTitle}</h2>
      <ol className="mt-7 grid gap-7 md:grid-cols-3">
        {copy.steps.map((step, i) => (
          <li key={step.title} className="flex gap-4">
            <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-sky font-display text-xl font-semibold text-ink">{i + 1}</span>
            <div className="min-w-0 pt-1.5"><h3 className="text-lg font-semibold leading-snug">{step.title}</h3><p className="mt-1 text-pretty">{step.body}</p></div>
          </li>
        ))}
      </ol>
    </Band>
  );
}
