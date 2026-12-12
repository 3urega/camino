import { Pressable, type PressableProps, type ViewStyle } from 'react-native';

import { useCaminoTheme } from '@/theme';

import { CaminoText } from './CaminoText';

export type CaminoButtonVariant = 'primary' | 'secondary';

export type CaminoButtonProps = Omit<PressableProps, 'children'> & {
  label: string;
  variant?: CaminoButtonVariant;
};

export function CaminoButton({
  label,
  variant = 'primary',
  disabled,
  style,
  accessibilityLabel,
  ...rest
}: CaminoButtonProps) {
  const { theme } = useCaminoTheme();
  const { colors, spacing, radii } = theme;

  const isPrimary = variant === 'primary';

  const baseStyle: ViewStyle = {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: isPrimary ? colors.accent : 'transparent',
    borderWidth: isPrimary ? 0 : 1,
    borderColor: isPrimary ? undefined : colors.border,
    opacity: disabled ? 0.5 : 1,
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      style={({ pressed }) => [
        baseStyle,
        pressed && !disabled ? { opacity: 0.85 } : null,
        typeof style === 'function' ? style({ pressed }) : style,
      ]}
      {...rest}>
      <CaminoText
        variant="subtitle"
        color={isPrimary ? 'onAccent' : 'text'}
        style={{ fontSize: theme.typography.subtitle.fontSize }}>
        {label}
      </CaminoText>
    </Pressable>
  );
}