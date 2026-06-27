import type { Segment } from '../segments/config';
import { isValidSegment } from '../segments/config';

export interface UtmParams {
  utm_segment: Segment | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
}

const UTM_KEYS = [
  'utm_segment',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
] as const;

export function parseUtmFromSearch(search: string): UtmParams {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);

  return {
    utm_segment: params.get('utm_segment') as Segment | null,
    utm_source: params.get('utm_source'),
    utm_medium: params.get('utm_medium'),
    utm_campaign: params.get('utm_campaign'),
    utm_content: params.get('utm_content'),
  };
}

export function parseUtmFromHash(hash: string): Partial<UtmParams> {
  const raw = hash.startsWith('#') ? hash.slice(1) : hash;
  if (!raw.includes('utm_')) return {};

  const queryPart = raw.includes('?') ? raw.split('?')[1] : raw;
  const params = new URLSearchParams(queryPart);

  const result: Partial<UtmParams> = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (!value) continue;
    if (key === 'utm_segment') {
      result.utm_segment = isValidSegment(value) ? value : null;
    } else {
      result[key] = value;
    }
  }
  return result;
}

export function mergeUtm(searchUtm: UtmParams, hashUtm: Partial<UtmParams>): UtmParams {
  return {
    utm_segment: hashUtm.utm_segment ?? searchUtm.utm_segment,
    utm_source: hashUtm.utm_source ?? searchUtm.utm_source,
    utm_medium: hashUtm.utm_medium ?? searchUtm.utm_medium,
    utm_campaign: hashUtm.utm_campaign ?? searchUtm.utm_campaign,
    utm_content: hashUtm.utm_content ?? searchUtm.utm_content,
  };
}

export function getSectionFromHash(hash: string): 'hero' | 'roi' | 'contato' {
  const id = hash.replace('#', '').split('?')[0].split('&')[0];
  if (id === 'roi' || id === 'contato') return id;
  return 'hero';
}

export function buildHeroUrl(baseUrl: string, segment: Segment, source: string, campaign: string): string {
  const url = new URL(baseUrl);
  url.searchParams.set('utm_segment', segment);
  url.searchParams.set('utm_source', source);
  url.searchParams.set('utm_medium', 'paid');
  url.searchParams.set('utm_campaign', campaign);
  url.searchParams.set('utm_content', 'hero');
  return url.toString();
}
