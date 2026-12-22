import type {
  EditorialDayDetailResponse,
  EditorialProgramResponse,
  EditorialProgramsListResponse,
} from '@camino/contracts';

import { getDefaultApiBaseUrl } from '@/lib/api-base-url';
import {
  getCachedDay,
  getCachedProgram,
  getCachedProgramsList,
  isCacheFresh,
  setCachedDay,
  setCachedProgram,
  setCachedProgramsList,
} from '@/lib/content-cache';

export type ContentApiErrorCode = 'network' | 'timeout' | 'http' | 'parse';

export type ContentApiSuccess<T> = {
  ok: true;
  data: T;
  url: string;
  fromCache?: boolean;
  staleCache?: boolean;
};

export type ContentApiFailure = {
  ok: false;
  code: ContentApiErrorCode;
  message: string;
  url: string;
};

export type ContentApiResult<T> = ContentApiSuccess<T> | ContentApiFailure;

export type ContentFetchOptions = {
  baseUrl?: string;
  timeoutMs?: number;
  cache?: 'default' | 'no-cache';
};

const DEFAULT_TIMEOUT_MS = 15_000;

function normalizeBaseUrl(baseUrl: string): string {
  return baseUrl.trim().replace(/\/$/, '');
}

async function fetchJson(
  url: string,
  timeoutMs: number,
): Promise<{ ok: true; data: unknown } | ContentApiFailure> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (!response.ok) {
      return {
        ok: false,
        code: 'http',
        message: `HTTP ${response.status}: ${response.statusText}`,
        url,
      };
    }

    const data: unknown = await response.json();
    return { ok: true, data };
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      return { ok: false, code: 'timeout', message: 'La solicitud superó el tiempo de espera.', url };
    }
    const message = error instanceof Error ? error.message : 'Error de red.';
    return { ok: false, code: 'network', message, url };
  } finally {
    clearTimeout(timer);
  }
}

function parseProgramsList(data: unknown): EditorialProgramsListResponse | null {
  if (data == null || typeof data !== 'object') return null;
  const o = data as Record<string, unknown>;
  if (!Array.isArray(o.programs)) return null;
  return { programs: o.programs } as EditorialProgramsListResponse;
}

function parseProgram(data: unknown): EditorialProgramResponse | null {
  if (data == null || typeof data !== 'object') return null;
  const o = data as Record<string, unknown>;
  if (typeof o.slug !== 'string' || typeof o.title !== 'string') return null;
  if (!Array.isArray(o.days)) return null;
  return data as EditorialProgramResponse;
}

function parseDay(data: unknown): EditorialDayDetailResponse | null {
  if (data == null || typeof data !== 'object') return null;
  const o = data as Record<string, unknown>;
  if (typeof o.programSlug !== 'string' || typeof o.ordinal !== 'number') return null;
  if (!Array.isArray(o.modalities)) return null;
  return data as EditorialDayDetailResponse;
}

export async function fetchEditorialPrograms(
  options: ContentFetchOptions = {},
): Promise<ContentApiResult<EditorialProgramsListResponse>> {
  const root = normalizeBaseUrl(options.baseUrl ?? getDefaultApiBaseUrl());
  const url = `${root}/content/programs`;
  const useCache = options.cache !== 'no-cache';

  if (useCache) {
    const cached = await getCachedProgramsList();
    if (cached && isCacheFresh(cached.fetchedAt)) {
      return { ok: true, data: cached.data, url, fromCache: true };
    }
  }

  const result = await fetchJson(url, options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
  if (!result.ok) {
    if (useCache) {
      const cached = await getCachedProgramsList();
      if (cached) {
        return {
          ok: true,
          data: cached.data,
          url,
          fromCache: true,
          staleCache: true,
        };
      }
    }
    return result;
  }

  const parsed = parseProgramsList(result.data);
  if (!parsed) {
    return {
      ok: false,
      code: 'parse',
      message: 'La respuesta de programas no tiene el formato esperado.',
      url,
    };
  }

  if (useCache) {
    await setCachedProgramsList(parsed);
  }
  return { ok: true, data: parsed, url };
}

export async function fetchEditorialProgram(
  slug: string,
  options: ContentFetchOptions = {},
): Promise<ContentApiResult<EditorialProgramResponse>> {
  const root = normalizeBaseUrl(options.baseUrl ?? getDefaultApiBaseUrl());
  const url = `${root}/content/programs/${encodeURIComponent(slug)}`;
  const useCache = options.cache !== 'no-cache';

  if (useCache) {
    const cached = await getCachedProgram(slug);
    if (cached && isCacheFresh(cached.fetchedAt)) {
      return { ok: true, data: cached.data, url, fromCache: true };
    }
  }

  const result = await fetchJson(url, options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
  if (!result.ok) {
    if (useCache) {
      const cached = await getCachedProgram(slug);
      if (cached) {
        return {
          ok: true,
          data: cached.data,
          url,
          fromCache: true,
          staleCache: true,
        };
      }
    }
    return result;
  }

  const parsed = parseProgram(result.data);
  if (!parsed) {
    const failure: ContentApiFailure = {
      ok: false,
      code: 'parse',
      message: 'Respuesta de programa no válida.',
      url,
    };
    return failure;
  }

  if (useCache) {
    await setCachedProgram(slug, parsed);
  }
  return { ok: true, data: parsed, url };
}

export async function fetchEditorialDay(
  slug: string,
  ordinal: number,
  options: ContentFetchOptions = {},
): Promise<ContentApiResult<EditorialDayDetailResponse>> {
  const root = normalizeBaseUrl(options.baseUrl ?? getDefaultApiBaseUrl());
  const url = `${root}/content/programs/${encodeURIComponent(slug)}/days/${ordinal}`;
  const useCache = options.cache !== 'no-cache';

  if (useCache) {
    const cached = await getCachedDay(slug, ordinal);
    if (cached && isCacheFresh(cached.fetchedAt)) {
      return { ok: true, data: cached.data, url, fromCache: true };
    }
  }

  const result = await fetchJson(url, options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
  if (!result.ok) {
    if (useCache) {
      const cached = await getCachedDay(slug, ordinal);
      if (cached) {
        return {
          ok: true,
          data: cached.data,
          url,
          fromCache: true,
          staleCache: true,
        };
      }
    }
    return result;
  }

  const parsed = parseDay(result.data);
  if (!parsed) {
    return { ok: false, code: 'parse', message: 'Respuesta de jornada no válida.', url };
  }

  if (useCache) {
    await setCachedDay(slug, ordinal, parsed);
  }
  return { ok: true, data: parsed, url };
}