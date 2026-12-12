import { colorsByScheme, type ColorSchemeName, type SemanticColors } from './tokens/colors';
import { elevationStyle, type ElevationLevel } from './tokens/elevation';
import { radii, type Radii } from './tokens/radii';
import { spacing, type Spacing } from './tokens/spacing';
import { typographyStyles, type TypographyVariant } from './tokens/typography';

export type CaminoTheme = {
  scheme: ColorSchemeName;
  colors: SemanticColors;
  spacing: Spacing;
  radii: Radii;
  typography: Record<TypographyVariant, import('react-native').TextStyle>;
  elevation: (level: ElevationLevel) => ReturnType<typeof elevationStyle>;
};

export function createCaminoTheme(scheme: ColorSchemeName): CaminoTheme {
  const colors = colorsByScheme[scheme];
  return {
    scheme,
    colors,
    spacing,
    radii,
    typography: typographyStyles(colors),
    elevation: (level) => elevationStyle(level, colors.text),
  };
}