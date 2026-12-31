export function normalizePath(path: string): string {
  const trimmed = (path || '').trim();
  if (trimmed === '' || trimmed === '/') return '/';
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.replace(/\/+$/, '');
}

export function withTrailingSlash(url: string): string {
  if (!url) return url;
  return url.endsWith('/') ? url : `${url}/`;
}

export function normalizeBaseUrl(url: string): string {
  return url.replace(/\/+$/, '');
}

/** Where a finished typed emoji lives. The old /emoji addresses redirect to the maker. */
export const resultPath = (slug: string) => `/made/${slug}/`;
