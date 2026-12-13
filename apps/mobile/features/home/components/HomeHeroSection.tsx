import { Image, Platform, StyleSheet, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';

import { CaminoButton } from '@/components/ui/CaminoButton';
import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoText } from '@/components/ui/CaminoText';
import { CinematicBackground } from '@/components/visual';
import { HeroScrimOverlay } from '@/features/home/components/HeroScrimOverlay';
import { getChakraCatalogEntry } from '@/features/home/catalog/chakraCatalog';
import { useHomeLayout, programHasEnergyFx } from '@/features/home/hooks/useHomeLayout';
import { programThemes, type ProgramId } from '@/theme/tokens/program-themes';
import { ChakraEnergyVisual } from '@/visuals/chakra-energy';

export type HomeHeroSectionProps = {
  programId: ProgramId;
  heroSource: ImageSourcePropType | null;
  backgroundSource?: ImageSourcePropType | null;
  glowBoost?: SharedValue<number>;
  onContinuePress: () => void;
  onContinuePressIn?: () => void;
  onContinuePressOut?: () => void;
};

export function HomeHeroSection({
  programId,
  heroSource,
  backgroundSource,
  glowBoost,
  onContinuePress,
  onContinuePressIn,
  onContinuePressOut,
}: HomeHeroSectionProps) {
  const layout = useHomeLayout();
  const program = programThemes[programId];
  const catalog = getChakraCatalogEntry(programId);
  const progressLabel = `${String(catalog.order).padStart(2, '0')} / 07 · ${program.label.toUpperCase()}`;

  const heroWidth = layout.width;
  const heroHeight = layout.heroHeight;
  const useSkiaYantra =
    Platform.OS !== 'web' && programHasEnergyFx(programId) && heroSource != null;

  const yantraSlotWidth = layout.isWideHero ? heroWidth * 0.46 : heroWidth;
  const yantraSlotHeight = layout.isWideHero ? heroHeight : heroHeight * 0.58;

  return (
    <View style={[styles.root, { height: heroHeight, width: heroWidth }]}>
      {backgroundSource ? (
        <Image
          source={backgroundSource}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
          accessibilityIgnoresInvertColors
          accessibilityLabel={`Paisaje ${program.label}`}
        />
      ) : (
        <CinematicBackground programId={programId} glowBoost={glowBoost} />
      )}

      <View
        style={[
          styles.yantraLayer,
          layout.isWideHero
            ? { right: 0, width: yantraSlotWidth, height: heroHeight }
            : { left: 0, right: 0, top: 0, height: yantraSlotHeight },
        ]}
        pointerEvents="none">
        {useSkiaYantra ? (
          <ChakraEnergyVisual
            programId={programId}
            intensity="definitive"
            width={yantraSlotWidth}
            height={yantraSlotHeight}
            includeBackground={!backgroundSource}
          />
        ) : heroSource ? (
          <View style={styles.staticYantraWrap}>
            <View
              style={[
                styles.yantraGlow,
                { shadowColor: program.accent, backgroundColor: program.glow },
              ]}
            />
            <Image
              source={heroSource}
              style={styles.staticYantra}
              resizeMode="contain"
              accessibilityIgnoresInvertColors
              accessibilityLabel={`Yantra ${program.label}`}
            />
          </View>
        ) : null}
      </View>

      <HeroScrimOverlay width={heroWidth} height={heroHeight} />

      <View
        style={[
          styles.copyColumn,
          layout.isWideHero
            ? { width: heroWidth * 0.5, paddingLeft: layout.gutter, paddingRight: 16 }
            : { width: heroWidth, paddingHorizontal: layout.gutter },
        ]}>
        <CaminoStack gap="sm" style={styles.copyStack}>
          <CaminoText variant="label">Tu viaje interior</CaminoText>
          <CaminoText variant="display" style={styles.displayLine}>
            Tu camino comienza aquí
          </CaminoText>
          <CaminoText variant="caption" color="textSecondary">
            {progressLabel}
          </CaminoText>
          <CaminoText variant="programName" style={{ color: program.accent }}>
            {program.label}
          </CaminoText>
          <CaminoText variant="body" color="textSecondary" numberOfLines={2}>
            {catalog.essence}
          </CaminoText>
          <View style={styles.ctaWrap}>
            <CaminoButton
              label="Continuar mi camino →"
              variant="primary"
              onPress={onContinuePress}
              onPressIn={onContinuePressIn}
              onPressOut={onContinuePressOut}
            />
          </View>
        </CaminoStack>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignSelf: 'center',
    overflow: 'hidden',
    backgroundColor: '#08040a',
  },
  yantraLayer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  staticYantraWrap: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  yantraGlow: {
    position: 'absolute',
    width: '58%',
    aspectRatio: 1,
    borderRadius: 999,
    opacity: 0.35,
    shadowOpacity: 0.9,
    shadowRadius: 48,
    shadowOffset: { width: 0, height: 0 },
  },
  staticYantra: {
    width: '72%',
    height: '78%',
  },
  copyColumn: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    paddingBottom: 28,
    paddingTop: 24,
    justifyContent: 'flex-end',
  },
  copyStack: {
    maxWidth: 400,
  },
  displayLine: {
    fontSize: 32,
    lineHeight: 38,
  },
  ctaWrap: {
    marginTop: 8,
    alignSelf: 'flex-start',
    shadowColor: '#000',
    shadowOpacity: 0.45,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
});