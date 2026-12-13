import { StyleSheet } from 'react-native';

import { CaminoText } from '@/components/ui/CaminoText';
import { CaminoSurface } from '@/components/ui/CaminoSurface';
import { CaminoStack } from '@/components/ui/CaminoStack';

export type AsyncEmptyProps = {
  title?: string;
  message: string;
};

export function AsyncEmpty({
  title = 'Sin contenido',
  message,
}: AsyncEmptyProps) {
  return (
    <CaminoSurface style={styles.wrap} muted>
      <CaminoStack gap="sm" style={styles.inner}>
        <CaminoText variant="subtitle">{title}</CaminoText>
        <CaminoText variant="body" color="textSecondary">
          {message}
        </CaminoText>
      </CaminoStack>
    </CaminoSurface>
  );
}

const styles = StyleSheet.create({
  wrap: {
    padding: 20,
  },
  inner: {
    alignItems: 'stretch',
  },
});