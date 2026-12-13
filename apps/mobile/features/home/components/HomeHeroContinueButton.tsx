import { SymbolView } from 'expo-symbols';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import type { ImageStyle, PressableProps, PressableStateCallbackType } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import { CaminoText } from '@/components/ui/CaminoText';
import { colorPalette } from '@/theme/tokens/colors';
import { useCaminoTheme } from '@/theme';

const CTA_LABEL_COLOR = '#1A1008';
const CTA_GRADIENT_TOP = colorPalette.cinematic.gold;
const CTA_GRADIENT_BOTTOM = '#9E6534';

export type HomeHeroContinueButtonProps = Omit<PressableProps, 'children'> & {
  label?: string;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/** CTA hero Home v1.2 — pastilla bronce, play + chevron (mockup cliente). */
export function HomeHeroContinueButton({
  label = 'Continuar mi camino',
  style,
  accessibilityLabel,
  onPressIn,
  onPressOut,
  ...rest
}: HomeHeroContinueButtonProps) {
  const { theme } = useCaminoTheme();
  const pressed = useSharedValue(0);
  const isWeb = Platform.OS === 'web';

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pressed.value ? 0.98 : 1 }],
    opacity: pressed.value ? 0.92 : 1,
  }));

  return (
    <AnimatedPressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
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
        isWeb ? styles.outerWeb : null,
        {
          borderRadius: theme.radii.full,
          shadowColor: colorPalette.cinematic.goldDeep,
        },
        animatedStyle,
        typeof style === 'function' ? style(state) : style,
      ]}
      {...rest}>
      {!isWeb ? (
        <>
          <View style={[styles.fillTop, { borderRadius: theme.radii.full }]} />
          <View style={[styles.fillBottom, { borderRadius: theme.radii.full }]} />
        </>
      ) : null}
      <View style={styles.row}>
        <View style={styles.playRing}>
          <SymbolView
            name={{ ios: 'play.fill', android: 'play_arrow', web: 'play_arrow' }}
            size={16}
            tintColor={CTA_LABEL_COLOR}
          />
        </View>
        <CaminoText variant="button" style={styles.label} numberOfLines={1}>
          {label}
        </CaminoText>
        <SymbolView
          name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
          size={18}
          tintColor={CTA_LABEL_COLOR}
          style={{ opacity: 0.85 }}
        />
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  outer: {
    overflow: 'hidden',
    alignSelf: 'flex-start',
    minHeight: 48,
    borderWidth: 1,
    borderColor: 'rgba(213, 164, 92, 0.55)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 4,
  },
  outerWeb: {
    backgroundColor: CTA_GRADIENT_TOP,
    // RN Web: gradiente CSS (las capas % no son fiables en web)
    ...(Platform.OS === 'web'
      ? ({
          backgroundImage: `linear-gradient(180deg, ${CTA_GRADIENT_TOP} 0%, ${CTA_GRADIENT_BOTTOM} 100%)`,
        } as ImageStyle)
      : null),
  },
  fillTop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: CTA_GRADIENT_TOP,
    height: '58%',
  },
  fillBottom: {
    ...StyleSheet.absoluteFill,
    top: '42%',
    backgroundColor: CTA_GRADIENT_BOTTOM,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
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
    borderColor: 'rgba(26, 16, 8, 0.35)',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: CTA_LABEL_COLOR,
    flexShrink: 1,
    paddingRight: 4,
  },
});