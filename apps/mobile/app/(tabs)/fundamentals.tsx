import { ScrollView, StyleSheet } from 'react-native';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoText } from '@/components/ui/CaminoText';
import { useCaminoTheme } from '@/theme';

/**
 * Shell vacío para BATCH-16: pantalla de lección / fundamentos con contenido editorial + caché.
 */
export default function FundamentalsStubScreen() {
  const { theme } = useCaminoTheme();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.content}>
      <CaminoStack gap="md">
        <CaminoText variant="label">Fundamentos</CaminoText>
        <CaminoText variant="editorialTitle">Pantalla en preparación</CaminoText>
        <CaminoText variant="body" color="textSecondary">
          BATCH-16 integrará aquí programa, día y bloques desde la API de contenido. Por ahora es
          solo una ruta de producto accesible desde Inicio.
        </CaminoText>
      </CaminoStack>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 24,
    paddingBottom: 40,
  },
});