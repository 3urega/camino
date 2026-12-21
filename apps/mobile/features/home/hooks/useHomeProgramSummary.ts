import { useEffect, useState } from 'react';

import { loadActiveDayOrdinal } from '@/features/activity/lib/programDayProgressStore';
import {
  programHasEditorialApi,
  programIdToContentSlug,
  suggestedDayTitleFromProgram,
} from '@/features/home/constants/suggestedDay';
import { fetchEditorialProgram } from '@/lib/content-api';
import type { ProgramId } from '@/theme/tokens/program-themes';

type SummaryState =
  | {
      status: 'idle';
      suggestedOrdinal: number;
      apiProgramTitle: null;
      suggestedDayTitle: null;
      staleCache: false;
    }
  | {
      status: 'loading';
      suggestedOrdinal: number;
      apiProgramTitle: null;
      suggestedDayTitle: null;
      staleCache: false;
    }
  | {
      status: 'ready';
      suggestedOrdinal: number;
      apiProgramTitle: string | null;
      suggestedDayTitle: string | null;
      staleCache: boolean;
    }
  | {
      status: 'error';
      suggestedOrdinal: number;
      apiProgramTitle: null;
      suggestedDayTitle: null;
      staleCache: false;
    };

const idleState: SummaryState = {
  status: 'idle',
  suggestedOrdinal: 1,
  apiProgramTitle: null,
  suggestedDayTitle: null,
  staleCache: false,
};

export function useHomeProgramSummary(programId: ProgramId, enabled = true) {
  const [state, setState] = useState<SummaryState>(idleState);

  useEffect(() => {
    if (!enabled || !programHasEditorialApi(programId)) {
      setState(idleState);
      return;
    }

    let cancelled = false;
    void (async () => {
      const slug = programIdToContentSlug(programId);
      const suggestedOrdinal = await loadActiveDayOrdinal(slug);
      if (cancelled) return;

      setState({
        status: 'loading',
        suggestedOrdinal,
        apiProgramTitle: null,
        suggestedDayTitle: null,
        staleCache: false,
      });

      const result = await fetchEditorialProgram(slug);
      if (cancelled) return;

      if (!result.ok) {
        setState({
          status: 'error',
          suggestedOrdinal,
          apiProgramTitle: null,
          suggestedDayTitle: null,
          staleCache: false,
        });
        return;
      }

      setState({
        status: 'ready',
        suggestedOrdinal,
        apiProgramTitle: result.data.title,
        suggestedDayTitle: suggestedDayTitleFromProgram(result.data, suggestedOrdinal),
        staleCache: Boolean(result.staleCache),
      });
    })();

    return () => {
      cancelled = true;
    };
  }, [programId, enabled]);

  return state;
}