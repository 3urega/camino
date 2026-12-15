import type { EditorialDayModality } from '@camino/contracts';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { defaultModalitySlug } from '@/features/activity/lib/modalityOrder';
import { getPreference, setPreference } from '@/lib/preferences';

function depthPreferenceKey(programSlug: string): string {
  return `depthLevel:${programSlug}`;
}

export function useProgramDepthLevel(programSlug: string, modalities: EditorialDayModality[]) {
  const modalitySlugs = useMemo(() => modalities.map((m) => m.slug), [modalities]);
  const defaultSlug = defaultModalitySlug(modalities) ?? '';
  const [selectedSlug, setSelectedSlug] = useState(defaultSlug);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const stored = await getPreference<string>(depthPreferenceKey(programSlug));
      const valid =
        stored && modalitySlugs.includes(stored) ? stored : defaultSlug;
      if (!cancelled) {
        setSelectedSlug(valid);
        setHydrated(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [programSlug, modalitySlugs, defaultSlug]);

  const selectSlug = useCallback(
    async (slug: string) => {
      if (!modalitySlugs.includes(slug)) return;
      setSelectedSlug(slug);
      await setPreference(depthPreferenceKey(programSlug), slug);
    },
    [programSlug, modalitySlugs],
  );

  return { selectedSlug, selectSlug, hydrated };
}