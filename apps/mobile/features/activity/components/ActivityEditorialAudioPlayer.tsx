import type { EditorialMediaRef } from '@camino/contracts';
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { useEffect, useMemo, useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';

import { CaminoText } from '@/components/ui/CaminoText';
import { resolveEditorialMediaUrl } from '@/features/activity/lib/resolveEditorialMediaUrl';
import { useCaminoTheme } from '@/theme';

export type ActivityEditorialAudioPlayerProps = {
  mediaRef: EditorialMediaRef;
};

function ActivityEditorialAudioPlayerNative({ url, label }: { url: string; label: string }) {
  const { theme } = useCaminoTheme();
  const player = useAudioPlayer(url, { downloadFirst: true });
  const status = useAudioPlayerStatus(player);
  const [loadTimedOut, setLoadTimedOut] = useState(false);

  useEffect(() => {
    return () => {
      player.pause();
    };
  }, [player]);

  useEffect(() => {
    if (status.isLoaded || status.playing) {
      setLoadTimedOut(false);
      return;
    }
    const timer = setTimeout(() => setLoadTimedOut(true), 12_000);
    return () => clearTimeout(timer);
  }, [status.isLoaded, status.playing, url]);

  const failed = loadTimedOut && !status.isLoaded && !status.isBuffering;
  const stateLabel = failed
    ? 'No disponible'
    : status.playing
      ? 'Reproduciendo'
      : status.isBuffering
        ? 'Cargando…'
        : status.isLoaded
          ? 'Listo'
          : 'Cargando…';

  return (
    <View style={styles.wrap}>
      <CaminoText variant="caption" color="textMuted">
        {label}
      </CaminoText>
      <View style={styles.row}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={status.playing ? 'Pausar audio' : 'Reproducir audio'}
          disabled={failed}
          onPress={() => (status.playing ? player.pause() : player.play())}
          style={({ pressed }) => [
            styles.btn,
            {
              backgroundColor: failed ? theme.colors.surfaceMuted : theme.colors.accentMuted,
              borderColor: theme.colors.border,
              opacity: pressed ? 0.88 : 1,
            },
          ]}>
          <CaminoText variant="button" style={{ fontSize: 14 }}>
            {status.playing ? 'Pausar' : 'Reproducir'}
          </CaminoText>
        </Pressable>
        <CaminoText variant="caption" color="textSecondary" style={styles.state}>
          {stateLabel}
          {status.duration > 0 && status.isLoaded
            ? ` · ${Math.floor(status.currentTime)}s / ${Math.floor(status.duration)}s`
            : null}
        </CaminoText>
      </View>
      {failed ? (
        <CaminoText variant="caption" color="textMuted">
          Comprueba que la API esté en marcha y que el archivo exista en `/media`.
        </CaminoText>
      ) : null}
    </View>
  );
}

export function ActivityEditorialAudioPlayer({ mediaRef }: ActivityEditorialAudioPlayerProps) {
  const url = useMemo(() => resolveEditorialMediaUrl(mediaRef), [mediaRef]);

  const label = mediaRef.label?.trim() || 'Audio';

  if (Platform.OS === 'web') {
    return (
      <CaminoText variant="caption" color="textMuted">
        {label}: reproducción en la app Android ({url ?? 'URL no válida'}).
      </CaminoText>
    );
  }

  if (!url) {
    return (
      <CaminoText variant="caption" color="textMuted">
        Audio no disponible (ruta editorial inválida).
      </CaminoText>
    );
  }

  return <ActivityEditorialAudioPlayerNative key={url} url={url} label={label} />;
}

/** Configura modo de audio una vez al entrar en pantalla actividad. */
export function useActivityAudioMode(): void {
  useEffect(() => {
    if (Platform.OS === 'web') return;
    void setAudioModeAsync({
      playsInSilentMode: true,
      interruptionMode: 'mixWithOthers',
    });
  }, []);
}

const styles = StyleSheet.create({
  wrap: {
    gap: 8,
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flexWrap: 'wrap',
  },
  btn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
  },
  state: {
    flexShrink: 1,
  },
});