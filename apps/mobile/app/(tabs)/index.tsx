import { Link } from 'expo-router';
import { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AsyncEmpty, AsyncError, AsyncLoading } from '@/components/states';
import { CaminoButton } from '@/components/ui/CaminoButton';
import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoText } from '@/components/ui/CaminoText';
import { useCaminoTheme } from '@/theme';

type DemoState = 'idle' | 'loading' | 'error' | 'empty';

export default function ProductHomeScreen() {
  const { theme } = useCaminoTheme();
  const [demoState, setDemoState] = useState<DemoState>('idle');

  const resetDemo = useCallback(() => setDemoState('idle'), []);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.content}>
      <CaminoStack gap="md">
        <CaminoText variant="label">Inicio · producto</CaminoText>
        <CaminoText variant="display">Camino de Conciencia</CaminoText>
        <CaminoText variant="body" color="textSecondary">
          Pantalla inicial de producto (placeholder). El recorrido Muladhara y el Home definitivo
          llegan en STAGE-04; la integración editorial + API en BATCH-16.
        </CaminoText>

        <Link href="/fundamentals" asChild>
          <CaminoButton variant="secondary" label="Fundamentos (stub BATCH-16)" />
        </Link>

        <View style={styles.section}>
          <CaminoText variant="editorialTitle">Estados async (demo)</CaminoText>
          <CaminoText variant="caption" style={styles.demoHint}>
            Componentes reutilizables para cargas futuras (programa, día, media).
          </CaminoText>
          <View style={styles.demoButtons}>
            <CaminoButton
              variant="secondary"
              label="Loading"
              onPress={() => setDemoState('loading')}
            />
            <CaminoButton variant="secondary" label="Error" onPress={() => setDemoState('error')} />
            <CaminoButton variant="secondary" label="Empty" onPress={() => setDemoState('empty')} />
          </View>
          {demoState === 'loading' ? <AsyncLoading message="Cargando programa…" /> : null}
          {demoState === 'error' ? (
            <AsyncError
              message="No se pudo conectar con la API de contenido. Comprueba que el servidor esté en marcha."
              onRetry={resetDemo}
            />
          ) : null}
          {demoState === 'empty' ? (
            <AsyncEmpty message="Aún no hay días publicados para esta modalidad." />
          ) : null}
        </View>
      </CaminoStack>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 24,
    paddingBottom: 40,
  },
  section: {
    marginTop: 8,
    gap: 12,
  },
  demoHint: {
    marginBottom: 4,
  },
  demoButtons: {
    gap: 8,
  },
});