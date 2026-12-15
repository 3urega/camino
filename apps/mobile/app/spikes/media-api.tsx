import { useAudioPlayer, useAudioPlayerStatus, setAudioModeAsync } from 'expo-audio';
import { useEvent } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useMemo, useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import {
  getDefaultApiBaseUrl,
  getExpoDevMachineHost,
  isAndroidEmulatorBaseUrlOnPhysicalDevice,
} from '@/lib/api-base-url';
import { getBatch13MediaFixtureUrls } from '@/lib/media-fixture-urls';

type AssetStatus = 'idle' | 'loading' | 'ok' | 'error';

type HealthState =
  | { kind: 'idle' }
  | { kind: 'checking' }
  | { kind: 'ok' }
  | { kind: 'error'; message: string };

/**
 * BATCH-13-ISSUE-03 — Image, audio, video from API `/media` (not MDN hotlinks).
 */
export default function MediaApiSpikeScreen() {
  const [baseUrl, setBaseUrl] = useState(getDefaultApiBaseUrl);
  const urls = useMemo(() => getBatch13MediaFixtureUrls(baseUrl), [baseUrl]);
  const [imageStatus, setImageStatus] = useState<AssetStatus>('loading');
  const [health, setHealth] = useState<HealthState>({ kind: 'idle' });

  const wrongEmulatorUrl = isAndroidEmulatorBaseUrlOnPhysicalDevice(baseUrl);
  const metroHost = getExpoDevMachineHost();
  const suggestedBase =
    metroHost != null ? `http://${metroHost}:3000` : null;

  useEffect(() => {
    setImageStatus('loading');
  }, [urls.image]);

  async function checkApiHealth() {
    const trimmed = baseUrl.trim().replace(/\/$/, '');
    const url = `${trimmed}/health`;
    setHealth({ kind: 'checking' });
    try {
      const res = await fetch(url);
      if (!res.ok) {
        setHealth({ kind: 'error', message: `HTTP ${res.status} en ${url}` });
        return;
      }
      setHealth({ kind: 'ok' });
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      setHealth({
        kind: 'error',
        message: `${msg}. ¿API en marcha (pnpm dev:api), misma Wi‑Fi y URL con IP del PC (no 10.0.2.2 en móvil físico)?`,
      });
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <Text style={styles.title}>Media API (BATCH-13)</Text>
      <Text style={styles.hint}>
        Teléfono físico: misma Wi‑Fi que el PC → base URL http://&lt;IP-LAN-del-PC&gt;:3000 (la app
        intenta deducirla desde Metro). Emulador: http://10.0.2.2:3000. Arranca pnpm dev:api antes.
      </Text>

      {wrongEmulatorUrl && suggestedBase != null && (
        <View style={styles.warnBox}>
          <Text style={styles.warnTitle}>10.0.2.2 solo sirve en emulador</Text>
          <Text style={styles.warnBody}>
            En este dispositivo Metro va por {metroHost}. Prueba la API en {suggestedBase}.
          </Text>
          <Pressable style={styles.btnSmall} onPress={() => setBaseUrl(suggestedBase)}>
            <Text style={styles.btnText}>Usar {suggestedBase}</Text>
          </Pressable>
        </View>
      )}

      <Text style={styles.label}>API base URL</Text>
      <TextInput
        value={baseUrl}
        onChangeText={setBaseUrl}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="url"
        placeholder={suggestedBase ?? 'http://192.168.x.x:3000'}
        style={styles.input}
      />

      <View style={styles.row}>
        <Pressable style={[styles.btn, styles.btnSecondary]} onPress={() => void checkApiHealth()}>
          <Text style={styles.btnTextDark}>Probar GET /health</Text>
        </Pressable>
        {suggestedBase != null && baseUrl !== suggestedBase && (
          <Pressable style={[styles.btn, styles.btnPrimary]} onPress={() => setBaseUrl(suggestedBase)}>
            <Text style={styles.btnText}>IP Metro</Text>
          </Pressable>
        )}
      </View>
      {health.kind === 'checking' && <Text style={styles.hint}>Comprobando API…</Text>}
      {health.kind === 'ok' && <Text style={styles.healthOk}>API responde en /health</Text>}
      {health.kind === 'error' && <Text style={styles.errorHint}>{health.message}</Text>}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Imagen — {imageStatus}</Text>
        <Image
          source={{ uri: urls.image }}
          style={styles.previewImage}
          resizeMode="cover"
          onLoad={() => setImageStatus('ok')}
          onError={() => setImageStatus('error')}
        />
        {imageStatus === 'error' && (
          <Text style={styles.errorHint}>
            No carga la imagen. Pulsa «Probar GET /health»; si falla, corrige la base URL (IP LAN del
            PC, firewall Windows puerto 3000) y reinicia la API tras cambios.
          </Text>
        )}
        <Text style={styles.urlText} numberOfLines={2}>
          {urls.image}
        </Text>
      </View>

      {Platform.OS === 'web' ? (
        <Text style={styles.hint}>
          Audio y vídeo: validar en Android (expo-audio / expo-video). Imagen arriba sirve como
          smoke test en web.
        </Text>
      ) : (
        <>
          <MediaAudioBlock key={urls.audio} url={urls.audio} />
          <MediaVideoBlock key={urls.video} url={urls.video} />
        </>
      )}
    </ScrollView>
  );
}

function MediaAudioBlock({ url }: { url: string }) {
  const player = useAudioPlayer(url, { downloadFirst: true });
  const status = useAudioPlayerStatus(player);

  useEffect(() => {
    void setAudioModeAsync({
      playsInSilentMode: true,
      interruptionMode: 'mixWithOthers',
    });
  }, []);

  const assetStatus: AssetStatus = status.playing
    ? 'ok'
    : status.isLoaded
      ? 'ok'
      : status.isBuffering
        ? 'loading'
        : 'loading';

  const stateLabel = status.playing
    ? 'playing'
    : status.isLoaded
      ? 'loaded · idle'
      : status.isBuffering
        ? 'buffering…'
        : 'loading…';

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Audio — {assetStatus}</Text>
      <Text style={styles.statusValue}>{stateLabel}</Text>
      <Text style={styles.urlText} numberOfLines={2}>
        {url}
      </Text>
      <View style={styles.row}>
        <Pressable style={[styles.btn, styles.btnPrimary]} onPress={() => player.play()}>
          <Text style={styles.btnText}>Play</Text>
        </Pressable>
        <Pressable style={[styles.btn, styles.btnSecondary]} onPress={() => player.pause()}>
          <Text style={styles.btnTextDark}>Pause</Text>
        </Pressable>
      </View>
    </View>
  );
}

function MediaVideoBlock({ url }: { url: string }) {
  const player = useVideoPlayer(url, (p) => {
    p.loop = true;
  });
  const { status } = useEvent(player, 'statusChange', { status: player.status });
  const statusLabel = status ?? player.status;
  const assetStatus: AssetStatus =
    statusLabel === 'error' ? 'error' : statusLabel === 'readyToPlay' ? 'ok' : 'loading';

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Vídeo — {assetStatus}</Text>
      <VideoView style={styles.video} player={player} nativeControls contentFit="contain" />
      <Text style={styles.statusValue}>{statusLabel}</Text>
      <Text style={styles.urlText} numberOfLines={2}>
        {url}
      </Text>
      {statusLabel === 'error' && (
        <Text style={styles.errorHint}>Error de stream — comprobar API y URL.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: 20,
    paddingBottom: 40,
    gap: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  hint: {
    fontSize: 13,
    textAlign: 'center',
    opacity: 0.8,
    lineHeight: 19,
  },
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
  section: {
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: 14,
    gap: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
  },
  previewImage: {
    width: '100%',
    height: 160,
    borderRadius: 8,
    backgroundColor: '#e2e8f0',
  },
  video: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    backgroundColor: '#0f172a',
  },
  statusValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0f172a',
  },
  urlText: {
    fontSize: 11,
    color: '#64748b',
  },
  errorHint: {
    fontSize: 13,
    color: '#b45309',
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 4,
  },
  warnBox: {
    backgroundColor: '#fff7ed',
    borderColor: '#fdba74',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    gap: 8,
  },
  warnTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#9a3412',
  },
  warnBody: {
    fontSize: 13,
    color: '#7c2d12',
    lineHeight: 18,
  },
  healthOk: {
    fontSize: 13,
    color: '#15803d',
    fontWeight: '600',
  },
  btnSmall: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#ea580c',
  },
  btn: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
  },
  btnPrimary: {
    backgroundColor: '#15803d',
  },
  btnSecondary: {
    backgroundColor: '#e2e8f0',
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
  },
  btnTextDark: {
    color: '#0f172a',
    fontWeight: '600',
  },
});