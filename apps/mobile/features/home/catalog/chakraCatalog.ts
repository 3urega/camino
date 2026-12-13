import type { ImageSourcePropType } from 'react-native';

import {
  programThemes,
  type ProgramId,
  type ProgramTheme,
} from '@/theme/tokens/program-themes';

export type ChakraAssetAvailability = 'available' | 'placeholder';

export type ChakraCatalogEntry = {
  id: ProgramId;
  order: number;
  name: string;
  colors: Pick<ProgramTheme, 'accent' | 'accentMuted' | 'glow'>;
  illustration: {
    availability: ChakraAssetAvailability;
    heroSource?: ImageSourcePropType;
  };
};

const PROGRAM_ORDER: ProgramId[] = [
  'muladhara',
  'svadhisthana',
  'manipura',
  'anahata',
  'vishuddha',
  'ajna',
  'sahasrara',
];

const HERO_ASSETS: Partial<Record<ProgramId, ImageSourcePropType>> = {
  muladhara: require('@/assets/programs/muladhara/hero.png'),
  svadhisthana: require('@/assets/programs/svadhisthana/hero.png'),
};

export const CHAKRA_CATALOG: ChakraCatalogEntry[] = PROGRAM_ORDER.map((id, index) => {
  const theme = programThemes[id];
  const heroSource = HERO_ASSETS[id];
  return {
    id,
    order: index + 1,
    name: theme.label,
    colors: {
      accent: theme.accent,
      accentMuted: theme.accentMuted,
      glow: theme.glow,
    },
    illustration: heroSource
      ? { availability: 'available', heroSource }
      : { availability: 'placeholder' },
  };
});

export function getChakraCatalogEntry(id: ProgramId): ChakraCatalogEntry {
  const entry = CHAKRA_CATALOG.find((e) => e.id === id);
  if (!entry) throw new Error(`Unknown program id: ${id}`);
  return entry;
}

export function isProgramId(value: string): value is ProgramId {
  return PROGRAM_ORDER.includes(value as ProgramId);
}