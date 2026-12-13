import type { EditorialDayDetailResponse } from '@camino/contracts';
import { SymbolView } from 'expo-symbols';
import { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AsyncEmpty, AsyncError, AsyncLoading } from '@/components/states';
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
          <View
            style={[
              styles.emptyEditorial,
              {
                borderColor: theme.colors.borderHairline,
                backgroundColor: theme.colors.surfaceMuted,
              },
            ]}>
            <View style={[styles.emptyAccent, { backgroundColor: theme.colors.accent }]} />
            <View style={styles.emptyCopy}>
              <CaminoText variant="caption" color="textMuted">
                Próximamente
              </CaminoText>
              <CaminoText variant="body" color="textSecondary" style={{ marginTop: 8, lineHeight: 22 }}>
                La jornada de hoy se mostrará aquí cuando el contenido esté publicado para{' '}
                {program.label}.
              </CaminoText>
            </View>
          </View>
        ) : null}
        {phase.kind === 'ready' ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Ir a la práctica de hoy"
            onPress={onOpenPractice}
            style={({ pressed }) => [
              styles.readyShell,
              {
                borderColor: theme.colors.borderHairline,
                opacity: pressed ? 0.92 : 1,
              },
            ]}>
            <View
              style={[
                styles.thumb,
                { backgroundColor: program.accentMuted, borderColor: program.accent },
              ]}>
              <SymbolView
                name={{ ios: 'play.fill', android: 'play_arrow', web: 'play_arrow' }}
                size={24}
                tintColor={theme.colors.accent}
              />
            </View>
            <View style={styles.readyCopy}>
              <CaminoText variant="caption" color="textSecondary">
                {meta}
              </CaminoText>
              <CaminoText variant="editorialTitle" numberOfLines={2} style={{ marginTop: 4 }}>
                {phase.day.title ?? `Día ${phase.day.ordinal}`}
              </CaminoText>
              {phase.stale ? (
                <CaminoText variant="caption" color="textMuted" style={{ marginTop: 4 }}>
                  Caché local
                </CaminoText>
              ) : null}
              {pickTeaser(phase.day) ? (
                <CaminoText
                  variant="body"
                  color="textSecondary"
                  numberOfLines={2}
                  style={{ marginTop: 6, lineHeight: 20 }}>
                  {pickTeaser(phase.day)}
                </CaminoText>
              ) : null}
            </View>
            <SymbolView
              name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
              size={20}
              tintColor={theme.colors.textMuted}
            />
          </Pressable>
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
  emptyEditorial: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: 14,
    gap: 12,
  },
  emptyAccent: {
    width: 3,
    borderRadius: 2,
    alignSelf: 'stretch',
    opacity: 0.65,
  },
  emptyCopy: {
    flex: 1,
    minWidth: 0,
  },
  readyShell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  readyCopy: {
    flex: 1,
    minWidth: 0,
  },
});