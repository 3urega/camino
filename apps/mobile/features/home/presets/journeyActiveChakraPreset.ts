/**
 * Preset visual del chakra **seleccionado** en «Tu recorrido» (Home).
 * Referencia: `docs/design/proposals/v1.2/home_mockup.png`
 *
 * Solo el tile activo usa `active` (halo + contorno luminoso).
 * El resto usa `inactive` (imagen plana, sin halo ni emisión).
 */

export const JOURNEY_ACTIVE_CHAKRA_PRESET = {
  layout: {
    symbolRowHeight: 88,
    haloPadRatio: 0.24,
    symbolSizeActive: { compact: 58, tablet: 66, wide: 66 } as const,
    symbolSizeInactive: { compact: 42, tablet: 48, wide: 48 } as const,
  },
  inactive: {
    /** Sin blur, velo ni emisión — solo atenuación ligera para jerarquía. */
    symbolOpacity: 0.72,
    heroPlateBackground: 'rgba(12, 8, 8, 0.22)',
    ornamentalMuted: true,
  },
  active: {
    symbolOpacity: 1,
    heroPlateBackground: 'rgba(12, 8, 8, 0.48)',
    halo: {
      goldRim: '#ffe8b8',
      warmRing: '#ff7a55',
      smokeOuterRadiusRatio: 0.78,
      smokeMidRadiusRatio: 0.62,
      smokeInnerRadiusRatio: 0.54,
      smokeOuterOpacity: 0.42,
      smokeMidOpacity: 0.48,
      smokeInnerOpacity: 0.32,
      ringRadiusRatio: 0.505,
      ringGlowStrokeRatio: 0.065,
      ringNeonStrokeRatio: 0.042,
      ringGoldStrokeRatio: 0.02,
      ringGlowOpacity: 0.5,
      ringNeonOpacity: 0.92,
      ringGoldOpacity: 0.78,
      blurLgRatio: 0.2,
      blurMdRatio: 0.13,
      blurRingRatio: 0.09,
      webBorderWidthRatio: 0.038,
    },
    heroArt: {
      brightenMatrix: [
        1.12, 0, 0, 0, 0.04, 0, 1.1, 0, 0, 0.03, 0, 0, 1.08, 0, 0.02, 0, 0, 0, 1, 0,
      ] as const,
      imagePadRatio: 0.045,
      blurWideRatio: 0.11,
      blurMidRatio: 0.065,
      blurEdgeRatio: 0.034,
      layerWideOpacity: 0.62,
      layerMidOpacity: 0.48,
      layerEdgeOpacity: 0.72,
      brightenLayerOpacity: 0.92,
      webBrightness: 1.14,
      webContrast: 1.06,
      webDropShadowGold: '0 0 1px #fff0d8',
      webDropShadowAccentPx: 3,
      webDropShadowGlowPx: 7,
      fallbackShadowOpacity: 0.85,
      fallbackShadowRadius: 8,
    },
  },
} as const;

export type JourneyActiveChakraPreset = typeof JOURNEY_ACTIVE_CHAKRA_PRESET;