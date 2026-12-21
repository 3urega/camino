import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';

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

  const loadSummary = useCallback(async () => {
    if (!enabled || !programHasEditorialApi(programId)) {
      setState(idleState);
      return;
    }

    const slug = programIdToContentSlug(programId);
    const suggestedOrdinal = await loadActiveDayOrdinal(slug);

    setState({
      status: 'loading',
      suggestedOrdinal,
      apiProgramTitle: null,
      suggestedDayTitle: null,
      staleCache: false,
    });

    const result = await fetchEditorialProgram(slug);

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
  }, [programId, enabled]);

  useEffect(() => {
    void loadSummary();
  }, [loadSummary]);

  useFocusEffect(
    useCallback(() => {
      void loadSummary();
    }, [loadSummary]),
  );

  return state;
}