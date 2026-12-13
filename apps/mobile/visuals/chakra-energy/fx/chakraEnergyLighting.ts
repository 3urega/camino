/**
 * Iluminación compartida **energy-fx** (todos los chakras).
 * Funciones con `'worklet'` — se invocan desde `useDerivedValue` en capas Skia.
 */

const CENTER_PEAK_SCALE = 0.5;
const VOLUMETRIC_BASE = 0.72;
const VOLUMETRIC_BREATH = 0.28;
const VOLUMETRIC_CORE_GAIN = 0.35;
const HOTSPOT_WEIGHTED_SUM = 0.55 + 0.35 + 0.45;
const SURFACE_GLEAM_MAX = 0.14;

const AURA_OUTER_BASE = 0.3;
const AURA_OUTER_BREATH_GAIN = 0.26;
const AURA_MID_BASE = 0.2;
const AURA_MID_BREATH_GAIN = 0.2;
const AURA_GOLD_BASE = 0.14;
const AURA_GOLD_BREATH_GAIN = 0.16;
const CORE_RADIANCE_OUTER_BASE = 0.26;
const CORE_RADIANCE_OUTER_BREATH_GAIN = 0.22;

/** Opacidad volumétrica bajo el PNG (CoreRadianceLayer). */
export function coreVolumetricOpacity(
  breath: number,
  coreIntensity: number,
  centerBrightnessScale: number,
): number {
  'worklet';
  const scale = CENTER_PEAK_SCALE * centerBrightnessScale;
  return (
    breath * scale * (VOLUMETRIC_BASE + VOLUMETRIC_BREATH + coreIntensity * VOLUMETRIC_CORE_GAIN)
  );
}

/** Hotspot sobre el bindu (HighlightLayer). */
export function coreHotspotOpacity(
  breath: number,
  coreIntensity: number,
  centerBrightnessScale: number,
): number {
  'worklet';
  const scale = CENTER_PEAK_SCALE * centerBrightnessScale;
  return breath * scale * HOTSPOT_WEIGHTED_SUM * coreIntensity;
}

/** Gleam en superficie del arte (EmissiveArtworkLayer). */
export function coreSurfaceGleamOpacity(breath: number, centerBrightnessScale: number): number {
  'worklet';
  return breath * SURFACE_GLEAM_MAX * centerBrightnessScale;
}

export function auraOuterOpacity(breath: number, auraIntensity: number): number {
  'worklet';
  return AURA_OUTER_BASE * auraIntensity + breath * AURA_OUTER_BREATH_GAIN * auraIntensity;
}

export function auraMidOpacity(breath: number, auraIntensity: number): number {
  'worklet';
  return AURA_MID_BASE * auraIntensity + breath * AURA_MID_BREATH_GAIN * auraIntensity;
}

export function auraGoldOpacity(breath: number, auraIntensity: number): number {
  'worklet';
  return AURA_GOLD_BASE * auraIntensity + breath * AURA_GOLD_BREATH_GAIN * auraIntensity;
}

export function coreRadianceOuterPulse(breath: number, auraIntensity: number): number {
  'worklet';
  return (
    CORE_RADIANCE_OUTER_BASE * auraIntensity +
    breath * CORE_RADIANCE_OUTER_BREATH_GAIN * auraIntensity
  );
}

/** Referencia estática (presets / documentación). */
export const CHAKRA_ENERGY_LIGHTING = {
  core: {
    centerPeakScale: CENTER_PEAK_SCALE,
    volumetricBase: VOLUMETRIC_BASE,
    volumetricBreath: VOLUMETRIC_BREATH,
    volumetricCoreGain: VOLUMETRIC_CORE_GAIN,
    hotspotWeightedSum: HOTSPOT_WEIGHTED_SUM,
    surfaceGleamMax: SURFACE_GLEAM_MAX,
  },
  aura: {
    outerBase: AURA_OUTER_BASE,
    outerBreathGain: AURA_OUTER_BREATH_GAIN,
    midBase: AURA_MID_BASE,
    midBreathGain: AURA_MID_BREATH_GAIN,
    goldBase: AURA_GOLD_BASE,
    goldBreathGain: AURA_GOLD_BREATH_GAIN,
    coreRadianceOuterBase: CORE_RADIANCE_OUTER_BASE,
    coreRadianceOuterBreathGain: CORE_RADIANCE_OUTER_BREATH_GAIN,
  },
} as const;