import type { EditorialDayDetailResponse } from '@camino/contracts';
import { SymbolView } from 'expo-symbols';
import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AsyncEmpty, AsyncError, AsyncLoading } from '@/components/states';
import { CaminoButton } from '@/components/ui/CaminoButton';
import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoSurface } from '@/components/ui/CaminoSurface';
import { CaminoText } from '@/components/ui/CaminoText';
import { fetchEditorialDay } from '@/lib/content-api';
import { programThemes, type ProgramId } from '@/theme/tokens/program-themes';
import { useCaminoTheme } from '@/theme';

const SUGGESTED_DAY_ORDINAL = 1;

type Phase =
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | { kind: 'empty' }
  | { kind: 'ready'; day: EditorialDayDetailResponse; stale?: boolean };

function isFixtureContent(day: EditorialDayDetailResponse): boolean {
  const title = day.title?.toLowerCase() ?? '';
  if (title.includes('fixture')) {
    return true;
  }
  for (const modality of day.modalities) {
    for (const block of modality.blocks) {
      const body = block.body?.toLowerCase() ?? '';
      if (body.includes('placeholder') || body.includes('fixture')) {
        return true;
      }
    }
  }
  return false;
}

function pickTeaser(day: EditorialDayDetailResponse): string | null {
  if (isFixtureContent(day)) {
    return null;
  }
  for (const modality of day.modalities) {
    for (const block of modality.blocks) {
      if (block.body?.trim()) {
        return block.body.trim();
      }
    }
  }
  return null;
}

export type PracticeTodayCardProps = {
  programId: ProgramId;
  onOpenPractice: () => void;
};

export function PracticeTodayCard({ programId, onOpenPractice }: PracticeTodayCardProps) {
  const [phase, setPhase] = useState<Phase>({ kind: 'loading' });
  const program = programThemes[programId];
  const { theme } = useCaminoTheme();

  const load = useCallback(async () => {
    setPhase({ kind: 'loading' });
    const result = await fetchEditorialDay(programId, SUGGESTED_DAY_ORDINAL);
    if (!result.ok) {
      setPhase({ kind: 'error', message: result.message });
      return;
    }
    if (
      (!result.data.title && result.data.modalities.length === 0) ||
      isFixtureContent(result.data)
    ) {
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

  const meta = `Día ${String(SUGGESTED_DAY_ORDINAL).padStart(2, '0')} · ${program.label}`;

  return (
    <CaminoSurface glass bordered style={styles.shell}>
      <CaminoStack gap="md">
        <View style={styles.headerRow}>
          <CaminoText variant="label">Práctica de hoy</CaminoText>
          <SymbolView
            name={{ ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' }}
            size={18}
            tintColor={theme.colors.textSecondary}
          />
        </View>

        {phase.kind === 'loading' ? <AsyncLoading message="Cargando jornada…" /> : null}
        {phase.kind === 'error' ? (
          <AsyncError message={phase.message} onRetry={() => void load()} title="Sin conexión con el contenido" />
        ) : null}
        {phase.kind === 'empty' ? (
          <View style={styles.emptyBlock}>
            <CaminoText variant="body" color="textSecondary">
              Aún no hay una jornada publicada para {program.label} en este entorno.
            </CaminoText>
            <CaminoText variant="caption" color="textSecondary" style={{ marginTop: 8 }}>
              Cuando la API tenga el día {SUGGESTED_DAY_ORDINAL}, aparecerá aquí el título y un adelanto
              de la enseñanza.
            </CaminoText>
          </View>
        ) : null}
        {phase.kind === 'ready' ? (
          <>
            <CaminoText variant="caption" color="textSecondary">
              {meta}
            </CaminoText>
            <CaminoText variant="editorialTitle">
              {phase.day.title ?? `Día ${phase.day.ordinal}`}
            </CaminoText>
            {phase.stale ? (
              <CaminoText variant="caption" color="textSecondary">
                Mostrando caché local
              </CaminoText>
            ) : null}
            {pickTeaser(phase.day) ? (
              <CaminoText variant="body" color="textSecondary" numberOfLines={3} style={{ lineHeight: 22 }}>
                {pickTeaser(phase.day)}
              </CaminoText>
            ) : null}
            <CaminoButton
              label="Ir a la práctica"
              variant="secondary"
              onPress={onOpenPractice}
              style={styles.cta}
            />
          </>
        ) : null}
      </CaminoStack>
    </CaminoSurface>
  );
}

const styles = StyleSheet.create({
  shell: {
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  emptyBlock: {
    paddingVertical: 8,
  },
  cta: {
    alignSelf: 'flex-start',
  },
});