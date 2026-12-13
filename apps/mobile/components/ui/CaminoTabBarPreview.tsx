import { SymbolView } from 'expo-symbols';
import { Pressable, View } from 'react-native';

import { useCaminoTheme } from '@/theme';

import { CaminoText } from './CaminoText';

const TABS = [
  { id: 'inicio', label: 'Inicio', symbol: { ios: 'house.fill', android: 'home', web: 'home' } },
  {
    id: 'camino',
    label: 'Mi camino',
    symbol: { ios: 'map.fill', android: 'map', web: 'map' },
  },
  {
    id: 'diario',
    label: 'Diario',
    symbol: { ios: 'book.fill', android: 'menu_book', web: 'menu_book' },
  },
  {
    id: 'biblioteca',
    label: 'Biblioteca',
    symbol: { ios: 'books.vertical.fill', android: 'library_books', web: 'library_books' },
  },
] as const;

export type CaminoTabBarPreviewProps = {
  selectedIndex?: number;
  onSelect?: (index: number) => void;
};

export function CaminoTabBarPreview({
  selectedIndex = 0,
  onSelect,
}: CaminoTabBarPreviewProps) {
  const { theme } = useCaminoTheme();
  const { colors, spacing, radii } = theme;

  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: colors.surfaceGlass,
        borderTopWidth: 1,
        borderTopColor: colors.borderHairline,
        borderRadius: radii.lg,
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.xs,
      }}>
      {TABS.map((tab, index) => {
        const selected = index === selectedIndex;
        const tint = selected ? colors.accent : colors.textMuted;
        return (
          <Pressable
            key={tab.id}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onSelect?.(index)}
            style={{
              flex: 1,
              alignItems: 'center',
              gap: spacing.xs,
              paddingVertical: spacing.xs,
              opacity: selected ? 1 : 0.85,
            }}>
            <SymbolView name={tab.symbol} tintColor={tint} size={22} />
            <CaminoText variant="caption" style={{ color: tint }}>
              {tab.label}
            </CaminoText>
          </Pressable>
        );
      })}
    </View>
  );
}