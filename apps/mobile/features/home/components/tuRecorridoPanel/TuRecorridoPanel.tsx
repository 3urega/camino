import { useState, type ReactNode } from 'react';
import { Platform, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { TuRecorridoPanelBackground } from '@/features/home/components/tuRecorridoPanel/TuRecorridoPanelBackground';
import { TU_RECORRIDO_PANEL_MATERIAL } from '@/features/home/presets/tuRecorridoPanelMaterial';
import { useCaminoTheme } from '@/theme';

type Props = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  /** Ancho de pantalla: sin radio lateral ni márgenes externos. */
  fullBleed?: boolean;
};

/**
 * Contenedor del panel «Tu recorrido»: solo shell + fondo material.
 * El contenido (título, carrusel, chakras) va como children sin mezclar capas.
 */
export function TuRecorridoPanel({ children, style, fullBleed = false }: Props) {
  const { theme } = useCaminoTheme();
  const m = TU_RECORRIDO_PANEL_MATERIAL;
  const borderRadius = fullBleed ? 0 : theme.radii.md;
  const [size, setSize] = useState({ width: 0, height: 0 });

  return (
    <View
      onLayout={(event) => {
        const { width, height } = event.nativeEvent.layout;
        if (width !== size.width || height !== size.height) {
          setSize({ width, height });
        }
      }}
      style={[
        styles.shell,
        {
          borderRadius,
          borderColor: m.borderBronze,
          borderWidth: m.borderWidth,
          borderLeftWidth: fullBleed ? 0 : m.borderWidth,
          borderRightWidth: fullBleed ? 0 : m.borderWidth,
          width: fullBleed ? '100%' : undefined,
          alignSelf: fullBleed ? 'stretch' : undefined,
          ...(Platform.OS === 'web'
            ? { boxShadow: `0 ${m.shadowOffsetY}px ${m.shadowRadius}px rgba(0,0,0,${m.shadowOpacity})` }
            : {
                shadowColor: m.shadowColor,
                shadowOpacity: m.shadowOpacity,
                shadowRadius: m.shadowRadius,
                shadowOffset: { width: 0, height: m.shadowOffsetY },
                elevation: m.elevation,
              }),
        },
      ]}>
      {size.width > 0 && size.height > 0 ? (
        <TuRecorridoPanelBackground width={size.width} height={size.height} borderRadius={borderRadius} />
      ) : null}
      <View style={[styles.content, style]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    position: 'relative',
    overflow: 'hidden',
  },
  content: {
    zIndex: 1,
  },
});