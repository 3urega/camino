import type { ChakraEnergyParams } from '../types';

/** Valores FX compartidos (plasma / humo radial; partículas desactivadas en Home). */
export const fx01Defaults: Pick<
  ChakraEnergyParams,
  | 'artworkScale'
  | 'auraIntensity'
  | 'coreIntensity'
  | 'centerBrightnessScale'
  | 'bloomIntensity'
  | 'plasmaIntensity'
  | 'plasmaSpeed'
  | 'particleDensity'
  | 'particleSpeed'
  | 'energyPulseSpeed'
  | 'overallAnimationSpeed'
  | 'paused'
> = {
  artworkScale: 0.88,
  auraIntensity: 0.68,
  coreIntensity: 0.82,
  centerBrightnessScale: 1,
  bloomIntensity: 18,
  plasmaIntensity: 0.62,
  plasmaSpeed: 0.42,
  particleDensity: 0,
  particleSpeed: 0,
  energyPulseSpeed: 0.18,
  overallAnimationSpeed: 0.35,
  paused: false,
};