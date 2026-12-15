import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import {
  Pressable,
  type PressableProps,
  type PressableStateCallbackType,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import { HeroCtaButtonSurface } from '@/features/home/components/heroCtaButton/HeroCtaButtonSurface';
import { HERO_CTA_BUTTON_MATERIAL } from '@/features/home/presets/heroCtaButtonMaterial';
import { useCaminoTheme } from '@/theme';

const M = HERO_CTA_BUTTON_MATERIAL;
/** Mismo ancho en extremos para centrar el título sin desplazarlo. */
const SIDE_SLOT_WIDTH = 40;

export type HeroCtaButtonProps = Omit<PressableProps, 'children'> & {
  label?: string;
  /** Pastilla a ancho del contenedor (mockup hero). */
  fullWidth?: boolean;
};

/** CTA hero mockup v1.2 — cápsula bronce satinada, play + chevron. */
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
  const [size, setSize] = useState({ width: 0, height: 0 });

  const animatedShell = useAnimatedStyle(() => ({
    transform: [{ scale: pressed.value ? M.pressed.scale : 1 }],
    opacity: disabled ? M.disabledOpacity : pressed.value ? M.pressed.shellOpacity : 1,
  }));

  const pressedOverlayStyle = useAnimatedStyle(() => ({
    opacity: pressed.value ? 1 : 0,
  }));

  const shellStyle = typeof style !== 'function' ? style : undefined;
  const borderRadius = theme.radii.full;
  const borderColor = `rgba(215, 164, 84, ${M.borderOpacity})`;

  return (
    <Animated.View style={[fullWidth ? styles.shellFull : styles.shellInline, animatedShell, shellStyle]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityState={{ disabled: !!disabled }}
        disabled={disabled}
        android_ripple={{ color: M.ripple }}
        onLayout={(event) => {
          const { width, height } = event.nativeEvent.layout;
          if (width !== size.width || height !== size.height) {
            setSize({ width, height });
          }
        }}
        onPressIn={(e) => {
          if (!disabled) {
            pressed.value = 1;
          }
          onPressIn?.(e);
        }}
        onPressOut={(e) => {
          pressed.value = 0;
          onPressOut?.(e);
        }}
        style={(state: PressableStateCallbackType) => [
          styles.outer,
          {
            borderRadius,
            borderColor,
            shadowColor: M.shadow.color,
            shadowOpacity: M.shadow.opacity,
            shadowRadius: M.shadow.radius,
            shadowOffset: { width: 0, height: M.shadow.offsetY },
            elevation: M.shadow.elevation,
          },
          typeof style === 'function' ? style(state) : null,
        ]}
        {...rest}>
        <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.bgClip, { borderRadius }]}>
          {size.width > 0 && size.height > 0 ? (
            <HeroCtaButtonSurface width={size.width} height={size.height} borderRadius={borderRadius} />
          ) : null}
          <Animated.View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: M.pressed.darkOverlay, borderRadius },
              pressedOverlayStyle,
            ]}
          />
        </View>
        <View style={styles.row}>
          <View style={styles.sideSlot}>
            <View
              style={[
                styles.playRing,
                {
                  borderColor: M.playRing.border,
                  backgroundColor: M.playRing.background,
                  borderWidth: M.playRing.borderWidth,
                },
              ]}>
              <SymbolView
                name={{ ios: 'play.fill', android: 'play_arrow', web: 'play_arrow' }}
                size={16}
                tintColor={M.label}
              />
            </View>
          </View>
          <View style={[styles.centerSlot, fullWidth ? styles.centerSlotFull : null]}>
            <Text
              numberOfLines={1}
              style={[theme.typography.button, styles.label, { color: M.label }]}>
              {label}
            </Text>
          </View>
          <View style={styles.sideSlot}>
            <SymbolView
              name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
              size={18}
              tintColor={M.label}
              style={styles.chevron}
            />
          </View>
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
    borderWidth: 1,
  },
  bgClip: {
    overflow: 'hidden',
  },
  row: {
    position: 'relative',
    zIndex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  sideSlot: {
    width: SIDE_SLOT_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerSlot: {
    flexGrow: 1,
    flexShrink: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  centerSlotFull: {
    flex: 1,
  },
  playRing: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    textAlign: 'center',
  },
  chevron: {
    opacity: 0.9,
  },
});