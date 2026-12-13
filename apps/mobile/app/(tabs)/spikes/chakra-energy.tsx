/**
 * Spike — escenas energéticas chakra (Visual Lab → Camino).
 * Fuente copiada: visual-lab/src/experiments/sacred-geometry/chakra-yantras/
 * Assets: apps/mobile/assets/chakras/*-keyed.png
 * Validar en Android físico con dev client (Skia + Reanimated); web no soportado.
 */
import { useState } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import {
  ChakraEnergyVisual,
  type ChakraEnergyIntensity,
} from '@/visuals/chakra-energy';
import type { ChakraEnergyId } from '@/visuals/chakra-energy/types';

const PROGRAMS: { id: ChakraEnergyId; label: string }[] = [
  { id: 'muladhara', label: 'Muladhara' },
  { id: 'svadhisthana', label: 'Svadhisthana' },
];

const INTENSITIES: { id: ChakraEnergyIntensity; label: string }[] = [
  { id: 'calm', label: 'Calm' },
  { id: 'awakening', label: 'Awakening' },
  { id: 'definitive', label: 'Definitive' },
  { id: 'radiant', label: 'Radiant' },
];

export default function ChakraEnergySpikeScreen() {
  const { width, height } = useWindowDimensions();
  const [programId, setProgramId] = useState<ChakraEnergyId>('muladhara');
  const [intensity, setIntensity] = useState<ChakraEnergyIntensity>('definitive');
  const [paused, setPaused] = useState(false);

  const sceneHeight = height * 0.62;

  if (Platform.OS === 'web') {
    return (
      <View style={styles.webFallback}>
        <Text style={styles.title}>Chakra energy FX</Text>
        <Text style={styles.hint}>Abre en Android (dev build) para validar Skia y shaders SkSL.</Text>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <View style={[styles.scene, { width, height: sceneHeight }]}>
        <ChakraEnergyVisual
          programId={programId}
          intensity={intensity}
          width={width}
          height={sceneHeight}
          paused={paused}
        />
      </View>

      <View style={styles.panel}>
        <Text style={styles.sectionLabel}>Programa</Text>
        <View style={styles.row}>
          {PROGRAMS.map((p) => (
            <Pressable
              key={p.id}
              onPress={() => setProgramId(p.id)}
              style={[styles.chip, programId === p.id && styles.chipActive]}>
              <Text style={[styles.chipText, programId === p.id && styles.chipTextActive]}>
                {p.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.sectionLabel}>Intensidad</Text>
        <View style={styles.rowWrap}>
          {INTENSITIES.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => setIntensity(item.id)}
              style={[styles.chip, intensity === item.id && styles.chipActive]}>
              <Text style={[styles.chipText, intensity === item.id && styles.chipTextActive]}>
                {item.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.pausedRow}>
          <Text style={styles.sectionLabel}>Pausado</Text>
          <Switch value={paused} onValueChange={setPaused} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#08040a',
  },
  scene: {
    overflow: 'hidden',
  },
  panel: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 8,
  },
  sectionLabel: {
    color: '#e8dcc8',
    fontSize: 13,
    fontWeight: '600',
    opacity: 0.85,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 4,
  },
  rowWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 4,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#5a4050',
    backgroundColor: '#1a1018',
  },
  chipActive: {
    borderColor: '#d4a574',
    backgroundColor: '#3d2a20',
  },
  chipText: {
    color: '#c8b8a8',
    fontSize: 14,
  },
  chipTextActive: {
    color: '#f0e4d0',
    fontWeight: '600',
  },
  pausedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  webFallback: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    gap: 12,
    backgroundColor: '#12080c',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#f0e4d0',
    textAlign: 'center',
  },
  hint: {
    fontSize: 14,
    color: '#c8b8a8',
    textAlign: 'center',
    lineHeight: 20,
  },
});