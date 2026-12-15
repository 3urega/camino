import { StyleSheet, View } from 'react-native';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoText } from '@/components/ui/CaminoText';
import { GrowthDimensionCard } from '@/features/home/components/GrowthDimensionCard';
import { useHomeLayout } from '@/features/home/hooks/useHomeLayout';
import type { ProgramId } from '@/theme/tokens/program-themes';

const DIMENSIONS = [
  {
    key: 'conciencia',
    title: 'Conciencia',
    subtitle: 'Presencia y claridad',
  },
  {
    key: 'conexion',
    title: 'Conexión',
    subtitle: 'Vínculo con lo esencial',
  },
  {
    key: 'sabiduria',
    title: 'Sabiduría',
    subtitle: 'Comprensión y sentido',
  },
] as const;

export type GrowthDimensionsSectionProps = {
  activeProgramId: ProgramId;
};

export function GrowthDimensionsSection({ activeProgramId: _activeProgramId }: GrowthDimensionsSectionProps) {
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
          <GrowthDimensionCard
            key={dim.key}
            dimensionKey={dim.key}
            title={dim.title}
            subtitle={dim.subtitle}
            style={horizontal ? styles.cardHorizontal : styles.cardStacked}
          />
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
    gap: 10,
  },
  cardStacked: {
    width: '100%',
    flex: 0,
  },
  cardHorizontal: {
    flex: 1,
    minWidth: 160,
  },
});