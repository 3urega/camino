import { ActivityIndicator, StyleSheet } from 'react-native';

import { CaminoText } from '@/components/ui/CaminoText';
import { CaminoSurface } from '@/components/ui/CaminoSurface';
import { useCaminoTheme } from '@/theme';

export type AsyncLoadingProps = {
  message?: string;
};

export function AsyncLoading({ message = 'Cargando…' }: AsyncLoadingProps) {
  const { theme } = useCaminoTheme();

  return (
    <CaminoSurface style={styles.wrap} muted>
      <ActivityIndicator size="large" color={theme.colors.accent} />
      <CaminoText variant="body" color="textSecondary" style={styles.message}>
        {message}
      </CaminoText>
    </CaminoSurface>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
    paddingHorizontal: 20,
    gap: 12,
  },
  message: {
    textAlign: 'center',
  },
});