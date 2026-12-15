import {
  Blur,
  Canvas,
  ColorMatrix,
  Group,
  Image as SkiaImage,
  useImage,
  type DataSourceParam,
} from '@shopify/react-native-skia';
import { Image, Platform, StyleSheet, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';

import { resolvePlateImageUri } from '@/features/home/assets/resolvePlateImageUri';
import { JOURNEY_ACTIVE_CHAKRA_PRESET } from '@/features/home/presets/journeyActiveChakraPreset';
import { useCanvasKitReady } from '@/lib/skia/canvasKitReady';

const ACTIVE_ART = JOURNEY_ACTIVE_CHAKRA_PRESET.active.heroArt;

function skiaImageSource(source: ImageSourcePropType): DataSourceParam | null {
  if (typeof source === 'number') {
    return source;
  }
  const uri = resolvePlateImageUri(source);
  return uri.length > 0 ? uri : null;
}

type Props = {
  source: ImageSourcePropType;
  size: number;
  /** Solo el chakra seleccionado en el carrusel lleva emisión de contorno. */
  active: boolean;
  accent: string;
  glow: string;
};

function PlainHero({
  source,
  size,
}: {
  source: ImageSourcePropType;
  size: number;
}) {
  if (Platform.OS === 'web') {
    return (
      <img
        src={resolvePlateImageUri(source)}
        alt=""
        style={{
          width: size,
          height: size,
          objectFit: 'contain',
          borderRadius: size / 2,
        }}
      />
    );
  }

  return (
    <Image
      source={source}
      style={{ width: size, height: size }}
      resizeMode="contain"
      accessibilityIgnoresInvertColors
    />
  );
}

function RasterEmissiveHero({
  source,
  size,
  accent,
  glow,
}: {
  source: ImageSourcePropType;
  size: number;
  accent: string;
  glow: string;
}) {
  const filter = [
    `brightness(${ACTIVE_ART.webBrightness})`,
    `contrast(${ACTIVE_ART.webContrast})`,
    ACTIVE_ART.webDropShadowGold,
    `drop-shadow(0 0 ${ACTIVE_ART.webDropShadowAccentPx}px ${accent})`,
    `drop-shadow(0 0 ${ACTIVE_ART.webDropShadowGlowPx}px ${glow})`,
  ].join(' ');

  if (Platform.OS === 'web') {
    return (
      <img
        src={resolvePlateImageUri(source)}
        alt=""
        style={{
          width: size,
          height: size,
          objectFit: 'contain',
          borderRadius: size / 2,
          filter,
        }}
      />
    );
  }

  return (
    <View
      style={[
        styles.emissiveWrap,
        {
          shadowColor: accent,
          width: size,
          height: size,
          borderRadius: size / 2,
          shadowOpacity: ACTIVE_ART.fallbackShadowOpacity,
          shadowRadius: ACTIVE_ART.fallbackShadowRadius,
        },
      ]}>
      <Image
        source={source}
        style={{ width: size, height: size }}
        resizeMode="contain"
        accessibilityIgnoresInvertColors
      />
    </View>
  );
}

function SkiaEmissiveHero({
  source,
  size,
  accent,
  glow,
}: {
  source: ImageSourcePropType;
  size: number;
  accent: string;
  glow: string;
}) {
  const image = useImage(skiaImageSource(source));
  const canvasKitReady = useCanvasKitReady();
  const matrix = [...ACTIVE_ART.brightenMatrix];

  if (!canvasKitReady || !image) {
    return <RasterEmissiveHero source={source} size={size} accent={accent} glow={glow} />;
  }

  const pad = size * ACTIVE_ART.imagePadRatio;
  const box = { x: 0, y: 0, width: size, height: size };
  const expanded = {
    x: -pad,
    y: -pad,
    width: size + pad * 2,
    height: size + pad * 2,
  };
  const blurEdge = Math.max(1.8, size * ACTIVE_ART.blurEdgeRatio);
  const blurMid = Math.max(3.5, size * ACTIVE_ART.blurMidRatio);
  const blurWide = Math.max(6, size * ACTIVE_ART.blurWideRatio);

  return (
    <Canvas style={{ width: size, height: size }}>
      <Group>
        <SkiaImage image={image} {...expanded} fit="contain" opacity={ACTIVE_ART.layerWideOpacity}>
          <Blur blur={blurWide} />
        </SkiaImage>
        <SkiaImage image={image} {...expanded} fit="contain" opacity={ACTIVE_ART.layerMidOpacity}>
          <Blur blur={blurMid} />
        </SkiaImage>
        <SkiaImage image={image} {...box} fit="contain" opacity={ACTIVE_ART.layerEdgeOpacity}>
          <Blur blur={blurEdge} />
        </SkiaImage>
      </Group>
      <SkiaImage image={image} {...box} fit="contain" opacity={ACTIVE_ART.brightenLayerOpacity}>
        <ColorMatrix matrix={matrix} />
      </SkiaImage>
      <SkiaImage image={image} {...box} fit="contain" />
    </Canvas>
  );
}

export function ChakraJourneyHeroArt({ source, size, active, accent, glow }: Props) {
  if (!active) {
    return <PlainHero source={source} size={size} />;
  }

  if (Platform.OS !== 'web') {
    return <SkiaEmissiveHero source={source} size={size} accent={accent} glow={glow} />;
  }

  return <RasterEmissiveHero source={source} size={size} accent={accent} glow={glow} />;
}

const styles = StyleSheet.create({
  emissiveWrap: {
    shadowOffset: { width: 0, height: 0 },
    elevation: 4,
  },
});