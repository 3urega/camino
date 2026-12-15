import { Link, useRouter } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CaminoButton } from '@/components/ui/CaminoButton';
import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoSurface } from '@/components/ui/CaminoSurface';
import { CaminoText } from '@/components/ui/CaminoText';
import { useCaminoTheme } from '@/theme';

export default function ModalScreen() {
  const { theme } = useCaminoTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.colors.background }}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 },
      ]}>
      <CaminoStack gap="md">
        <CaminoText variant="editorialTitle">Camino de Conciencia</CaminoText>
        <CaminoText variant="body" color="textSecondary">
          Información de la app y accesos de desarrollo.
        </CaminoText>
        <CaminoSurface muted bordered>
          <CaminoStack gap="sm">
            <CaminoText variant="label">Desarrollo</CaminoText>
            <CaminoText variant="caption">
              El hub de spikes SPEC-02 no aparece en la tab bar de producto.
            </CaminoText>
            <CaminoButton
              variant="secondary"
              label="Abrir Spikes (ingeniería)"
              onPress={() => {
                router.dismiss();
                router.push('/spikes');
              }}
            />
          </CaminoStack>
        </CaminoSurface>
        <Link href="/" dismissTo style={styles.link}>
          <CaminoText variant="body" color="accent">
            Volver a Inicio
          </CaminoText>
        </Link>
      </CaminoStack>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 24,
  },
  link: {
    alignSelf: 'flex-start',
  },
});