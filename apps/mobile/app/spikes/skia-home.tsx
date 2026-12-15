import { useMemo, useState } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { BlurMask, Canvas, Circle, LinearGradient, Rect, vec } from '@shopify/react-native-skia';

/**
 * BATCH-07-ISSUE-01 — Home-style Skia spike (not product Home).
 * Visual reference: docs/design/proposals/v1.2/home_mockup.png
 */
export default function SkiaHomeSpikeScreen() {
  const { width, height } = useWindowDimensions();
  const [pulse, setPulse] = useState(false);

  const heroY = height * 0.26;
  const orbR = width * 0.32;

  const gradientColors = useMemo(
    () => (pulse ? ['#0f2847', '#3d5a45', '#d4b896'] : ['#1e3a5f', '#4a6741', '#c4a574']),
    [pulse],
  );

  if (Platform.OS === 'web') {
    return (
      <View style={styles.webFallback}>
        <Text style={styles.title}>Spike Skia Home (BATCH-07)</Text>
        <Text style={styles.hint}>Abre esta pestaña en Android (dev build) para validar Skia.</Text>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Rect x={0} y={0} width={width} height={height}>
          <LinearGradient start={vec(0, 0)} end={vec(width * 0.4, height)} colors={gradientColors} />
        </Rect>
        <Circle cx={width * 0.5} cy={heroY} r={orbR} color="rgba(255, 214, 160, 0.45)">
          <BlurMask blur={48} style="normal" />
        </Circle>
        <Circle cx={width * 0.22} cy={height * 0.62} r={width * 0.18} color="rgba(120, 180, 255, 0.12)">
          <BlurMask blur={32} style="normal" />
        </Circle>
      </Canvas>

      <View style={styles.overlay} pointerEvents="box-none">
        <Text style={styles.kicker}>BATCH-07 · Spike Skia Home</Text>
        <Text style={styles.heroTitle}>Tu jornada de hoy</Text>
        <Text style={styles.heroSubtitle}>Composición tipo mockup — fondo Skia + bloques RN</Text>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Programa activo</Text>
          <Text style={styles.cardTitle}>Muladhara · Día 12</Text>
          <Text style={styles.cardBody}>Bloque simulado para legibilidad sobre el fondo.</Text>
        </View>

        <View style={styles.row}>
          <View style={[styles.chip, styles.chipPrimary]}>
            <Text style={styles.chipText}>Continuar</Text>
          </View>
          <Pressable
            style={[styles.chip, styles.chipGhost]}
            onPress={() => setPulse((v) => !v)}
            accessibilityRole="button">
            <Text style={styles.chipTextGhost}>Cambiar atmósfera</Text>
          </Pressable>
        </View>

        <Text style={styles.footer}>
          Pulsa «Cambiar atmósfera» 1–2 min; anota fluidez en evidencia batch-07.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#1e3a5f',
  },
  webFallback: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  overlay: {
    flex: 1,
    paddingTop: 48,
    paddingHorizontal: 20,
    paddingBottom: 24,
    justifyContent: 'flex-start',
    gap: 14,
  },
  kicker: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.75)',
    letterSpacing: 0.5,
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#fff',
  },
  heroSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 20,
    maxWidth: 320,
  },
  card: {
    marginTop: 8,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 14,
    padding: 16,
    gap: 6,
  },
  cardLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'uppercase',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  cardBody: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 20,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  chipPrimary: {
    backgroundColor: '#15803d',
  },
  chipGhost: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  chipText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  chipTextGhost: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  footer: {
    marginTop: 'auto',
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 18,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  hint: {
    fontSize: 14,
    opacity: 0.8,
    lineHeight: 20,
  },
});