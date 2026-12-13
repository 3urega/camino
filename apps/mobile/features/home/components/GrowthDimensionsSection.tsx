import { SymbolView } from 'expo-symbols';
import { StyleSheet, View } from 'react-native';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoText } from '@/components/ui/CaminoText';
import { useHomeLayout } from '@/features/home/hooks/useHomeLayout';
import { useCaminoTheme } from '@/theme';

const DIMENSIONS = [
  {
    key: 'conciencia',
    title: 'Conciencia',
    subtitle: 'Presencia y claridad',
    icon: { ios: 'leaf', android: 'spa', web: 'spa' } as const,
  },
  {
    key: 'conexion',
    title: 'Conexión',
    subtitle: 'Vínculo con lo esencial',
    icon: { ios: 'heart', android: 'favorite', web: 'favorite' } as const,
  },
  {
    key: 'sabiduria',
    title: 'Sabiduría',
    subtitle: 'Comprensión y sentido',
    icon: { ios: 'sparkle', android: 'lightbulb', web: 'lightbulb' } as const,
  },
] as const;

export function GrowthDimensionsSection() {
  const { theme } = useCaminoTheme();
  const layout = useHomeLayout();
  const horizontal = layout.width >= 600;

  return (
    <CaminoStack gap="md">
      <View>
        <CaminoText variant="label">Tus tres dimensiones</CaminoText>
        <CaminoText variant="subtitle" style={{ marginTop: 4 }}>
          Crecimiento en el camino
        </CaminoText>
        <CaminoText variant="caption" color="textSecondary" style={{ marginTop: 6, lineHeight: 20 }}>
          Camino acompaña tu práctica en tres ejes: despertar la atención, habitar la relación con lo
          vivo y dar sentido a lo vivido.
        </CaminoText>
      </View>
      <View style={[styles.grid, horizontal && styles.gridHorizontal]}>
        {DIMENSIONS.map((dim) => (
          <View
            key={dim.key}
            style={[
              styles.item,
              horizontal && styles.itemHorizontal,
              { borderColor: theme.colors.borderHairline },
            ]}>
            <SymbolView name={dim.icon} size={22} tintColor={theme.colors.accent} />
            <CaminoText variant="body" style={{ marginTop: 10, fontWeight: '600' }}>
              {dim.title}
            </CaminoText>
            <CaminoText variant="caption" color="textSecondary" style={{ marginTop: 4, lineHeight: 18 }}>
              {dim.subtitle}
            </CaminoText>
          </View>
        ))}
      </View>
    </CaminoStack>
  );
}

const styles = StyleSheet.create({
  grid: {
    gap: 16,
  },
  gridHorizontal: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  item: {
    paddingVertical: 16,
    paddingHorizontal: 4,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  itemHorizontal: {
    flex: 1,
    minWidth: 160,
    borderTopWidth: 0,
    paddingHorizontal: 12,
    borderLeftWidth: StyleSheet.hairlineWidth,
  },
});