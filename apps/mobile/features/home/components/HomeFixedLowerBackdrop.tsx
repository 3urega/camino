import { Canvas, LinearGradient, Rect, vec } from '@shopify/react-native-skia';
import { Image, Platform, StyleSheet, View, useWindowDimensions } from 'react-native';

import { resolveChakraLowerBackgroundSource } from '@/features/home/assets/resolveChakraBackgroundSource';
import { useCanvasKitReady } from '@/lib/skia/canvasKitReady';
import { ChakraEnergyVisual, isChakraEnergyId } from '@/visuals/chakra-energy';
import type { ProgramId } from '@/theme/tokens/program-themes';

/** Altura de la banda inferior fija (estudio visual / montañas + chakra). */
const LOWER_BAND_HEIGHT_RATIO = 0.46;

/** Muladhara: plate alto recortado; Svadhisthana: franja inferior ya compuesta. */
const LOWER_PHOTO_HEIGHT_FACTOR: Partial<Record<ProgramId, number>> = {
  muladhara: 2.2,
  svadhisthana: 1,
};

type Props = {
  programId: ProgramId;
};

function BandTopFade({ width, height }: { width: number; height: number }) {
  const fadeH = height * 0.42;

  if (Platform.OS === 'web') {
    return (
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: fadeH,
          backgroundImage: 'linear-gradient(180deg, rgba(16, 13, 13, 0.95) 0%, rgba(16, 13, 13, 0) 100%)',
        }}
      />
    );
  }

  const canvasKitReady = useCanvasKitReady();
  if (!canvasKitReady) {
    return null;
  }

  return (
    <Canvas
      pointerEvents="none"
      style={{ position: 'absolute', top: 0, left: 0, width, height: fadeH }}>
      <Rect x={0} y={0} width={width} height={fadeH}>
        <LinearGradient
          start={vec(0, 0)}
          end={vec(0, fadeH)}
          colors={['rgba(16, 13, 13, 0.95)', 'rgba(16, 13, 13, 0)']}
        />
      </Rect>
    </Canvas>
  );
}

/**
 * Banda inferior de Home: recorte del fondo del programa + chakra definitivo (lab).
 * Permanece fija mientras el ScrollView se mueve.
 */
export function HomeFixedLowerBackdrop({ programId }: Props) {
  const { width, height } = useWindowDimensions();
  const bandHeight = Math.round(height * LOWER_BAND_HEIGHT_RATIO);
  const photo = resolveChakraLowerBackgroundSource(programId);
  const photoHeightFactor = LOWER_PHOTO_HEIGHT_FACTOR[programId] ?? 2.2;
  const showEnergy = Platform.OS !== 'web' && isChakraEnergyId(programId);

  return (
    <View
      pointerEvents="none"
      style={[styles.band, { width, height: bandHeight, bottom: 0 }]}>
      {photo ? (
        <View style={[styles.photoClip, { width, height: bandHeight }]}>
          <Image
            source={photo}
            style={{
              width,
              height: bandHeight * photoHeightFactor,
              position: 'absolute',
              bottom: 0,
            }}
            resizeMode="cover"
            accessibilityIgnoresInvertColors
          />
        </View>
      ) : null}
      {showEnergy ? (
        <View style={StyleSheet.absoluteFill}>
          <ChakraEnergyVisual
            programId={programId}
            intensity="definitive"
            width={width}
            height={bandHeight}
            includeBackground={!photo}
          />
        </View>
      ) : null}
      <View style={[StyleSheet.absoluteFill, styles.dim]} />
      <BandTopFade width={width} height={bandHeight} />
    </View>
  );
}

const styles = StyleSheet.create({
  band: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 0,
    overflow: 'hidden',
    backgroundColor: '#100D0D',
  },
  photoClip: {
    overflow: 'hidden',
  },
  dim: {
    backgroundColor: 'rgba(12, 10, 10, 0.28)',
  },
});