import { SymbolView } from 'expo-symbols';
import { Pressable, type PressableProps, type PressableStateCallbackType, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import { Text } from 'react-native';

import { colorPalette } from '@/theme/tokens/colors';
import { useCaminoTheme } from '@/theme';

const CTA_GRADIENT_TOP = colorPalette.cinematic.gold;
const CTA_GRADIENT_BOTTOM = '#9E6534';
/** Crema mockup — no usar `onAccent` (fondo oscuro del DS). */
const CTA_LABEL = colorPalette.cinematic.text;

export type HeroCtaButtonProps = Omit<PressableProps, 'children'> & {
  label?: string;
  /** Pastilla a ancho del contenedor (mockup hero). */
  fullWidth?: boolean;
};

/** CTA hero mockup v1.2 — pastilla bronce, play + chevron. */
export function HeroCtaButton({
  label = 'Continuar mi camino',
  fullWidth = false,
  disabled,
  style,
  accessibilityLabel,
  onPressIn,
  onPressOut,
  ...rest
}: HeroCtaButtonProps) {
  const { theme } = useCaminoTheme();
  const pressed = useSharedValue(0);

  const animatedShell = useAnimatedStyle(() => ({
    transform: [{ scale: pressed.value ? 0.98 : 1 }],
    opacity: pressed.value ? 0.92 : 1,
  }));

  const shellStyle = typeof style !== 'function' ? style : undefined;

  return (
    <Animated.View
      style={[
        fullWidth ? styles.shellFull : styles.shellInline,
        animatedShell,
        shellStyle,
      ]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityState={{ disabled: !!disabled }}
        disabled={disabled}
        android_ripple={{ color: 'rgba(26, 16, 8, 0.12)' }}
        onPressIn={(e) => {
          pressed.value = 1;
          onPressIn?.(e);
        }}
        onPressOut={(e) => {
          pressed.value = 0;
          onPressOut?.(e);
        }}
        style={(state: PressableStateCallbackType) => [
          styles.outer,
          {
            borderRadius: theme.radii.full,
            shadowColor: colorPalette.cinematic.goldDeep,
            opacity: disabled ? 0.5 : 1,
          },
          typeof style === 'function' ? style(state) : null,
        ]}
        {...rest}>
        <View
          pointerEvents="none"
          style={[StyleSheet.absoluteFill, styles.bgClip, { borderRadius: theme.radii.full }]}>
          <View style={styles.fillTop} />
          <View style={styles.fillBottom} />
        </View>
        <View style={styles.row}>
          <View style={styles.playRing}>
            <SymbolView
              name={{ ios: 'play.fill', android: 'play_arrow', web: 'play_arrow' }}
              size={16}
              tintColor={CTA_LABEL}
            />
          </View>
          <Text
            numberOfLines={1}
            style={[
              theme.typography.button,
              styles.label,
              { color: CTA_LABEL },
              fullWidth ? styles.labelFlex : null,
            ]}>
            {label}
          </Text>
          <SymbolView
            name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
            size={18}
            tintColor={CTA_LABEL}
            style={{ opacity: 0.9, marginLeft: fullWidth ? 'auto' : 0 }}
          />
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  shellInline: {
    alignSelf: 'flex-start',
  },
  shellFull: {
    alignSelf: 'stretch',
    width: '100%',
  },
  outer: {
    position: 'relative',
    overflow: 'hidden',
    minHeight: 52,
    backgroundColor: CTA_GRADIENT_TOP,
    borderWidth: 1,
    borderColor: 'rgba(213, 164, 92, 0.55)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 4,
  },
  bgClip: {
    overflow: 'hidden',
  },
  fillTop: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: '58%',
    backgroundColor: CTA_GRADIENT_TOP,
  },
  fillBottom: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '58%',
    backgroundColor: CTA_GRADIENT_BOTTOM,
  },
  row: {
    position: 'relative',
    zIndex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 10,
    paddingVertical: 10,
    paddingLeft: 10,
    paddingRight: 14,
  },
  playRing: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(240, 216, 181, 0.45)',
    backgroundColor: 'rgba(0, 0, 0, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    flexShrink: 1,
    paddingRight: 2,
  },
  labelFlex: {
    flex: 1,
  },
});