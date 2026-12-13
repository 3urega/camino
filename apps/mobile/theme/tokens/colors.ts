/**
 * Semantic colors — v2 cinematic dark (SPEC-03 visual direction).
 * Source: docs/design/design-system/SPEC-03-visual-direction-v2.md, proposals v1.2.
 */
export const colorPalette = {
  cinematic: {
    background: '#100D0D',
    surface: '#1B1514',
    elevated: '#30221D',
    gold: '#D5A45C',
    goldDeep: '#C45A20',
    text: '#F0D8B5',
    muted: '#A99A8D',
  },
  status: {
    success: '#6BBF8A',
    warning: '#D5A45C',
    danger: '#E57373',
  },
} as const;

export type ColorSchemeName = 'dark' | 'light';

export type SemanticColors = {
  background: string;
  backgroundElevated: string;
  surface: string;
  surfaceMuted: string;
  surfaceGlass: string;
  border: string;
  borderHairline: string;
  scrimHeavy: string;
  scrimFade: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentMuted: string;
  onAccent: string;
  success: string;
  warning: string;
  danger: string;
};

/** Product default: dark cinematic (client mockups). */
export const darkColors: SemanticColors = {
  background: colorPalette.cinematic.background,
  backgroundElevated: colorPalette.cinematic.elevated,
  surface: colorPalette.cinematic.surface,
  surfaceMuted: '#241C1A',
  surfaceGlass: 'rgba(27, 21, 20, 0.38)',
  border: 'rgba(213, 164, 92, 0.22)',
  borderHairline: 'rgba(213, 164, 92, 0.08)',
  scrimHeavy: 'rgba(16, 13, 13, 0.72)',
  scrimFade: 'rgba(16, 13, 13, 0)',
  text: colorPalette.cinematic.text,
  textSecondary: colorPalette.cinematic.text,
  textMuted: colorPalette.cinematic.muted,
  accent: colorPalette.cinematic.gold,
  accentMuted: colorPalette.cinematic.goldDeep,
  onAccent: colorPalette.cinematic.background,
  success: colorPalette.status.success,
  warning: colorPalette.status.warning,
  danger: colorPalette.status.danger,
};

/** Secondary: admin / docs only until a light mockup exists. */
export const lightColors: SemanticColors = {
  background: '#F5F0EB',
  backgroundElevated: '#FFFFFF',
  surface: '#FFFFFF',
  surfaceMuted: '#EDE6DE',
  surfaceGlass: 'rgba(255, 255, 255, 0.72)',
  border: 'rgba(48, 34, 29, 0.12)',
  borderHairline: 'rgba(48, 34, 29, 0.06)',
  scrimHeavy: 'rgba(27, 21, 20, 0.65)',
  scrimFade: 'rgba(27, 21, 20, 0)',
  text: '#1B1514',
  textSecondary: '#30221D',
  textMuted: '#A99A8D',
  accent: colorPalette.cinematic.gold,
  accentMuted: colorPalette.cinematic.goldDeep,
  onAccent: colorPalette.cinematic.background,
  success: colorPalette.status.success,
  warning: colorPalette.status.warning,
  danger: colorPalette.status.danger,
};

export const colorsByScheme: Record<ColorSchemeName, SemanticColors> = {
  dark: darkColors,
  light: lightColors,
};