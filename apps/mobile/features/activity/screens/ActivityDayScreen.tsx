import type { EditorialDayDetailResponse } from '@camino/contracts';
import { useCallback, useEffect, useRef, useState, type ComponentRef } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';

import { AsyncEmpty, AsyncError, AsyncLoading } from '@/components/states';
import { CaminoStack } from '@/components/ui/CaminoStack';
import {
  ActivityDayBody,
  type ActivityJourneySnapshot,
} from '@/features/activity/components/ActivityDayBody';
import { ActivityDayChakraBackdrop } from '@/features/activity/components/ActivityDayChakraBackdrop';
import { ActivityDayCompletionFooter } from '@/features/activity/components/ActivityDayCompletionFooter';
import { useActivityAudioMode } from '@/features/activity/components/ActivityEditorialAudioPlayer';
import {
  loadDayEngagement,
  saveDayEngagement,
} from '@/features/activity/lib/dayEngagementStore';
import { isOnLastStepOfClosePhase } from '@/features/activity/lib/journeyUiDerivations';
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
  const [journeySnapshot, setJourneySnapshot] = useState<ActivityJourneySnapshot | null>(null);
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  useActivityAudioMode();

  const scrollToStep = useCallback(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  }, []);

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
    setJourneySnapshot(null);
    void load();
  }, [load]);

  useEffect(() => {
    if (phase.kind !== 'ready') {
      return;
    }
    let cancelled = false;
    void (async () => {
      const current = await loadDayEngagement(programSlug, dayOrdinal);
      if (cancelled || current.dayStarted) {
        return;
      }
      await saveDayEngagement(programSlug, dayOrdinal, {
        dayStarted: true,
        startedAt: new Date().toISOString(),
      });
    })();
    return () => {
      cancelled = true;
    };
  }, [phase, programSlug, dayOrdinal]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load(true);
    setRefreshing(false);
  }, [load]);

  const showCompletionFooter =
    phase.kind === 'ready' &&
    journeySnapshot !== null &&
    isOnLastStepOfClosePhase(journeySnapshot.steps, journeySnapshot.currentIndex);

  return (
    <View style={[styles.root, { backgroundColor: theme.colors.background }]}>
      <ActivityDayChakraBackdrop programSlug={programSlug} />
      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={[
          styles.content,
          { flexGrow: 1, paddingBottom: showCompletionFooter ? 120 : 48 },
        ]}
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
            <ActivityDayBody
              programSlug={programSlug}
              day={phase.day}
              stale={phase.stale}
              onStepChange={scrollToStep}
              onJourneySnapshot={setJourneySnapshot}
            />
          ) : null}
        </CaminoStack>
      </ScrollView>
      {showCompletionFooter && journeySnapshot ? (
        <ActivityDayCompletionFooter
          programSlug={programSlug}
          dayOrdinal={dayOrdinal}
          modalitySlug={journeySnapshot.modalitySlug}
          steps={journeySnapshot.steps}
          currentIndex={journeySnapshot.currentIndex}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scroll: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  content: {
    padding: 20,
    paddingBottom: 48,
  },
});