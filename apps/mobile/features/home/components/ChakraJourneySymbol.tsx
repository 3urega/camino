import { Image, Platform, StyleSheet, View } from 'react-native';

import { CaminoText } from '@/components/ui/CaminoText';
import { resolvePlateImageUri } from '@/features/home/assets/resolvePlateImageUri';
import type { ChakraCatalogEntry } from '@/features/home/catalog/chakraCatalog';
import { useCaminoTheme } from '@/theme';

export type ChakraJourneySymbolProps = {
  entry: ChakraCatalogEntry;
  active: boolean;
  size: number;
};

function shortProgramName(name: string): string {
  const token = name.split(/\s+/)[0] ?? name;
  return token.length > 9 ? `${token.slice(0, 8)}…` : token;
}

export function ChakraJourneySymbol({ entry, active, size }: ChakraJourneySymbolProps) {
  const { theme } = useCaminoTheme();
  const ring = active ? 2.5 : 1.5;
  const outer = size + ring * 2 + 4;
  const hasHero = entry.illustration.availability === 'available' && entry.illustration.heroSource;

  return (
    <View
      style={[
        styles.outer,
        {
          width: outer,
          height: outer,
          borderRadius: outer / 2,
          borderWidth: ring,
          borderColor: active ? entry.colors.accent : theme.colors.borderHairline,
          shadowColor: active ? entry.colors.glow : 'transparent',
          shadowOpacity: active ? 0.85 : 0,
          shadowRadius: active ? 10 : 0,
          elevation: active ? 4 : 0,
        },
      ]}>
      <View
        style={[
          styles.inner,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: hasHero ? theme.colors.background : entry.colors.accentMuted,
          },
        ]}>
        {hasHero ? (
          Platform.OS === 'web' ? (
            <img
              src={resolvePlateImageUri(entry.illustration.heroSource!)}
              alt=""
              style={{
                width: size,
                height: size,
                objectFit: 'cover',
                borderRadius: size / 2,
              }}
            />
          ) : (
            <Image
              source={entry.illustration.heroSource!}
              style={{ width: size, height: size, borderRadius: size / 2 }}
              resizeMode="cover"
              accessibilityIgnoresInvertColors
            />
          )
        ) : (
          <CaminoText
            variant="caption"
            numberOfLines={2}
            style={{
              color: theme.colors.onAccent,
              fontSize: size < 50 ? 9 : 10,
              fontWeight: '600',
              textAlign: 'center',
              lineHeight: size < 50 ? 11 : 12,
              paddingHorizontal: 4,
            }}>
            {shortProgramName(entry.name)}
          </CaminoText>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(16, 13, 13, 0.35)',
  },
  inner: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
});