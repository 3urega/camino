import { Platform, useWindowDimensions } from 'react-native';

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
};

const CONTENT_MAX = 720;
const HERO_PLATE_MAX_WIDTH = 560;
const TAB_BAR_BASE = Platform.OS === 'ios' ? 88 : 64;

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
      ? Math.round(height * 0.46)
      : kind === 'tablet'
        ? Math.round(height * 0.42)
        : Math.min(Math.round(height * 0.38), 520);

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

  const journeySymbolSizeActive = kind === 'compact' ? 56 : 64;
  const journeySymbolSizeInactive = kind === 'compact' ? 44 : 50;
  const journeyTileWidth = kind === 'compact' ? 96 : 100;
  const sectionGap = kind === 'compact' ? 20 : 24;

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
    tabBarClearance: TAB_BAR_BASE + 8,
    journeyTileWidth,
    journeySymbolSizeActive,
    journeySymbolSizeInactive,
    sectionGap,
  };
}

export function programHasEnergyFx(
  programId: string,
): programId is import('@/visuals/chakra-energy/types').ChakraEnergyId {
  return programId === 'muladhara' || programId === 'svadhisthana';
}

/** Aspect del plate Muladhara (catálogo). */
export const MULADHARA_PHOTO_PLATE_ASPECT = 1086 / 1448;