import { BlurMask, Canvas, Circle, LinearGradient, Rect, vec } from '@shopify/react-native-skia';
import { useMemo } from 'react';
import { Platform, StyleSheet, View, useWindowDimensions } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import { useDerivedValue } from 'react-native-reanimated';

import { useCaminoTheme } from '@/theme';
import { colorPalette } from '@/theme/tokens/colors';
import {
  programThemes,
  type ProgramId,
} from '@/theme/tokens/program-themes';

export type CinematicBackgroundProps = {
  programId?: ProgramId;
  /** 0–1 extra halo intensity (Reanimated shared value). */
  glowBoost?: SharedValue<number>;
};

export function CinematicBackground({ programId, glowBoost }: CinematicBackgroundProps) {
  const { width, height } = useWindowDimensions();
  const { theme } = useCaminoTheme();
  const program = programThemes[programId ?? theme.program.id];

  const gradientColors = useMemo(
    () => [
      colorPalette.cinematic.background,
      program.accentMuted,
      colorPalette.cinematic.elevated,
    ],
    [program.accentMuted],
  );

  const heroY = height * 0.28;
  const orbR = width * 0.34;

  const baseGlow = 0.32;
  const glowOpacity = useDerivedValue(() => {
    const boost = glowBoost?.value ?? 0;
    return baseGlow + boost * 0.28;
  });

  if (Platform.OS === 'web') {
    return (
      <View
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: colorPalette.cinematic.background },
        ]}
      />
    );
  }

  return (
    <Canvas style={StyleSheet.absoluteFill} pointerEvents="none">
      <Rect x={0} y={0} width={width} height={height}>
        <LinearGradient
          start={vec(0, 0)}
          end={vec(width * 0.35, height)}
          colors={gradientColors}
        />
      </Rect>
      <Circle
        cx={width * 0.5}
        cy={heroY}
        r={orbR}
        color={theme.colors.accent}
        opacity={glowOpacity}>
        <BlurMask blur={52} style="normal" />
      </Circle>
      <Circle
        cx={width * 0.18}
        cy={height * 0.58}
        r={width * 0.2}
        color={program.glow}
        opacity={0.55}>
        <BlurMask blur={36} style="normal" />
      </Circle>
    </Canvas>
  );
}