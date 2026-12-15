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
  /** Short journey label (mockup v1.2). */
  essence: string;
  colors: Pick<ProgramTheme, 'accent' | 'accentMuted' | 'glow'>;
  illustration: {
    availability: ChakraAssetAvailability;
    heroSource?: ImageSourcePropType;
  };
  scene: {
    backgroundSource?: ImageSourcePropType;
    /** Banda inferior fija en Home (p. ej. oleas naranjas Svadhisthana). */
    lowerBackgroundSource?: ImageSourcePropType;
    /** width / height del plate fotográfico (hero «contain»). */
    photoPlateAspect?: number;
  };
};

const PROGRAM_ESSENCE: Record<ProgramId, string> = {
  muladhara: 'Raíz y pertenencia',
  svadhisthana: 'Flujo y creatividad',
  manipura: 'Voluntad y fuego',
  anahata: 'Amor y equilibrio',
  vishuddha: 'Voz y verdad',
  ajna: 'Visión interior',
  sahasrara: 'Unidad y sentido',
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

/** Icono estático en carrusel «Tu recorrido»; FX Skia solo en spike `chakra-energy`. */
const HERO_ASSETS: Partial<Record<ProgramId, ImageSourcePropType>> = {
  muladhara: require('@/assets/programs/muladhara/hero.png'),
  svadhisthana: require('@/assets/programs/svadhisthana/hero.png'),
};

const BACKGROUND_ASSETS: Partial<Record<ProgramId, ImageSourcePropType>> = {
  muladhara: require('@/assets/programs/muladhara/background.png'),
  svadhisthana: require('@/assets/programs/svadhisthana/background.png'),
};

const LOWER_BACKGROUND_ASSETS: Partial<Record<ProgramId, ImageSourcePropType>> = {
  svadhisthana: require('@/assets/programs/svadhisthana/background-lower.png'),
};

/** width / height — plates verticales Home (1086×1448, Muladhara / Svadhisthana). */
const VERTICAL_PHOTO_PLATE_ASPECT = 1086 / 1448;

export const CHAKRA_CATALOG: ChakraCatalogEntry[] = PROGRAM_ORDER.map((id, index) => {
  const theme = programThemes[id];
  const heroSource = HERO_ASSETS[id];
  return {
    id,
    order: index + 1,
    name: theme.label,
    essence: PROGRAM_ESSENCE[id],
    colors: {
      accent: theme.accent,
      accentMuted: theme.accentMuted,
      glow: theme.glow,
    },
    illustration: heroSource
      ? { availability: 'available', heroSource }
      : { availability: 'placeholder' },
    scene: {
      backgroundSource: BACKGROUND_ASSETS[id],
      lowerBackgroundSource: LOWER_BACKGROUND_ASSETS[id],
      photoPlateAspect: BACKGROUND_ASSETS[id] ? VERTICAL_PHOTO_PLATE_ASPECT : undefined,
    },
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