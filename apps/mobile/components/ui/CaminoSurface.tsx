import { View, type ViewProps } from 'react-native';

import { useCaminoTheme } from '@/theme';
import type { ElevationLevel } from '@/theme/tokens/elevation';

export type CaminoSurfaceProps = ViewProps & {
  elevated?: boolean;
  elevation?: ElevationLevel;
  muted?: boolean;
};

export function CaminoSurface({
  elevated = false,
  elevation = 'sm',
  muted = false,
  style,
  children,
  ...rest
}: CaminoSurfaceProps) {
  const { theme } = useCaminoTheme();
  const { colors, radii, spacing } = theme;

  const backgroundColor = muted
    ? colors.surfaceMuted
    : elevated
      ? colors.backgroundElevated
      : colors.surface;

  return (
    <View
      style={[
        {
          backgroundColor,
          borderRadius: radii.md,
          borderWidth: 1,
          borderColor: colors.border,
          padding: spacing.lg,
        },
        theme.elevation(elevation),
        style,
      ]}
      {...rest}>
      {children}
    </View>
  );
}