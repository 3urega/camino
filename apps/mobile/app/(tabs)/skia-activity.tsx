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
 * BATCH-07-ISSUE-02 — Activity-phase Skia spike (not product activity screen).
 * Visual reference: docs/design/proposals/v1.2/pantalla_actividad_mockup.png
 */
export default function SkiaActivitySpikeScreen() {
  const { width, height } = useWindowDimensions();
  const [dimmed, setDimmed] = useState(true);

  const coreTop = height * 0.22;
  const coreHeight = height * 0.52;

  const bgColors = useMemo(
    () =>
      dimmed
        ? ['#0a1628', '#1a2838', '#2a3038']
        : ['#1e3a5f', '#3d4f5f', '#5a5a48'],
    [dimmed],
  );

  const orbOpacity = dimmed ? 0.12 : 0.28;

  if (Platform.OS === 'web') {
    return (
      <View style={styles.webFallback}>
        <Text style={styles.webTitle}>Spike Skia Actividad (BATCH-07)</Text>
        <Text style={styles.webHint}>Validar en Android junto a la pestaña Spike Skia (Home).</Text>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Rect x={0} y={0} width={width} height={height}>
          <LinearGradient start={vec(0, 0)} end={vec(0, height)} colors={bgColors} />
        </Rect>
        <Circle
          cx={width * 0.5}
          cy={height * 0.12}
          r={width * 0.55}
          color={`rgba(180, 200, 255, ${orbOpacity})`}>
          <BlurMask blur={56} style="normal" />
        </Circle>
        {dimmed && (
          <Rect x={0} y={0} width={width} height={height} color="rgba(0, 0, 0, 0.35)" />
        )}
      </Canvas>

      <View style={styles.overlay} pointerEvents="box-none">
        <Text style={styles.kicker}>BATCH-07 · Spike Skia Actividad</Text>
        <Text style={styles.phaseLabel}>Fase práctica (mock)</Text>

        <View style={[styles.core, { minHeight: coreHeight, marginTop: coreTop - 88 }]}>
          <Text style={styles.coreTitle}>Núcleo de la lección</Text>
          <Text style={styles.coreBody}>
            Texto y controles simulados. El fondo permanece atenuado para comprobar lectura del
            contenido central.
          </Text>
          <View style={styles.mockControl}>
            <Text style={styles.mockControlText}>○ Audio · práctica guiada (placeholder)</Text>
          </View>
          <View style={styles.mockControl}>
            <Text style={styles.mockControlText}>○ Reflexión en flujo (placeholder)</Text>
          </View>
        </View>

        <Pressable
          style={styles.toggle}
          onPress={() => setDimmed((v) => !v)}
          accessibilityRole="button">
          <Text style={styles.toggleText}>
            {dimmed ? 'Aclarar fondo (prueba legibilidad)' : 'Atenuar fondo (modo práctica)'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0a1628',
  },
  webFallback: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  webTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  webHint: {
    fontSize: 14,
    opacity: 0.8,
    lineHeight: 20,
  },
  overlay: {
    flex: 1,
    paddingTop: 40,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  kicker: {
    fontSize: 11,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.65)',
    letterSpacing: 0.4,
  },
  phaseLabel: {
    marginTop: 4,
    fontSize: 22,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.9)',
  },
  core: {
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    borderRadius: 16,
    padding: 20,
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  coreTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  coreBody: {
    fontSize: 15,
    lineHeight: 22,
    color: '#334155',
  },
  mockControl: {
    backgroundColor: '#f1f5f9',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  mockControlText: {
    fontSize: 14,
    color: '#475569',
  },
  toggle: {
    marginTop: 16,
    alignSelf: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  toggleText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
});