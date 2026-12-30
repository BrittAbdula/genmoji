"use client";

import { CreditCard, Heart, LogOut } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { getSiteCopy } from '@/components/site/copy';
import { usePlan } from '@/hooks/use-plan';
import { Link } from '@/i18n/routing';
import { useAuthStore } from '@/store/auth-store';

export const initials = (name: string) => name.split(' ').map((part) => part[0]).join('').toUpperCase().slice(0, 2);

export function ProBadge() {
  return <span className="rounded-full bg-brand-sun px-2 py-0.5 text-xs font-bold leading-none text-coal">Pro</span>;
}

export function UserMenu() {
  const t = useTranslations('auth');
  const copy = getSiteCopy(useLocale());
  const { user, logout } = useAuthStore();
  const { plan, isPro, left } = usePlan();
  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={user.name} className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
        <Avatar className={isPro ? 'size-10 border-[3px] border-brand-sun' : 'size-10'}>
          <AvatarImage src={user.avatar_url} alt="" />
          <AvatarFallback className="text-xs">{initials(user.name)}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64 rounded-2xl p-2">
        <DropdownMenuLabel className="font-normal">
          <span className="flex items-center gap-2 font-semibold"><span className="truncate">{user.name}</span>{isPro && <ProBadge />}</span>
          {plan && <span className="mt-1 block text-sm text-muted-foreground">{isPro ? copy.credits(left) : copy.typedToday(left)}</span>}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild className="rounded-xl py-2.5">
          <Link href="/my-emojis"><Heart aria-hidden />{t('my_emojis')}</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="rounded-xl py-2.5">
          <Link href={isPro ? '/subscription' : '/pricing'}><CreditCard aria-hidden />{isPro ? t('manage_subscription') : copy.pricing}</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={logout} className="rounded-xl py-2.5"><LogOut aria-hidden />{t('logout')}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
