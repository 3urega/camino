import type { EditorialProgramsListResponse } from '@camino/contracts';

import { getApiBaseUrl } from '@/lib/get-api-base-url';

export type ContentApiErrorCode = 'network' | 'http' | 'parse';

export type FetchProgramsResult =
  | { ok: true; data: EditorialProgramsListResponse; url: string }
  | { ok: false; code: ContentApiErrorCode; message: string; url: string };

function parseProgramsList(data: unknown): EditorialProgramsListResponse | null {
  if (data == null || typeof data !== 'object') return null;
  const o = data as Record<string, unknown>;
  if (!Array.isArray(o.programs)) return null;
  return { programs: o.programs } as EditorialProgramsListResponse;
}

export async function fetchEditorialPrograms(): Promise<FetchProgramsResult> {
  const root = getApiBaseUrl();
  const url = `${root}/content/programs`;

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
    const parsed = parseProgramsList(data);
    if (!parsed) {
      return {
        ok: false,
        code: 'parse',
        message: 'La respuesta de programas no tiene el formato esperado.',
        url,
      };
    }

    return { ok: true, data: parsed, url };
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