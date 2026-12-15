/**
 * Shell visual pantalla actividad — mockup v1.2 / BATCH-20-ISSUE-01.
 * Referencia: `docs/design/proposals/v1.2/pantalla_actividad_mockup.png`
 */
import type { ChakraEnergyIntensity } from '@/visuals/chakra-energy';

export const ACTIVITY_DAY_SHELL_MATERIAL = {
  energyIntensity: 'calm' satisfies ChakraEnergyIntensity,
  energyPaused: false,
  includeChakraBackground: true,
  /** Velo global sobre el chakra (atmósfera). */
  globalVeilAlpha: 0.22,
  /** Altura banda inferior (lectura / scroll). */
  bottomBandHeightFactor: 0.6,
  bottomBandPeakOpacity: 0.88,
  /** Viñeta superior (status / título día). */
  topBandHeightFactor: 0.26,
  topBandPeakOpacity: 0.42,
  /** Viñeta radial en bordes. */
  edgeVignetteStrength: 0.28,
  /** Tinte cálido Muladhara muy tenue en banda inferior. */
  warmTintBottomAlpha: 0.06,
  /** Fallback sin Skia. */
  fallbackVeil: 'rgba(12, 10, 10, 0.52)',
} as const;

export type ActivityDayShellMaterial = typeof ACTIVITY_DAY_SHELL_MATERIAL;