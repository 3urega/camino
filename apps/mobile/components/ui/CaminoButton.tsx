import {
  ActivityIndicator,
  Pressable,
  type PressableProps,
  type PressableStateCallbackType,
  type ViewStyle,
} from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import { useCaminoTheme } from '@/theme';

import { CaminoText } from './CaminoText';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type CaminoButtonVariant = 'primary' | 'secondary' | 'selected';

export type CaminoButtonProps = Omit<PressableProps, 'children'> & {
  label: string;
  variant?: CaminoButtonVariant;
  loading?: boolean;
};

export function CaminoButton({
  label,
  variant = 'primary',
  disabled,
  loading,
  style,
  accessibilityLabel,
  onPressIn,
  onPressOut,
  ...rest
}: CaminoButtonProps) {
  const { theme } = useCaminoTheme();
  const { colors, spacing, radii, elevation } = theme;
  const pressed = useSharedValue(0);

  const isPrimary = variant === 'primary';
  const isSelected = variant === 'selected';

  const baseStyle: ViewStyle = {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: spacing['3xl'],
    backgroundColor: isPrimary
      ? colors.accent
      : isSelected
        ? colors.accentMuted
        : 'transparent',
    borderWidth: 1,
    borderColor: isPrimary
      ? colors.border
      : isSelected
        ? colors.border
        : colors.borderHairline,
    ...elevation(isPrimary ? 'sm' : 'none'),
    opacity: disabled ? 0.5 : 1,
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pressed.value ? 0.98 : 1 }],
    opacity: pressed.value ? 0.88 : 1,
  }));

  const busy = loading || false;

  return (
    <AnimatedPressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: !!disabled, busy }}
      disabled={disabled || busy}
      android_ripple={{ color: colors.borderHairline }}
      onPressIn={(e) => {
        pressed.value = 1;
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        pressed.value = 0;
        onPressOut?.(e);
      }}
      style={(state: PressableStateCallbackType) => [
        baseStyle,
        animatedStyle,
        typeof style === 'function' ? style(state) : style,
      ]}
      {...rest}>
      {busy ? (
        <ActivityIndicator color={isPrimary ? colors.onAccent : colors.text} />
      ) : (
        <CaminoText variant="button" color={isPrimary ? 'onAccent' : 'text'}>
          {label}
        </CaminoText>
      )}
    </AnimatedPressable>
  );
}