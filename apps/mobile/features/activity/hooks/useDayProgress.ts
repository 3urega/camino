import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';

import {
  getDayProgressStatus,
  loadDayEngagement,
  type DayProgressStatus,
} from '@/features/activity/lib/dayEngagementStore';

export function useDayProgress(programSlug: string, dayOrdinal: number) {
  const [status, setStatus] = useState<DayProgressStatus>('not_started');
  const [hydrated, setHydrated] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const state = await loadDayEngagement(programSlug, dayOrdinal);
      setStatus(getDayProgressStatus(state));
    } catch {
      setStatus('not_started');
    } finally {
      setHydrated(true);
    }
  }, [programSlug, dayOrdinal]);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const state = await loadDayEngagement(programSlug, dayOrdinal);
        if (!cancelled) {
          setStatus(getDayProgressStatus(state));
        }
      } catch {
        if (!cancelled) {
          setStatus('not_started');
        }
      } finally {
        if (!cancelled) {
          setHydrated(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [programSlug, dayOrdinal]);

  useFocusEffect(
    useCallback(() => {
      void refresh();
    }, [refresh]),
  );

  return { status, hydrated, refresh };
}