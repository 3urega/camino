import { Canvas, LinearGradient, Rect, vec } from '@shopify/react-native-skia';
import { Platform, StyleSheet, View } from 'react-native';

import { useCaminoTheme } from '@/theme';

type Props = {
  width: number;
  height: number;
  photoPlate?: boolean;
};

/** Gradiente localizado izquierda + banda inferior suave (mockup v1.2). */
export function HeroScrimOverlay({ width, height, photoPlate = false }: Props) {
  const { theme } = useCaminoTheme();

  if (photoPlate) {
    const leftBandWidth = width * 0.52;
    const copyBandHeight = height * 0.48;
    const bottomBand = height * 0.2;

    if (Platform.OS === 'web') {
      return (
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          <View
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: leftBandWidth,
              height: copyBandHeight,
              backgroundImage: `linear-gradient(90deg, rgba(16, 13, 13, 0.62) 0%, rgba(16, 13, 13, 0.28) 70%, rgba(16, 13, 13, 0) 100%)`,
            }}
          />
          <View
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              height: bottomBand,
              backgroundImage: `linear-gradient(0deg, rgba(16, 13, 13, 0.45) 0%, rgba(16, 13, 13, 0) 100%)`,
            }}
          />
        </View>
      );
    }

    return (
      <Canvas style={[StyleSheet.absoluteFill, { width, height }]} pointerEvents="none">
        <Rect x={0} y={0} width={leftBandWidth} height={copyBandHeight}>
          <LinearGradient
            start={vec(0, height * 0.25)}
            end={vec(leftBandWidth, height * 0.25)}
            colors={[theme.colors.scrimHeavy, theme.colors.scrimFade]}
          />
        </Rect>
        <Rect x={0} y={height - bottomBand} width={width} height={bottomBand}>
          <LinearGradient
            start={vec(0, 0)}
            end={vec(0, bottomBand)}
            colors={[theme.colors.scrimFade, `${theme.colors.scrimHeavy}88`]}
          />
        </Rect>
      </Canvas>
    );
  }

  const bottomBand = height * 0.62;
  const topBand = height * 0.28;

  if (Platform.OS === 'web') {
    return (
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <View
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: bottomBand,
            backgroundColor: theme.colors.scrimHeavy,
            opacity: 0.82,
          }}
        />
        <View
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 0,
            height: topBand,
            backgroundColor: theme.colors.scrimHeavy,
            opacity: 0.45,
          }}
        />
      </View>
    );
  }

  return (
    <Canvas style={[StyleSheet.absoluteFill, { width, height }]} pointerEvents="none">
      <Rect x={0} y={height - bottomBand} width={width} height={bottomBand}>
        <LinearGradient
          start={vec(0, 0)}
          end={vec(0, bottomBand)}
          colors={[theme.colors.scrimFade, theme.colors.scrimHeavy]}
        />
      </Rect>
      <Rect x={0} y={0} width={width} height={topBand}>
        <LinearGradient
          start={vec(0, 0)}
          end={vec(0, topBand)}
          colors={[theme.colors.scrimHeavy, theme.colors.scrimFade]}
        />
      </Rect>
    </Canvas>
  );
}