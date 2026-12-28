import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { DuoStart } from '@/components/duo/duo-start';
import { getCopy } from '@/components/duo/copy';

export const runtime = 'edge';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const copy = getCopy((await params).locale);
  return { title: copy.startTitle, description: copy.startBody, robots: { index: false, follow: false } };
}

export default async function DuoPage({ params }: Props) {
  setRequestLocale((await params).locale);
  return <DuoStart />;
}
