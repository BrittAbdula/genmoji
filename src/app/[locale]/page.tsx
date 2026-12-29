import Script from 'next/script';
import type { ReactNode } from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { COMMUNITY, getHomeCopy } from '@/components/home/copy';
import { HeroStage } from '@/components/home/hero-stage';
import { Scene } from '@/components/home/scene';
import { Button } from '@/components/ui/button';
import { UnifiedGenmojiGenerator } from '@/components/unified-genmoji-generator';
import { Link } from '@/i18n/routing';
import { getEmojiGroups } from '@/lib/api';
import { siteConfig } from '@/lib/config';
import { buildAlternates } from '@/lib/seo';
import { cn } from '@/lib/utils';

// Cloudflare Pages requires Edge Runtime for dynamic routes
export const runtime = 'edge';

// 启用 ISR: 每 60 秒重新生成一次页面
export const revalidate = 60;

// 移除 force-static 以允许动态更新
// export const dynamic = 'force-static';
// export const dynamicParams = false;

type Props = {
  params: Promise<{ locale: string }>;
};

// 生成元数据
export async function generateMetadata(props: Props) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations('seo');

  return {
    title: t('title'),
    description: t('defaultTitle'),
    openGraph: {
      title: t('title'),
      description: t('defaultTitle'),
      type: 'website',
      images: [
        {
          url: `${siteConfig.url}/og-image.png`,
          width: 1200,
          height: 630,
          alt: t('title'),
        }
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('defaultTitle'),
      images: [`${siteConfig.url}/og-image.png`],
    },
    alternates: buildAlternates('/', locale),
  };
}

export default async function Home(props: Props) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const copy = getHomeCopy(locale);
  const t = await getTranslations();
  // The page works without the category links, so an API hiccup only hides them.
  const categories = await getEmojiGroups(locale).then((groups) => groups.categories.filter((c) => c.count), () => []);

  // FAQ 结构化数据
  const tFaq = await getTranslations('faq');
  const faqItems = tFaq.raw('items') as Array<{ question: string; answer: string }>;
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((it) => ({
      '@type': 'Question',
      name: it.question,
      acceptedAnswer: { '@type': 'Answer', text: it.answer }
    }))
  };
  const webSiteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Genmoji Online',
    url: siteConfig.url,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteConfig.url}/gallery?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };
  const orgLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Genmoji Online',
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    sameAs: [
      'https://twitter.com/genmojionline',
      'https://instagram.com/genmojionline'
    ]
  };

  return (
    <main>
      <Script id="ld-faq" type="application/ld+json">{JSON.stringify(faqLd)}</Script>
      <Script id="ld-website" type="application/ld+json">{JSON.stringify(webSiteLd)}</Script>
      <Script id="ld-org" type="application/ld+json">{JSON.stringify(orgLd)}</Script>

      <Band className="bg-brand-sky text-ink" inner="grid items-center gap-x-14 gap-y-8 pb-12 pt-4 md:grid-cols-2 md:pb-20 md:pt-10">
        <div className="flex min-w-0 flex-col items-center gap-5 text-center md:items-start md:text-left">
          <h1
            className={cn(
              'text-balance font-display font-semibold',
              // Chinese and Japanese titles have long unbreakable runs, so they are set smaller.
              locale === 'zh' || locale === 'ja'
                ? 'text-[1.75rem] leading-[1.2] sm:text-[2.3rem] md:text-[1.75rem] lg:text-[2.3rem] xl:text-[2.9rem]'
                : 'text-[2.35rem] leading-[1.06] tracking-tight md:text-[2.8rem] lg:text-[3.6rem] xl:text-[4rem]',
            )}
          >
            {copy.title}
          </h1>
          <p className="max-w-[30em] text-pretty text-lg md:text-xl">{copy.subtitle}</p>
          <div className="flex flex-wrap justify-center gap-3 md:justify-start">
            <Button asChild variant="ink" className="h-14 px-5 text-base sm:px-7 sm:text-lg"><Link href="/duo">{copy.selfie}</Link></Button>
            <Button asChild variant="ink-outline" className="h-14 px-5 text-base sm:px-6 sm:text-lg"><a href="#describe">{copy.describe}</a></Button>
          </div>
          <p>{copy.promise}</p>
        </div>
        <HeroStage copy={{ pickEmoji: copy.pickEmoji, selfieAlt: copy.selfieAlt, scenes: copy.scenes }} />
      </Band>

      <Band id="describe" className="bg-brand-sun" inner="pt-12 md:pt-16">
        <UnifiedGenmojiGenerator variant="home" />
      </Band>

      <Band className="bg-primary text-white" inner="grid items-center gap-x-16 gap-y-10 py-12 md:grid-cols-2 md:py-20">
        <div className="flex min-w-0 flex-col gap-7">
          <Heading>{copy.together.title}</Heading>
          <ol className="flex flex-col gap-5 text-lg">
            {copy.together.steps.map((step) => (
              <li key={step.title}>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
        {/* What it is for: the chat it ends up in. */}
        <div className="flex min-w-0 flex-col gap-3 rounded-[2rem] bg-white p-4 text-coal md:p-6">
          <p className="max-w-[80%] self-end rounded-[1.4rem] rounded-br-md bg-primary px-4 py-2.5 text-white">{copy.together.chat[0]}</p>
          <p className="max-w-[80%] self-start rounded-[1.4rem] rounded-bl-md bg-[#ECEEF2] px-4 py-2.5">{copy.together.chat[1]}</p>
          <Scene name="cake" alt={copy.scenes.cake.alt} className="ml-auto size-44 md:size-52" />
          <Scene name="crown" alt={copy.scenes.crown.alt} className="size-44 md:size-52" />
          <p className="max-w-[80%] self-start rounded-[1.4rem] rounded-bl-md bg-[#ECEEF2] px-4 py-2.5">{copy.together.chat[2]}</p>
        </div>
      </Band>

      <Band id="community" inner="flex flex-col gap-8 py-12 md:py-20">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <Heading>{copy.community.title}</Heading>
          <Link href="/gallery" className="py-2 text-lg font-semibold underline decoration-2 underline-offset-4">{copy.community.all}</Link>
        </div>
        <ul className="grid grid-cols-3 gap-x-3 gap-y-7 sm:grid-cols-4 lg:grid-cols-6">
          {COMMUNITY.map((slug, i) => (
            <li key={slug}>
              <Link href={`/emoji/${slug}`} className="group flex flex-col items-center gap-2.5 text-center leading-tight">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/home/${slug}.webp`} alt="" width={256} height={256} loading="lazy" className="aspect-square w-full max-w-32 object-contain transition-transform group-hover:-translate-y-1 motion-reduce:transition-none" />
                {copy.community.names[i]}
              </Link>
            </li>
          ))}
        </ul>
        <div className="grid gap-x-14 gap-y-8 md:grid-cols-2">
          {categories.length > 0 && (
            <LinkList title={copy.community.categories} links={categories.map((c) => ({ href: `/category/${c.name}`, label: categoryLabel(c) }))} />
          )}
          <LinkList title={copy.community.styles} links={STYLES.map((id) => ({ href: `/styles/${id}`, label: t(`generator.models.${id}.name`) }))} />
        </div>
      </Band>

      <Band id="faq" className="bg-brand-soft" inner="grid items-start gap-x-14 gap-y-6 py-12 md:grid-cols-[1fr_1.6fr] md:py-20">
        <Heading>{tFaq('title')}</Heading>
        <div className="min-w-0">
          {faqItems.map((item, i) => (
            <details key={item.question} open={i === 0} className="group border-b-2 border-brand-sky py-4">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded py-1 text-lg font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                {item.question}
                <span aria-hidden className="text-2xl leading-6 transition-transform group-open:rotate-45 motion-reduce:transition-none">+</span>
              </summary>
              {item.answer.split('\n').map((line, n) => <p key={n} className="mt-2 text-pretty leading-relaxed">{line}</p>)}
            </details>
          ))}
        </div>
      </Band>

      <Band className="bg-brand-sky text-ink" inner="grid items-end gap-x-14 gap-y-4 pt-12 md:grid-cols-2 md:pt-16">
        <div className="flex min-w-0 flex-col items-center gap-6 text-center md:items-start md:self-center md:pb-10 md:text-left">
          <h2 className="text-balance font-display text-[2.35rem] font-semibold leading-[1.06] md:text-[3.4rem]">{copy.closing.title}</h2>
          <Button asChild variant="ink" className="h-14 px-7 text-lg"><Link href="/duo">{copy.selfie}</Link></Button>
        </div>
        <Scene name="taco" alt={copy.scenes.taco.alt} className="mx-auto size-64 md:size-80" />
      </Band>
    </main>
  );
}

const STYLES = [
  'genmoji', 'sticker', '3d', 'claymation', 'pixel', 'handdrawn', 'origami',
  'liquid-metal', 'cross-stitch', 'steampunk', 'doodle', 'chibi', 'plushie', 'flower-petals',
] as const;

/** English has no translation in the API, only the id: people_body is "People & body". */
function categoryLabel({ name, translated_name }: { name: string; translated_name: string }) {
  if (translated_name !== name) return translated_name;
  return name.charAt(0).toUpperCase() + name.slice(1).replace('_', ' & ');
}

/** A full-width block of color with the content centered in it. */
function Band({ id, className, inner, children }: { id?: string; className?: string; inner?: string; children: ReactNode }) {
  return (
    <section id={id} className={cn('scroll-mt-14', className)}>
      <div className={cn('mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-12', inner)}>{children}</div>
    </section>
  );
}

function Heading({ children }: { children: ReactNode }) {
  return <h2 className="text-balance font-display text-[2rem] font-semibold leading-[1.1] md:text-[2.8rem]">{children}</h2>;
}

function LinkList({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <h3 className="mb-3 text-lg font-semibold">{title}</h3>
      <ul className="flex flex-wrap gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="inline-flex min-h-11 items-center rounded-full bg-brand-soft px-4 font-medium transition-colors hover:bg-brand-sky">{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
