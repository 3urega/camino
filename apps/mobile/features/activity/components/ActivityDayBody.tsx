import type { EditorialDayDetailResponse } from '@camino/contracts';
import { useEffect, useMemo } from 'react';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoText } from '@/components/ui/CaminoText';
import { ActivityDayProgressPanel } from '@/features/activity/components/ActivityEngagementBlocks';
import { ActivityJourneyIndex } from '@/features/activity/components/ActivityJourneyIndex';
import { ActivityJourneyNav } from '@/features/activity/components/ActivityJourneyNav';
import { ActivityJourneyStepContent } from '@/features/activity/components/ActivityJourneyStepContent';
import { ActivityModalityPicker } from '@/features/activity/components/ActivityModalityPicker';
import { useJourneyStepIndex } from '@/features/activity/hooks/useJourneyStepIndex';
import { useProgramDepthLevel } from '@/features/activity/hooks/useProgramDepthLevel';
import {
  blocksForActivityView,
  usesSharedDayPedagogy,
} from '@/features/activity/lib/dayPedagogyLayout';
import {
  JOURNEY_PHASE_LABEL,
  journeyStepsFromBlocks,
} from '@/features/activity/lib/journeySteps';
import {
  modalityChipLabel,
  sortModalities,
} from '@/features/activity/lib/modalityOrder';

export type ActivityDayBodyProps = {
  programSlug: string;
  day: EditorialDayDetailResponse;
  stale?: boolean;
  onStepChange?: () => void;
};

function programDisplayName(slug: string): string {
  if (slug === 'svadhisthana') return 'Svadhisthana';
  if (slug === 'muladhara') return 'Muladhara';
  return slug.charAt(0).toUpperCase() + slug.slice(1);
}

export function ActivityDayBody({
  programSlug,
  day,
  stale,
  onStepChange,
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

  const currentStep = steps[index] ?? null;
  const dayTitle = day.title?.trim() || `Día ${day.ordinal}`;
  const dayMeta = `Día ${String(day.ordinal).padStart(2, '0')}`;

  useEffect(() => {
    onStepChange?.();
  }, [index, modalitySlug, onStepChange]);

  if ((!hydrated && sortedModalities.length > 0) || (steps.length > 0 && !stepHydrated)) {
    return (
      <CaminoText variant="body" color="textSecondary">
        Cargando preferencias…
      </CaminoText>
    );
  }

  const selectStep = (next: number) => {
    goTo(next);
  };

  return (
    <CaminoStack gap="md">
      <CaminoStack gap="xs">
        <CaminoText variant="caption" color="textSecondary">
          {programDisplayName(programSlug)} · {dayMeta}
        </CaminoText>
        <CaminoText variant="editorialTitle">{dayTitle}</CaminoText>
        {stale ? (
          <CaminoText variant="caption" color="textSecondary">
            Mostrando contenido en caché (sin conexión reciente).
          </CaminoText>
        ) : null}
      </CaminoStack>

      {sortedModalities.length > 0 ? (
        <ActivityModalityPicker
          modalities={sortedModalities}
          selectedSlug={activeModality?.slug ?? selectedSlug}
          onSelect={(slug) => void selectSlug(slug)}
        />
      ) : null}

      {activeModality ? (
        <CaminoStack gap="sm">
          <CaminoText variant="label">{modalityChipLabel(activeModality)}</CaminoText>
          {steps.length === 0 ? (
            <CaminoText variant="body" color="textSecondary">
              Sin bloques en esta modalidad.
            </CaminoText>
          ) : currentStep ? (
            <CaminoStack gap="md">
              <CaminoStack gap="xs">
                <CaminoText variant="label" color="accent">
                  {JOURNEY_PHASE_LABEL[currentStep.phase]}
                </CaminoText>
                <CaminoText variant="caption" color="textSecondary">
                  {`Paso ${currentStep.position} de ${steps.length}`}
                </CaminoText>
              </CaminoStack>
              <ActivityJourneyStepContent
                programSlug={programSlug}
                dayOrdinal={day.ordinal}
                block={currentStep.block}
              />
              <ActivityJourneyNav
                canGoPrevious={index > 0}
                canGoNext={index < steps.length - 1}
                onPrevious={goPrevious}
                onNext={goNext}
              />
              <ActivityJourneyIndex
                steps={steps}
                currentIndex={index}
                onSelect={selectStep}
              />
            </CaminoStack>
          ) : null}
        </CaminoStack>
      ) : null}

      {sortedModalities.length > 0 ? (
        <ActivityDayProgressPanel programSlug={programSlug} dayOrdinal={day.ordinal} />
      ) : null}
    </CaminoStack>
  );
}
