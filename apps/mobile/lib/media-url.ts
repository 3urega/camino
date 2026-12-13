import { getDefaultApiBaseUrl } from '@/lib/api-base-url';

function normalizeBaseUrl(baseUrl: string): string {
  return baseUrl.trim().replace(/\/$/, '');
}

/** Absolute URL for an editorial media ref (path relative to API `/media`). */
export function resolveMediaUrl(relativePath: string, baseUrl?: string): string {
  const root = normalizeBaseUrl(baseUrl ?? getDefaultApiBaseUrl());
  const path = relativePath.replace(/^\//, '');
  return `${root}/media/${path}`;
}