import type { EditorialProgramCatalogEntry } from '@camino/contracts';

import {
  CHAKRA_CATALOG,
  type ChakraCatalogEntry,
} from '@/features/home/catalog/chakraCatalog';
import { mergeHomeJourneyCatalogWithLocal } from '@/features/home/catalog/mergeHomeJourneyCatalogCore';

/**
 * Merges API program metadata (order, title) with local chakra assets.
 * Returns `localCatalog` when API list is empty or unusable.
 */
export function mergeHomeJourneyCatalog(
  apiPrograms: EditorialProgramCatalogEntry[] | null | undefined,
  localCatalog: ChakraCatalogEntry[] = CHAKRA_CATALOG,
): ChakraCatalogEntry[] {
  return mergeHomeJourneyCatalogWithLocal(apiPrograms, localCatalog);
}