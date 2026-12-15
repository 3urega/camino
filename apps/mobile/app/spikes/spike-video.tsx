import { useEvent } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { SPIKE_INVALID_VIDEO_URL, SPIKE_TEST_VIDEO_URL } from '@/lib/spike-video-url';

/**
 * BATCH-08-ISSUE-02 — HTTPS video streaming spike.
 */
export default function SpikeVideoScreen() {
  const [simulateError, setSimulateError] = useState(false);

  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Spike video (BATCH-08)</Text>
        <Text style={styles.hint}>Validar en Android con Wi‑Fi (pestaña Spike video).</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Spike video (BATCH-08)</Text>
      <Text style={styles.hint}>
        Stream HTTPS de prueba. Usa controles nativos; alterna URL inválida para ver estado error.
      </Text>

      <VideoSpikePlayer key={simulateError ? 'bad' : 'good'} useBadSource={simulateError} />

      <Pressable
        style={styles.toggle}
        onPress={() => setSimulateError((v) => !v)}
        accessibilityRole="button">
        <Text style={styles.toggleText}>
          {simulateError ? 'Volver a URL válida' : 'Simular URL / stream no disponible'}
        </Text>
      </Pressable>
    </View>
  );
}

function VideoSpikePlayer({ useBadSource }: { useBadSource: boolean }) {
  const source = useBadSource ? SPIKE_INVALID_VIDEO_URL : SPIKE_TEST_VIDEO_URL;

  const player = useVideoPlayer(source, (p) => {
    p.loop = true;
  });

  const { status } = useEvent(player, 'statusChange', { status: player.status });

  const statusLabel = status ?? player.status;
  const showErrorHint = statusLabel === 'error';

  return (
    <View style={styles.playerBlock}>
      <VideoView style={styles.video} player={player} nativeControls contentFit="contain" />
      <View style={styles.statusBox}>
        <Text style={styles.statusLabel}>Player status</Text>
        <Text style={styles.statusValue}>{statusLabel}</Text>
        <Text style={styles.statusMeta} numberOfLines={2}>
          {source}
        </Text>
        {showErrorHint && (
          <Text style={styles.errorHint}>
            Error o fuente no disponible — la app no debe crashear (comprobar en dispositivo).
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  hint: {
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.75,
    lineHeight: 20,
  },
  playerBlock: {
    flex: 1,
    gap: 12,
    minHeight: 280,
  },
  video: {
    width: '100%',
    height: 220,
    backgroundColor: '#0f172a',
    borderRadius: 12,
  },
  statusBox: {
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 14,
    gap: 4,
  },
  statusLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'uppercase',
  },
  statusValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  statusMeta: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 4,
  },
  errorHint: {
    fontSize: 13,
    color: '#b45309',
    lineHeight: 18,
    marginTop: 4,
  },
  toggle: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: '#e2e8f0',
    alignItems: 'center',
  },
  toggleText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0f172a',
    textAlign: 'center',
  },
});