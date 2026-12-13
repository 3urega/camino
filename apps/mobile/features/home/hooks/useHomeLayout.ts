import { Platform, useWindowDimensions } from 'react-native';

export type HomeLayoutKind = 'compact' | 'tablet' | 'wide';

export type HomeLayout = {
  kind: HomeLayoutKind;
  width: number;
  height: number;
  gutter: number;
  contentMaxWidth: number;
  heroFrameWidth: number;
  heroHeight: number;
  isWideHero: boolean;
  photoPlateHero: boolean;
  photoPlateAspect?: number;
  /** Solape de «Tu recorrido» sobre el hero (px). */
  journeyOverlap: number;
  heroCopyMaxWidth: number;
  /** Reserva inferior para tab bar + scroll (Fase 3). */
  tabBarClearance: number;
  journeyTileWidth: number;
  journeySymbolSizeActive: number;
  journeySymbolSizeInactive: number;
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

  const heroHeight = photoPlateHero
    ? heroFrameWidth / photoPlateAspect!
    : (() => {
        if (kind === 'wide') {
          return Math.min(height * 0.72, 640);
        }
        if (kind === 'tablet') {
          return Math.min(height * 0.58, 520);
        }
        return Math.min(Math.max(height * 0.52, 360), 480);
      })();

  const journeyOverlap = photoPlateHero
    ? Math.round(Math.min(heroHeight * 0.08, 72))
    : 0;

  const heroCopyMaxWidth = Math.min(width * 0.88, 340);

  const journeySymbolSizeActive = kind === 'compact' ? 58 : 64;
  const journeySymbolSizeInactive = kind === 'compact' ? 46 : 50;
  const journeyTileWidth = kind === 'compact' ? 80 : 88;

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
    journeyOverlap,
    heroCopyMaxWidth,
    tabBarClearance: TAB_BAR_BASE + 8,
    journeyTileWidth,
    journeySymbolSizeActive,
    journeySymbolSizeInactive,
  };
}

export function programHasEnergyFx(
  programId: string,
): programId is import('@/visuals/chakra-energy/types').ChakraEnergyId {
  return programId === 'muladhara' || programId === 'svadhisthana';
}

/** Aspect del plate Muladhara (catálogo). */
export const MULADHARA_PHOTO_PLATE_ASPECT = 1086 / 1448;