export type ChakraEnergyId = 'muladhara' | 'svadhisthana';

const CHAKRA_ENERGY_IDS: ChakraEnergyId[] = ['muladhara', 'svadhisthana'];

export function isChakraEnergyId(programId: string): programId is ChakraEnergyId {
  return (CHAKRA_ENERGY_IDS as string[]).includes(programId);
}

/** Parámetros usados por ChakraEnergyScene (subset producto del lab). */
export type ChakraEnergyParams = {
  chakraId: ChakraEnergyId;
  primaryColor: string;
  goldColor: string;
  paused: boolean;
  artworkScale: number;
  auraIntensity: number;
  coreIntensity: number;
  centerBrightnessScale: number;
  bloomIntensity: number;
  plasmaIntensity: number;
  plasmaSpeed: number;
  particleDensity: number;
  particleSpeed: number;
  energyPulseSpeed: number;
  overallAnimationSpeed: number;
};

export type ChakraEnergyFxNumbers = Pick<
  ChakraEnergyParams,
  | 'auraIntensity'
  | 'coreIntensity'
  | 'bloomIntensity'
  | 'energyPulseSpeed'
  | 'overallAnimationSpeed'
  | 'plasmaIntensity'
  | 'plasmaSpeed'
  | 'particleDensity'
  | 'particleSpeed'
>;