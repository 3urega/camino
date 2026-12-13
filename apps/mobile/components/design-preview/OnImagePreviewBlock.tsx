import { View, useWindowDimensions } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';

import { CaminoButton, CaminoStack, CaminoText } from '@/components/ui';
import { CaminoScrim, CinematicBackground } from '@/components/visual';
import { useCaminoTheme } from '@/theme';

export function OnImagePreviewBlock() {
  const { theme } = useCaminoTheme();
  const { spacing, radii } = theme;
  const { height } = useWindowDimensions();
  const glowBoost = useSharedValue(0);

  return (
    <View
      style={{
        minHeight: height * 0.36,
        borderRadius: radii.lg,
        overflow: 'hidden',
      }}>
      <CinematicBackground programId="muladhara" glowBoost={glowBoost} />
      <CaminoScrim variant="full" />
      <CaminoStack
        gap="md"
        style={{
          flex: 1,
          justifyContent: 'flex-end',
          padding: spacing.lg,
        }}>
        <CaminoText variant="editorialTitle">Lectura sobre atmósfera</CaminoText>
        <CaminoText variant="body" color="textMuted">
          Botones y textos sobre fondo cinematográfico con scrim para legibilidad.
        </CaminoText>
        <CaminoButton label="Acción sobre imagen" variant="secondary" />
      </CaminoStack>
    </View>
  );
}