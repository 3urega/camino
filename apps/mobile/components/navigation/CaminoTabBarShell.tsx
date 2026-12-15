import {
  Canvas,
  Group,
  LinearGradient,
  RadialGradient,
  Rect,
  Shader,
  vec,
} from '@shopify/react-native-skia';
import { Platform, StyleSheet, View, type ViewStyle } from 'react-native';

import {
  CAMINO_TAB_BAR_LAYOUT,
  CAMINO_TAB_BAR_MATERIAL,
} from '@/components/navigation/caminoTabBarMaterial';
import { CAMINO_TAB_BAR_GRAIN_SKSL } from '@/components/navigation/shaders/caminoTabBarGrain.sksl';
import { useSkiaRuntimeEffect } from '@/lib/skia/runtimeEffect';
import { useCanvasKitReady } from '@/lib/skia/canvasKitReady';

const M = CAMINO_TAB_BAR_MATERIAL;
const R = CAMINO_TAB_BAR_LAYOUT.topCornerRadius;

type Props = {
  width: number;
  height: number;
  style?: ViewStyle;
};

function webBackgroundLayers(): string {
  return [
    `radial-gradient(ellipse 55% 80% at 18% 72%, ${M.waves.warmSpot} 0%, transparent 58%)`,
    `radial-gradient(ellipse 45% 70% at 78% 55%, ${M.waves.amberSoft} 0%, transparent 62%)`,
    `linear-gradient(105deg, transparent 0%, ${M.waves.goldLine} 35%, transparent 70%)`,
    `linear-gradient(-12deg, transparent 40%, ${M.waves.amberSoft} 52%, transparent 68%)`,
    `linear-gradient(180deg, ${M.surface.mid} 0%, ${M.surface.base} 42%, ${M.surface.deep} 100%)`,
  ].join(', ');
}

export function CaminoTabBarShell({ width, height, style }: Props) {
  const canvasKitReady = useCanvasKitReady();
  const grainEffect = useSkiaRuntimeEffect(CAMINO_TAB_BAR_GRAIN_SKSL, 'camino-tab-bar-grain');

  const shellFrame = {
    width,
    height,
    borderTopLeftRadius: R,
    borderTopRightRadius: R,
    overflow: 'hidden' as const,
    backgroundColor: M.surface.base,
  };

  if (Platform.OS === 'web') {
    return (
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          shellFrame,
          {
            backgroundImage: webBackgroundLayers(),
            borderTopWidth: StyleSheet.hairlineWidth,
            borderTopColor: M.topRim.separator,
            boxShadow: `inset 0 1px 0 ${M.topRim.halo}, inset 0 2px 12px rgba(240, 196, 120, 0.06)`,
          },
          style,
        ]}
      />
    );
  }

  if (!canvasKitReady || width <= 0 || height <= 0) {
    return (
      <View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, shellFrame, style]}
      />
    );
  }

  const waveH = Math.max(8, height * 0.22);

  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, shellFrame, style]}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Group>
          <Rect x={0} y={0} width={width} height={height} color={M.surface.base} />
          <Rect x={0} y={0} width={width} height={height}>
            <LinearGradient
              start={vec(0, 0)}
              end={vec(0, height)}
              colors={[M.surface.mid, M.surface.base, M.surface.deep]}
              positions={[0, 0.45, 1]}
            />
          </Rect>
          <Rect x={0} y={height * 0.38} width={width} height={waveH} opacity={0.9}>
            <LinearGradient
              start={vec(0, height * 0.38)}
              end={vec(width, height * 0.38 + waveH)}
              colors={['rgba(0,0,0,0)', M.waves.amberSoft, 'rgba(0,0,0,0)']}
              positions={[0, 0.5, 1]}
            />
          </Rect>
          <Rect x={-width * 0.05} y={height * 0.52} width={width * 1.1} height={waveH * 0.85} opacity={0.75}>
            <LinearGradient
              start={vec(0, height * 0.52)}
              end={vec(width, height * 0.52 + waveH)}
              colors={['rgba(0,0,0,0)', M.waves.goldLine, M.waves.amberSoft, 'rgba(0,0,0,0)']}
              positions={[0, 0.35, 0.62, 1]}
            />
          </Rect>
          <Rect x={0} y={0} width={width} height={height} opacity={0.55}>
            <RadialGradient
              c={vec(width * 0.22, height * 0.62)}
              r={width * 0.42}
              colors={['rgba(255, 185, 100, 0.14)', 'transparent']}
            />
          </Rect>
          <Rect x={0} y={0} width={width} height={height} opacity={0.5}>
            <RadialGradient
              c={vec(width * 0.78, height * 0.48)}
              r={width * 0.38}
              colors={['rgba(210, 120, 50, 0.12)', 'transparent']}
            />
          </Rect>
          <Rect x={0} y={0} width={width} height={height} opacity={0.35}>
            <RadialGradient
              c={vec(width * 0.5, height * 0.85)}
              r={Math.max(width, height) * 0.75}
              colors={['transparent', M.waves.vignette]}
              positions={[0.35, 1]}
            />
          </Rect>
          {grainEffect ? (
            <Rect x={0} y={0} width={width} height={height} opacity={M.grain.opacity} blendMode="softLight">
              <Shader
                source={grainEffect}
                uniforms={{
                  iResolution: [width, height],
                  iStrength: M.grain.strength,
                }}
              />
            </Rect>
          ) : null}
          <Rect x={0} y={0} width={width} height={2}>
            <LinearGradient
              start={vec(0, 0)}
              end={vec(width, 0)}
              colors={[
                M.topRim.separator,
                M.topRim.core,
                M.topRim.glow,
                M.topRim.core,
                M.topRim.separator,
              ]}
              positions={[0, 0.28, 0.5, 0.72, 1]}
            />
          </Rect>
          <Rect x={width * 0.42} y={0} width={width * 0.16} height={3} opacity={0.55}>
            <RadialGradient
              c={vec(width * 0.5, 0)}
              r={width * 0.12}
              colors={[M.topRim.halo, 'transparent']}
            />
          </Rect>
        </Group>
      </Canvas>
    </View>
  );
}