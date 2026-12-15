import {
  Canvas,
  Group,
  LinearGradient,
  RadialGradient,
  Rect,
  Shader,
  vec,
} from '@shopify/react-native-skia';
import { Platform, StyleSheet, View } from 'react-native';

import {
  GROWTH_DIMENSION_SHELL,
  GROWTH_DIMENSION_VARIANTS,
  growthDimensionAmbientCss,
  growthDimensionBaseRgba,
  type GrowthDimensionKey,
} from '@/features/home/presets/growthDimensionMaterials';
import { useCanvasKitReady } from '@/lib/skia/canvasKitReady';
import { useSkiaRuntimeEffect } from '@/lib/skia/runtimeEffect';

import { GROWTH_DIMENSION_GRAIN_SKSL } from './shaders/growthDimensionGrain.sksl';

type Props = {
  variant: GrowthDimensionKey;
  width: number;
  height: number;
  borderRadius: number;
};

const SHELL = GROWTH_DIMENSION_SHELL;

function rgba(rgb: { r: number; g: number; b: number }, a: number): string {
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${a})`;
}

export function GrowthDimensionCardBackground({ variant, width, height, borderRadius }: Props) {
  const canvasKitReady = useCanvasKitReady();
  const grainEffect = useSkiaRuntimeEffect(GROWTH_DIMENSION_GRAIN_SKSL, 'growth-dimension-grain');
  const ambient = GROWTH_DIMENSION_VARIANTS[variant].ambient;
  const topH = height * SHELL.topSheenHeightFactor;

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
            backgroundColor: growthDimensionBaseRgba(),
            backgroundImage: [
              growthDimensionAmbientCss(variant),
              `radial-gradient(ellipse 120% 100% at 50% 55%, transparent 40%, rgba(0, 0, 0, ${SHELL.vignetteStrength}) 100%)`,
              `linear-gradient(180deg, rgba(255, 235, 205, ${SHELL.topSheenAlpha}) 0%, transparent ${Math.round(SHELL.topSheenHeightFactor * 100)}%)`,
              `linear-gradient(180deg, transparent 58%, rgba(0, 0, 0, ${SHELL.bottomShadeAlpha}) 100%)`,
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
          { width, height, borderRadius, backgroundColor: growthDimensionBaseRgba() },
        ]}
      />
    );
  }

  const rcx = width * ambient.cx;
  const rcy = height * ambient.cy;
  const rr = Math.min(width, height) * ambient.radiusFactor;

  return (
    <Canvas pointerEvents="none" style={[StyleSheet.absoluteFill, { width, height, borderRadius }]}>
      <Group>
        <Rect x={0} y={0} width={width} height={height} color={growthDimensionBaseRgba()} />
        <Rect x={0} y={0} width={width} height={height}>
          <RadialGradient
            c={vec(rcx, rcy)}
            r={rr}
            colors={[
              rgba(ambient.centerRgb, ambient.centerAlpha),
              rgba(ambient.midRgb, ambient.midAlpha),
              'transparent',
            ]}
            positions={[0, 0.42, 1]}
          />
        </Rect>
        <Rect x={0} y={0} width={width} height={height} opacity={0.92}>
          <RadialGradient
            c={vec(width * 0.5, height * 0.52)}
            r={Math.max(width, height) * 0.68}
            colors={['transparent', `rgba(0, 0, 0, ${SHELL.vignetteStrength})`]}
            positions={[0.36, 1]}
          />
        </Rect>
        <Rect x={0} y={0} width={width} height={topH}>
          <LinearGradient
            start={vec(width * 0.5, 0)}
            end={vec(width * 0.5, topH)}
            colors={[`rgba(255, 235, 205, ${SHELL.topSheenAlpha})`, 'transparent']}
          />
        </Rect>
        <Rect x={0} y={0} width={width} height={height} opacity={0.88}>
          <LinearGradient
            start={vec(width * 0.5, height * 0.55)}
            end={vec(width * 0.5, height)}
            colors={['transparent', `rgba(0, 0, 0, ${SHELL.bottomShadeAlpha})`]}
          />
        </Rect>
        {grainEffect && SHELL.grainOpacity > 0 ? (
          <Rect x={0} y={0} width={width} height={height} opacity={SHELL.grainOpacity}>
            <Shader
              source={grainEffect}
              uniforms={{
                iResolution: [width, height],
                iStrength: 0.2 * SHELL.grainScale,
              }}
            />
          </Rect>
        ) : null}
        <Rect x={0} y={0} width={width} height={1} color={SHELL.borderTopAccent} />
      </Group>
    </Canvas>
  );
}