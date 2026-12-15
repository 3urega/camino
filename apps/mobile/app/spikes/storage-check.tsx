import { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import {
  getPreference,
  PreferenceKeys,
  setPreference,
} from '@/lib/preferences';

/**
 * BATCH-15-ISSUE-01 — Manual persistence check (dev spike).
 */
export default function StorageCheckSpikeScreen() {
  const [draft, setDraft] = useState('');
  const [stored, setStored] = useState<string | null>(null);
  const [status, setStatus] = useState<string>('');

  const reload = useCallback(async () => {
    const value = await getPreference<string>(PreferenceKeys.spikeStorageCheck);
    setStored(value);
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  async function save() {
    await setPreference(PreferenceKeys.spikeStorageCheck, draft);
    setStatus('Guardado. Cierra la app y vuelve para comprobar persistencia.');
    await reload();
  }

  async function clear() {
    await setPreference(PreferenceKeys.spikeStorageCheck, '');
    setDraft('');
    setStatus('Valor vacío guardado.');
    await reload();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Storage check (BATCH-15)</Text>
      <Text style={styles.hint}>
        Escribe un texto, pulsa Guardar, fuerza el cierre de Expo Go y abre de nuevo esta pantalla.
      </Text>
      <TextInput
        value={draft}
        onChangeText={setDraft}
        placeholder="Texto de prueba"
        style={styles.input}
      />
      <View style={styles.row}>
        <Pressable style={styles.btnPrimary} onPress={() => void save()}>
          <Text style={styles.btnText}>Guardar</Text>
        </Pressable>
        <Pressable style={styles.btnSecondary} onPress={() => void clear()}>
          <Text style={styles.btnTextDark}>Limpiar</Text>
        </Pressable>
        <Pressable style={styles.btnSecondary} onPress={() => void reload()}>
          <Text style={styles.btnTextDark}>Recargar</Text>
        </Pressable>
      </View>
      <Text style={styles.label}>En disco ahora:</Text>
      <Text style={styles.value}>{stored ?? '(vacío)'}</Text>
      {status ? <Text style={styles.status}>{status}</Text> : null}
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
    fontWeight: '700',
    textAlign: 'center',
  },
  hint: {
    fontSize: 13,
    lineHeight: 19,
    opacity: 0.85,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  btnPrimary: {
    backgroundColor: '#15803d',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  btnSecondary: {
    backgroundColor: '#e2e8f0',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
  },
  btnTextDark: {
    color: '#0f172a',
    fontWeight: '600',
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 16,
    color: '#0f172a',
  },
  status: {
    fontSize: 13,
    color: '#15803d',
  },
});