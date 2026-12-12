import { View, type ViewProps } from 'react-native';

import { useCaminoTheme } from '@/theme';
import type { Spacing } from '@/theme/tokens/spacing';

type GapKey = keyof Spacing;

export type CaminoStackProps = ViewProps & {
  gap?: GapKey;
  horizontal?: boolean;
};

export function CaminoStack({
  gap = 'md',
  horizontal = false,
  style,
  children,
  ...rest
}: CaminoStackProps) {
  const { theme } = useCaminoTheme();
  const gapValue = theme.spacing[gap];

  return (
    <View
      style={[
        {
          flexDirection: horizontal ? 'row' : 'column',
          gap: gapValue,
          alignItems: horizontal ? 'center' : 'stretch',
        },
        style,
      ]}
      {...rest}>
      {children}
    </View>
  );
}