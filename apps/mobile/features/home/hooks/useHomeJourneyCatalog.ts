import { useEffect, useState } from 'react';

import {
  CHAKRA_CATALOG,
  type ChakraCatalogEntry,
} from '@/features/home/catalog/chakraCatalog';
import { mergeHomeJourneyCatalog } from '@/features/home/catalog/mergeHomeJourneyCatalog';
import { fetchEditorialPrograms } from '@/lib/content-api';

export type HomeJourneyCatalogSource = 'api' | 'fallback';

export type UseHomeJourneyCatalogResult = {
  entries: ChakraCatalogEntry[];
  catalogSource: HomeJourneyCatalogSource;
};

export function useHomeJourneyCatalog(): UseHomeJourneyCatalogResult {
  const [entries, setEntries] = useState<ChakraCatalogEntry[]>(CHAKRA_CATALOG);
  const [catalogSource, setCatalogSource] = useState<HomeJourneyCatalogSource>('fallback');

  useEffect(() => {
    let cancelled = false;

    void fetchEditorialPrograms({ cache: 'no-cache' }).then((result) => {
      if (cancelled) return;
      if (!result.ok) {
        setEntries(CHAKRA_CATALOG);
        setCatalogSource('fallback');
        return;
      }

      setEntries(mergeHomeJourneyCatalog(result.data.programs));
      setCatalogSource('api');
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return { entries, catalogSource };
}