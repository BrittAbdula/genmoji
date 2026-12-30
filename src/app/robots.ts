import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/config';
import { normalizeBaseUrl } from '@/lib/url';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = normalizeBaseUrl(siteConfig.url);
  return {
    // Scripts and styles stay open: search engines need them to see the page as people do.
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/my-emojis', '/*/my-emojis', '/subscription', '/*/subscription', '/admin', '/*/admin'] },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
