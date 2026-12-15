/**
 * Material del panel «Tu recorrido» — Home mockup v1.2.
 * Ajustar aquí sin tocar contenido (chakras, textos, carrusel).
 * Referencia: `docs/design/proposals/v1.2/home_mockup.png`
 */
export const TU_RECORRIDO_PANEL_MATERIAL = {
  /** Marrón carbón cálido (no gris/azul). */
  baseRgb: { r: 24, g: 16, b: 14 },
  /** Opacidad de la losa sobre el hero (ahumada; algo más cerrada que el brillo de las dimensiones). */
  baseAlpha: 0.86,
  /** Centro del gradiente radial (% ancho / alto). */
  radialCenter: { x: 0.5, y: 0.46 },
  /** Radio del halo interior (× min(w,h)). */
  radialRadiusFactor: 0.78,
  /** Centro ligeramente más luminoso (marrón cálido). */
  radialLiftRgb: { r: 38, g: 26, b: 22 },
  radialLiftAlpha: 0.55,
  radialMidRgb: { r: 28, g: 18, b: 16 },
  radialEdgeRgb: { r: 12, g: 8, b: 7 },
  /** Viñeta en esquinas/bordes. */
  vignetteStrength: 0.38,
  /** Grano fino (0 = off). */
  grainOpacity: 0.042,
  grainScale: 0.92,
  /** Borde bronce oscuro. */
  borderBronze: 'rgba(98, 68, 48, 0.38)',
  /** Acento del borde en el canto superior (mockup: bronce un poco más claro arriba). */
  borderTopAccent: 'rgba(132, 94, 66, 0.34)',
  borderWidth: 1,
  /** Brillo interior superior (casi imperceptible). */
  innerTopHighlightAlpha: 0.07,
  innerTopHighlightHeightFactor: 0.14,
  /** Sombra exterior discreta. */
  shadowColor: '#000000',
  shadowOpacity: 0.32,
  shadowRadius: 10,
  shadowOffsetY: 4,
  elevation: 5,
} as const;

export type TuRecorridoPanelMaterial = typeof TU_RECORRIDO_PANEL_MATERIAL;

export function tuRecorridoBaseRgba(m: TuRecorridoPanelMaterial = TU_RECORRIDO_PANEL_MATERIAL): string {
  const { baseRgb, baseAlpha } = m;
  return `rgba(${baseRgb.r}, ${baseRgb.g}, ${baseRgb.b}, ${baseAlpha})`;
}

export function tuRecorridoRadialCss(m: TuRecorridoPanelMaterial = TU_RECORRIDO_PANEL_MATERIAL): string {
  const lift = m.radialLiftRgb;
  const mid = m.radialMidRgb;
  const edge = m.radialEdgeRgb;
  const cx = Math.round(m.radialCenter.x * 100);
  const cy = Math.round(m.radialCenter.y * 100);
  return `radial-gradient(ellipse ${Math.round(m.radialRadiusFactor * 100)}% ${Math.round(m.radialRadiusFactor * 115)}% at ${cx}% ${cy}%, rgba(${lift.r},${lift.g},${lift.b},${m.radialLiftAlpha}) 0%, rgb(${mid.r},${mid.g},${mid.b}) 42%, rgb(${edge.r},${edge.g},${edge.b}) 100%)`;
}