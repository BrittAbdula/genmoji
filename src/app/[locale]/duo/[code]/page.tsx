import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { DuoRoom } from '@/components/duo/duo-room';
import { getInvite, imageUrl } from '@/components/duo/api';
import { getCopy } from '@/components/duo/copy';
import { siteConfig } from '@/lib/config';

export const runtime = 'edge';

type Props = { params: Promise<{ locale: string; code: string }> };

// The invite link is mostly seen as a chat preview, so it shows who is in and whose place is empty.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, code } = await params;
  const copy = getCopy(locale);
  const invite = await getInvite(code).catch(() => null);
  const inOneLine = (text: string) => text.replace('\n', locale === 'zh' ? '，' : locale === 'ja' ? '。' : ' ');
  // With a card there is somebody missing, and the words say so. Later the same link says who came in today.
  const [title, description] = !invite?.name
    ? [copy.startTitle, copy.startBody]
    : invite.ready
      ? [inOneLine(copy.gapTitle(invite.ready)), copy.cardBack]
      : invite.full && invite.card
        ? invite.card.endsWith('-both.jpg') ? [copy.together, copy.cardBack] : [inOneLine(copy.newLook), copy.bothNeeded]
      : invite.card
        ? [copy.cardTitle, copy.cardBody(invite.name)]
        : [copy.inviteTitle(invite.name), copy.inviteBody];
  const images = invite?.card
    ? [{ url: imageUrl(invite.card), width: 1200, height: 630, alt: title }]
    : invite?.avatar ? [{ url: imageUrl(invite.avatar) }] : undefined;
  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: { title, description, images },
    twitter: { card: invite?.card ? 'summary_large_image' : 'summary', title, description, images },
  };
}

export default async function DuoRoomPage({ params }: Props) {
  const { locale, code } = await params;
  setRequestLocale(locale);
  return <DuoRoom code={code} />;
}
