import { clearPreference, getPreference, setPreference } from '@/lib/preferences';

import { journeyStepPreferenceKey } from '@/features/activity/lib/journeySteps';
import { saveDayEngagement } from '@/features/activity/lib/dayEngagementStore';

function activeDayKey(programSlug: string): string {
  return `programActiveDay:${programSlug}`;
}

/** Jornada activa sugerida para Home / continuar (DF-04-01 local). */
export async function loadActiveDayOrdinal(programSlug: string): Promise<number> {
  const stored = await getPreference<number>(activeDayKey(programSlug));
  if (typeof stored === 'number' && Number.isFinite(stored) && stored >= 1) {
    return Math.trunc(stored);
  }
  return 1;
}

export async function setActiveDayOrdinal(
  programSlug: string,
  ordinal: number,
): Promise<void> {
  const safe = Math.max(1, Math.trunc(ordinal));
  await setPreference(activeDayKey(programSlug), safe);
}

export type CloseJourneyDayResult = {
  nextOrdinal: number;
  hasNextDayInProgram: boolean;
};

/**
 * Marca la jornada completada, avanza la jornada activa y deja lista la siguiente
 * (paso de recorrido en índice 0 para la modalidad indicada).
 */
export async function closeJourneyDay(
  programSlug: string,
  dayOrdinal: number,
  modalitySlug: string,
  options: { nextOrdinalInProgram?: number } = {},
): Promise<CloseJourneyDayResult> {
  const nextOrdinal = dayOrdinal + 1;
  const hasNextDayInProgram =
    options.nextOrdinalInProgram !== undefined
      ? nextOrdinal <= options.nextOrdinalInProgram
      : true;

  await saveDayEngagement(programSlug, dayOrdinal, {
    dayCompleted: true,
    completedAt: new Date().toISOString(),
  });

  if (hasNextDayInProgram) {
    await setActiveDayOrdinal(programSlug, nextOrdinal);
    await clearPreference(journeyStepPreferenceKey(programSlug, nextOrdinal, modalitySlug));
  } else {
    await setActiveDayOrdinal(programSlug, dayOrdinal);
  }

  return { nextOrdinal, hasNextDayInProgram };
}