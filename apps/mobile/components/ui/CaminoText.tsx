import { Text, type TextProps, type TextStyle } from 'react-native';

import { useCaminoTheme } from '@/theme';
import type { TypographyVariant } from '@/theme/tokens/typography';

export type CaminoTextProps = TextProps & {
  variant?: TypographyVariant;
  color?: 'text' | 'textSecondary' | 'textMuted' | 'accent' | 'onAccent';
};

export function CaminoText({
  variant = 'body',
  color = 'text',
  style,
  ...rest
}: CaminoTextProps) {
  const { theme } = useCaminoTheme();
  const base = theme.typography[variant];
  const colorValue = theme.colors[color === 'onAccent' ? 'onAccent' : color];

  return <Text style={[base, { color: colorValue }, style]} {...rest} />;
}