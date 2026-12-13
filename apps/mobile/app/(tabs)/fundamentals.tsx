import type {
  EditorialDayDetailResponse,
  EditorialMediaRef,
  EditorialProgramResponse,
} from '@camino/contracts';
import { useCallback, useEffect, useState } from 'react';
import {
  Image,
  Linking,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import { AsyncEmpty, AsyncError, AsyncLoading } from '@/components/states';
import { CaminoButton } from '@/components/ui/CaminoButton';
import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoSurface } from '@/components/ui/CaminoSurface';
import { CaminoText } from '@/components/ui/CaminoText';
import { fetchEditorialDay, fetchEditorialProgram } from '@/lib/content-api';
import { resolveMediaUrl } from '@/lib/media-url';
import { getPreference, PreferenceKeys, setPreference } from '@/lib/preferences';
import { useCaminoTheme } from '@/theme';

const PROGRAM_SLUG = 'muladhara';
const DAY_ORDINAL = 1;

type ReadyState = {
  program: EditorialProgramResponse;
  day: EditorialDayDetailResponse;
  fromCache?: boolean;
  staleCache?: boolean;
};

type ScreenPhase =
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | { kind: 'empty' }
  | { kind: 'ready'; data: ReadyState };

async function stampFundamentalsVisit(): Promise<string> {
  const iso = new Date().toISOString();
  await setPreference(PreferenceKeys.fundamentalsLastViewedAt, iso);
  return iso;
}

function findEditorialMediaRef(
  day: EditorialDayDetailResponse,
  preferredType: EditorialMediaRef['mediaType'],
): EditorialMediaRef | null {
  let fallback: EditorialMediaRef | null = null;
  for (const modality of day.modalities) {
    for (const block of modality.blocks) {
      for (const ref of block.mediaRefs) {
        if (ref.mediaType === preferredType) return ref;
        if (!fallback) fallback = ref;
      }
    }
  }
  return fallback;
}

export default function FundamentalsScreen() {
  const { theme } = useCaminoTheme();
  const [phase, setPhase] = useState<ScreenPhase>({ kind: 'loading' });
  const [refreshing, setRefreshing] = useState(false);
  const [lastViewedAt, setLastViewedAt] = useState<string | null>(null);

  useEffect(() => {
    void getPreference<string>(PreferenceKeys.fundamentalsLastViewedAt).then(setLastViewedAt);
  }, []);

  const registerVisit = useCallback(async () => {
    const iso = await stampFundamentalsVisit();
    setLastViewedAt(iso);
  }, []);

  const load = useCallback(async (isRefresh = false) => {
    if (!isRefresh) {
      setPhase({ kind: 'loading' });
    }

    const programResult = await fetchEditorialProgram(PROGRAM_SLUG);
    if (!programResult.ok) {
      setPhase({
        kind: 'error',
        message: programResult.message,
      });
      return;
    }

    const dayResult = await fetchEditorialDay(PROGRAM_SLUG, DAY_ORDINAL);
    if (!dayResult.ok) {
      setPhase({
        kind: 'error',
        message: dayResult.message,
      });
      return;
    }

    if (dayResult.data.modalities.length === 0) {
      setPhase({ kind: 'empty' });
      return;
    }

    const iso = await stampFundamentalsVisit();
    setLastViewedAt(iso);

    setPhase({
      kind: 'ready',
      data: {
        program: programResult.data,
        day: dayResult.data,
        fromCache: dayResult.fromCache ?? programResult.fromCache,
        staleCache: dayResult.staleCache ?? programResult.staleCache,
      },
    });
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load(true);
    setRefreshing(false);
  }, [load]);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={() => void onRefresh()} />
      }>
      <CaminoStack gap="md">
        <CaminoText variant="label">Fundamentos</CaminoText>

        {phase.kind === 'loading' ? <AsyncLoading message="Cargando jornada…" /> : null}

        {phase.kind === 'error' ? (
          <AsyncError message={phase.message} onRetry={() => void load()} />
        ) : null}

        {phase.kind === 'empty' ? (
          <AsyncEmpty message="La jornada no tiene modalidades publicadas." />
        ) : null}

        {phase.kind === 'ready' ? (
          <FundamentalsContent
            data={phase.data}
            lastViewedAt={lastViewedAt}
            onRegisterVisit={() => void registerVisit()}
          />
        ) : null}
      </CaminoStack>
    </ScrollView>
  );
}

function FundamentalsContent({
  data,
  lastViewedAt,
  onRegisterVisit,
}: {
  data: ReadyState;
  lastViewedAt: string | null;
  onRegisterVisit: () => void;
}) {
  const { program, day, fromCache, staleCache } = data;
  const dayLabel = day.title ?? `Día ${day.ordinal}`;
  const mediaRef = findEditorialMediaRef(day, 'image');
  const mediaUrl = mediaRef ? resolveMediaUrl(mediaRef.relativePath) : null;
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [mediaUrl]);

  return (
    <CaminoStack gap="md">
      <CaminoSurface muted bordered>
        <CaminoStack gap="sm">
          <CaminoText variant="label">Persistencia local</CaminoText>
          <CaminoText variant="body" color="textSecondary">
            {lastViewedAt
              ? `Última visita registrada: ${lastViewedAt}`
              : 'Aún no hay visita guardada en el dispositivo.'}
          </CaminoText>
          <CaminoButton variant="secondary" label="Registrar visita ahora" onPress={onRegisterVisit} />
        </CaminoStack>
      </CaminoSurface>

      {mediaRef && mediaUrl ? (
        <CaminoSurface muted bordered>
          <CaminoStack gap="sm">
            <CaminoText variant="label">Media editorial</CaminoText>
            <CaminoText variant="caption">
              {mediaRef.label ?? mediaRef.mediaType} — {mediaRef.relativePath}
            </CaminoText>
            {mediaRef.mediaType === 'image' && !imageError ? (
              <Image
                source={{ uri: mediaUrl }}
                style={styles.mediaImage}
                resizeMode="cover"
                accessibilityLabel={mediaRef.label ?? 'Imagen editorial'}
                onError={() => setImageError(true)}
              />
            ) : (
              <Pressable
                onPress={() => void Linking.openURL(mediaUrl)}
                accessibilityRole="link">
                <CaminoText variant="body" color="accent">
                  Abrir {mediaRef.mediaType}: {mediaUrl}
                </CaminoText>
              </Pressable>
            )}
            {imageError ? (
              <CaminoText variant="caption">No se pudo cargar la imagen; usa el enlace o comprueba la API.</CaminoText>
            ) : null}
          </CaminoStack>
        </CaminoSurface>
      ) : null}

      <View>
        <CaminoText variant="programName">{program.title}</CaminoText>
        <CaminoText variant="editorialTitle">{dayLabel}</CaminoText>
        {fromCache ? (
          <CaminoText variant="caption" style={styles.cacheBadge}>
            {staleCache ? 'Origen: caché antigua (sin red)' : 'Origen: caché'}
          </CaminoText>
        ) : null}
      </View>

      {day.modalities.map((modality) => (
        <CaminoSurface key={modality.slug} muted bordered>
          <CaminoStack gap="sm">
            <CaminoText variant="label">{modality.slug}</CaminoText>
            <CaminoText variant="subtitle">{modality.title ?? modality.slug}</CaminoText>
            {modality.blocks
              .slice()
              .sort((a, b) => a.sortOrder - b.sortOrder)
              .map((block) => (
                <View key={block.id} style={styles.block}>
                  <CaminoText variant="caption">{block.kind}</CaminoText>
                  {block.title ? (
                    <CaminoText variant="body" style={styles.blockTitle}>
                      {block.title}
                    </CaminoText>
                  ) : null}
                  {block.body ? (
                    <CaminoText variant="body" color="textSecondary">
                      {block.body}
                    </CaminoText>
                  ) : null}
                </View>
              ))}
          </CaminoStack>
        </CaminoSurface>
      ))}
    </CaminoStack>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 24,
    paddingBottom: 40,
  },
  cacheBadge: {
    marginTop: 4,
  },
  block: {
    marginTop: 8,
    gap: 4,
  },
  blockTitle: {
    fontWeight: '600',
  },
  mediaImage: {
    width: '100%',
    height: 160,
    borderRadius: 8,
  },
});