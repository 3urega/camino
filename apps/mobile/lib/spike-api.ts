export type SpikeItem = {
  id: number;
  message: string;
  createdAt: string;
};

export type FetchSpikeItemsResult =
  | { ok: true; items: SpikeItem[]; url: string }
  | { ok: false; url: string; message: string };

function normalizeBaseUrl(baseUrl: string): string {
  return baseUrl.trim().replace(/\/$/, '');
}

export async function fetchSpikeItems(baseUrl: string): Promise<FetchSpikeItemsResult> {
  const root = normalizeBaseUrl(baseUrl);
  const url = `${root}/spike/items`;

  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      return {
        ok: false,
        url,
        message: `HTTP ${response.status}: ${response.statusText}`,
      };
    }

    const data: unknown = await response.json();
    if (!Array.isArray(data)) {
      return { ok: false, url, message: 'La respuesta no es un array JSON.' };
    }

    return { ok: true, url, items: data as SpikeItem[] };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'No se pudo conectar con la API.';
    return { ok: false, url, message };
  }
}