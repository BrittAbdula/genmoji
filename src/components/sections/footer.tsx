import { TwitterLogoIcon } from '@radix-ui/react-icons';
import { useLocale, useTranslations } from 'next-intl';
import { LogoMark } from '@/components/logo';
import { getSiteCopy } from '@/components/site/copy';
import { Link } from '@/i18n/routing';

const item = 'inline-block py-1.5 font-medium underline-offset-4 hover:underline';

export function Footer() {
  const t = useTranslations('footer');
  const common = useTranslations('common');
  const copy = getSiteCopy(useLocale());

  return (
    <footer className="bg-brand-sky text-ink">
      <div className="mx-auto max-w-[1240px] px-4 pb-8 pt-10 sm:px-6 lg:px-12">
        <div className="flex flex-col gap-x-10 gap-y-5 border-t-2 border-ink/15 pt-7 lg:flex-row lg:items-center lg:justify-between">
          <Link href="/" className="group flex shrink-0 items-center gap-2">
            <LogoMark className="size-8" />
            <span className="font-display text-lg font-semibold">{common('name')}</span>
          </Link>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            <li><Link href="/wall" className={item}>{copy.wall}</Link></li>
            <li><Link href="/app" className={item}>{copy.app}</Link></li>
            <li><Link href="/pricing" className={item}>{copy.pricing}</Link></li>
            <li><a href="mailto:support@genmojionline.com" className={item}>{copy.contact}</a></li>
            <li><Link href="/privacy-policy" className={item}>{t('links.privacy')}</Link></li>
            <li><Link href="/terms-of-service" className={item}>{t('links.terms')}</Link></li>
            <li><Link href="/refund-policy" className={item}>{t('links.refund')}</Link></li>
            {/* The one way from here into the older pages, for search engines and the curious. */}
            <li><Link href="/explore" className={item}>{copy.allPages}</Link></li>
          </ul>
        </div>
        <div className="mt-5 flex items-center justify-between gap-4 text-sm">
          <p>{t('copyright').replace(/\d{4}/, String(new Date().getFullYear()))}</p>
          <div className="flex items-center gap-4">
            <a href="https://linktr.ee/auroroa" aria-label="Linktree">❤️</a>
            <a href="https://x.com/genmojionline" aria-label={t('social.twitter')} className="p-1"><TwitterLogoIcon className="size-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
