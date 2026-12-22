import { useEffect, useState } from 'react';
import { AccessibilityInfo, Pressable, StyleSheet } from 'react-native';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoSurface } from '@/components/ui/CaminoSurface';
import { CaminoText } from '@/components/ui/CaminoText';
import { ActivityJourneyHeroHeader } from '@/features/activity/components/ActivityJourneyHeroHeader';
import { ActivityJourneyModal } from '@/features/activity/components/ActivityJourneyModal';
import { ActivityJourneyNav } from '@/features/activity/components/ActivityJourneyNav';
import { ActivityJourneyPhaseRail } from '@/features/activity/components/ActivityJourneyPhaseRail';
import { ActivityJourneyProgress } from '@/features/activity/components/ActivityJourneyProgress';
import { ActivityJourneyStepContent } from '@/features/activity/components/ActivityJourneyStepContent';
import { ActivityModalityPicker } from '@/features/activity/components/ActivityModalityPicker';
import { JOURNEY_PHASE_LABEL } from '@/features/activity/lib/journeyPhases';
import { journeyPhasePresentation } from '@/features/activity/lib/journeyPhasePresentation';
import { currentPhaseOrdinal } from '@/features/activity/lib/journeyUiDerivations';
import type { JourneyStep } from '@/features/activity/lib/journeySteps';
import type { EditorialDayModality } from '@camino/contracts';

import { modalityChipLabel } from '@/features/activity/lib/modalityOrder';
import { useCaminoTheme } from '@/theme';

export type ActivityDayJourneyShellProps = {
  programSlug: string;
  dayOrdinal: number;
  dayTitle: string;
  stale?: boolean;
  sortedModalities: EditorialDayModality[];
  activeModality: EditorialDayModality | null;
  selectedSlug: string;
  onSelectModality: (slug: string) => void;
  steps: JourneyStep[];
  currentIndex: number;
  onGoTo: (index: number) => void;
  onPrevious: () => void;
  onNext: () => void;
  onStepChange?: () => void;
};

export function ActivityDayJourneyShell({
  programSlug,
  dayOrdinal,
  dayTitle,
  stale,
  sortedModalities,
  activeModality,
  selectedSlug,
  onSelectModality,
  steps,
  currentIndex,
  onGoTo,
  onPrevious,
  onNext,
  onStepChange,
}: ActivityDayJourneyShellProps) {
  const { theme } = useCaminoTheme();
  const currentStep = steps[currentIndex] ?? null;
  const [modalOpen, setModalOpen] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => sub.remove();
  }, []);

  const phaseMeta = currentStep ? currentPhaseOrdinal(steps, currentIndex) : null;
  const contextLine = currentStep
    ? journeyPhasePresentation(currentStep.phase).contextLine
    : '';

  const selectStep = (index: number) => {
    onGoTo(index);
    onStepChange?.();
  };

  if (!activeModality) {
    return (
      <CaminoText variant="body" color="textSecondary">
        Sin modalidad activa.
      </CaminoText>
    );
  }

  if (steps.length === 0) {
    return (
      <CaminoText variant="body" color="textSecondary">
        Sin bloques en esta modalidad.
      </CaminoText>
    );
  }

  if (!currentStep) {
    return null;
  }

  return (
    <>
      <CaminoStack gap="md">
        <ActivityJourneyHeroHeader
          programSlug={programSlug}
          dayOrdinal={dayOrdinal}
          dayTitle={dayTitle}
        />

        {stale ? (
          <CaminoText variant="caption" color="textSecondary">
            Mostrando contenido en caché (sin conexión reciente).
          </CaminoText>
        ) : null}

        {sortedModalities.length > 0 ? (
          <ActivityModalityPicker
            modalities={sortedModalities}
            selectedSlug={activeModality.slug}
            onSelect={(slug) => void onSelectModality(slug)}
          />
        ) : null}

        <CaminoText variant="label">{modalityChipLabel(activeModality)}</CaminoText>

        <ActivityJourneyPhaseRail
          programSlug={programSlug}
          steps={steps}
          currentIndex={currentIndex}
          onSelectPhase={selectStep}
          reduceMotion={reduceMotion}
        />

        <CaminoStack gap="xs">
          <CaminoText variant="caption" color="textSecondary">
            {`FASE ACTUAL: ${JOURNEY_PHASE_LABEL[currentStep.phase].toUpperCase()}`}
            {phaseMeta && phaseMeta.total > 0
              ? ` (${phaseMeta.ordinal} de ${phaseMeta.total} fases)`
              : ''}
          </CaminoText>
          <CaminoText variant="caption" color="textMuted">
            {contextLine}
          </CaminoText>
        </CaminoStack>

        <ActivityJourneyProgress currentIndex={currentIndex} totalSteps={steps.length} />

        <CaminoSurface glass bordered style={{ padding: theme.spacing.md }}>
          <CaminoStack gap="sm">
            <CaminoText variant="label">{currentStep.title}</CaminoText>
            <ActivityJourneyStepContent
              programSlug={programSlug}
              dayOrdinal={dayOrdinal}
              step={currentStep}
            />
          </CaminoStack>
        </CaminoSurface>

        <ActivityJourneyNav
          canGoPrevious={currentIndex > 0}
          canGoNext={currentIndex < steps.length - 1}
          onPrevious={onPrevious}
          onNext={onNext}
        />

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Ver recorrido e índice de la jornada"
          onPress={() => setModalOpen(true)}
          style={({ pressed }) => [
            styles.recorridoLink,
            {
              borderColor: theme.colors.borderHairline,
              backgroundColor: theme.colors.surfaceMuted,
              opacity: pressed ? 0.88 : 1,
            },
          ]}>
          <CaminoText variant="label" color="accent">
            Ver recorrido
          </CaminoText>
        </Pressable>
      </CaminoStack>

      <ActivityJourneyModal
        visible={modalOpen}
        programSlug={programSlug}
        steps={steps}
        currentIndex={currentIndex}
        reduceMotion={reduceMotion}
        onClose={() => setModalOpen(false)}
        onSelectStep={selectStep}
        onContinue={() => onStepChange?.()}
      />
    </>
  );
}

const styles = StyleSheet.create({
  recorridoLink: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
});