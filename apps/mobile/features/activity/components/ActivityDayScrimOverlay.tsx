import { Canvas, LinearGradient, RadialGradient, Rect, vec } from '@shopify/react-native-skia';
import { Platform, StyleSheet, View } from 'react-native';

import { ACTIVITY_DAY_SHELL_MATERIAL } from '@/features/activity/presets/activityDayShellMaterial';
import { useCanvasKitReady } from '@/lib/skia/canvasKitReady';
import { useCaminoTheme } from '@/theme';

type Props = {
  width: number;
  height: number;
};

const M = ACTIVITY_DAY_SHELL_MATERIAL;

export function ActivityDayScrimOverlay({ width, height }: Props) {
  const { theme } = useCaminoTheme();
  const canvasKitReady = useCanvasKitReady();
  const bottomBand = height * M.bottomBandHeightFactor;
  const topBand = height * M.topBandHeightFactor;
  const { scrimHeavy, scrimFade } = theme.colors;

  if (Platform.OS === 'web') {
    const warm = `rgba(80, 48, 32, ${M.warmTintBottomAlpha})`;
    return (
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, { width, height }]}>
        <View
          style={{
            ...StyleSheet.absoluteFill,
            backgroundColor: `rgba(0, 0, 0, ${M.globalVeilAlpha})`,
          }}
        />
        <View
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: bottomBand,
            opacity: M.bottomBandPeakOpacity,
            backgroundImage: `linear-gradient(0deg, ${scrimHeavy} 0%, ${scrimFade} 100%), linear-gradient(0deg, ${warm} 0%, transparent 55%)`,
          }}
        />
        <View
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 0,
            height: topBand,
            opacity: M.topBandPeakOpacity,
            backgroundImage: `linear-gradient(180deg, ${scrimHeavy} 0%, ${scrimFade} 100%)`,
          }}
        />
        <View
          style={{
            ...StyleSheet.absoluteFill,
            backgroundImage: `radial-gradient(ellipse 110% 90% at 50% 45%, transparent 35%, rgba(0,0,0,${M.edgeVignetteStrength}) 100%)`,
          }}
        />
      </View>
    );
  }

  if (!canvasKitReady || width <= 0 || height <= 0) {
    return (
      <View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, { width, height, backgroundColor: M.fallbackVeil }]}
      />
    );
  }

  return (
    <Canvas pointerEvents="none" style={[StyleSheet.absoluteFill, { width, height }]}>
      <Rect
        x={0}
        y={0}
        width={width}
        height={height}
        color={`rgba(0, 0, 0, ${M.globalVeilAlpha})`}
      />
      <Rect x={0} y={height - bottomBand} width={width} height={bottomBand} opacity={M.bottomBandPeakOpacity}>
        <LinearGradient
          start={vec(0, 0)}
          end={vec(0, bottomBand)}
          colors={[scrimFade, scrimHeavy]}
        />
      </Rect>
      <Rect x={0} y={height - bottomBand} width={width} height={bottomBand} opacity={M.warmTintBottomAlpha}>
        <LinearGradient
          start={vec(width * 0.5, bottomBand)}
          end={vec(width * 0.5, 0)}
          colors={['rgba(80, 48, 32, 0.35)', 'transparent']}
        />
      </Rect>
      <Rect x={0} y={0} width={width} height={topBand} opacity={M.topBandPeakOpacity}>
        <LinearGradient
          start={vec(0, 0)}
          end={vec(0, topBand)}
          colors={[scrimHeavy, scrimFade]}
        />
      </Rect>
      <Rect x={0} y={0} width={width} height={height} opacity={0.92}>
        <RadialGradient
          c={vec(width * 0.5, height * 0.38)}
          r={Math.max(width, height) * 0.72}
          colors={['transparent', `rgba(0, 0, 0, ${M.edgeVignetteStrength})`]}
          positions={[0.4, 1]}
        />
      </Rect>
    </Canvas>
  );
}