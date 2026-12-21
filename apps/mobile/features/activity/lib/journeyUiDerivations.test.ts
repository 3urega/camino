import { describe, expect, it } from 'vitest';

import type { JourneyStep } from '@/features/activity/lib/journeySteps';

import {
  isOnLastStepOfClosePhase,
  phaseNavigationStatus,
  progressRatio,
  stepIndexWithinPhase,
} from './journeyUiDerivations';

function mockStep(phase: JourneyStep['phase'], position: number, id: string): JourneyStep {
  return {
    id,
    position,
    title: `Paso ${position}`,
    phase,
    block: {
      id,
      kind: 'other',
      title: `Paso ${position}`,
      body: '',
      sortOrder: position,
      mediaRefs: [],
    },
  };
}

describe('journeyUiDerivations', () => {
  const steps: JourneyStep[] = [
    mockStep('prepare', 1, 'a'),
    mockStep('prepare', 2, 'b'),
    mockStep('comprehend', 3, 'c'),
    mockStep('experiment', 4, 'd'),
  ];

  it('computes progress ratio', () => {
    expect(progressRatio(0, 4)).toBe(0.25);
    expect(progressRatio(3, 4)).toBe(1);
    expect(progressRatio(0, 0)).toBe(0);
  });

  it('marks phase navigation status from current index', () => {
    expect(phaseNavigationStatus(steps, 2, 'prepare')).toBe('past');
    expect(phaseNavigationStatus(steps, 2, 'comprehend')).toBe('current');
    expect(phaseNavigationStatus(steps, 2, 'experiment')).toBe('future');
  });

  it('computes index within phase', () => {
    expect(stepIndexWithinPhase(steps, 1)).toEqual({ indexInPhase: 2, phaseStepCount: 2 });
    expect(stepIndexWithinPhase(steps, 2)).toEqual({ indexInPhase: 1, phaseStepCount: 1 });
  });

  it('detects last step of close phase only', () => {
    const withClose: JourneyStep[] = [
      ...steps,
      mockStep('integrate', 5, 'e'),
      mockStep('close', 6, 'f1'),
      mockStep('close', 7, 'f2'),
    ];
    expect(isOnLastStepOfClosePhase(withClose, 4)).toBe(false);
    expect(isOnLastStepOfClosePhase(withClose, 5)).toBe(false);
    expect(isOnLastStepOfClosePhase(withClose, 6)).toBe(true);
    expect(isOnLastStepOfClosePhase(steps, 3)).toBe(false);
  });
});