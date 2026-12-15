/**
 * Material de las tarjetas «Conciencia / Conexión / Sabiduría» — Home mockup v1.2.
 * Referencia: `docs/design/proposals/v1.2/home_mockup.png`
 */
export type GrowthDimensionKey = 'conciencia' | 'conexion' | 'sabiduria';

/** Capas y acabado compartidos por las tres tarjetas. */
export const GROWTH_DIMENSION_SHELL = {
  baseRgb: { r: 21, g: 14, b: 12 },
  baseAlpha: 0.56,
  vignetteStrength: 0.3,
  topSheenAlpha: 0.08,
  topSheenHeightFactor: 0.38,
  bottomShadeAlpha: 0.12,
  grainOpacity: 0.026,
  grainScale: 0.9,
  border: 'rgba(96, 68, 48, 0.38)',
  borderTopAccent: 'rgba(124, 88, 60, 0.26)',
  borderWidth: 1,
  shadow: {
    color: '#140c08',
    opacity: 0.3,
    radius: 10,
    offsetY: 4,
    elevation: 4,
  },
  pressedOverlay: 'rgba(8, 4, 2, 0.12)',
  /** Esquinas muy redondeadas (mockup). */
  cornerRadius: 24,
} as const;

export type GrowthDimensionVariant = {
  /** Luz ambiental cromática (radial, muy tenue). */
  ambient: {
    centerRgb: { r: number; g: number; b: number };
    centerAlpha: number;
    midRgb: { r: number; g: number; b: number };
    midAlpha: number;
    cx: number;
    cy: number;
    radiusFactor: number;
  };
  iconColor: string;
  titleColor: string;
  subtitleColor: string;
};

export const GROWTH_DIMENSION_VARIANTS: Record<GrowthDimensionKey, GrowthDimensionVariant> = {
  conciencia: {
    ambient: {
      centerRgb: { r: 168, g: 78, b: 48 },
      centerAlpha: 0.11,
      midRgb: { r: 120, g: 52, b: 36 },
      midAlpha: 0.05,
      cx: 0.5,
      cy: 0.28,
      radiusFactor: 0.92,
    },
    iconColor: '#D4A574',
    titleColor: '#FFF5E8',
    subtitleColor: '#C9B89E',
  },
  conexion: {
    ambient: {
      centerRgb: { r: 196, g: 128, b: 68 },
      centerAlpha: 0.13,
      midRgb: { r: 142, g: 88, b: 48 },
      midAlpha: 0.06,
      cx: 0.5,
      cy: 0.36,
      radiusFactor: 0.95,
    },
    iconColor: '#E8D4B0',
    titleColor: '#FFF5E8',
    subtitleColor: '#C9B89E',
  },
  sabiduria: {
    ambient: {
      centerRgb: { r: 108, g: 102, b: 62 },
      centerAlpha: 0.1,
      midRgb: { r: 72, g: 68, b: 44 },
      midAlpha: 0.05,
      cx: 0.5,
      cy: 0.32,
      radiusFactor: 0.88,
    },
    iconColor: '#CDB890',
    titleColor: '#FFF5E8',
    subtitleColor: '#BFAF98',
  },
} as const;

export function growthDimensionBaseRgba(): string {
  const { baseRgb, baseAlpha } = GROWTH_DIMENSION_SHELL;
  return `rgba(${baseRgb.r}, ${baseRgb.g}, ${baseRgb.b}, ${baseAlpha})`;
}

function rgba(rgb: { r: number; g: number; b: number }, a: number): string {
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${a})`;
}

/** Fallback CSS (web) para la luz ambiental de una variante. */
export function growthDimensionAmbientCss(key: GrowthDimensionKey): string {
  const v = GROWTH_DIMENSION_VARIANTS[key].ambient;
  const cx = Math.round(v.cx * 100);
  const cy = Math.round(v.cy * 100);
  const r = Math.round(v.radiusFactor * 100);
  return `radial-gradient(ellipse ${r}% ${Math.round(r * 1.1)}% at ${cx}% ${cy}%, ${rgba(v.centerRgb, v.centerAlpha)} 0%, ${rgba(v.midRgb, v.midAlpha)} 42%, transparent 72%)`;
}