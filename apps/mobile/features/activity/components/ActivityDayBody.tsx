import type { EditorialDayDetailResponse } from '@camino/contracts';
import { useEffect, useMemo } from 'react';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoText } from '@/components/ui/CaminoText';
import { ActivityDayJourneyShell } from '@/features/activity/components/ActivityDayJourneyShell';
import { ActivityDayProgressPanel } from '@/features/activity/components/ActivityEngagementBlocks';
import { useJourneyStepIndex } from '@/features/activity/hooks/useJourneyStepIndex';
import { useProgramDepthLevel } from '@/features/activity/hooks/useProgramDepthLevel';
import {
  blocksForActivityView,
  usesSharedDayPedagogy,
} from '@/features/activity/lib/dayPedagogyLayout';
import { journeyStepsFromBlocks, type JourneyStep } from '@/features/activity/lib/journeySteps';
import { sortModalities } from '@/features/activity/lib/modalityOrder';

export type ActivityJourneySnapshot = {
  steps: JourneyStep[];
  currentIndex: number;
  modalitySlug: string;
};

export type ActivityDayBodyProps = {
  programSlug: string;
  day: EditorialDayDetailResponse;
  stale?: boolean;
  onStepChange?: () => void;
  onJourneySnapshot?: (snapshot: ActivityJourneySnapshot) => void;
};

export function ActivityDayBody({
  programSlug,
  day,
  stale,
  onStepChange,
  onJourneySnapshot,
}: ActivityDayBodyProps) {
  const sortedModalities = useMemo(() => sortModalities(day.modalities), [day.modalities]);
  const { selectedSlug, selectSlug, hydrated } = useProgramDepthLevel(programSlug, day.modalities);

  const { activeModality, blocks } = useMemo(
    () => blocksForActivityView(day.modalities, selectedSlug),
    [day.modalities, selectedSlug],
  );

  const journeyCtx = useMemo(
    () => ({ usesSharedDayPedagogy: usesSharedDayPedagogy(day.modalities) }),
    [day.modalities],
  );
  const steps = useMemo(
    () => journeyStepsFromBlocks(blocks, journeyCtx),
    [blocks, journeyCtx],
  );
  const modalitySlug = activeModality?.slug ?? selectedSlug;
  const {
    index,
    hydrated: stepHydrated,
    goTo,
    goPrevious,
    goNext,
  } = useJourneyStepIndex(programSlug, day.ordinal, modalitySlug, steps);

  const dayTitle = day.title?.trim() || `Día ${day.ordinal}`;

  useEffect(() => {
    onStepChange?.();
  }, [index, modalitySlug, onStepChange]);

  useEffect(() => {
    if (steps.length === 0) return;
    onJourneySnapshot?.({ steps, currentIndex: index, modalitySlug });
  }, [steps, index, modalitySlug, onJourneySnapshot]);

  if ((!hydrated && sortedModalities.length > 0) || (steps.length > 0 && !stepHydrated)) {
    return (
      <CaminoText variant="body" color="textSecondary">
        Cargando preferencias…
      </CaminoText>
    );
  }

  return (
    <CaminoStack gap="md">
      <ActivityDayJourneyShell
        programSlug={programSlug}
        dayOrdinal={day.ordinal}
        dayTitle={dayTitle}
        stale={stale}
        sortedModalities={sortedModalities}
        activeModality={activeModality}
        selectedSlug={selectedSlug}
        onSelectModality={(slug) => void selectSlug(slug)}
        steps={steps}
        currentIndex={index}
        onGoTo={goTo}
        onPrevious={goPrevious}
        onNext={goNext}
        onStepChange={onStepChange}
      />

      {sortedModalities.length > 0 ? (
        <ActivityDayProgressPanel programSlug={programSlug} dayOrdinal={day.ordinal} />
      ) : null}
    </CaminoStack>
  );
}