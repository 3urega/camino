import type { ReactNode } from 'react';
import { Image, StyleSheet, View, useWindowDimensions } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';

import { CaminoButton } from '@/components/ui/CaminoButton';
import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoText } from '@/components/ui/CaminoText';
import { CaminoScrim, CinematicBackground } from '@/components/visual';
import { programThemes, type ProgramId } from '@/theme/tokens/program-themes';

export type HomeHeroSectionProps = {
  programId: ProgramId;
  heroSource: ImageSourcePropType | null;
  glowBoost?: SharedValue<number>;
  onContinuePress: () => void;
  onContinuePressIn?: () => void;
  onContinuePressOut?: () => void;
  /** Reserved for future Skia energy scene (Muladhara plasma, etc.). */
  energySceneSlot?: ReactNode;
};

export function HomeHeroSection({
  programId,
  heroSource,
  glowBoost,
  onContinuePress,
  onContinuePressIn,
  onContinuePressOut,
  energySceneSlot,
}: HomeHeroSectionProps) {
  const { height, width } = useWindowDimensions();
  const minHeight = height * 0.4;
  const program = programThemes[programId];

  return (
    <View style={[styles.wrap, { minHeight }]}>
      <CinematicBackground programId={programId} glowBoost={glowBoost} />
      {energySceneSlot}
      {heroSource ? (
        <Image
          source={heroSource}
          style={[
            styles.artwork,
            {
              width: width * 0.72,
              height: minHeight * 0.55,
            },
          ]}
          resizeMode="contain"
          accessibilityIgnoresInvertColors
          accessibilityLabel={`Ilustración ${program.label}`}
        />
      ) : null}
      <CaminoScrim variant="bottom" />
      <CaminoStack gap="md" style={styles.foreground}>
        <CaminoText variant="programName">{program.label}</CaminoText>
        <CaminoButton
          label="Continuar mi camino →"
          variant="primary"
          onPress={onContinuePress}
          onPressIn={onContinuePressIn}
          onPressOut={onContinuePressOut}
        />
      </CaminoStack>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: 16,
    overflow: 'hidden',
    marginHorizontal: -4,
  },
  artwork: {
    position: 'absolute',
    alignSelf: 'center',
    top: '12%',
    opacity: 0.95,
  },
  foreground: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
    paddingBottom: 24,
  },
});