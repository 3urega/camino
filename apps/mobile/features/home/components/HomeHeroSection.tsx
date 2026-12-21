import { createElement } from 'react';
import { Image, Platform, StyleSheet, View } from 'react-native';
import type { ImageSourcePropType, ImageStyle } from 'react-native';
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
  /** Jornada activa (ordinal + título API cuando hay); photo plate Muladhara. */
  activeDayCaption?: string | null;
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
  activeDayCaption,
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
  const sceneHeight = layout.heroHeight;
  const photoBackground = Boolean(backgroundSource);
  const photoPlate = layout.photoPlateHero && photoBackground;
  const compactPhotoPlate = photoPlate && layout.kind === 'compact';
  const heroHeadlineRaw = catalog.heroCopy.headline;
  const heroHeadline = compactPhotoPlate ? heroHeadlineRaw.replace(/\n/g, ' ') : heroHeadlineRaw;
  const heroHeadlineVariant =
    compactPhotoPlate || !heroHeadlineRaw.includes('\n') ? 'editorialTitle' : 'display';
  /** Móvil: mockup a sangre; `contain` solo si el marco cabe el plate entero sin recortar altura. */
  const plateFillsFrame =
    photoPlate && (layout.kind === 'compact' || layout.heroPlateCropped);

  const webPlateUri =
    Platform.OS === 'web' && backgroundSource ? resolvePlateImageUri(backgroundSource) : '';

  const plateObjectPosition = compactPhotoPlate
    ? '50% 40%'
    : plateFillsFrame
      ? '50% 30%'
      : 'top center';

  const plateImageStyle: ImageStyle | null =
    backgroundSource && plateFillsFrame
      ? {
          position: 'absolute',
          left: 0,
          width: '100%',
          height: sceneHeight * (compactPhotoPlate ? 1.18 : 1.1),
          top: compactPhotoPlate ? -sceneHeight * 0.1 : -sceneHeight * 0.05,
        }
      : null;

  const copyBlock = (
    <CaminoStack gap="xs" style={{ maxWidth: photoPlate ? '100%' : layout.heroCopyMaxWidth }}>
      <CaminoText variant="label" color="textMuted">
        {catalog.heroCopy.eyebrow}
      </CaminoText>
      <CaminoText
        variant={heroHeadlineVariant}
        color="text"
        accessibilityRole="header"
        numberOfLines={compactPhotoPlate ? 2 : undefined}>
        {heroHeadline}
      </CaminoText>
      <View style={styles.progressRow} accessibilityLabel={`${progressStep} ${progressProgram}`}>
        <CaminoText variant="label" color="accent">
          {progressStep}
        </CaminoText>
        <CaminoText variant="label" color="textMuted">{` · ${progressProgram}`}</CaminoText>
      </View>
      {photoPlate && activeDayCaption ? (
        <CaminoText
          variant="caption"
          color="textSecondary"
          numberOfLines={compactPhotoPlate ? 2 : 3}
          style={{ marginTop: 4 }}
          accessibilityLabel={`Jornada activa: ${activeDayCaption}`}>
          {activeDayCaption}
        </CaminoText>
      ) : null}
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
        fullWidth={photoPlate}
        style={{ marginTop: photoPlate ? (compactPhotoPlate ? 8 : 10) : 14 }}
      />
    </CaminoStack>
  );

  if (photoPlate) {
    return (
      <View
        style={[
          styles.scene,
          {
            width: '100%',
            maxWidth: heroWidth,
            height: sceneHeight,
            alignSelf: 'center',
            backgroundColor: theme.colors.background,
          },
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
                objectFit: plateFillsFrame ? 'cover' : 'contain',
                objectPosition: plateObjectPosition,
              },
            })
          ) : (
            <Image
              source={backgroundSource}
              style={plateImageStyle ?? styles.plateImage}
              resizeMode={plateFillsFrame ? 'cover' : 'contain'}
              accessibilityIgnoresInvertColors
              accessibilityLabel={`Paisaje ${program.label}`}
            />
          )
        ) : null}

        <HeroScrimOverlay width={heroWidth} height={sceneHeight} photoPlate />

        <View style={styles.foreground} pointerEvents="box-none">
          <HomeHeroChrome
            topInset={topInset}
            horizontalPadding={layout.gutter}
            onDevInfoPress={onDevInfoPress}
          />
          <View style={styles.copySpacer} pointerEvents="none" />
          <View
            style={[
              styles.copyInScene,
              {
                paddingHorizontal: layout.gutter,
                paddingBottom: compactPhotoPlate ? 20 : 14,
              },
            ]}>
            {copyBlock}
          </View>
        </View>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.scene,
        { width: heroWidth, height: sceneHeight, backgroundColor: '#08040a' },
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

      <HeroScrimOverlay width={heroWidth} height={sceneHeight} photoPlate={false} />

      <View style={[styles.copyPad, { paddingHorizontal: layout.gutter, paddingBottom: 24 }]}>
        <HomeHeroChrome
          topInset={topInset}
          horizontalPadding={0}
          onDevInfoPress={onDevInfoPress}
        />
        {copyBlock}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scene: {
    alignSelf: 'center',
    maxWidth: '100%',
    overflow: 'hidden',
    position: 'relative',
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
  copySpacer: {
    flex: 1,
    minHeight: 4,
  },
  copyInScene: {
    zIndex: 4,
  },
  copyPad: {
    paddingTop: 4,
    ...StyleSheet.absoluteFill,
    justifyContent: 'flex-start',
    zIndex: 3,
  },
  progressRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginTop: 4,
  },
});