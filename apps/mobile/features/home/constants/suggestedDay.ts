import type { ProgramId } from '@/theme/tokens/program-themes';

/** DF-04-01 demo default; ISSUE-02 may derive from program summary. */
export const SUGGESTED_DAY_ORDINAL = 1;

/** API slug matches catalog `ProgramId` for program 1; extend when more programs are seeded. */
export function programIdToContentSlug(programId: ProgramId): string {
  return programId;
}