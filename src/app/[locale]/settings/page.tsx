import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { getMineCopy } from '@/components/mine/copy';
import { SettingsPage } from '@/components/mine/settings-page';
import { siteConfig } from '@/lib/config';

export const runtime = 'edge';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return { title: `${getMineCopy(locale).settings} | ${siteConfig.name}`, robots: { index: false, follow: false } };
}

export default async function Page({ params }: Props) {
  setRequestLocale((await params).locale);
  return <SettingsPage />;
}
