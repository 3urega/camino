import { Canvas, LinearGradient, Rect, vec } from '@shopify/react-native-skia';
import { Platform, StyleSheet, View, useWindowDimensions } from 'react-native';

import { useCaminoTheme } from '@/theme';

export type CaminoScrimVariant = 'top' | 'bottom' | 'full';

export type CaminoScrimProps = {
  variant?: CaminoScrimVariant;
};

export function CaminoScrim({ variant = 'bottom' }: CaminoScrimProps) {
  const { width, height } = useWindowDimensions();
  const { theme } = useCaminoTheme();
  const { scrimHeavy, scrimFade } = theme.colors;

  const bandHeight =
    variant === 'full' ? height : variant === 'top' ? height * 0.45 : height * 0.55;

  const y = variant === 'top' ? 0 : variant === 'bottom' ? height - bandHeight : 0;

  const colors =
    variant === 'top'
      ? [scrimHeavy, scrimFade]
      : variant === 'bottom'
        ? [scrimFade, scrimHeavy]
        : [scrimFade, scrimHeavy, scrimFade];

  if (Platform.OS === 'web') {
    return (
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            backgroundColor: scrimHeavy,
            opacity: variant === 'full' ? 0.35 : 0.5,
          },
        ]}
      />
    );
  }

  return (
    <Canvas style={StyleSheet.absoluteFill} pointerEvents="none">
      <Rect x={0} y={y} width={width} height={bandHeight}>
        <LinearGradient
          start={vec(0, variant === 'top' ? 0 : bandHeight)}
          end={vec(0, variant === 'top' ? bandHeight : 0)}
          colors={colors}
        />
      </Rect>
    </Canvas>
  );
}