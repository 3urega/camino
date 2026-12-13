import type { ImageSourcePropType } from 'react-native';

import { getChakraCatalogEntry } from '@/features/home/catalog/chakraCatalog';
import type { ProgramId } from '@/theme/tokens/program-themes';

/** Static hero illustration when catalog marks asset as available. */
export function resolveChakraHeroSource(programId: ProgramId): ImageSourcePropType | null {
  const { illustration } = getChakraCatalogEntry(programId);
  if (illustration.availability === 'available' && illustration.heroSource) {
    return illustration.heroSource;
  }
  return null;
}