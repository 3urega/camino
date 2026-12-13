import type { EditorialDayDetailResponse } from '@camino/contracts';
import { useCallback, useEffect, useState } from 'react';

import { AsyncEmpty, AsyncError, AsyncLoading } from '@/components/states';
import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoSurface } from '@/components/ui/CaminoSurface';
import { CaminoText } from '@/components/ui/CaminoText';
import { fetchEditorialDay } from '@/lib/content-api';
import { programThemes, type ProgramId } from '@/theme/tokens/program-themes';

const SUGGESTED_DAY_ORDINAL = 1;

type Phase =
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | { kind: 'empty' }
  | { kind: 'ready'; day: EditorialDayDetailResponse; stale?: boolean };

export type PracticeTodayCardProps = {
  programId: ProgramId;
};

export function PracticeTodayCard({ programId }: PracticeTodayCardProps) {
  const [phase, setPhase] = useState<Phase>({ kind: 'loading' });
  const program = programThemes[programId];

  const load = useCallback(async () => {
    setPhase({ kind: 'loading' });
    const result = await fetchEditorialDay(programId, SUGGESTED_DAY_ORDINAL);
    if (!result.ok) {
      setPhase({ kind: 'error', message: result.message });
      return;
    }
    if (!result.data.title && result.data.modalities.length === 0) {
      setPhase({ kind: 'empty' });
      return;
    }
    setPhase({
      kind: 'ready',
      day: result.data,
      stale: result.staleCache,
    });
  }, [programId]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <CaminoSurface glass>
      <CaminoStack gap="sm">
        <CaminoText variant="label">Práctica de hoy</CaminoText>
        <CaminoText variant="caption">
          Sugerencia editorial · {program.label} · Día {String(SUGGESTED_DAY_ORDINAL).padStart(2, '0')}{' '}
          / 21
        </CaminoText>

        {phase.kind === 'loading' ? <AsyncLoading message="Cargando jornada…" /> : null}
        {phase.kind === 'error' ? (
          <AsyncError
            message={phase.message}
            onRetry={() => void load()}
            title="Sin datos de la API"
          />
        ) : null}
        {phase.kind === 'empty' ? (
          <AsyncEmpty message="No hay jornada publicada para este programa en la API." />
        ) : null}
        {phase.kind === 'ready' ? (
          <>
            <CaminoText variant="editorialTitle">
              {phase.day.title ?? `Día ${phase.day.ordinal}`}
            </CaminoText>
            {phase.stale ? (
              <CaminoText variant="caption">Origen: caché (sin red)</CaminoText>
            ) : null}
            {phase.day.modalities[0]?.blocks[0]?.body ? (
              <CaminoText variant="affirmation" numberOfLines={3}>
                {phase.day.modalities[0].blocks[0].body}
              </CaminoText>
            ) : null}
          </>
        ) : null}
      </CaminoStack>
    </CaminoSurface>
  );
}