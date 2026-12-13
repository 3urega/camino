/* eslint-disable @typescript-eslint/no-require-imports */

import type { ChakraEnergyId } from './types';

export const MULADHARA_MASTER_KEYED = require('@/assets/chakras/muladhara-keyed.png');

export const SVADHISTHANA_MASTER_KEYED = require('@/assets/chakras/svadhisthana-keyed.png');

/** Ilustración maestra con alpha (Visual Lab `final/*-keyed.png`). */
export function getChakraMasterKeyed(chakraId: ChakraEnergyId): number {
  return chakraId === 'svadhisthana' ? SVADHISTHANA_MASTER_KEYED : MULADHARA_MASTER_KEYED;
}