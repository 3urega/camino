import { Image, Platform, StyleSheet, View } from 'react-native';

import { resolvePlateImageUri } from '@/features/home/assets/resolvePlateImageUri';
import type { ChakraCatalogEntry } from '@/features/home/catalog/chakraCatalog';
import { ChakraJourneyActiveHalo } from '@/features/home/components/ChakraJourneyActiveHalo';
import { useCaminoTheme } from '@/theme';

export type ChakraJourneySymbolProps = {
  entry: ChakraCatalogEntry;
  active: boolean;
  size: number;
};

function StaticHeroDisc({
  entry,
  size,
  softened,
}: {
  entry: ChakraCatalogEntry;
  size: number;
  softened: boolean;
}) {
  const source = entry.illustration.heroSource;
  if (!source) return null;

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
          opacity: softened ? 0.7 : 1,
          filter: softened ? 'blur(1.25px) saturate(0.55)' : undefined,
        }}
      />
    );
  }

  return (
    <Image
      source={source}
      style={{ width: size, height: size, opacity: softened ? 0.7 : 1 }}
      resizeMode="contain"
      accessibilityIgnoresInvertColors
      blurRadius={softened ? (Platform.OS === 'ios' ? 2 : 0) : 0}
    />
  );
}

/** Medallón ornamental (chakras 3–7 hasta portar arte en carrusel). */
function OrnamentalMedallion({
  size,
  accent,
  accentMuted,
  muted,
}: {
  size: number;
  accent: string;
  accentMuted: string;
  muted: boolean;
}) {
  const ring = size * 0.46;
  const core = size * 0.18;
  return (
    <View style={[styles.ornament, { width: size, height: size }]}>
      <View
        style={{
          width: ring,
          height: ring,
          borderRadius: ring / 2,
          borderWidth: 2,
          borderColor: accent,
          opacity: muted ? 0.45 : 0.75,
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: ring * 0.62,
          height: ring * 0.62,
          borderRadius: (ring * 0.62) / 2,
          borderWidth: 1,
          borderColor: accentMuted,
          opacity: muted ? 0.35 : 0.55,
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: core,
          height: core,
          borderRadius: core / 2,
          backgroundColor: accent,
          opacity: muted ? 0.35 : 0.65,
        }}
      />
    </View>
  );
}

export function ChakraJourneySymbol({ entry, active, size }: ChakraJourneySymbolProps) {
  const { theme } = useCaminoTheme();
  const softened = !active;
  const hasHero = entry.illustration.availability === 'available' && entry.illustration.heroSource;
  const haloPad = active ? Math.round(size * 0.24) : 0;
  const frame = size + haloPad * 2;

  return (
    <View
      style={[
        styles.outer,
        {
          width: frame,
          height: frame,
        },
      ]}>
      {active ? (
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          <ChakraJourneyActiveHalo size={size} colors={entry.colors} />
        </View>
      ) : null}
      <View
        style={[
          styles.inner,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            opacity: softened ? 0.58 : 1,
            backgroundColor: hasHero
              ? active
                ? 'rgba(12, 8, 8, 0.48)'
                : 'rgba(12, 8, 8, 0.28)'
              : theme.colors.surfaceMuted,
          },
        ]}>
        {hasHero ? (
          <StaticHeroDisc entry={entry} size={size} softened={softened} />
        ) : (
          <OrnamentalMedallion
            size={size}
            accent={entry.colors.accent}
            accentMuted={entry.colors.accentMuted}
            muted={softened}
          />
        )}
        {softened ? (
          <View
            pointerEvents="none"
            style={[StyleSheet.absoluteFill, styles.inactiveVeil, { borderRadius: size / 2 }]}
          />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inactiveVeil: {
    backgroundColor: 'rgba(8, 6, 6, 0.38)',
  },
  ornament: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});