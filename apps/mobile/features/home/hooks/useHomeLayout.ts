import { useWindowDimensions } from 'react-native';

export type HomeLayoutKind = 'compact' | 'tablet' | 'wide';

export type HomeLayout = {
  kind: HomeLayoutKind;
  width: number;
  height: number;
  gutter: number;
  contentMaxWidth: number;
  heroHeight: number;
  isWideHero: boolean;
};

const CONTENT_MAX = 720;

export function useHomeLayout(): HomeLayout {
  const { width, height } = useWindowDimensions();

  const kind: HomeLayoutKind =
    width >= 960 ? 'wide' : width >= 600 ? 'tablet' : 'compact';

  const gutter = kind === 'compact' ? 20 : kind === 'tablet' ? 28 : 32;
  const contentMaxWidth = Math.min(width, CONTENT_MAX);
  const isWideHero = width >= 600;

  const heroHeight = (() => {
    if (kind === 'wide') {
      return Math.min(height * 0.72, 640);
    }
    if (kind === 'tablet') {
      return Math.min(height * 0.58, 520);
    }
    return Math.min(Math.max(height * 0.52, 360), 480);
  })();

  return {
    kind,
    width,
    height,
    gutter,
    contentMaxWidth,
    heroHeight,
    isWideHero,
  };
}

export function programHasEnergyFx(
  programId: string,
): programId is import('@/visuals/chakra-energy/types').ChakraEnergyId {
  return programId === 'muladhara' || programId === 'svadhisthana';
}