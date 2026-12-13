import type { TextStyle } from 'react-native';

/** Inter + Cormorant Garamond when loaded; System fallback until fonts ready. */
export const fontFamily = {
  serifSemibold: 'CormorantGaramond_600SemiBold',
  serifMedium: 'CormorantGaramond_500Medium',
  sans: 'Inter_400Regular',
  sansMedium: 'Inter_500Medium',
  sansSemiBold: 'Inter_600SemiBold',
  mono: 'SpaceMono',
} as const;

export const fontFamilyFallback = {
  serif: 'serif',
  sans: 'System',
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

/** Serif below this size should use Inter (legibility on Android). */
export const SERIF_MIN_FONT_SIZE = fontSize.lg;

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

export type TypographyVariant =
  | 'display'
  | 'programName'
  | 'editorialTitle'
  | 'affirmation'
  | 'title'
  | 'subtitle'
  | 'body'
  | 'caption'
  | 'label'
  | 'button';

type TypographyColors = { text: string; textSecondary: string; textMuted: string };

export function typographyStyles(
  colors: TypographyColors,
  fontsLoaded = false,
): Record<TypographyVariant, TextStyle> {
  const serifSemi = fontsLoaded ? fontFamily.serifSemibold : fontFamilyFallback.serif;
  const serifMed = fontsLoaded ? fontFamily.serifMedium : fontFamilyFallback.serif;
  const sans = fontsLoaded ? fontFamily.sans : fontFamilyFallback.sans;
  const sansMedium = fontsLoaded ? fontFamily.sansMedium : fontFamilyFallback.sans;
  const sansSemi = fontsLoaded ? fontFamily.sansSemiBold : fontFamilyFallback.sans;

  return {
    display: {
      fontFamily: serifSemi,
      fontSize: fontSize['3xl'],
      fontWeight: fontWeight.semibold,
      lineHeight: fontSize['3xl'] * lineHeight.tight,
      color: colors.text,
    },
    programName: {
      fontFamily: serifMed,
      fontSize: fontSize.base,
      fontWeight: fontWeight.medium,
      lineHeight: fontSize.base * lineHeight.normal,
      color: colors.text,
    },
    editorialTitle: {
      fontFamily: serifMed,
      fontSize: fontSize.xl,
      fontWeight: fontWeight.medium,
      lineHeight: fontSize.xl * lineHeight.tight,
      color: colors.text,
    },
    affirmation: {
      fontFamily: serifMed,
      fontSize: fontSize.lg,
      fontWeight: fontWeight.medium,
      lineHeight: fontSize.lg * lineHeight.relaxed,
      color: colors.textSecondary,
    },
    /** @deprecated Use editorialTitle or programName; kept for compatibility */
    title: {
      fontFamily: serifMed,
      fontSize: fontSize.xl,
      fontWeight: fontWeight.medium,
      lineHeight: fontSize.xl * lineHeight.tight,
      color: colors.text,
    },
    subtitle: {
      fontFamily: sansMedium,
      fontSize: fontSize.lg,
      fontWeight: fontWeight.medium,
      lineHeight: fontSize.lg * lineHeight.normal,
      color: colors.textSecondary,
    },
    body: {
      fontFamily: sans,
      fontSize: fontSize.base,
      fontWeight: fontWeight.regular,
      lineHeight: fontSize.base * lineHeight.relaxed,
      color: colors.text,
    },
    caption: {
      fontFamily: sans,
      fontSize: fontSize.sm,
      fontWeight: fontWeight.regular,
      lineHeight: fontSize.sm * lineHeight.normal,
      color: colors.textMuted,
    },
    label: {
      fontFamily: sansMedium,
      fontSize: fontSize.xs,
      fontWeight: fontWeight.medium,
      lineHeight: fontSize.xs * lineHeight.normal,
      color: colors.textMuted,
      textTransform: 'uppercase',
      letterSpacing: 0.6,
    },
    button: {
      fontFamily: sansSemi,
      fontSize: fontSize.base,
      fontWeight: fontWeight.semibold,
      lineHeight: fontSize.base * lineHeight.normal,
      color: colors.text,
    },
  };
}