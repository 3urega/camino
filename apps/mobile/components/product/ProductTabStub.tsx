import { ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CAMINO_TAB_BAR_FIXED_CLEARANCE } from '@/components/navigation/caminoTabBarMaterial';
import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoSurface } from '@/components/ui/CaminoSurface';
import { CaminoText } from '@/components/ui/CaminoText';
import { useCaminoTheme } from '@/theme';

export type ProductTabStubProps = {
  title: string;
  message?: string;
};

export function ProductTabStub({
  title,
  message = 'Esta sección llegará en una entrega posterior del producto.',
}: ProductTabStubProps) {
  const { theme } = useCaminoTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.colors.background }}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: insets.top + 24,
          paddingBottom: insets.bottom + CAMINO_TAB_BAR_FIXED_CLEARANCE,
        },
      ]}>
      <CaminoSurface glass>
        <CaminoStack gap="sm">
          <CaminoText variant="label">{title}</CaminoText>
          <CaminoText variant="editorialTitle">Próximamente</CaminoText>
          <CaminoText variant="body" color="textSecondary">
            {message}
          </CaminoText>
        </CaminoStack>
      </CaminoSurface>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 24,
  },
});