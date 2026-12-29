"use client";

import { MobileDrawer } from "@/components/mobile-drawer";
import { ThemeToggle } from "@/components/theme-toggle";
import { LogoMark } from "@/components/logo";
import { getHomeCopy } from "@/components/home/copy";
import { cn } from "@/lib/utils";
import { Link, usePathname } from '@/i18n/routing';
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLocale, useTranslations } from 'next-intl';
import { LoginDialog } from "@/components/login-dialog";
import { UserMenu } from "@/components/user-menu";
import { useAuthStore } from "@/store/auth-store";
import { useEffect } from "react";
import { 
  NavigationMenu, 
  NavigationMenuContent, 
  NavigationMenuItem, 
  NavigationMenuLink, 
  NavigationMenuList, 
  NavigationMenuTrigger 
} from "@/components/ui/navigation-menu";
import { Wand2 } from "lucide-react";
import React from "react";
import { CATEGORY_LABELS } from '@/lib/categories';

// 用于样式列表项的自定义组件
const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-xs leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

const navLink = (active: boolean) =>
  cn("text-[15px] font-semibold underline-offset-[6px] transition-colors hover:text-ink hover:underline", active ? "text-ink underline" : "text-ink/80");

export function Header() {
  const pathname = usePathname();
  const t = useTranslations();
  const nav = useTranslations('common.navigation');
  const home = getHomeCopy(useLocale());
  const { isLoggedIn, checkAuth } = useAuthStore();

  const isActive = (path: string) => pathname === path;

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <header className="sticky top-0 z-50 -mb-px bg-brand-sky pb-px text-ink">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-4 py-2.5 sm:px-6 lg:px-12">
        <Link
          href="/"
          title={t('common.name')}
          className="group flex items-center gap-2.5"
        >
          <LogoMark className="size-10" />
          <span className="font-display text-xl font-semibold sm:text-[1.4rem]">{t('common.name')}</span>
        </Link>
        
        <div className="flex items-center gap-6">
          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6">
            <Link
              href="/"
              className={navLink(isActive('/'))}
            >
              {nav('home')}
            </Link>

            <Link href="/duo" className={navLink(pathname.startsWith('/duo'))}>
              {home.nav}
            </Link>

            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className={cn(
                    navLink(pathname.startsWith('/prompts')),
                    "bg-transparent px-0 hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent"
                  )}>
                    {nav('prompts')}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] bg-popover text-popover-foreground">
                       <ListItem
                        key="all"
                        href="/prompts"
                        title={nav('allCategories')}
                      >
                         {nav('categoriesDescription')}
                      </ListItem>
                      {Object.entries(CATEGORY_LABELS).map(([key, info]) => {
                         if (key === 'all') return null;
                         return (
                          <ListItem
                            key={key}
                            href={`/prompts/${key}`}
                            title={`${info.emoji} ${info.label}`}
                          >
                           {nav('exploreCategory')} {info.label}
                          </ListItem>
                         )
                      })}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            
            {/* Styles 链接 */}
            <Link
              href="/styles"
              className={navLink(pathname.startsWith('/styles'))}
            >
              {nav('styles')}
            </Link>
          </nav>

          <LanguageSwitcher className="hidden sm:inline-flex" />
          <ThemeToggle className="hidden sm:inline-flex" />
          
          {/* 用户认证区域 */}
          <div className="hidden sm:flex">
            {isLoggedIn ? <UserMenu /> : <LoginDialog />}
          </div>
          
          <div className="mt-2 cursor-pointer block lg:hidden">
            <MobileDrawer />
          </div>
        </div>
      </div>
    </header>
  );
}
