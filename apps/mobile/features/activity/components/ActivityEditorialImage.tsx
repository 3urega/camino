import type { EditorialMediaRef } from '@camino/contracts';
import { useMemo, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { CaminoText } from '@/components/ui/CaminoText';
import { resolveEditorialMediaUrl } from '@/features/activity/lib/resolveEditorialMediaUrl';
import { useCaminoTheme } from '@/theme';

export type ActivityEditorialImageProps = {
  mediaRef: EditorialMediaRef;
};

export function ActivityEditorialImage({ mediaRef }: ActivityEditorialImageProps) {
  const { theme } = useCaminoTheme();
  const url = useMemo(() => resolveEditorialMediaUrl(mediaRef), [mediaRef]);
  const [failed, setFailed] = useState(false);
  const label = mediaRef.label?.trim() || 'Imagen';

  if (!url) {
    return (
      <CaminoText variant="caption" color="textMuted">
        Imagen no disponible (ruta editorial inválida).
      </CaminoText>
    );
  }

  return (
    <View style={styles.wrap}>
      <CaminoText variant="caption" color="textMuted">
        {label}
      </CaminoText>
      {failed ? (
        <CaminoText variant="caption" color="textMuted">
          No se pudo cargar la imagen. Comprueba la API y la ruta `/media`.
        </CaminoText>
      ) : (
        <Image
          source={{ uri: url }}
          style={[styles.image, { borderRadius: theme.radii.md }]}
          resizeMode="cover"
          accessibilityIgnoresInvertColors
          onError={() => setFailed(true)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 8,
    marginTop: 4,
  },
  image: {
    width: '100%',
    height: 168,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
});