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
  TU_RECORRIDO_PANEL_MATERIAL,
  tuRecorridoBaseRgba,
  tuRecorridoRadialCss,
} from '@/features/home/presets/tuRecorridoPanelMaterial';
import { useSkiaRuntimeEffect } from '@/lib/skia/runtimeEffect';
import { useCanvasKitReady } from '@/lib/skia/canvasKitReady';

import { TU_RECORRIDO_GRAIN_SKSL } from './shaders/tuRecorridoGrain.sksl';

type Props = {
  width: number;
  height: number;
  borderRadius?: number;
};

const M = TU_RECORRIDO_PANEL_MATERIAL;

function rgba(rgb: { r: number; g: number; b: number }, a: number): string {
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${a})`;
}

export function TuRecorridoPanelBackground({ width, height, borderRadius = 0 }: Props) {
  const canvasKitReady = useCanvasKitReady();
  const grainEffect = useSkiaRuntimeEffect(TU_RECORRIDO_GRAIN_SKSL, 'tu-recorrido-grain');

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
            backgroundColor: tuRecorridoBaseRgba(),
            backgroundImage: [
              tuRecorridoRadialCss(),
              `radial-gradient(ellipse 130% 100% at 50% 50%, transparent 42%, rgba(0, 0, 0, ${M.vignetteStrength}) 100%)`,
              `linear-gradient(180deg, rgba(255, 215, 175, ${M.innerTopHighlightAlpha}) 0%, transparent ${Math.round(M.innerTopHighlightHeightFactor * 100)}%)`,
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
          { width, height, borderRadius, backgroundColor: tuRecorridoBaseRgba() },
        ]}
      />
    );
  }

  const rcx = width * M.radialCenter.x;
  const rcy = height * M.radialCenter.y;
  const rr = Math.min(width, height) * M.radialRadiusFactor;
  const topH = height * M.innerTopHighlightHeightFactor;

  return (
    <Canvas pointerEvents="none" style={[StyleSheet.absoluteFill, { width, height, borderRadius }]}>
      <Group>
        <Rect x={0} y={0} width={width} height={height} color={tuRecorridoBaseRgba()} />
        <Rect x={0} y={0} width={width} height={height}>
          <RadialGradient
            c={vec(rcx, rcy)}
            r={rr}
            colors={[
              rgba(M.radialLiftRgb, M.radialLiftAlpha),
              `rgb(${M.radialMidRgb.r}, ${M.radialMidRgb.g}, ${M.radialMidRgb.b})`,
              `rgb(${M.radialEdgeRgb.r}, ${M.radialEdgeRgb.g}, ${M.radialEdgeRgb.b})`,
            ]}
            positions={[0, 0.44, 1]}
          />
        </Rect>
        <Rect x={0} y={0} width={width} height={height} opacity={0.92}>
          <RadialGradient
            c={vec(width * 0.5, height * 0.48)}
            r={Math.max(width, height) * 0.72}
            colors={['transparent', `rgba(0, 0, 0, ${M.vignetteStrength})`]}
            positions={[0.38, 1]}
          />
        </Rect>
        <Rect x={0} y={0} width={width} height={topH}>
          <LinearGradient
            start={vec(0, 0)}
            end={vec(0, topH)}
            colors={[`rgba(255, 215, 175, ${M.innerTopHighlightAlpha})`, 'transparent']}
          />
        </Rect>
        {grainEffect && M.grainOpacity > 0 ? (
          <Rect x={0} y={0} width={width} height={height} opacity={M.grainOpacity}>
            <Shader
              source={grainEffect}
              uniforms={{
                iResolution: [width, height],
                iStrength: 0.22 * M.grainScale,
              }}
            />
          </Rect>
        ) : null}
        <Rect x={0} y={0} width={width} height={1} color={M.borderTopAccent} />
      </Group>
    </Canvas>
  );
}