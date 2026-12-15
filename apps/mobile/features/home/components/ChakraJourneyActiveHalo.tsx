import { Blur, Canvas, Circle, Group, RadialGradient, vec } from '@shopify/react-native-skia';
import { Platform, StyleSheet, View } from 'react-native';

import type { ChakraCatalogEntry } from '@/features/home/catalog/chakraCatalog';
import { useCanvasKitReady } from '@/lib/skia/canvasKitReady';

type Props = {
  size: number;
  colors: ChakraCatalogEntry['colors'];
};

const GOLD_RIM = '#ffe8b8';
const WARM_RING = '#ff7a55';

/** Halo activo «Tu recorrido» — paridad mockup v1.2 (anillo luminoso + humo radial). */
export function ChakraJourneyActiveHalo({ size, colors }: Props) {
  const pad = Math.round(size * 0.24);
  const frame = size + pad * 2;

  if (Platform.OS === 'web') {
    return (
      <View
        pointerEvents="none"
        style={[
          styles.webHalo,
          {
            width: frame,
            height: frame,
            borderRadius: frame / 2,
            borderWidth: Math.max(2, size * 0.038),
            borderColor: `${colors.accent}ee`,
            boxShadow: [
              `0 0 0 1px ${GOLD_RIM}88`,
              `0 0 10px 3px ${colors.accent}cc`,
              `0 0 22px 8px ${colors.glow}`,
              `0 0 36px 14px ${colors.accent}40`,
            ].join(', '),
          },
        ]}
      />
    );
  }

  const canvasKitReady = useCanvasKitReady();
  if (!canvasKitReady) {
    return (
      <View
        pointerEvents="none"
        style={[
          styles.nativeFallback,
          {
            width: frame,
            height: frame,
            borderRadius: frame / 2,
            borderWidth: 2,
            borderColor: colors.accent,
            shadowColor: colors.accent,
          },
        ]}
      />
    );
  }

  const cx = frame / 2;
  const ringR = size * 0.505;
  const blurLg = Math.max(11, size * 0.2);
  const blurMd = Math.max(7, size * 0.13);
  const blurRing = Math.max(5, size * 0.09);
  const strokeGlow = Math.max(3.5, size * 0.065);
  const strokeNeon = Math.max(2.25, size * 0.042);
  const strokeGold = Math.max(1, size * 0.02);

  return (
    <Canvas
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, styles.canvas, { width: frame, height: frame }]}>
      <Group>
        <Circle cx={cx} cy={cx} r={size * 0.78} opacity={0.42}>
          <RadialGradient
            c={vec(cx, cx)}
            r={size * 0.78}
            colors={[colors.accent, `${colors.accentMuted}55`, 'transparent']}
            positions={[0.14, 0.52, 1]}
          />
          <Blur blur={blurLg} />
        </Circle>
        <Circle cx={cx} cy={cx} r={size * 0.62} opacity={0.48}>
          <RadialGradient
            c={vec(cx, cx)}
            r={size * 0.62}
            colors={[`${WARM_RING}99`, `${colors.accent}bb`, 'transparent']}
            positions={[0.08, 0.45, 1]}
          />
          <Blur blur={blurMd} />
        </Circle>
        <Circle cx={cx} cy={cx} r={size * 0.54} opacity={0.32}>
          <RadialGradient
            c={vec(cx, cx)}
            r={size * 0.54}
            colors={[`${colors.accent}99`, `${colors.accent}44`, 'transparent']}
            positions={[0, 0.55, 1]}
          />
          <Blur blur={blurMd * 0.85} />
        </Circle>
      </Group>

      <Circle
        cx={cx}
        cy={cx}
        r={ringR}
        style="stroke"
        strokeWidth={strokeGlow}
        color={colors.accent}
        opacity={0.5}>
        <Blur blur={blurRing} />
      </Circle>
      <Circle
        cx={cx}
        cy={cx}
        r={ringR}
        style="stroke"
        strokeWidth={strokeNeon}
        color={WARM_RING}
        opacity={0.92}
      />
      <Circle
        cx={cx}
        cy={cx}
        r={ringR}
        style="stroke"
        strokeWidth={strokeGold}
        color={GOLD_RIM}
        opacity={0.78}
      />
    </Canvas>
  );
}

const styles = StyleSheet.create({
  canvas: {
    left: 0,
    top: 0,
  },
  webHalo: {
    ...StyleSheet.absoluteFill,
  },
  nativeFallback: {
    position: 'absolute',
    opacity: 0.9,
    shadowOpacity: 0.8,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
  },
});