import type { EditorialContentBlock } from '@camino/contracts';

import {
  buildClassifiedJourneySteps,
  groupJourneyStepsByPhase,
  type ClassifiedJourneyStep,
  type JourneyBuildContext,
  type JourneyPhase,
  type JourneyPhaseSection,
  JOURNEY_PHASE_LABEL,
  JOURNEY_PHASE_ORDER,
} from '@/features/activity/lib/journeyPhases';

export type JourneyStep = ClassifiedJourneyStep;

export type JourneyStepStatus = 'previous' | 'current' | 'pending';

export type { JourneyBuildContext, JourneyPhase, JourneyPhaseSection };

export { JOURNEY_PHASE_LABEL, JOURNEY_PHASE_ORDER, groupJourneyStepsByPhase };

export function journeyStepsFromBlocks(
  blocks: EditorialContentBlock[],
  ctx: JourneyBuildContext,
): JourneyStep[] {
  return buildClassifiedJourneySteps(blocks, ctx);
}

export function clampStepIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  if (!Number.isFinite(index)) return 0;
  return Math.min(Math.max(Math.trunc(index), 0), length - 1);
}

export function journeyStepStatus(
  stepIndex: number,
  currentIndex: number,
): JourneyStepStatus {
  if (stepIndex === currentIndex) return 'current';
  if (stepIndex < currentIndex) return 'previous';
  return 'pending';
}

export function journeyStepStatusLabel(status: JourneyStepStatus): string {
  if (status === 'current') return 'Actual';
  if (status === 'previous') return 'Anterior';
  return 'Pendiente';
}

export function journeyStepPreferenceKey(
  programSlug: string,
  dayOrdinal: number,
  modalitySlug: string,
): string {
  return `journeyStep:${programSlug}:${dayOrdinal}:${modalitySlug}`;
}

export function resolveStepIndex(steps: JourneyStep[], storedBlockId: string | null): number {
  if (!storedBlockId || steps.length === 0) return 0;
  const index = steps.findIndex((s) => s.id === storedBlockId);
  return index >= 0 ? index : 0;
}