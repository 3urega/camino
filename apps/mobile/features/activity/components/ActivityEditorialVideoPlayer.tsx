import type { EditorialMediaRef } from '@camino/contracts';
import { useEvent } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useMemo } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { CaminoText } from '@/components/ui/CaminoText';
import { resolveEditorialMediaUrl } from '@/features/activity/lib/resolveEditorialMediaUrl';
import { useCaminoTheme } from '@/theme';

export type ActivityEditorialVideoPlayerProps = {
  mediaRef: EditorialMediaRef;
};

function ActivityEditorialVideoPlayerNative({ url, label }: { url: string; label: string }) {
  const { theme } = useCaminoTheme();
  const player = useVideoPlayer(url, (p) => {
    p.loop = false;
  });
  const { status } = useEvent(player, 'statusChange', { status: player.status });
  const statusLabel = status ?? player.status;
  const failed = statusLabel === 'error';

  useEffect(() => {
    return () => {
      player.pause();
    };
  }, [player]);

  return (
    <View style={styles.wrap}>
      <CaminoText variant="caption" color="textMuted">
        {label}
      </CaminoText>
      <VideoView
        style={[styles.video, { borderRadius: theme.radii.md }]}
        player={player}
        nativeControls
        contentFit="contain"
        allowsFullscreen
      />
      {failed ? (
        <CaminoText variant="caption" color="textMuted">
          Vídeo no disponible. Comprueba que la API sirve el archivo en `/media`.
        </CaminoText>
      ) : statusLabel !== 'readyToPlay' ? (
        <CaminoText variant="caption" color="textSecondary">
          {statusLabel === 'loading' ? 'Cargando vídeo…' : String(statusLabel)}
        </CaminoText>
      ) : null}
    </View>
  );
}

export function ActivityEditorialVideoPlayer({ mediaRef }: ActivityEditorialVideoPlayerProps) {
  const url = useMemo(() => resolveEditorialMediaUrl(mediaRef), [mediaRef]);
  const label = mediaRef.label?.trim() || 'Vídeo';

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
        Vídeo no disponible (ruta editorial inválida).
      </CaminoText>
    );
  }

  return <ActivityEditorialVideoPlayerNative key={url} url={url} label={label} />;
}

const styles = StyleSheet.create({
  wrap: {
    gap: 8,
    marginTop: 4,
  },
  video: {
    width: '100%',
    height: 200,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    overflow: 'hidden',
  },
});