import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Structured data as plain HTML, so crawlers find it without running scripts. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

/** A full-width block of color with the content centered in it. */
export function Band({ id, className, inner, children }: { id?: string; className?: string; inner?: string; children: ReactNode }) {
  return (
    <section id={id} className={cn('scroll-mt-14', className)}>
      <div className={cn('mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-12', inner)}>{children}</div>
    </section>
  );
}

export function Heading({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={cn('text-balance font-display text-[2.1rem] font-semibold leading-[1.08] md:text-[3.1rem]', className)}>{children}</h2>;
}

export interface Question { question: string; answer: string }

export const faqLd = (items: Question[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((it) => ({ '@type': 'Question', name: it.question, acceptedAnswer: { '@type': 'Answer', text: it.answer } })),
});

export function Faq({ title, items }: { title: string; items: Question[] }) {
  return (
    <Band id="faq" className="bg-brand-soft" inner="grid items-start gap-x-14 gap-y-6 py-14 md:grid-cols-[1fr_1.6fr] md:py-20">
      <Heading>{title}</Heading>
      <div className="min-w-0">
        {items.map((item, i) => (
          <details key={item.question} open={i === 0} className="group border-b-2 border-brand-sky py-4">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded py-1 text-lg font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
              {item.question}
              <span aria-hidden className="text-2xl leading-6 transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
            </summary>
            <p className="mt-2 max-w-[42em] text-pretty leading-relaxed">{item.answer}</p>
          </details>
        ))}
      </div>
    </Band>
  );
}
