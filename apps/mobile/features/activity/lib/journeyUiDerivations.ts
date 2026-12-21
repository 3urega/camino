import {
  groupJourneyStepsByPhase,
  JOURNEY_PHASE_ORDER,
  type JourneyPhase,
} from '@/features/activity/lib/journeyPhases';
import type { JourneyStep } from '@/features/activity/lib/journeySteps';

export type PhaseNavigationStatus = 'past' | 'current' | 'future';

export function journeyPhaseSections(steps: JourneyStep[]) {
  return groupJourneyStepsByPhase(steps);
}

export function progressRatio(currentIndex: number, totalSteps: number): number {
  if (totalSteps <= 0) return 0;
  return (currentIndex + 1) / totalSteps;
}

export function phaseNavigationStatus(
  steps: JourneyStep[],
  currentIndex: number,
  phase: JourneyPhase,
): PhaseNavigationStatus {
  const indices = stepIndicesInPhase(steps, phase);
  if (indices.length === 0) return 'future';
  if (indices.includes(currentIndex)) return 'current';
  const lastInPhase = indices[indices.length - 1]!;
  if (lastInPhase < currentIndex) return 'past';
  return 'future';
}

export function currentPhaseOrdinal(
  steps: JourneyStep[],
  currentIndex: number,
): { ordinal: number; total: number; phase: JourneyPhase | null } {
  const sections = journeyPhaseSections(steps);
  const total = sections.length;
  const currentStep = steps[currentIndex];
  if (!currentStep) {
    return { ordinal: 0, total, phase: null };
  }
  const idx = sections.findIndex((s) => s.phase === currentStep.phase);
  return {
    ordinal: idx >= 0 ? idx + 1 : 0,
    total,
    phase: currentStep.phase,
  };
}

export function stepIndexWithinPhase(
  steps: JourneyStep[],
  currentIndex: number,
): { indexInPhase: number; phaseStepCount: number } {
  const current = steps[currentIndex];
  if (!current) return { indexInPhase: 0, phaseStepCount: 0 };
  const indices = stepIndicesInPhase(steps, current.phase);
  const indexInPhase = indices.indexOf(currentIndex);
  return { indexInPhase: indexInPhase >= 0 ? indexInPhase + 1 : 0, phaseStepCount: indices.length };
}

export function firstStepIndexForPhase(steps: JourneyStep[], phase: JourneyPhase): number | null {
  const index = steps.findIndex((s) => s.phase === phase);
  return index >= 0 ? index : null;
}

export function defaultExpandedPhases(
  steps: JourneyStep[],
  currentIndex: number,
): Set<JourneyPhase> {
  const current = steps[currentIndex];
  if (!current) return new Set();
  return new Set([current.phase]);
}

export function phaseStatusHint(
  status: PhaseNavigationStatus,
  steps: JourneyStep[],
  phase: JourneyPhase,
  currentIndex: number,
): string {
  if (status === 'future') return 'Por delante';
  if (status === 'past') return 'Ya pasaste por aquí';
  const { indexInPhase, phaseStepCount } = stepIndexWithinPhase(steps, currentIndex);
  if (steps[currentIndex]?.phase !== phase) {
    return `${phaseStepCount} pasos`;
  }
  return `Paso ${indexInPhase} de ${phaseStepCount}`;
}

function stepIndicesInPhase(steps: JourneyStep[], phase: JourneyPhase): number[] {
  return steps
    .map((step, index) => (step.phase === phase ? index : -1))
    .filter((index) => index >= 0);
}

export function stepIndicesInClosePhase(steps: JourneyStep[]): number[] {
  return stepIndicesInPhase(steps, 'close');
}

/** True when the user is on the last journey step classified as phase `close` (cierre de jornada). */
export function isOnLastStepOfClosePhase(steps: JourneyStep[], currentIndex: number): boolean {
  const closeIndices = stepIndicesInClosePhase(steps);
  if (closeIndices.length === 0) return false;
  const lastCloseIndex = closeIndices[closeIndices.length - 1]!;
  return currentIndex === lastCloseIndex;
}

export function visiblePhaseCount(steps: JourneyStep[]): number {
  return journeyPhaseSections(steps).length;
}

export function orderedVisiblePhases(steps: JourneyStep[]): JourneyPhase[] {
  const present = new Set(steps.map((s) => s.phase));
  return JOURNEY_PHASE_ORDER.filter((p) => present.has(p));
}