import { muladharaDefinitiveParameters } from './presets/muladharaDefinitive';
import { svadhisthanaDefinitiveParameters } from './presets/svadhisthanaDefinitive';
import {
  fx01AwakeningVariant,
  fx01CalmVariant,
  fx01RadiantVariant,
} from './presets/fx01PresetVariants';
import type { ChakraEnergyId, ChakraEnergyParams } from './types';

export type ChakraEnergyIntensity = 'calm' | 'awakening' | 'radiant' | 'definitive';

function baseForProgram(programId: ChakraEnergyId): ChakraEnergyParams {
  return programId === 'svadhisthana'
    ? { ...svadhisthanaDefinitiveParameters }
    : { ...muladharaDefinitiveParameters };
}

export function resolveChakraEnergyParams(
  programId: ChakraEnergyId,
  intensity: ChakraEnergyIntensity,
  paused: boolean,
): ChakraEnergyParams {
  const base = baseForProgram(programId);

  if (intensity === 'definitive') {
    return { ...base, chakraId: programId, paused };
  }

  const variant =
    intensity === 'calm'
      ? fx01CalmVariant
      : intensity === 'awakening'
        ? fx01AwakeningVariant
        : fx01RadiantVariant;

  return {
    ...base,
    chakraId: programId,
    ...variant,
    paused,
  };
}