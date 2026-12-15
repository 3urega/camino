import { useRouter } from 'expo-router';

import {
  programHasEditorialApi,
  programIdToContentSlug,
  SUGGESTED_DAY_ORDINAL,
} from '@/features/home/constants/suggestedDay';
import type { ProgramId } from '@/theme/tokens/program-themes';

type ActivityNavigationRouter = Pick<ReturnType<typeof useRouter>, 'push'>;

export function productActivityHref(programId: ProgramId) {
  return {
    pathname: '/activity/[programSlug]/[dayOrdinal]' as const,
    params: {
      programSlug: programIdToContentSlug(programId),
      dayOrdinal: String(SUGGESTED_DAY_ORDINAL),
    },
  };
}

/** Product activity route for programs with editorial API (BATCH-19 / DF-04-03). */
export function pushProductActivityDay(
  router: ActivityNavigationRouter,
  programId: ProgramId,
): boolean {
  if (!programHasEditorialApi(programId)) {
    return false;
  }
  router.push(productActivityHref(programId));
  return true;
}