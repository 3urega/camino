import { Canvas, LinearGradient, Rect, vec } from '@shopify/react-native-skia';
import { Platform, StyleSheet, View } from 'react-native';

import { useCaminoTheme } from '@/theme';

type Props = {
  width: number;
  height: number;
};

/** Gradients scoped to the hero bounds (unlike CaminoScrim, which uses full window). */
export function HeroScrimOverlay({ width, height }: Props) {
  const { theme } = useCaminoTheme();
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
      {width > 600 ? (
        <Rect x={0} y={0} width={width * 0.42} height={height}>
          <LinearGradient
            start={vec(0, height * 0.5)}
            end={vec(width * 0.42, height * 0.5)}
            colors={[theme.colors.scrimHeavy, '#00000000']}
          />
        </Rect>
      ) : null}
    </Canvas>
  );
}