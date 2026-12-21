import { getJson, setJson } from '@/lib/local-store';

export type JournalAnswers = Record<string, string>;

export type DayProgressStatus = 'not_started' | 'in_progress' | 'completed';

export type DayEngagementState = {
  journal?: JournalAnswers;
  challengeCompleted?: boolean;
  dayStarted?: boolean;
  startedAt?: string;
  dayCompleted?: boolean;
  completedAt?: string;
};

function engagementKey(programSlug: string, dayOrdinal: number): string {
  return `dayEngagement:${programSlug}:${dayOrdinal}`;
}

export function getDayProgressStatus(state: DayEngagementState): DayProgressStatus {
  if (state.dayCompleted) {
    return 'completed';
  }
  if (state.dayStarted) {
    return 'in_progress';
  }
  return 'not_started';
}

/** Spanish label for Home / activity UI (DF-04-02). */
export function dayProgressStatusLabel(status: DayProgressStatus): string {
  switch (status) {
    case 'not_started':
      return 'Sin empezar';
    case 'in_progress':
      return 'En curso';
    case 'completed':
      return 'Completado';
  }
}

export async function loadDayEngagement(
  programSlug: string,
  dayOrdinal: number,
): Promise<DayEngagementState> {
  const stored = await getJson<DayEngagementState>(engagementKey(programSlug, dayOrdinal));
  return stored ?? {};
}

export async function saveDayEngagement(
  programSlug: string,
  dayOrdinal: number,
  patch: Partial<DayEngagementState>,
): Promise<DayEngagementState> {
  const current = await loadDayEngagement(programSlug, dayOrdinal);
  const next = { ...current, ...patch };
  await setJson(engagementKey(programSlug, dayOrdinal), next);
  return next;
}