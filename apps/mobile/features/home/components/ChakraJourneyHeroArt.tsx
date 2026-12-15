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
import { useCanvasKitReady } from '@/lib/skia/canvasKitReady';

const BRIGHTEN_MATRIX: number[] = [
  1.12, 0, 0, 0, 0.04, 0, 1.1, 0, 0, 0.03, 0, 0, 1.08, 0, 0.02, 0, 0, 0, 1, 0,
];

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
  softened: boolean;
  accent: string;
  glow: string;
};

function RasterHero({
  source,
  size,
  softened,
  accent,
  glow,
  emissive,
}: {
  source: ImageSourcePropType;
  size: number;
  softened: boolean;
  accent: string;
  glow: string;
  emissive: boolean;
}) {
  if (Platform.OS === 'web') {
    const glowFilter = emissive
      ? [
          'brightness(1.14)',
          'contrast(1.06)',
          'drop-shadow(0 0 1px #fff0d8)',
          `drop-shadow(0 0 3px ${accent})`,
          `drop-shadow(0 0 7px ${glow})`,
        ].join(' ')
      : softened
        ? 'blur(1.25px) saturate(0.55)'
        : undefined;

    return (
      <img
        src={resolvePlateImageUri(source)}
        alt=""
        style={{
          width: size,
          height: size,
          objectFit: 'contain',
          borderRadius: size / 2,
          opacity: softened ? 0.7 : 1,
          filter: glowFilter,
        }}
      />
    );
  }

  return (
    <View
      style={[
        emissive ? styles.emissiveWrap : null,
        emissive ? { shadowColor: accent, width: size, height: size, borderRadius: size / 2 } : null,
      ]}>
      <Image
        source={source}
        style={{ width: size, height: size, opacity: softened ? 0.7 : 1 }}
        resizeMode="contain"
        accessibilityIgnoresInvertColors
        blurRadius={softened ? (Platform.OS === 'ios' ? 2 : 0) : 0}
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

  if (!canvasKitReady || !image) {
    return (
      <RasterHero source={source} size={size} softened={false} accent={accent} glow={glow} emissive />
    );
  }

  const pad = size * 0.045;
  const box = { x: 0, y: 0, width: size, height: size };
  const expanded = {
    x: -pad,
    y: -pad,
    width: size + pad * 2,
    height: size + pad * 2,
  };
  const blurEdge = Math.max(1.8, size * 0.034);
  const blurMid = Math.max(3.5, size * 0.065);
  const blurWide = Math.max(6, size * 0.11);

  return (
    <Canvas style={{ width: size, height: size }}>
      <Group>
        <SkiaImage image={image} {...expanded} fit="contain" opacity={0.62}>
          <Blur blur={blurWide} />
        </SkiaImage>
        <SkiaImage image={image} {...expanded} fit="contain" opacity={0.48}>
          <Blur blur={blurMid} />
        </SkiaImage>
        <SkiaImage image={image} {...box} fit="contain" opacity={0.72}>
          <Blur blur={blurEdge} />
        </SkiaImage>
      </Group>
      <SkiaImage image={image} {...box} fit="contain" opacity={0.92}>
        <ColorMatrix matrix={BRIGHTEN_MATRIX} />
      </SkiaImage>
      <SkiaImage image={image} {...box} fit="contain" />
    </Canvas>
  );
}

/** Yantra del carrusel con contorno luminoso cuando está activo. */
export function ChakraJourneyHeroArt({ source, size, softened, accent, glow }: Props) {
  const emissive = !softened;

  if (emissive && Platform.OS !== 'web') {
    return <SkiaEmissiveHero source={source} size={size} accent={accent} glow={glow} />;
  }

  return (
    <RasterHero
      source={source}
      size={size}
      softened={softened}
      accent={accent}
      glow={glow}
      emissive={emissive}
    />
  );
}

const styles = StyleSheet.create({
  emissiveWrap: {
    shadowOpacity: 0.85,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
    elevation: 4,
  },
});