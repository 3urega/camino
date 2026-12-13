import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
} from 'react-native';

import { Text, View } from '@/components/Themed';
import { getDefaultApiBaseUrl } from '@/lib/api-base-url';
import { fetchSpikeItems, type SpikeItem } from '@/lib/spike-api';

type LoadState =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'success'; items: SpikeItem[]; url: string }
  | { kind: 'error'; message: string; url: string };

export default function SpikeApiScreen() {
  const [baseUrl, setBaseUrl] = useState(getDefaultApiBaseUrl);
  const [loadState, setLoadState] = useState<LoadState>({ kind: 'idle' });

  const load = useCallback(async () => {
    setLoadState({ kind: 'loading' });
    const result = await fetchSpikeItems(baseUrl);
    if (result.ok) {
      setLoadState({ kind: 'success', items: result.items, url: result.url });
    } else {
      setLoadState({ kind: 'error', message: result.message, url: result.url });
    }
  }, [baseUrl]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <Text style={styles.title}>Spike API (BATCH-05)</Text>
      <Text style={styles.hint}>
        Base URL configurable. Web (Metro en el navegador): http://localhost:3000 con la API en el PC
        (CORS habilitado en dev). Emulador Android: http://10.0.2.2:3000.
      </Text>

      <Text style={styles.label}>API base URL</Text>
      <TextInput
        value={baseUrl}
        onChangeText={setBaseUrl}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="url"
        placeholder="http://10.0.2.2:3000"
        style={styles.input}
      />

      <Pressable style={styles.button} onPress={() => void load()}>
        <Text style={styles.buttonText}>Recargar GET /spike/items</Text>
      </Pressable>

      {loadState.kind === 'loading' && (
        <View style={styles.statusBox}>
          <ActivityIndicator />
          <Text style={styles.statusText}>Cargando…</Text>
        </View>
      )}

      {loadState.kind === 'success' && (
        <View style={styles.statusBox}>
          <Text style={styles.successTitle}>OK — {loadState.url}</Text>
          {loadState.items.length === 0 ? (
            <Text style={styles.body}>Sin ítems (array vacío).</Text>
          ) : (
            loadState.items.map((item) => (
              <Text key={item.id} style={styles.body}>
                #{item.id}: {item.message}
              </Text>
            ))
          )}
        </View>
      )}

      {loadState.kind === 'error' && (
        <View style={[styles.statusBox, styles.errorBox]}>
          <Text style={styles.errorTitle}>No se pudo cargar</Text>
          <Text style={styles.body}>{loadState.url}</Text>
          <Text style={styles.errorMessage}>{loadState.message}</Text>
          <Text style={styles.hint}>
            Prueba con la API apagada o una URL incorrecta para validar este estado.
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: 20,
    gap: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  hint: {
    fontSize: 14,
    opacity: 0.75,
    lineHeight: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  statusBox: {
    marginTop: 8,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    gap: 6,
  },
  statusText: {
    marginTop: 8,
  },
  successTitle: {
    fontWeight: '700',
    color: '#15803d',
  },
  errorBox: {
    borderColor: '#fca5a5',
    backgroundColor: 'rgba(254, 226, 226, 0.35)',
  },
  errorTitle: {
    fontWeight: '700',
    color: '#b91c1c',
  },
  errorMessage: {
    color: '#b91c1c',
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
  },
});