"use client";

import { useState } from 'react';
import { Menu } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { LanguageSwitcher } from '@/components/language-switcher';
import { LoginDialog } from '@/components/login-dialog';
import { getMineCopy } from '@/components/mine/copy';
import { getSiteCopy } from '@/components/site/copy';
import { ThemeToggle } from '@/components/theme-toggle';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
import { initials, ProBadge } from '@/components/user-menu';
import { usePlan } from '@/hooks/use-plan';
import { Link } from '@/i18n/routing';
import { listPlaces } from '@/lib/places';
import { useAuthStore } from '@/store/auth-store';

export function MobileDrawer() {
  const t = useTranslations('auth');
  const locale = useLocale();
  const copy = getSiteCopy(locale);
  const { isLoggedIn, user, logout } = useAuthStore();
  const { plan, isPro, left } = usePlan();
  const [open, setOpen] = useState(false);
  /** Pictures and settings only exist for people who have made something on this device. */
  const [hasPlaces, setHasPlaces] = useState(false);
  const close = () => setOpen(false);

  const links = [
    { href: '/#how', label: copy.how },
    { href: '/wall', label: copy.wall },
    ...(hasPlaces ? [{ href: '/pictures', label: getMineCopy(locale).picturesTitle }, { href: '/settings', label: getMineCopy(locale).settings }] : []),
    { href: '/app', label: copy.app },
    { href: '/pricing', label: copy.pricing },
    ...(isLoggedIn ? [{ href: '/my-emojis', label: t('my_emojis') }] : []),
    ...(isPro ? [{ href: '/subscription', label: t('manage_subscription') }] : []),
  ];

  return (
    <Drawer open={open} onOpenChange={(isOpen) => { setHasPlaces(listPlaces().length > 0); setOpen(isOpen); }}>
      <DrawerTrigger aria-label={copy.menu} className="-mr-2 grid size-11 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <Menu className="size-6" aria-hidden />
      </DrawerTrigger>
      <DrawerContent aria-describedby={undefined} className="rounded-t-[2rem] border-0 px-5 pb-8">
        <DrawerTitle className="sr-only">{copy.menu}</DrawerTitle>
        <nav className="mt-4 flex flex-col">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={close} className="rounded-2xl px-3 py-3 font-display text-2xl font-semibold active:bg-brand-soft">{link.label}</Link>
          ))}
        </nav>
        <div className="mt-5 flex items-center justify-between gap-3 rounded-3xl bg-brand-soft p-3">
          {isLoggedIn && user ? (
            <>
              <div className="flex min-w-0 items-center gap-3">
                <Avatar className="size-10">
                  <AvatarImage src={user.avatar_url} alt="" />
                  <AvatarFallback className="text-sm">{initials(user.name)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="flex items-center gap-2 font-semibold"><span className="truncate">{user.name}</span>{isPro && <ProBadge />}</p>
                  {plan && <p className="text-sm">{isPro ? copy.credits(left) : copy.typedToday(left)}</p>}
                </div>
              </div>
              <Button variant="ghost" onClick={() => { logout(); close(); }} className="rounded-full">{t('logout')}</Button>
            </>
          ) : (
            <LoginDialog><Button variant="ink-outline" className="h-11 flex-1">{t('login')}</Button></LoginDialog>
          )}
        </div>
        <div className="mt-3 flex justify-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </DrawerContent>
    </Drawer>
  );
}
