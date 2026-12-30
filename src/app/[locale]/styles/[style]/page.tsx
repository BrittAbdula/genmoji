import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getLibraryCopy } from '@/components/library/copy';
import { readable, styleCards, styleName } from '@/components/library/groups';
import { MakerForm, MakerSteps } from '@/components/library/maker';
import { LibraryHeading, PageHead, Pills } from '@/components/library/parts';
import { PictureWall } from '@/components/library/picture-wall';
import { Band } from '@/components/site/blocks';
import { siteConfig } from '@/lib/config';
import { tryPictures } from '@/lib/pictures';
import { pageMetadata } from '@/lib/seo';
import { STYLES, styleImage } from '@/lib/styles';

export const runtime = 'edge';

type Props = { params: Promise<{ locale: string; style: string }>; searchParams: Promise<{ prompt?: string | string[] }> };

const translator = (locale: string) => getTranslations({ locale, namespace: 'generator.models' });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, style } = await params;
  const known = STYLES.find((s) => s.id === style);
  if (!known) return { title: readable(style), robots: { index: false } };
  const text = getLibraryCopy(locale).detail.styles;
  const name = styleName(await translator(locale), style);
  const english = locale === 'en';
  return pageMetadata({
    title: english ? `${known.seoTitle} | ${siteConfig.name}` : text.metaTitle(name),
    description: english ? known.seoDescription : text.metaDescription(name),
    path: `/styles/${style}`,
    locale,
  });
}

export default async function StylePage({ params, searchParams }: Props) {
  const { locale, style } = await params;
  setRequestLocale(locale);
  const known = STYLES.find((s) => s.id === style);
  if (!known) notFound();
  const { prompt } = await searchParams;
  const copy = getLibraryCopy(locale);
  const t = await translator(locale);
  const name = styleName(t, style);
  const path = `/styles/${style}`;
  const first = await tryPictures({ model: style }, locale, 'quality');

  return (
    <main>
      <PageHead
        locale={locale}
        crumbs={[{ name: copy.pages.styles.name, path: '/styles' }, { name, path }]}
        title={copy.detail.styles.title(name)}
        intro={locale === 'en' ? known.seoDescription : copy.detail.styles.intro(name)}
        // eslint-disable-next-line @next/next/no-img-element
        art={<img src={styleImage(style)} alt={name} width={176} height={176} className="hidden size-44 shrink-0 rounded-[2rem] object-contain sm:block" />}
      />
      <MakerForm copy={copy} model={style} path={path} prompt={typeof prompt === 'string' ? prompt.slice(0, 200) : undefined} />
      {!!known.subStyles && (
        <Band inner="pb-10 pt-4">
          <ul className="grid grid-cols-3 gap-4 text-center sm:grid-cols-5 lg:grid-cols-9">
            {known.subStyles.map((sub) => (
              // eslint-disable-next-line @next/next/no-img-element
              <li key={sub.id} className="text-sm font-semibold"><img src={sub.image} alt="" width={96} height={96} loading="lazy" className="mx-auto mb-2 size-20 object-contain" />{sub.name}</li>
            ))}
          </ul>
        </Band>
      )}
      {!!first?.emojis.length && (
        <Band inner="pb-12 pt-4 md:pb-16">
          <LibraryHeading className="mb-6">{copy.recent}</LibraryHeading>
          <PictureWall query={{ model: style }} first={first} />
        </Band>
      )}
      <MakerSteps copy={copy} />
      <Band inner="py-10 md:py-14">
        <LibraryHeading className="mb-6">{copy.others.styles}</LibraryHeading>
        <Pills items={styleCards(t)} current={path} />
      </Band>
    </main>
  );
}
