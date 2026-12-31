import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { buildCanonicalUrl } from '@/lib/seo';

const PAGES = [
  '', 'wall', 'app', 'pricing', 'genmoji-maker', 'sticker-maker', 'mascot-maker',
  'privacy-policy', 'terms-of-service', 'refund-policy',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.flatMap((locale) => PAGES.map((path) => ({ url: buildCanonicalUrl(path, locale) })));
}
