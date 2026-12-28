import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { DuoRoom } from '@/components/duo/duo-room';
import { getInvite, imageUrl } from '@/components/duo/api';
import { getCopy } from '@/components/duo/copy';
import { siteConfig } from '@/lib/config';

export const runtime = 'edge';

type Props = { params: Promise<{ locale: string; code: string }> };

// The invite link is mostly seen as a chat preview, so it shows who is asking.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, code } = await params;
  const copy = getCopy(locale);
  const invite = await getInvite(code).catch(() => null);
  const title = invite?.name ? copy.inviteTitle(invite.name) : copy.startTitle;
  const description = invite ? copy.inviteBody : copy.startBody;
  const images = invite?.avatar ? [{ url: imageUrl(invite.avatar) }] : undefined;
  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: { title, description, images },
    twitter: { card: 'summary', title, description, images },
  };
}

export default async function DuoRoomPage({ params }: Props) {
  const { locale, code } = await params;
  setRequestLocale(locale);
  return <DuoRoom code={code} />;
}
