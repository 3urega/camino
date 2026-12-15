import type { ImageSourcePropType } from 'react-native';

import {
  programThemes,
  type ProgramId,
  type ProgramTheme,
} from '@/theme/tokens/program-themes';

export type ChakraAssetAvailability = 'available' | 'placeholder';

/** Copy del hero Home (mockup v1.2 Muladhara; home-2 Svadhisthana). `\n` = salto en layouts amplios. */
export type ChakraHeroCopy = {
  eyebrow: string;
  headline: string;
};

export type ChakraCatalogEntry = {
  id: ProgramId;
  order: number;
  name: string;
  /** Short journey label (mockup v1.2). */
  essence: string;
  heroCopy: ChakraHeroCopy;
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

const PROGRAM_HERO_COPY: Record<ProgramId, ChakraHeroCopy> = {
  muladhara: {
    eyebrow: 'Tu viaje interior',
    headline: 'Tu camino\ncomienza aquí',
  },
  svadhisthana: {
    eyebrow: 'Tu viaje interior',
    headline: 'Permítete fluir',
  },
  manipura: {
    eyebrow: 'Tu viaje interior',
    headline: 'Enciende tu centro',
  },
  anahata: {
    eyebrow: 'Tu viaje interior',
    headline: 'Ábrete con conciencia',
  },
  vishuddha: {
    eyebrow: 'Tu viaje interior',
    headline: 'Encuentra tu voz',
  },
  ajna: {
    eyebrow: 'Tu viaje interior',
    headline: 'Mira hacia dentro',
  },
  sahasrara: {
    eyebrow: 'Tu viaje interior',
    headline: 'Eleva tu mirada',
  },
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
    heroCopy: PROGRAM_HERO_COPY[id],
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