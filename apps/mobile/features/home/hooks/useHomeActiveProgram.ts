import { useCallback, useEffect, useState } from 'react';

import { isProgramId } from '@/features/home/catalog/chakraCatalog';
import { getPreference, PreferenceKeys, setPreference } from '@/lib/preferences';
import { DEFAULT_PROGRAM_ID, type ProgramId } from '@/theme/tokens/program-themes';

export function useHomeActiveProgram() {
  const [activeProgramId, setActiveProgramId] = useState<ProgramId>(DEFAULT_PROGRAM_ID);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    void getPreference<string>(PreferenceKeys.lastOpenedProgramSlug).then((stored) => {
      if (stored && isProgramId(stored)) {
        setActiveProgramId(stored);
      }
      setHydrated(true);
    });
  }, []);

  const selectProgram = useCallback(async (id: ProgramId) => {
    setActiveProgramId(id);
    await setPreference(PreferenceKeys.lastOpenedProgramSlug, id);
  }, []);

  return { activeProgramId, selectProgram, hydrated };
}