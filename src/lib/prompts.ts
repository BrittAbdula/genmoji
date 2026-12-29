import { filterSfw, isSfwText } from '@/lib/sfw-filter';

export interface TrendingPrompt {
  prompt: string;
  slug: string;
  image_url: string;
  action_count: number;
  model?: string;
}

export interface Keyword {
  keyword: string;
  count: number;
}

const TRENDING_COUNT = 12;
const KEYWORD_COUNT = 40;

// Ask for the most the API allows, so the lists stay full after filtering.
export const TRENDING_ENDPOINT = '/genmoji/prompts/trending?limit=50';
export const KEYWORDS_ENDPOINT = '/genmoji/prompts/keywords?limit=100';

export function selectTrending(list: TrendingPrompt[] | null | undefined): TrendingPrompt[] {
  return filterSfw(list).slice(0, TRENDING_COUNT);
}

export function selectKeywords(list: Keyword[] | null | undefined): Keyword[] {
  return (list ?? []).filter((k) => isSfwText(k.keyword)).slice(0, KEYWORD_COUNT);
}
