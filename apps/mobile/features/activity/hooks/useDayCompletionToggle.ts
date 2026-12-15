import { useCallback, useEffect, useState } from 'react';

import {
  loadDayEngagement,
  saveDayEngagement,
} from '@/features/activity/lib/dayEngagementStore';

export function useDayCompletionToggle(programSlug: string, dayOrdinal: number) {
  const [dayCompleted, setDayCompleted] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void loadDayEngagement(programSlug, dayOrdinal).then((state) => {
      if (cancelled) return;
      setDayCompleted(Boolean(state.dayCompleted));
      setHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, [programSlug, dayOrdinal]);

  const toggle = useCallback(async () => {
    const next = !dayCompleted;
    setDayCompleted(next);
    await saveDayEngagement(programSlug, dayOrdinal, { dayCompleted: next });
  }, [dayCompleted, programSlug, dayOrdinal]);

  return { dayCompleted, hydrated, toggle };
}