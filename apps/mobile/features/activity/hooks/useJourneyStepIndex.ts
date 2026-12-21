import { useCallback, useEffect, useState } from 'react';

import {
  clampStepIndex,
  journeyStepPreferenceKey,
  resolveStepIndex,
  type JourneyStep,
} from '@/features/activity/lib/journeySteps';
import { getPreference, setPreference } from '@/lib/preferences';

function storedBlockIdFromPreference(
  stored: string | number | null | undefined,
  steps: JourneyStep[],
): string | null {
  if (stored === null || stored === undefined) return null;
  if (typeof stored === 'string' && stored.length > 0) return stored;
  if (typeof stored === 'number' && steps[stored]) {
    return steps[stored].id;
  }
  return null;
}

export function useJourneyStepIndex(
  programSlug: string,
  dayOrdinal: number,
  modalitySlug: string,
  steps: JourneyStep[],
) {
  const stepCount = steps.length;
  const [index, setIndex] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setHydrated(false);
    void (async () => {
      const stored = await getPreference<string | number>(
        journeyStepPreferenceKey(programSlug, dayOrdinal, modalitySlug),
      );
      if (cancelled) return;
      const blockId = storedBlockIdFromPreference(stored, steps);
      setIndex(resolveStepIndex(steps, blockId));
      setHydrated(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [programSlug, dayOrdinal, modalitySlug, steps]);

  const goTo = useCallback(
    (next: number) => {
      const clamped = clampStepIndex(next, stepCount);
      setIndex(clamped);
      const blockId = steps[clamped]?.id;
      if (blockId) {
        void setPreference(
          journeyStepPreferenceKey(programSlug, dayOrdinal, modalitySlug),
          blockId,
        );
      }
    },
    [programSlug, dayOrdinal, modalitySlug, stepCount, steps],
  );

  return {
    index: clampStepIndex(index, stepCount),
    hydrated,
    goTo,
    goPrevious: () => goTo(index - 1),
    goNext: () => goTo(index + 1),
  };
}