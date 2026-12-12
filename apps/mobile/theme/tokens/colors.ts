/**
 * Semantic colors aligned to proposals v1.2 (deep space backgrounds, warm CTA accents).
 * Source: docs/design/proposals/v1.2/, DOC-07.
 */
export const colorPalette = {
  slate950: '#0B1020',
  slate900: '#121829',
  slate800: '#1E293B',
  slate600: '#64748B',
  slate400: '#94A3B8',
  slate200: '#E2E8F0',
  white: '#FFFFFF',
  amber400: '#FBBF24',
  amber500: '#F59E0B',
  rose400: '#FB7185',
  indigo400: '#818CF8',
  success: '#34D399',
  warning: '#FBBF24',
  danger: '#F87171',
} as const;

export type ColorSchemeName = 'light' | 'dark';

export type SemanticColors = {
  background: string;
  backgroundElevated: string;
  surface: string;
  surfaceMuted: string;
  border: string;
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

export const lightColors: SemanticColors = {
  background: colorPalette.slate200,
  backgroundElevated: colorPalette.white,
  surface: colorPalette.white,
  surfaceMuted: '#F1F5F9',
  border: '#CBD5E1',
  text: colorPalette.slate950,
  textSecondary: colorPalette.slate800,
  textMuted: colorPalette.slate600,
  accent: colorPalette.amber500,
  accentMuted: colorPalette.amber400,
  onAccent: colorPalette.slate950,
  success: colorPalette.success,
  warning: colorPalette.warning,
  danger: colorPalette.danger,
};

/** Dark scheme: default product look closer to Home mockup (night sky). */
export const darkColors: SemanticColors = {
  background: colorPalette.slate950,
  backgroundElevated: colorPalette.slate900,
  surface: colorPalette.slate900,
  surfaceMuted: colorPalette.slate800,
  border: '#334155',
  text: colorPalette.slate200,
  textSecondary: colorPalette.slate400,
  textMuted: colorPalette.slate600,
  accent: colorPalette.amber400,
  accentMuted: colorPalette.amber500,
  onAccent: colorPalette.slate950,
  success: colorPalette.success,
  warning: colorPalette.warning,
  danger: colorPalette.danger,
};

export const colorsByScheme: Record<ColorSchemeName, SemanticColors> = {
  light: lightColors,
  dark: darkColors,
};