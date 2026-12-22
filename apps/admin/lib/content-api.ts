import type {
  EditorialDayDetailResponse,
  EditorialProgramResponse,
  EditorialProgramsListResponse,
} from '@camino/contracts';

import { getApiBaseUrl } from '@/lib/get-api-base-url';

export type ContentApiErrorCode = 'network' | 'http' | 'parse';

export type ContentApiResult<T> =
  | { ok: true; data: T; url: string }
  | { ok: false; code: ContentApiErrorCode; message: string; url: string };

export type FetchProgramsResult = ContentApiResult<EditorialProgramsListResponse>;
export type FetchProgramResult = ContentApiResult<EditorialProgramResponse>;
export type FetchDayResult = ContentApiResult<EditorialDayDetailResponse>;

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

async function fetchContentJson(url: string): Promise<ContentApiResult<unknown>> {
  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    });

    if (!response.ok) {
      return {
        ok: false,
        code: 'http',
        message: `La API respondió HTTP ${response.status} (${response.statusText}).`,
        url,
      };
    }

    const data: unknown = await response.json();
    return { ok: true, data, url };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'No se pudo conectar con la API.';
    return {
      ok: false,
      code: 'network',
      message: `Error de red: ${message}`,
      url,
    };
  }
}

export async function fetchEditorialPrograms(): Promise<FetchProgramsResult> {
  const root = getApiBaseUrl();
  const url = `${root}/content/programs`;
  const result = await fetchContentJson(url);
  if (!result.ok) {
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

  return { ok: true, data: parsed, url };
}

export async function fetchEditorialProgram(slug: string): Promise<FetchProgramResult> {
  const root = getApiBaseUrl();
  const url = `${root}/content/programs/${encodeURIComponent(slug)}`;
  const result = await fetchContentJson(url);
  if (!result.ok) {
    return result;
  }

  const parsed = parseProgram(result.data);
  if (!parsed) {
    return {
      ok: false,
      code: 'parse',
      message: 'La respuesta del programa no tiene el formato esperado.',
      url,
    };
  }

  return { ok: true, data: parsed, url };
}

export async function fetchEditorialDay(
  slug: string,
  ordinal: number,
): Promise<FetchDayResult> {
  const root = getApiBaseUrl();
  const url = `${root}/content/programs/${encodeURIComponent(slug)}/days/${ordinal}`;
  const result = await fetchContentJson(url);
  if (!result.ok) {
    return result;
  }

  const parsed = parseDay(result.data);
  if (!parsed) {
    return {
      ok: false,
      code: 'parse',
      message: 'La respuesta de la jornada no tiene el formato esperado.',
      url,
    };
  }

  return { ok: true, data: parsed, url };
}