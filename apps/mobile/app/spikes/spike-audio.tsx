import { useAudioPlayer, useAudioPlayerStatus, setAudioModeAsync } from 'expo-audio';
import { useEffect } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { SPIKE_TEST_AUDIO_URL } from '@/lib/spike-audio-url';

/**
 * BATCH-08-ISSUE-01 — Audio playback spike (not product lesson player).
 */
export default function SpikeAudioScreen() {
  const player = useAudioPlayer(SPIKE_TEST_AUDIO_URL, { downloadFirst: true });
  const status = useAudioPlayerStatus(player);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    void setAudioModeAsync({
      playsInSilentMode: true,
      interruptionMode: 'mixWithOthers',
    });
  }, []);

  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Spike audio (BATCH-08)</Text>
        <Text style={styles.hint}>Probar en Android (pestaña Spike audio).</Text>
      </View>
    );
  }

  const stateLabel = status.playing
    ? 'playing'
    : status.isLoaded
      ? 'loaded · idle'
      : status.isBuffering
        ? 'buffering…'
        : 'loading…';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Spike audio (BATCH-08)</Text>
      <Text style={styles.hint}>
        Clip de prueba HTTPS (MDN interactive example). Play / pause ~1–2 min; anotar en evidencia.
      </Text>

      <View style={styles.statusBox}>
        <Text style={styles.statusLabel}>Estado</Text>
        <Text style={styles.statusValue}>{stateLabel}</Text>
        {status.duration > 0 && (
          <Text style={styles.statusMeta}>
            {Math.floor(status.currentTime)}s / {Math.floor(status.duration)}s
          </Text>
        )}
      </View>

      <View style={styles.row}>
        <Pressable
          style={[styles.btn, styles.btnPrimary]}
          onPress={() => player.play()}
          accessibilityRole="button">
          <Text style={styles.btnText}>Play</Text>
        </Pressable>
        <Pressable
          style={[styles.btn, styles.btnSecondary]}
          onPress={() => player.pause()}
          accessibilityRole="button">
          <Text style={styles.btnTextDark}>Pause</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 16,
    justifyContent: 'center',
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
  statusBox: {
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 16,
    gap: 4,
  },
  statusLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'uppercase',
  },
  statusValue: {
    fontSize: 17,
    fontWeight: '600',
    color: '#0f172a',
  },
  statusMeta: {
    fontSize: 13,
    color: '#475569',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  btn: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 10,
    minWidth: 120,
    alignItems: 'center',
  },
  btnPrimary: {
    backgroundColor: '#2563eb',
  },
  btnSecondary: {
    backgroundColor: '#e2e8f0',
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  btnTextDark: {
    color: '#0f172a',
    fontWeight: '600',
    fontSize: 15,
  },
});