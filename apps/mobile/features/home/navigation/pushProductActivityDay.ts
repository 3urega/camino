import { useRouter } from 'expo-router';

import { loadActiveDayOrdinal } from '@/features/activity/lib/programDayProgressStore';
import {
  programHasEditorialApi,
  programIdToContentSlug,
} from '@/features/home/constants/suggestedDay';
import type { ProgramId } from '@/theme/tokens/program-themes';

type ActivityNavigationRouter = Pick<ReturnType<typeof useRouter>, 'push'>;

export function productActivityHref(programId: ProgramId, dayOrdinal: number) {
  return {
    pathname: '/activity/[programSlug]/[dayOrdinal]' as const,
    params: {
      programSlug: programIdToContentSlug(programId),
      dayOrdinal: String(dayOrdinal),
    },
  };
}

/** Product activity route for programs with editorial API (BATCH-19 / DF-04-03). */
export async function pushProductActivityDay(
  router: ActivityNavigationRouter,
  programId: ProgramId,
): Promise<boolean> {
  if (!programHasEditorialApi(programId)) {
    return false;
  }
  const slug = programIdToContentSlug(programId);
  const ordinal = await loadActiveDayOrdinal(slug);
  router.push(productActivityHref(programId, ordinal));
  return true;
}