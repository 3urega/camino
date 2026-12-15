import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

import { CaminoText } from '@/components/ui/CaminoText';
import { useCaminoTheme } from '@/theme';

export type HomeHeroChromeProps = {
  topInset: number;
  horizontalPadding: number;
  onDevInfoPress?: () => void;
};

/** Cabecera hero mockup: marca + (i) dev. */
export function HomeHeroChrome({
  topInset,
  horizontalPadding,
  onDevInfoPress,
}: HomeHeroChromeProps) {
  const { theme } = useCaminoTheme();

  return (
    <View
      style={[
        styles.row,
        {
          paddingTop: topInset + theme.spacing.sm,
          paddingHorizontal: horizontalPadding,
        },
      ]}>
      <View style={styles.brand}>
        <SymbolView
          name={{ ios: 'sparkle', android: 'auto_awesome', web: 'auto_awesome' }}
          size={20}
          tintColor={theme.colors.accent}
        />
        <CaminoText variant="programName" color="text" numberOfLines={1} style={styles.brandTitle}>
          Camino de Conciencia
        </CaminoText>
      </View>
      {onDevInfoPress ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Información y desarrollo"
          hitSlop={10}
          onPress={onDevInfoPress}
          style={({ pressed }) => [styles.infoBtn, { opacity: pressed ? 0.5 : 1 }]}>
          <SymbolView
            name={{ ios: 'info.circle', android: 'info', web: 'info' }}
            size={22}
            tintColor={theme.colors.textMuted}
          />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 4,
  },
  brand: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minWidth: 0,
    marginRight: 8,
  },
  infoBtn: {
    flexShrink: 0,
    padding: 6,
  },
  brandTitle: {
    flexShrink: 1,
  },
});