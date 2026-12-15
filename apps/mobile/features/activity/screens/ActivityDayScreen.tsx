import type { EditorialDayDetailResponse } from '@camino/contracts';
import { useCallback, useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';

import { AsyncEmpty, AsyncError, AsyncLoading } from '@/components/states';
import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoText } from '@/components/ui/CaminoText';
import { fetchEditorialDay } from '@/lib/content-api';
import { useCaminoTheme } from '@/theme';

export type ActivityDayScreenProps =
  | { kind: 'invalid'; message: string }
  | { kind: 'valid'; programSlug: string; dayOrdinal: number };

type Phase =
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | { kind: 'empty' }
  | { kind: 'ready'; day: EditorialDayDetailResponse; stale?: boolean };

function isNotFoundFailure(message: string): boolean {
  return /HTTP\s+404\b/i.test(message);
}

function principianteBlockTitles(day: EditorialDayDetailResponse): string[] {
  const modality = day.modalities.find((m) => m.slug === 'principiante');
  if (!modality) return [];
  return [...modality.blocks]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((b) => b.title?.trim() || `Bloque ${b.sortOrder + 1}`);
}

function normalizeParam(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? '';
  return value ?? '';
}

export function parseActivityRouteParams(params: {
  programSlug?: string | string[];
  dayOrdinal?: string | string[];
}): ActivityDayScreenProps {
  const programSlug = normalizeParam(params.programSlug).trim();
  const ordinalRaw = normalizeParam(params.dayOrdinal).trim();
  const dayOrdinal = Number.parseInt(ordinalRaw, 10);

  if (!programSlug) {
    return { kind: 'invalid', message: 'Falta el programa en la ruta de actividad.' };
  }
  if (!ordinalRaw || !Number.isFinite(dayOrdinal) || dayOrdinal < 1) {
    return {
      kind: 'invalid',
      message: 'El número de jornada no es válido. Usa un entero mayor que cero.',
    };
  }
  return { kind: 'valid', programSlug, dayOrdinal };
}

export function ActivityDayScreen(props: ActivityDayScreenProps) {
  const { theme } = useCaminoTheme();

  if (props.kind === 'invalid') {
    return (
      <View style={[styles.root, { backgroundColor: theme.colors.background }]}>
        <View style={styles.content}>
          <AsyncError message={props.message} />
        </View>
      </View>
    );
  }

  return <ActivityDayContent programSlug={props.programSlug} dayOrdinal={props.dayOrdinal} />;
}

function ActivityDayContent({
  programSlug,
  dayOrdinal,
}: {
  programSlug: string;
  dayOrdinal: number;
}) {
  const { theme } = useCaminoTheme();
  const [phase, setPhase] = useState<Phase>({ kind: 'loading' });
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(
    async (isRefresh = false) => {
      if (!isRefresh) {
        setPhase({ kind: 'loading' });
      }

      const result = await fetchEditorialDay(programSlug, dayOrdinal);
      if (!result.ok) {
        if (isNotFoundFailure(result.message)) {
          setPhase({ kind: 'empty' });
          return;
        }
        setPhase({ kind: 'error', message: result.message });
        return;
      }

      if (result.data.modalities.length === 0) {
        setPhase({ kind: 'empty' });
        return;
      }

      setPhase({
        kind: 'ready',
        day: result.data,
        stale: result.staleCache,
      });
    },
    [programSlug, dayOrdinal],
  );

  useEffect(() => {
    void load();
  }, [load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load(true);
    setRefreshing(false);
  }, [load]);

  const blockTitles = phase.kind === 'ready' ? principianteBlockTitles(phase.day) : [];
  const dayTitle =
    phase.kind === 'ready'
      ? phase.day.title?.trim() || `Día ${phase.day.ordinal}`
      : null;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={() => void onRefresh()} />
      }>
      <CaminoStack gap="md">
        {phase.kind === 'loading' ? <AsyncLoading message="Cargando jornada…" /> : null}

        {phase.kind === 'error' ? (
          <AsyncError message={phase.message} onRetry={() => void load()} />
        ) : null}

        {phase.kind === 'empty' ? (
          <AsyncEmpty message="La jornada no tiene modalidades publicadas." />
        ) : null}

        {phase.kind === 'ready' ? (
          <>
            <CaminoText variant="editorialTitle">{dayTitle}</CaminoText>
            {phase.stale ? (
              <CaminoText variant="caption" color="textSecondary">
                Mostrando contenido en caché (sin conexión reciente).
              </CaminoText>
            ) : null}
            <CaminoStack gap="sm">
              <CaminoText variant="label">Principiante</CaminoText>
              {blockTitles.length === 0 ? (
                <CaminoText variant="body" color="textSecondary">
                  Sin bloques en esta modalidad.
                </CaminoText>
              ) : (
                blockTitles.map((title, index) => (
                  <CaminoText key={`${title}-${index}`} variant="body">
                    {`\u2022 ${title}`}
                  </CaminoText>
                ))
              )}
            </CaminoStack>
          </>
        ) : null}
      </CaminoStack>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 32,
  },
});