import { StyleSheet, View } from 'react-native';

import type { ChakraCatalogEntry } from '@/features/home/catalog/chakraCatalog';
import { ChakraJourneyActiveHalo } from '@/features/home/components/ChakraJourneyActiveHalo';
import { ChakraJourneyHeroArt } from '@/features/home/components/ChakraJourneyHeroArt';
import { useCaminoTheme } from '@/theme';

export type ChakraJourneySymbolProps = {
  entry: ChakraCatalogEntry;
  active: boolean;
  size: number;
};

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
            overflow: softened ? 'hidden' : 'visible',
          },
        ]}>
        {hasHero && entry.illustration.heroSource ? (
          <ChakraJourneyHeroArt
            source={entry.illustration.heroSource}
            size={size}
            softened={softened}
            accent={entry.colors.accent}
            glow={entry.colors.glow}
          />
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