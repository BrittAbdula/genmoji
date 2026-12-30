'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/routing';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { GlobeIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

const localeNames = {
  en: 'English',
  ja: '日本語',
  fr: 'Français',
  zh: '中文',
} as const;

interface LanguageSwitcherProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function LanguageSwitcher({ className, ...props }: LanguageSwitcherProps) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations('common.navigation');

  const switchLocale = (newLocale: keyof typeof localeNames) => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className={cn(className)}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="gap-1.5 rounded-full px-3 font-semibold hover:bg-ink/10 hover:text-inherit">
            <GlobeIcon className="!size-5" aria-hidden />
            <span className="sr-only">{t('switchLanguage')}</span>
            <span aria-hidden>{locale.toUpperCase()}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="rounded-2xl p-2">
          {Object.entries(localeNames).map(([key, name]) => (
            <DropdownMenuItem
              key={key}
              onClick={() => switchLocale(key as keyof typeof localeNames)}
              className={cn('rounded-xl py-2.5', locale === key && 'bg-brand-soft font-semibold')}
            >
              {name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}