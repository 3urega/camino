import { Canvas, LinearGradient, Rect, vec } from '@shopify/react-native-skia';
import { Platform, StyleSheet, View } from 'react-native';

import {
  HERO_CTA_BUTTON_MATERIAL,
  heroCtaHorizontalGradientCss,
} from '@/features/home/presets/heroCtaButtonMaterial';
import { useCanvasKitReady } from '@/lib/skia/canvasKitReady';

type Props = {
  width: number;
  height: number;
  borderRadius: number;
};

const M = HERO_CTA_BUTTON_MATERIAL;
const G = M.gradient;

export function HeroCtaButtonSurface({ width, height, borderRadius }: Props) {
  const canvasKitReady = useCanvasKitReady();
  const topH = height * M.topSheenHeightFactor;

  if (Platform.OS === 'web') {
    return (
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            width,
            height,
            borderRadius,
            backgroundImage: [
              heroCtaHorizontalGradientCss(),
              `linear-gradient(180deg, rgba(255, 245, 225, ${M.topSheenAlpha}) 0%, transparent ${Math.round(M.topSheenHeightFactor * 100)}%)`,
              `linear-gradient(180deg, transparent 58%, rgba(40, 22, 10, ${M.bottomShadeAlpha}) 100%)`,
            ].join(', '),
          },
        ]}
      />
    );
  }

  if (!canvasKitReady || width <= 0 || height <= 0) {
    return (
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            width,
            height,
            borderRadius,
            backgroundColor: G.mid,
          },
        ]}
      />
    );
  }

  const stops = M.gradientStops;

  return (
    <Canvas pointerEvents="none" style={[StyleSheet.absoluteFill, { width, height, borderRadius }]}>
      <Rect x={0} y={0} width={width} height={height}>
        <LinearGradient
          start={vec(0, height * 0.5)}
          end={vec(width, height * 0.5)}
          colors={[G.edge, G.dark, G.mid, G.center, G.mid, G.dark, G.edge]}
          positions={[...stops]}
        />
      </Rect>
      <Rect x={0} y={0} width={width} height={topH}>
        <LinearGradient
          start={vec(width * 0.5, 0)}
          end={vec(width * 0.5, topH)}
          colors={[`rgba(255, 245, 225, ${M.topSheenAlpha})`, 'transparent']}
        />
      </Rect>
      <Rect x={0} y={0} width={width} height={height} opacity={0.95}>
        <LinearGradient
          start={vec(width * 0.5, height * 0.52)}
          end={vec(width * 0.5, height)}
          colors={['transparent', `rgba(40, 22, 10, ${M.bottomShadeAlpha})`]}
        />
      </Rect>
    </Canvas>
  );
}