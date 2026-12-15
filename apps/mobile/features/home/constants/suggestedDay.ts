import type { EditorialProgramResponse } from '@camino/contracts';

import type { ProgramId } from '@/theme/tokens/program-themes';

/** DF-04-01 demo default; may later derive from progress or program summary. */
export const SUGGESTED_DAY_ORDINAL = 1;

/** Programs with editorial seed in API (expand when more than Muladhara are seeded). */
export function programHasEditorialApi(programId: ProgramId): boolean {
  return programId === 'muladhara';
}

/** API slug matches catalog `ProgramId` for seeded programs. */
export function programIdToContentSlug(programId: ProgramId): string {
  return programId;
}

export function suggestedDayTitleFromProgram(
  program: EditorialProgramResponse,
  ordinal: number = SUGGESTED_DAY_ORDINAL,
): string | null {
  const day = program.days.find((d) => d.ordinal === ordinal);
  return day?.title?.trim() ? day.title.trim() : null;
}