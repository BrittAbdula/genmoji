import { redirect } from '@/i18n/routing';

export const runtime = 'edge';

/** Boards used to start here. That now happens on the homepage. */
export default async function DuoPage({ params }: { params: Promise<{ locale: string }> }) {
  redirect({ href: '/', locale: (await params).locale });
}
