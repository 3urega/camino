import { Platform, useWindowDimensions } from 'react-native';

import { JOURNEY_ACTIVE_CHAKRA_PRESET } from '@/features/home/presets/journeyActiveChakraPreset';

export type HomeLayoutKind = 'compact' | 'tablet' | 'wide';

export type HomeLayout = {
  kind: HomeLayoutKind;
  width: number;
  height: number;
  gutter: number;
  contentMaxWidth: number;
  heroFrameWidth: number;
  /** Altura del marco de imagen (plate) dentro del hero. */
  heroHeight: number;
  isWideHero: boolean;
  photoPlateHero: boolean;
  photoPlateAspect?: number;
  /** Plate recortado (altura cap) → imagen en cover para llenar el marco. */
  heroPlateCropped: boolean;
  heroCopyMaxWidth: number;
  /** Reserva inferior para tab bar + scroll (Fase 3). */
  tabBarClearance: number;
  journeyTileWidth: number;
  journeySymbolSizeActive: number;
  journeySymbolSizeInactive: number;
  /** Separación hero → cuerpo (sin solape negativo). */
  sectionGap: number;
  /** Solape del bloque «Tu recorrido» sobre el hero (photo plate móvil). */
  journeyOverlap: number;
};

const CONTENT_MAX = 720;
const HERO_PLATE_MAX_WIDTH = 560;
/** Alineado con `(tabs)/_layout` tabBarContentHeight + padding visual extra. */
const TAB_BAR_CLEARANCE = Platform.OS === 'ios' ? 88 : 52 + 36;

export function useHomeLayout(photoPlateAspect?: number): HomeLayout {
  const { width, height } = useWindowDimensions();

  const kind: HomeLayoutKind =
    width >= 960 ? 'wide' : width >= 600 ? 'tablet' : 'compact';

  const gutter = kind === 'compact' ? 20 : kind === 'tablet' ? 28 : 32;
  const contentMaxWidth = Math.min(width, CONTENT_MAX);
  const isWideHero = width >= 600;
  const photoPlateHero = photoPlateAspect != null && photoPlateAspect > 0;

  const heroFrameWidth = photoPlateHero
    ? kind === 'wide'
      ? Math.min(width, HERO_PLATE_MAX_WIDTH)
      : width
    : width;

  const photoPlateNaturalHeight = photoPlateHero ? heroFrameWidth / photoPlateAspect! : 0;
  /** Alto del bloque escena (imagen + copy superpuesto), alineado con mockup ~mitad viewport. */
  const photoPlateMaxHeight =
    kind === 'compact'
      ? Math.round(height * 0.56)
      : kind === 'tablet'
        ? Math.round(height * 0.44)
        : Math.min(Math.round(height * 0.4), 520);

  const heroPlateCropped =
    photoPlateHero && photoPlateNaturalHeight > photoPlateMaxHeight + 1;

  const heroHeight = photoPlateHero
    ? Math.min(photoPlateNaturalHeight, photoPlateMaxHeight)
    : (() => {
        if (kind === 'wide') {
          return Math.min(height * 0.72, 640);
        }
        if (kind === 'tablet') {
          return Math.min(height * 0.58, 520);
        }
        return Math.min(Math.max(height * 0.52, 360), 480);
      })();

  const heroCopyMaxWidth = Math.min(width * 0.88, 340);

  const journeySizes = JOURNEY_ACTIVE_CHAKRA_PRESET.layout.symbolSizeActive;
  const journeySizesInactive = JOURNEY_ACTIVE_CHAKRA_PRESET.layout.symbolSizeInactive;
  const journeySymbolSizeActive =
    kind === 'compact' ? journeySizes.compact : kind === 'tablet' ? journeySizes.tablet : journeySizes.wide;
  const journeySymbolSizeInactive =
    kind === 'compact'
      ? journeySizesInactive.compact
      : kind === 'tablet'
        ? journeySizesInactive.tablet
        : journeySizesInactive.wide;
  const journeyTileWidth = kind === 'compact' ? 96 : 100;
  const sectionGap = kind === 'compact' ? 16 : 24;
  const journeyOverlap =
    photoPlateHero && kind === 'compact' ? -28 : 0;

  return {
    kind,
    width,
    height,
    gutter,
    contentMaxWidth,
    heroFrameWidth,
    heroHeight,
    isWideHero,
    photoPlateHero,
    photoPlateAspect,
    heroPlateCropped,
    heroCopyMaxWidth,
    tabBarClearance: TAB_BAR_CLEARANCE,
    journeyTileWidth,
    journeySymbolSizeActive,
    journeySymbolSizeInactive,
    sectionGap,
    journeyOverlap,
  };
}

export { isChakraEnergyId as programHasEnergyFx } from '@/visuals/chakra-energy';

/** Aspect del plate Muladhara (catálogo). */
export const MULADHARA_PHOTO_PLATE_ASPECT = 1086 / 1448;