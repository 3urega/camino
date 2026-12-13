import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoText } from '@/components/ui/CaminoText';

export function HomeHeaderSection() {
  return (
    <CaminoStack gap="xs">
      <CaminoText variant="label">Portal del viaje interior</CaminoText>
      <CaminoText variant="display">Tu camino comienza aquí</CaminoText>
      <CaminoText variant="caption">7 programas · 21 días</CaminoText>
    </CaminoStack>
  );
}