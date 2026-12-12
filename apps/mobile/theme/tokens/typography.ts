import type { TextStyle } from 'react-native';

export const fontFamily = {
  sans: 'System',
  mono: 'SpaceMono',
} as const;

export const fontSize = {
  xs: 11,
  sm: 13,
  base: 16,
  lg: 18,
  xl: 22,
  '2xl': 28,
  '3xl': 34,
} as const;

export const lineHeight = {
  tight: 1.2,
  normal: 1.45,
  relaxed: 1.6,
} as const;

export const fontWeight = {
  regular: '400' as TextStyle['fontWeight'],
  medium: '500' as TextStyle['fontWeight'],
  semibold: '600' as TextStyle['fontWeight'],
  bold: '700' as TextStyle['fontWeight'],
};

export type TypographyVariant = 'display' | 'title' | 'subtitle' | 'body' | 'caption' | 'label';

export function typographyStyles(
  colors: { text: string; textSecondary: string; textMuted: string },
): Record<TypographyVariant, TextStyle> {
  return {
    display: {
      fontSize: fontSize['3xl'],
      fontWeight: fontWeight.bold,
      lineHeight: fontSize['3xl'] * lineHeight.tight,
      color: colors.text,
    },
    title: {
      fontSize: fontSize.xl,
      fontWeight: fontWeight.semibold,
      lineHeight: fontSize.xl * lineHeight.tight,
      color: colors.text,
    },
    subtitle: {
      fontSize: fontSize.lg,
      fontWeight: fontWeight.medium,
      lineHeight: fontSize.lg * lineHeight.normal,
      color: colors.textSecondary,
    },
    body: {
      fontSize: fontSize.base,
      fontWeight: fontWeight.regular,
      lineHeight: fontSize.base * lineHeight.relaxed,
      color: colors.text,
    },
    caption: {
      fontSize: fontSize.sm,
      fontWeight: fontWeight.regular,
      lineHeight: fontSize.sm * lineHeight.normal,
      color: colors.textMuted,
    },
    label: {
      fontSize: fontSize.xs,
      fontWeight: fontWeight.semibold,
      lineHeight: fontSize.xs * lineHeight.normal,
      color: colors.textMuted,
      textTransform: 'uppercase',
      letterSpacing: 0.6,
    },
  };
}