import type { EditorialProgramCatalogEntry } from '@camino/contracts';

import type { ChakraCatalogEntry } from '@/features/home/catalog/chakraCatalog';
import { programThemes, type ProgramId } from '@/theme/tokens/program-themes';

function isProgramId(value: string): value is ProgramId {
  return Object.hasOwn(programThemes, value);
}

/** Pure merge (no static asset catalog); used in production wrapper and unit tests. */
export function mergeHomeJourneyCatalogWithLocal(
  apiPrograms: EditorialProgramCatalogEntry[] | null | undefined,
  localCatalog: ChakraCatalogEntry[],
): ChakraCatalogEntry[] {
  if (!apiPrograms?.length) {
    return localCatalog;
  }

  const catalogById = new Map(localCatalog.map((entry) => [entry.id, entry]));
  const merged: ChakraCatalogEntry[] = [];

  for (const api of apiPrograms) {
    if (!isProgramId(api.slug)) continue;
    const local = catalogById.get(api.slug);
    if (!local) continue;

    merged.push({
      ...local,
      order: api.journeyOrder,
      name: api.title?.trim() ? api.title.trim() : local.name,
    });
  }

  if (merged.length === 0) {
    return localCatalog;
  }

  return merged.sort((a, b) => a.order - b.order);
}