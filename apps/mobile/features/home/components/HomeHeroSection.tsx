import { createElement } from 'react';
import { Image, Platform, StyleSheet, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import { SymbolView } from 'expo-symbols';

import { HomeHeroContinueButton } from '@/features/home/components/HomeHeroContinueButton';
import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoText } from '@/components/ui/CaminoText';
import { CinematicBackground } from '@/components/visual';
import { HeroScrimOverlay } from '@/features/home/components/HeroScrimOverlay';
import { resolvePlateImageUri } from '@/features/home/assets/resolvePlateImageUri';
import { getChakraCatalogEntry } from '@/features/home/catalog/chakraCatalog';
import { useHomeLayout } from '@/features/home/hooks/useHomeLayout';
import { programThemes, type ProgramId } from '@/theme/tokens/program-themes';
import { useCaminoTheme } from '@/theme';

export type HomeHeroSectionProps = {
  programId: ProgramId;
  heroSource: ImageSourcePropType | null;
  backgroundSource?: ImageSourcePropType | null;
  glowBoost?: SharedValue<number>;
  topInset?: number;
  onContinuePress: () => void;
  onContinuePressIn?: () => void;
  onContinuePressOut?: () => void;
};

export function HomeHeroSection({
  programId,
  heroSource,
  backgroundSource,
  glowBoost,
  topInset = 0,
  onContinuePress,
  onContinuePressIn,
  onContinuePressOut,
}: HomeHeroSectionProps) {
  const catalog = getChakraCatalogEntry(programId);
  const layout = useHomeLayout(catalog.scene.photoPlateAspect);
  const { theme } = useCaminoTheme();
  const program = programThemes[programId];
  const progressLabel = `${String(catalog.order).padStart(2, '0')} / 07 · ${program.label.toUpperCase()}`;

  const plateAspect = catalog.scene.photoPlateAspect;
  const heroWidth = layout.heroFrameWidth;
  const heroHeight = layout.heroHeight;
  const photoBackground = Boolean(backgroundSource);
  const photoPlate = layout.photoPlateHero && photoBackground;

  const frameStyle = photoPlate
    ? {
        width: '100%' as const,
        maxWidth: heroWidth,
        height: heroHeight,
      }
    : { width: heroWidth, height: heroHeight };

  const scrimHeight = heroHeight;
  const webPlateUri =
    Platform.OS === 'web' && backgroundSource ? resolvePlateImageUri(backgroundSource) : '';

  return (
    <View style={[styles.root, frameStyle]}>
      {backgroundSource ? (
        webPlateUri ? (
          createElement('img', {
            src: webPlateUri,
            alt: `Paisaje ${program.label}`,
            style: {
              position: 'absolute',
              left: 0,
              top: 0,
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'top center',
            },
          })
        ) : (
          <Image
            source={backgroundSource}
            style={styles.plateImage}
            resizeMode="contain"
            accessibilityIgnoresInvertColors
            accessibilityLabel={`Paisaje ${program.label}`}
          />
        )
      ) : (
        <CinematicBackground programId={programId} glowBoost={glowBoost} />
      )}

      {!photoBackground && heroSource ? (
        <Image
          source={heroSource}
          style={styles.fallbackYantra}
          resizeMode="contain"
          accessibilityIgnoresInvertColors
          accessibilityLabel={`Yantra ${program.label}`}
        />
      ) : null}

      <HeroScrimOverlay width={heroWidth} height={scrimHeight} photoPlate={photoPlate} />

      {photoPlate ? (
        <View style={[styles.brandRow, { top: topInset + 10, left: layout.gutter }]}>
          <SymbolView
            name={{ ios: 'sparkle', android: 'auto_awesome', web: 'auto_awesome' }}
            size={20}
            tintColor={theme.colors.accent}
          />
          <CaminoText variant="programName" color="text">
            Camino de Conciencia
          </CaminoText>
        </View>
      ) : null}

      <View
        style={[
          styles.copyColumn,
          photoPlate
            ? {
                top: topInset + 56,
                bottom: undefined,
                width: heroWidth * 0.88,
                paddingHorizontal: layout.gutter,
              }
            : {
                bottom: 0,
                width: layout.isWideHero ? heroWidth * 0.5 : heroWidth,
                paddingHorizontal: layout.gutter,
              },
        ]}>
        <CaminoStack gap="xs" style={styles.copyStack}>
          <CaminoText variant="label" color="textSecondary">
            TU VIAJE INTERIOR
          </CaminoText>
          <CaminoText variant="display" color="text" accessibilityRole="header">
            {`Tu camino\ncomienza aquí`}
          </CaminoText>
          <CaminoText variant="caption" color="accent" style={styles.progressLine}>
            {progressLabel}
          </CaminoText>
          {!photoPlate ? (
            <>
              <CaminoText variant="programName" style={{ color: program.accent }}>
                {program.label}
              </CaminoText>
              <CaminoText variant="body" color="textSecondary" numberOfLines={2}>
                {catalog.essence}
              </CaminoText>
            </>
          ) : null}
          <View style={styles.ctaWrap}>
            <HomeHeroContinueButton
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
    maxWidth: '100%',
  },
  plateImage: {
    ...StyleSheet.absoluteFill,
  },
  fallbackYantra: {
    position: 'absolute',
    alignSelf: 'center',
    top: '14%',
    width: '68%',
    height: '52%',
  },
  brandRow: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    zIndex: 2,
  },
  copyColumn: {
    position: 'absolute',
    left: 0,
    paddingBottom: 24,
    justifyContent: 'flex-start',
    zIndex: 2,
  },
  copyStack: {
    maxWidth: 320,
  },
  progressLine: {
    letterSpacing: 0.6,
    marginTop: 4,
  },
  ctaWrap: {
    marginTop: 16,
    alignSelf: 'flex-start',
    maxWidth: '100%',
  },
});