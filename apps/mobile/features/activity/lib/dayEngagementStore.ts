import { getJson, setJson } from '@/lib/local-store';

export type JournalAnswers = Record<string, string>;

export type DayEngagementState = {
  journal?: JournalAnswers;
  challengeCompleted?: boolean;
  dayCompleted?: boolean;
};

function engagementKey(programSlug: string, dayOrdinal: number): string {
  return `dayEngagement:${programSlug}:${dayOrdinal}`;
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