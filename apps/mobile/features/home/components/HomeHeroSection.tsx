import { createElement } from 'react';
import { Image, Platform, StyleSheet, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoText } from '@/components/ui/CaminoText';
import { CinematicBackground } from '@/components/visual';
import { HeroCtaButton } from '@/features/home/components/HeroCtaButton';
import { HomeHeroChrome } from '@/features/home/components/HomeHeroChrome';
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
  onDevInfoPress?: () => void;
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
  onDevInfoPress,
  onContinuePress,
  onContinuePressIn,
  onContinuePressOut,
}: HomeHeroSectionProps) {
  const catalog = getChakraCatalogEntry(programId);
  const layout = useHomeLayout(catalog.scene.photoPlateAspect);
  const { theme } = useCaminoTheme();
  const program = programThemes[programId];
  const progressStep = `${String(catalog.order).padStart(2, '0')} / 07`;
  const progressProgram = program.label.toUpperCase();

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

  const webPlateUri =
    Platform.OS === 'web' && backgroundSource ? resolvePlateImageUri(backgroundSource) : '';

  const copyBlock = (
    <CaminoStack gap="xs" style={{ maxWidth: layout.heroCopyMaxWidth }}>
      <CaminoText variant="label" color="textMuted">
        Tu viaje interior
      </CaminoText>
      <CaminoText variant="display" color="text" accessibilityRole="header">
        {`Tu camino\ncomienza aquí`}
      </CaminoText>
      <View style={styles.progressRow} accessibilityLabel={`${progressStep} ${progressProgram}`}>
        <CaminoText variant="label" color="accent">
          {progressStep}
        </CaminoText>
        <CaminoText variant="label" color="textMuted">{` · ${progressProgram}`}</CaminoText>
      </View>
      {!photoPlate ? (
        <>
          <CaminoText variant="programName" color="text">
            {program.label}
          </CaminoText>
          <CaminoText variant="body" color="textSecondary" numberOfLines={2}>
            {catalog.essence}
          </CaminoText>
        </>
      ) : null}
      <HeroCtaButton
        onPress={onContinuePress}
        onPressIn={onContinuePressIn}
        onPressOut={onContinuePressOut}
        style={{ marginTop: 14 }}
      />
    </CaminoStack>
  );

  return (
    <View
      style={[
        styles.root,
        frameStyle,
        { backgroundColor: photoPlate ? theme.colors.background : '#08040a' },
      ]}>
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

      <HeroScrimOverlay width={heroWidth} height={heroHeight} photoPlate={photoPlate} />

      <View style={styles.foreground} pointerEvents="box-none">
        {photoPlate ? (
          <>
            <HomeHeroChrome
              topInset={topInset}
              horizontalPadding={layout.gutter}
              onDevInfoPress={onDevInfoPress}
            />
            <View style={[styles.copyPad, { paddingHorizontal: layout.gutter }]}>{copyBlock}</View>
          </>
        ) : (
          <View style={[styles.copyPad, { paddingHorizontal: layout.gutter, paddingBottom: 24 }]}>
            {copyBlock}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignSelf: 'center',
    overflow: 'hidden',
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
  foreground: {
    ...StyleSheet.absoluteFill,
    justifyContent: 'flex-start',
    zIndex: 3,
  },
  copyPad: {
    paddingTop: 4,
  },
  progressRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginTop: 4,
  },
});