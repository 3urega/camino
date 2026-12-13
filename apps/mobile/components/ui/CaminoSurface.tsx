import { View, type ViewProps } from 'react-native';

import { useCaminoTheme } from '@/theme';
import type { ElevationLevel } from '@/theme/tokens/elevation';

export type CaminoSurfaceProps = ViewProps & {
  elevated?: boolean;
  elevation?: ElevationLevel;
  muted?: boolean;
  glass?: boolean;
  /** Subtle gold hairline (glass defaults to false). */
  bordered?: boolean;
};

export function CaminoSurface({
  elevated = false,
  elevation = 'sm',
  muted = false,
  glass = false,
  bordered,
  style,
  children,
  ...rest
}: CaminoSurfaceProps) {
  const { theme } = useCaminoTheme();
  const { colors, radii, spacing } = theme;

  const showBorder = bordered ?? !glass;

  const backgroundColor = glass
    ? colors.surfaceGlass
    : muted
      ? colors.surfaceMuted
      : elevated
        ? colors.backgroundElevated
        : colors.surface;

  const borderColor = glass && !showBorder ? 'transparent' : colors.borderHairline;

  return (
    <View
      style={[
        {
          backgroundColor,
          borderRadius: radii.md,
          borderWidth: showBorder ? 1 : 0,
          borderColor,
          padding: spacing.lg,
          overflow: 'hidden',
        },
        !glass && theme.elevation(elevation),
        style,
      ]}
      {...rest}>
      {children}
    </View>
  );
}