import { SymbolView } from 'expo-symbols';
import {
  Pressable,
  type PressableProps,
  type PressableStateCallbackType,
  StyleSheet,
  View,
} from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import { CaminoText } from '@/components/ui/CaminoText';
import { useCaminoTheme } from '@/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export type HeroCtaButtonProps = Omit<PressableProps, 'children'> & {
  label: string;
};

/** Pastilla dorada translúcida con play — CTA hero mockup v1.2. */
export function HeroCtaButton({
  label,
  disabled,
  style,
  accessibilityLabel,
  onPressIn,
  onPressOut,
  ...rest
}: HeroCtaButtonProps) {
  const { theme } = useCaminoTheme();
  const { colors, spacing, radii, elevation } = theme;
  const pressed = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pressed.value ? 0.98 : 1 }],
    opacity: pressed.value ? 0.9 : 1,
  }));

  return (
    <AnimatedPressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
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
        styles.root,
        {
          paddingVertical: spacing.md,
          paddingHorizontal: spacing.lg,
          borderRadius: radii.full,
          backgroundColor: `${colors.accent}E8`,
          borderColor: colors.border,
          minHeight: spacing['3xl'],
          opacity: disabled ? 0.5 : 1,
          ...elevation('sm'),
        },
        animatedStyle,
        typeof style === 'function' ? style(state) : style,
      ]}
      {...rest}>
      <View style={styles.row}>
        <SymbolView
          name={{ ios: 'play.fill', android: 'play_arrow', web: 'play_arrow' }}
          size={20}
          tintColor={colors.onAccent}
        />
        <CaminoText variant="button" color="onAccent" style={styles.label}>
          {label}
        </CaminoText>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  root: {
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  label: {
    flexShrink: 1,
  },
});