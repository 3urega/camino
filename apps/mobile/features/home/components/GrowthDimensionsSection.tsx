import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoSurface } from '@/components/ui/CaminoSurface';
import { CaminoText } from '@/components/ui/CaminoText';
import { useCaminoTheme } from '@/theme';

const DIMENSIONS = ['Conciencia', 'Conexión', 'Sabiduría'] as const;

export function GrowthDimensionsSection() {
  const { theme } = useCaminoTheme();

  return (
    <CaminoStack gap="sm">
      <CaminoText variant="subtitle">Tres dimensiones</CaminoText>
      <CaminoStack gap="sm" horizontal style={{ flexWrap: 'wrap' }}>
        {DIMENSIONS.map((dim) => (
          <CaminoSurface key={dim} glass style={{ flex: 1, minWidth: theme.spacing['4xl'] }}>
            <CaminoText variant="caption">{dim}</CaminoText>
          </CaminoSurface>
        ))}
      </CaminoStack>
    </CaminoStack>
  );
}