import { LogoMark } from "@/components/logo";
import {
  InstagramLogoIcon,
  LinkedInLogoIcon,
  TwitterLogoIcon,
} from "@radix-ui/react-icons";
import { useTranslations } from 'next-intl';

interface Icon {
  icon: JSX.Element;
  url: string;
  ariaLabel: string;
}

const icons = (t: ReturnType<typeof useTranslations>) => [
  { 
    icon: <LinkedInLogoIcon />, 
    url: "#",
    ariaLabel: t('social.linkedin')
  },
  { 
    icon: <InstagramLogoIcon />, 
    url: "#",
    ariaLabel: t('social.instagram')
  },
  { 
    icon: <TwitterLogoIcon />, 
    url: "https://x.com/genmojionline",
    ariaLabel: t('social.twitter')
  },
];

type Link = {
  text: string;
  url: string;
};

export function Footer() {
  const t = useTranslations('footer');
  const common = useTranslations('common');

  const links: Link[] = [
    { text: t('links.privacy'), url: "/privacy-policy" },
    { text: t('links.terms'), url: "/terms-of-service" },
    { text: t('links.refund'), url: "/refund-policy" },
  ];

  return (
    <footer className="bg-brand-sky text-ink">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-y-5 px-4 py-6 sm:px-6 lg:px-12">
      <div className="flex items-center justify-between">
        <div className="group flex items-center gap-x-2">
          <LogoMark className="size-7" />
          <p className="font-display text-lg font-semibold">{common('name')}</p>
        </div>

        <div className="flex gap-x-2">
          {icons(t).map((icon, index) => (
            <a
              key={index}
              href={icon.url}
              aria-label={icon.ariaLabel}
              className="flex h-5 w-5 items-center justify-center text-ink/80 transition-colors hover:text-ink"
            >
              {icon.icon}
            </a>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-between gap-y-5 md:flex-row md:items-center">
        <ul className="flex flex-col gap-x-5 gap-y-2 md:flex-row md:items-center">
          {links.map((link, index) => (
            <li
              key={index}
              className="text-[15px]/normal font-medium underline-offset-4 hover:underline"
            >
              <a href={link.url}>{link.text}</a>
            </li>
          ))}
          <li>
            <a href="https://linktr.ee/auroroa">
            ❤️
            </a>
          </li>
        </ul>
        <div className="flex items-center justify-between text-sm font-medium text-ink/80">
          <p>{t('copyright')}</p>
        </div>
      </div>
      </div>
    </footer>
  );
}
