import { useState } from 'react';
import { Platform, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import { CaminoText } from '@/components/ui/CaminoText';
import { GrowthDimensionCardBackground } from '@/features/home/components/growthDimension/GrowthDimensionCardBackground';
import { GrowthDimensionLineIcon } from '@/features/home/components/growthDimension/GrowthDimensionLineIcon';
import {
  GROWTH_DIMENSION_SHELL,
  GROWTH_DIMENSION_VARIANTS,
  type GrowthDimensionKey,
} from '@/features/home/presets/growthDimensionMaterials';
type Props = {
  dimensionKey: GrowthDimensionKey;
  title: string;
  subtitle: string;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  disabled?: boolean;
};

const SHELL = GROWTH_DIMENSION_SHELL;

/** Tarjeta de dimensión — superficie ahumada + luz ambiental por variante (mockup Home v1.2). */
export function GrowthDimensionCard({
  dimensionKey,
  title,
  subtitle,
  style,
  onPress,
  disabled,
}: Props) {
  const variant = GROWTH_DIMENSION_VARIANTS[dimensionKey];
  const borderRadius = SHELL.cornerRadius;
  const [size, setSize] = useState({ width: 0, height: 0 });
  const pressed = useSharedValue(0);

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: pressed.value ? 1 : 0,
  }));

  const shellVisual = (
    <>
      {size.width > 0 && size.height > 0 ? (
        <GrowthDimensionCardBackground
          variant={dimensionKey}
          width={size.width}
          height={size.height}
          borderRadius={borderRadius}
        />
      ) : (
        <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.fallback]} />
      )}
      <Animated.View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: SHELL.pressedOverlay, borderRadius },
          overlayStyle,
        ]}
      />
      <View style={styles.content}>
        <GrowthDimensionLineIcon variant={dimensionKey} color={variant.iconColor} size={30} />
        <CaminoText
          variant="editorialTitle"
          style={[styles.title, { color: variant.titleColor, fontWeight: '500' }]}>
          {title}
        </CaminoText>
        <CaminoText variant="body" style={[styles.subtitle, { color: variant.subtitleColor }]}>
          {subtitle}
        </CaminoText>
      </View>
    </>
  );

  const shellStyle = [
    styles.shell,
    {
      borderRadius,
      borderColor: SHELL.border,
      borderWidth: SHELL.borderWidth,
      opacity: disabled ? 0.48 : 1,
      ...(Platform.OS === 'web'
        ? {
            boxShadow: `0 ${SHELL.shadow.offsetY}px ${SHELL.shadow.radius}px rgba(20,12,8,${SHELL.shadow.opacity})`,
          }
        : {
            shadowColor: SHELL.shadow.color,
            shadowOpacity: SHELL.shadow.opacity,
            shadowRadius: SHELL.shadow.radius,
            shadowOffset: { width: 0, height: SHELL.shadow.offsetY },
            elevation: SHELL.shadow.elevation,
          }),
    },
    style,
  ] as StyleProp<ViewStyle>;

  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: !!disabled }}
        disabled={disabled}
        onLayout={(e) => {
          const { width, height } = e.nativeEvent.layout;
          if (width !== size.width || height !== size.height) {
            setSize({ width, height });
          }
        }}
        onPressIn={() => {
          if (!disabled) pressed.value = 1;
        }}
        onPressOut={() => {
          pressed.value = 0;
        }}
        onPress={onPress}
        style={shellStyle}>
        {shellVisual}
      </Pressable>
    );
  }

  return (
    <View
      onLayout={(e) => {
        const { width, height } = e.nativeEvent.layout;
        if (width !== size.width || height !== size.height) {
          setSize({ width, height });
        }
      }}
      style={shellStyle}>
      {shellVisual}
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    minWidth: 0,
    overflow: 'hidden',
    minHeight: 120,
    position: 'relative',
  },
  fallback: {
    backgroundColor: 'rgba(21, 14, 12, 0.56)',
  },
  content: {
    zIndex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 14,
    minHeight: 120,
  },
  title: {
    marginTop: 12,
    textAlign: 'center',
    fontSize: 20,
    lineHeight: 26,
  },
  subtitle: {
    marginTop: 6,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
  },
});