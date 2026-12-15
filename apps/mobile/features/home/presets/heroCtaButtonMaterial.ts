/**
 * Material del CTA hero «Continuar mi camino» — Home mockup v1.2.
 * Referencia: `docs/design/proposals/v1.2/home_mockup.png`
 *
 * Ajustar tonos y opacidades aquí; el layout del botón no depende de estos valores.
 */
export const HERO_CTA_BUTTON_MATERIAL = {
  /** Degradado horizontal (extremos más oscuros, centro más luminoso). */
  gradient: {
    edge: '#6B3E18',
    dark: '#875020',
    mid: '#A9682C',
    center: '#C58A3E',
    highlight: '#CF9444',
  },
  gradientStops: [0, 0.14, 0.34, 0.5, 0.66, 0.86, 1] as const,
  /** Contorno dorado fino. */
  border: '#D7A454',
  borderOpacity: 0.7,
  /** Texto e iconos. */
  label: '#FFF0D5',
  playRing: {
    border: 'rgba(255, 240, 213, 0.42)',
    background: 'rgba(18, 10, 6, 0.22)',
    borderWidth: 1.5,
  },
  /** Reflejo superior satinado (muy sutil). */
  topSheenAlpha: 0.1,
  topSheenHeightFactor: 0.42,
  /** Profundidad en el borde inferior. */
  bottomShadeAlpha: 0.14,
  /** Sombra exterior cálida. */
  shadow: {
    color: '#4A2A12',
    opacity: 0.34,
    radius: 9,
    offsetY: 3,
    elevation: 4,
  },
  pressed: {
    darkOverlay: 'rgba(28, 14, 6, 0.16)',
    scale: 0.98,
    shellOpacity: 0.94,
  },
  disabledOpacity: 0.46,
  ripple: 'rgba(40, 22, 10, 0.14)',
} as const;

export type HeroCtaButtonMaterial = typeof HERO_CTA_BUTTON_MATERIAL;

export function heroCtaHorizontalGradientCss(m: HeroCtaButtonMaterial = HERO_CTA_BUTTON_MATERIAL): string {
  const { gradient: g, gradientStops: s } = m;
  const stops = [
    `${g.edge} ${Math.round(s[0] * 100)}%`,
    `${g.dark} ${Math.round(s[1] * 100)}%`,
    `${g.mid} ${Math.round(s[2] * 100)}%`,
    `${g.center} ${Math.round(s[3] * 100)}%`,
    `${g.mid} ${Math.round(s[4] * 100)}%`,
    `${g.dark} ${Math.round(s[5] * 100)}%`,
    `${g.edge} ${Math.round(s[6] * 100)}%`,
  ];
  return `linear-gradient(90deg, ${stops.join(', ')})`;
}