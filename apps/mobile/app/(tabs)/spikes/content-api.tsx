import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { getDefaultApiBaseUrl } from '@/lib/api-base-url';
import { fetchEditorialDay, fetchEditorialProgram } from '@/lib/content-api';
import { clearContentCacheForProgram } from '@/lib/content-cache';

const FIXTURE_SLUG = 'muladhara';
const FIXTURE_DAY = 1;

type PanelState =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'program'; title: string; days: number; fromCache?: boolean; stale?: boolean; url: string }
  | { kind: 'day'; modalities: number; fromCache?: boolean; stale?: boolean; url: string }
  | { kind: 'error'; message: string; code: string; url: string };

export default function ContentApiSpikeScreen() {
  const [baseUrl, setBaseUrl] = useState(getDefaultApiBaseUrl);
  const [panel, setPanel] = useState<PanelState>({ kind: 'idle' });

  const loadProgram = useCallback(async () => {
    setPanel({ kind: 'loading' });
    const result = await fetchEditorialProgram(FIXTURE_SLUG, { baseUrl });
    if (!result.ok) {
      setPanel({
        kind: 'error',
        message: result.message,
        code: result.code,
        url: result.url,
      });
      return;
    }
    setPanel({
      kind: 'program',
      title: result.data.title,
      days: result.data.days.length,
      fromCache: result.fromCache,
      stale: result.staleCache,
      url: result.url,
    });
  }, [baseUrl]);

  const loadDay = useCallback(async () => {
    setPanel({ kind: 'loading' });
    const result = await fetchEditorialDay(FIXTURE_SLUG, FIXTURE_DAY, { baseUrl });
    if (!result.ok) {
      setPanel({
        kind: 'error',
        message: result.message,
        code: result.code,
        url: result.url,
      });
      return;
    }
    setPanel({
      kind: 'day',
      modalities: result.data.modalities.length,
      fromCache: result.fromCache,
      stale: result.staleCache,
      url: result.url,
    });
  }, [baseUrl]);

  const loadProgramNoCache = useCallback(async () => {
    setPanel({ kind: 'loading' });
    const result = await fetchEditorialProgram(FIXTURE_SLUG, { baseUrl, cache: 'no-cache' });
    if (!result.ok) {
      setPanel({
        kind: 'error',
        message: result.message,
        code: result.code,
        url: result.url,
      });
      return;
    }
    setPanel({
      kind: 'program',
      title: result.data.title,
      days: result.data.days.length,
      url: result.url,
    });
  }, [baseUrl]);

  async function clearCache() {
    await clearContentCacheForProgram(FIXTURE_SLUG, FIXTURE_DAY);
    setPanel({ kind: 'idle' });
  }

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <Text style={styles.title}>Content API (BATCH-15)</Text>
      <Text style={styles.hint}>
        GET /content/programs/{FIXTURE_SLUG} y día {FIXTURE_DAY}. Requiere pnpm dev:api y pnpm db:seed.
        Misma base URL que Spike API (IP LAN en móvil físico).
      </Text>

      <Text style={styles.label}>API base URL</Text>
      <TextInput
        value={baseUrl}
        onChangeText={setBaseUrl}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="url"
        style={styles.input}
      />

      <View style={styles.row}>
        <Pressable style={styles.btnPrimary} onPress={() => void loadProgram()}>
          <Text style={styles.btnText}>Programa</Text>
        </Pressable>
        <Pressable style={styles.btnPrimary} onPress={() => void loadDay()}>
          <Text style={styles.btnText}>Día {FIXTURE_DAY}</Text>
        </Pressable>
        <Pressable style={styles.btnSecondary} onPress={() => void loadProgramNoCache()}>
          <Text style={styles.btnTextDark}>Red (sin caché)</Text>
        </Pressable>
        <Pressable style={styles.btnSecondary} onPress={() => void clearCache()}>
          <Text style={styles.btnTextDark}>Limpiar caché</Text>
        </Pressable>
      </View>

      {panel.kind === 'loading' && (
        <View style={styles.statusBox}>
          <ActivityIndicator />
          <Text style={styles.body}>Cargando…</Text>
        </View>
      )}

      {panel.kind === 'program' && (
        <View style={styles.statusBox}>
          <Text style={styles.success}>OK programa — {panel.url}</Text>
          <Text style={styles.body}>{panel.title}</Text>
          <Text style={styles.body}>Jornadas: {panel.days}</Text>
          {panel.fromCache ? (
            <Text style={styles.meta}>
              Origen: caché{panel.stale ? ' (stale, red falló)' : ''}
            </Text>
          ) : null}
        </View>
      )}

      {panel.kind === 'day' && (
        <View style={styles.statusBox}>
          <Text style={styles.success}>OK jornada — {panel.url}</Text>
          <Text style={styles.body}>Modalidades: {panel.modalities}</Text>
          {panel.fromCache ? (
            <Text style={styles.meta}>
              Origen: caché{panel.stale ? ' (stale, red falló)' : ''}
            </Text>
          ) : null}
        </View>
      )}

      {panel.kind === 'error' && (
        <View style={[styles.statusBox, styles.errorBox]}>
          <Text style={styles.errorTitle}>{panel.code}</Text>
          <Text style={styles.body}>{panel.url}</Text>
          <Text style={styles.errorMessage}>{panel.message}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: 20, gap: 12, paddingBottom: 40 },
  title: { fontSize: 20, fontWeight: '700', textAlign: 'center' },
  hint: { fontSize: 13, lineHeight: 19, textAlign: 'center', opacity: 0.85 },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'uppercase',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    backgroundColor: '#fff',
  },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  btnPrimary: {
    backgroundColor: '#15803d',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  btnSecondary: {
    backgroundColor: '#e2e8f0',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  btnText: { color: '#fff', fontWeight: '600' },
  btnTextDark: { color: '#0f172a', fontWeight: '600' },
  statusBox: {
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: 14,
    gap: 6,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  errorBox: { borderColor: '#fecaca', backgroundColor: '#fef2f2' },
  success: { fontWeight: '700', color: '#15803d' },
  errorTitle: { fontWeight: '700', color: '#b91c1c' },
  errorMessage: { color: '#7f1d1d' },
  body: { fontSize: 14, color: '#0f172a' },
  meta: { fontSize: 12, color: '#64748b' },
});