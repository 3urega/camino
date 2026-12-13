import { StyleSheet } from 'react-native';

import { CaminoButton } from '@/components/ui/CaminoButton';
import { CaminoText } from '@/components/ui/CaminoText';
import { CaminoSurface } from '@/components/ui/CaminoSurface';
import { CaminoStack } from '@/components/ui/CaminoStack';

export type AsyncErrorProps = {
  title?: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
};

export function AsyncError({
  title = 'No se pudo cargar',
  message,
  onRetry,
  retryLabel = 'Reintentar',
}: AsyncErrorProps) {
  return (
    <CaminoSurface style={styles.wrap} muted bordered>
      <CaminoStack gap="sm" style={styles.inner}>
        <CaminoText variant="subtitle">{title}</CaminoText>
        <CaminoText variant="body" color="textSecondary">
          {message}
        </CaminoText>
        {onRetry ? (
          <CaminoButton variant="secondary" onPress={onRetry} label={retryLabel} />
        ) : null}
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