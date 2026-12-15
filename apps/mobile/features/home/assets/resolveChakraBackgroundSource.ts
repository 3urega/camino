import type { ImageSourcePropType } from 'react-native';

import { getChakraCatalogEntry } from '@/features/home/catalog/chakraCatalog';
import type { ProgramId } from '@/theme/tokens/program-themes';

/** Full-bleed hero background when defined in catalog (Muladhara fondo cliente). */
export function resolveChakraBackgroundSource(programId: ProgramId): ImageSourcePropType | null {
  const { scene } = getChakraCatalogEntry(programId);
  return scene.backgroundSource ?? null;
}

/** Fixed lower band on Home (full scene or strip inferior del programa). */
export function resolveChakraLowerBackgroundSource(programId: ProgramId): ImageSourcePropType | null {
  const { scene } = getChakraCatalogEntry(programId);
  return scene.lowerBackgroundSource ?? scene.backgroundSource ?? null;
}