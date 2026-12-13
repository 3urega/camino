import { colorsByScheme, type ColorSchemeName, type SemanticColors } from './tokens/colors';
import { elevationStyle, type ElevationLevel } from './tokens/elevation';
import {
  DEFAULT_PROGRAM_ID,
  programThemes,
  type ProgramId,
  type ProgramTheme,
} from './tokens/program-themes';
import { radii, type Radii } from './tokens/radii';
import { spacing, type Spacing } from './tokens/spacing';
import { typographyStyles, type TypographyVariant } from './tokens/typography';

export type CaminoTheme = {
  scheme: ColorSchemeName;
  colors: SemanticColors;
  program: ProgramTheme;
  spacing: Spacing;
  radii: Radii;
  typography: Record<TypographyVariant, import('react-native').TextStyle>;
  elevation: (level: ElevationLevel) => ReturnType<typeof elevationStyle>;
};

export function createCaminoTheme(
  scheme: ColorSchemeName,
  programId: ProgramId = DEFAULT_PROGRAM_ID,
  fontsLoaded = false,
): CaminoTheme {
  const colors = colorsByScheme[scheme];
  return {
    scheme,
    colors,
    program: programThemes[programId],
    spacing,
    radii,
    typography: typographyStyles(colors, fontsLoaded),
    elevation: (level) => elevationStyle(level, colors.accent),
  };
}