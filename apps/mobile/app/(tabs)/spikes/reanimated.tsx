import { useEffect } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { Text, View } from '@/components/Themed';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function ReanimatedSpikeScreen() {
  const ringOpacity = useSharedValue(0.35);
  const ringScale = useSharedValue(1);
  const ctaScale = useSharedValue(1);

  useEffect(() => {
    ringOpacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.35, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
      false,
    );
    ringScale.value = withRepeat(
      withSequence(
        withTiming(1.12, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
      false,
    );
  }, [ringOpacity, ringScale]);

  const ringStyle = useAnimatedStyle(() => ({
    opacity: ringOpacity.value,
    transform: [{ scale: ringScale.value }],
  }));

  const ctaStyle = useAnimatedStyle(() => ({
    transform: [{ scale: ctaScale.value }],
  }));

  const onCtaPress = () => {
    ctaScale.value = withSequence(
      withTiming(0.9, { duration: 90 }),
      withSpring(1, { damping: 12, stiffness: 220 }),
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Spike motion (BATCH-06)</Text>
      <Text style={styles.hint}>
        Anillo en bucle + pulso al pulsar. Prueba 1–2 min en Android (RISK-02-02).
      </Text>

      <View style={styles.stage}>
        <Animated.View style={[styles.ring, ringStyle]} />
        <Text style={styles.ringLabel}>Animación continua</Text>
      </View>

      <AnimatedPressable style={[styles.cta, ctaStyle]} onPress={onCtaPress}>
        <Text style={styles.ctaText}>Pulsar — animación por interacción</Text>
      </AnimatedPressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 16,
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  hint: {
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.75,
    lineHeight: 20,
  },
  stage: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 160,
    marginVertical: 8,
  },
  ring: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#2563eb',
  },
  ringLabel: {
    marginTop: 12,
    fontSize: 14,
    opacity: 0.8,
  },
  cta: {
    backgroundColor: '#15803d',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  ctaText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});