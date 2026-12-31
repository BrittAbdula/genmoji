"use client";

import { useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { LanguageSwitcher } from '@/components/language-switcher';
import { LoginDialog } from '@/components/login-dialog';
import { LogoMark } from '@/components/logo';
import { MobileDrawer } from '@/components/mobile-drawer';
import { getSiteCopy } from '@/components/site/copy';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { UserMenu } from '@/components/user-menu';
import { Link, usePathname } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/auth-store';

const navLink = 'whitespace-nowrap rounded-full px-4 py-2 font-semibold outline-none transition-colors hover:bg-ink/10 focus-visible:ring-2 focus-visible:ring-ring';

export function Header() {
  const pathname = usePathname();
  const t = useTranslations('common');
  const auth = useTranslations('auth');
  const copy = getSiteCopy(useLocale());
  const { isLoggedIn, checkAuth } = useAuthStore();
  // The homepage and the boards are the product itself, so there the button would lead to where you are.
  const playing = pathname === '/' || /^\/(duo|wall|pictures|settings|app)(\/|$)/.test(pathname);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <header className="tinted sticky top-0 z-50 -mb-px pb-px text-ink">
      <div className="mx-auto flex h-[3.75rem] max-w-[1240px] items-center justify-between gap-2 px-4 sm:px-6 lg:px-12">
        <Link href="/" title={t('name')} className="group flex shrink-0 items-center gap-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <LogoMark className="size-10" />
          <span className={cn('whitespace-nowrap font-display text-[1.05rem] font-semibold min-[420px]:text-xl sm:text-[1.4rem]', !playing && 'max-[379px]:sr-only')}>{t('name')}</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          <nav className="mr-1 flex items-center gap-1">
            <Link href="/#how" className={navLink}>{copy.how}</Link>
            <Link href="/wall" aria-current={pathname === '/wall' ? 'page' : undefined} className={cn(navLink, pathname === '/wall' && 'bg-ink/10')}>{copy.wall}</Link>
            <Link href="/app" aria-current={pathname === '/app' ? 'page' : undefined} className={cn(navLink, pathname === '/app' && 'bg-ink/10')}>{copy.app}</Link>
            <Link href="/pricing" aria-current={pathname === '/pricing' ? 'page' : undefined} className={cn(navLink, pathname === '/pricing' && 'bg-ink/10')}>{copy.pricing}</Link>
          </nav>
          <LanguageSwitcher />
          <ThemeToggle className="mr-2" />
          {isLoggedIn ? <UserMenu /> : (
            <LoginDialog><Button variant="ink-outline" className="h-10">{auth('login')}</Button></LoginDialog>
          )}
          {!playing && <Button asChild variant="ink" className="ml-2 h-10 px-5"><Link href="/">{copy.tryIt}</Link></Button>}
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          {!playing && <Button asChild variant="ink" className="h-10 px-3.5"><Link href="/">{copy.tryIt}</Link></Button>}
          <MobileDrawer />
        </div>
      </div>
    </header>
  );
}
