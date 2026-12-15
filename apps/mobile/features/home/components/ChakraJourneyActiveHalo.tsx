import { Blur, Canvas, Circle, Group, RadialGradient, vec } from '@shopify/react-native-skia';
import { Platform, StyleSheet, View } from 'react-native';

import type { ChakraCatalogEntry } from '@/features/home/catalog/chakraCatalog';
import { JOURNEY_ACTIVE_CHAKRA_PRESET } from '@/features/home/presets/journeyActiveChakraPreset';
import { useCanvasKitReady } from '@/lib/skia/canvasKitReady';

type Props = {
  size: number;
  colors: ChakraCatalogEntry['colors'];
};

const PRESET = JOURNEY_ACTIVE_CHAKRA_PRESET.active.halo;
const LAYOUT = JOURNEY_ACTIVE_CHAKRA_PRESET.layout;

/** Halo del chakra seleccionado (preset `JOURNEY_ACTIVE_CHAKRA_PRESET`). */
export function ChakraJourneyActiveHalo({ size, colors }: Props) {
  const pad = Math.round(size * LAYOUT.haloPadRatio);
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
            borderWidth: Math.max(2, size * PRESET.webBorderWidthRatio),
            borderColor: `${colors.accent}ee`,
            boxShadow: [
              `0 0 0 1px ${PRESET.goldRim}88`,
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
  const ringR = size * PRESET.ringRadiusRatio;
  const blurLg = Math.max(11, size * PRESET.blurLgRatio);
  const blurMd = Math.max(7, size * PRESET.blurMdRatio);
  const blurRing = Math.max(5, size * PRESET.blurRingRatio);
  const strokeGlow = Math.max(3.5, size * PRESET.ringGlowStrokeRatio);
  const strokeNeon = Math.max(2.25, size * PRESET.ringNeonStrokeRatio);
  const strokeGold = Math.max(1, size * PRESET.ringGoldStrokeRatio);

  return (
    <Canvas
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, styles.canvas, { width: frame, height: frame }]}>
      <Group>
        <Circle cx={cx} cy={cx} r={size * PRESET.smokeOuterRadiusRatio} opacity={PRESET.smokeOuterOpacity}>
          <RadialGradient
            c={vec(cx, cx)}
            r={size * PRESET.smokeOuterRadiusRatio}
            colors={[colors.accent, `${colors.accentMuted}55`, 'transparent']}
            positions={[0.14, 0.52, 1]}
          />
          <Blur blur={blurLg} />
        </Circle>
        <Circle cx={cx} cy={cx} r={size * PRESET.smokeMidRadiusRatio} opacity={PRESET.smokeMidOpacity}>
          <RadialGradient
            c={vec(cx, cx)}
            r={size * PRESET.smokeMidRadiusRatio}
            colors={[`${PRESET.warmRing}99`, `${colors.accent}bb`, 'transparent']}
            positions={[0.08, 0.45, 1]}
          />
          <Blur blur={blurMd} />
        </Circle>
        <Circle cx={cx} cy={cx} r={size * PRESET.smokeInnerRadiusRatio} opacity={PRESET.smokeInnerOpacity}>
          <RadialGradient
            c={vec(cx, cx)}
            r={size * PRESET.smokeInnerRadiusRatio}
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
        opacity={PRESET.ringGlowOpacity}>
        <Blur blur={blurRing} />
      </Circle>
      <Circle
        cx={cx}
        cy={cx}
        r={ringR}
        style="stroke"
        strokeWidth={strokeNeon}
        color={PRESET.warmRing}
        opacity={PRESET.ringNeonOpacity}
      />
      <Circle
        cx={cx}
        cy={cx}
        r={ringR}
        style="stroke"
        strokeWidth={strokeGold}
        color={PRESET.goldRim}
        opacity={PRESET.ringGoldOpacity}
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