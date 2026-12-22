import type {
  EditorialDayDetailResponse,
  EditorialProgramResponse,
  EditorialProgramsListResponse,
} from '@camino/contracts';

import { getJson, removeKey, setJson } from '@/lib/local-store';

/** Content JSON cache TTL (SPEC-03 BATCH-15 ISSUE-02). */
export const CONTENT_CACHE_TTL_MS = 15 * 60 * 1000;

export type CachedPayload<T> = {
  fetchedAt: number;
  data: T;
};

export const PROGRAMS_LIST_CACHE_KEY = 'content:programs';

function programCacheKey(slug: string): string {
  return `content:program:${slug}`;
}

function dayCacheKey(slug: string, ordinal: number): string {
  return `content:day:${slug}:${ordinal}`;
}

export function isCacheFresh(fetchedAt: number, ttlMs = CONTENT_CACHE_TTL_MS): boolean {
  return Date.now() - fetchedAt < ttlMs;
}

export async function getCachedProgramsList(): Promise<CachedPayload<EditorialProgramsListResponse> | null> {
  return getJson<CachedPayload<EditorialProgramsListResponse>>(PROGRAMS_LIST_CACHE_KEY);
}

export async function setCachedProgramsList(data: EditorialProgramsListResponse): Promise<void> {
  await setJson(PROGRAMS_LIST_CACHE_KEY, {
    fetchedAt: Date.now(),
    data,
  } satisfies CachedPayload<EditorialProgramsListResponse>);
}

export async function getCachedProgram(
  slug: string,
): Promise<CachedPayload<EditorialProgramResponse> | null> {
  return getJson<CachedPayload<EditorialProgramResponse>>(programCacheKey(slug));
}

export async function setCachedProgram(
  slug: string,
  data: EditorialProgramResponse,
): Promise<void> {
  await setJson(programCacheKey(slug), { fetchedAt: Date.now(), data } satisfies CachedPayload<EditorialProgramResponse>);
}

export async function getCachedDay(
  slug: string,
  ordinal: number,
): Promise<CachedPayload<EditorialDayDetailResponse> | null> {
  return getJson<CachedPayload<EditorialDayDetailResponse>>(dayCacheKey(slug, ordinal));
}

export async function setCachedDay(
  slug: string,
  ordinal: number,
  data: EditorialDayDetailResponse,
): Promise<void> {
  await setJson(dayCacheKey(slug, ordinal), {
    fetchedAt: Date.now(),
    data,
  } satisfies CachedPayload<EditorialDayDetailResponse>);
}

export async function clearContentCacheForProgram(
  slug: string,
  dayOrdinal = 1,
): Promise<void> {
  await removeKey(programCacheKey(slug));
  await removeKey(dayCacheKey(slug, dayOrdinal));
}