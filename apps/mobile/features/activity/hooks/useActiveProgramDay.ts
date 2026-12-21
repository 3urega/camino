import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';

import { loadActiveDayOrdinal } from '@/features/activity/lib/programDayProgressStore';

export function useActiveProgramDay(programSlug: string) {
  const [ordinal, setOrdinal] = useState(1);
  const [hydrated, setHydrated] = useState(false);

  const refresh = useCallback(async () => {
    const active = await loadActiveDayOrdinal(programSlug);
    setOrdinal(active);
    setHydrated(true);
  }, [programSlug]);

  useEffect(() => {
    let cancelled = false;
    setHydrated(false);
    void loadActiveDayOrdinal(programSlug).then((active) => {
      if (!cancelled) {
        setOrdinal(active);
        setHydrated(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [programSlug]);

  useFocusEffect(
    useCallback(() => {
      void refresh();
    }, [refresh]),
  );

  return { activeDayOrdinal: ordinal, hydrated, refresh };
}