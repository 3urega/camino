import { Canvas, Rect, Shader } from '@shopify/react-native-skia';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';

import {
  AURORA_ICON_AURA_PRESET,
  ENERGY_ORB_ICON_AURA_SIZE,
  ENERGY_ORB_ICON_INNER_DIAMETER,
} from './auroraIconAuraPreset';
import { syncPaletteToShared, useEnergyOrbAnimation } from './hooks/useEnergyOrbAnimation';
import { useAppActive } from './hooks/useAppActive';
import type { Rgb } from './utils/hexToRgb';
import { useEnergyOrbRuntimeEffect } from './utils/compileEnergyOrbEffect';

export type EnergyOrbIconAuraProps = {
  /** Canvas edge length (default 64). */
  size?: number;
  /** Diameter of the icon circle the aura wraps (default 40). */
  iconDiameter?: number;
  reduceMotion?: boolean;
};

/**
 * Small transparent Aurora energy-orb halo for active journey phase icons (Android).
 * Shader adapted from react-native-magic-orb (MIT): https://github.com/Ungkarl/react-native-magic-orb
 */
export function EnergyOrbIconAura({
  size = ENERGY_ORB_ICON_AURA_SIZE,
  iconDiameter = ENERGY_ORB_ICON_INNER_DIAMETER,
  reduceMotion = false,
}: EnergyOrbIconAuraProps) {
  const effect = useEnergyOrbRuntimeEffect();
  const appActive = useAppActive();
  const preset = AURORA_ICON_AURA_PRESET;
  const orbSize = size;
  const offset = (iconDiameter - orbSize) / 2;

  const speedSv = useSharedValue<number>(preset.speed);
  const wobbleSv = useSharedValue<number>(preset.wobbleSpeed);
  const intensitySv = useSharedValue<number>(preset.distortionIntensity);
  const noiseScaleSv = useSharedValue<number>(preset.noiseScale);
  const innerRadiusSv = useSharedValue<number>(preset.innerRadius);
  const glowSv = useSharedValue<number>(preset.glowIntensity);
  const breathingSv = useSharedValue<number>(preset.breathingIntensity);
  const pulseSv = useSharedValue<number>(0);
  const color1Sv = useSharedValue<Rgb>([0, 1, 0.6]);
  const color2Sv = useSharedValue<Rgb>([0, 0.25, 1]);
  const color3Sv = useSharedValue<Rgb>([0.5, 0, 1]);
  const interiorFillSv = useSharedValue<number>(preset.interiorFill);
  const interiorModeSv = useSharedValue<number>(preset.interiorMode);
  const nebulaScaleSv = useSharedValue<number>(preset.nebulaScale);
  const nebulaTurbulenceSv = useSharedValue<number>(preset.nebulaTurbulence);
  const interiorMotionSv = useSharedValue<number>(preset.interiorMotion);
  const solarGranulationSv = useSharedValue<number>(preset.solarGranulation);
  const solarFlareIntensitySv = useSharedValue<number>(preset.solarFlareIntensity);
  const solarCoronaBoostSv = useSharedValue<number>(preset.solarCoronaBoost);

  useEffect(() => {
    syncPaletteToShared(
      preset.paletteColor1,
      preset.paletteColor2,
      preset.paletteColor3,
      color1Sv,
      color2Sv,
      color3Sv,
    );
  }, [color1Sv, color2Sv, color3Sv, preset.paletteColor1, preset.paletteColor2, preset.paletteColor3]);

  const running = appActive && !reduceMotion && effect !== null && orbSize > 0;

  const uniforms = useEnergyOrbAnimation({
    orbSize,
    speedSv,
    wobbleSv,
    intensitySv,
    noiseScaleSv,
    innerRadiusSv,
    glowSv,
    breathingSv,
    color1Sv,
    color2Sv,
    color3Sv,
    pulseSv,
    interiorFillSv,
    interiorModeSv,
    nebulaScaleSv,
    nebulaTurbulenceSv,
    interiorMotionSv,
    solarGranulationSv,
    solarFlareIntensitySv,
    solarCoronaBoostSv,
    running,
  });

  if (!effect) {
    return null;
  }

  return (
    <View
      pointerEvents="none"
      style={[
        styles.frame,
        {
          left: offset,
          top: offset,
          width: orbSize,
          height: orbSize,
        },
      ]}>
      <Canvas style={styles.canvas}>
        <Rect x={0} y={0} width={orbSize} height={orbSize}>
          <Shader source={effect} uniforms={uniforms} />
        </Rect>
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    position: 'absolute',
  },
  canvas: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});