import { useState } from 'react';
import { Pressable, View, useWindowDimensions } from 'react-native';
import { useSharedValue, withSpring } from 'react-native-reanimated';

import {
  CaminoButton,
  CaminoStack,
  CaminoSurface,
  CaminoTabBarPreview,
  CaminoText,
  ChakraProgramIcon,
} from '@/components/ui';
import { CaminoScrim, CinematicBackground } from '@/components/visual';
import { useCaminoTheme } from '@/theme';
import {
  programThemes,
  type ProgramId,
} from '@/theme/tokens/program-themes';

const PROGRAM_ORDER = Object.keys(programThemes) as ProgramId[];

const DIMENSIONS = ['Cuerpo', 'Mente', 'Espíritu'] as const;

export function HomeReferenceBlock() {
  const { theme } = useCaminoTheme();
  const { spacing, radii } = theme;
  const { height } = useWindowDimensions();
  const glowBoost = useSharedValue(0);
  const [tabIndex, setTabIndex] = useState(0);
  const [activeProgram, setActiveProgram] = useState<ProgramId>('muladhara');

  const bumpGlow = (on: boolean) => {
    glowBoost.value = withSpring(on ? 1 : 0, { damping: 16, stiffness: 180 });
  };

  return (
    <View
      style={{
        minHeight: height * 0.78,
        borderRadius: radii.xl,
        overflow: 'hidden',
      }}>
      <CinematicBackground programId="muladhara" glowBoost={glowBoost} />
      <CaminoScrim variant="bottom" />
      <CaminoStack
        gap="lg"
        style={{
          flex: 1,
          padding: spacing.lg,
          paddingTop: spacing['2xl'],
        }}>
        <CaminoStack gap="xs">
          <CaminoText variant="label">Portal del viaje interior</CaminoText>
          <CaminoText variant="display">Tu camino comienza aquí</CaminoText>
          <CaminoText variant="caption">7 programas · 21 días</CaminoText>
        </CaminoStack>

        <CaminoText variant="programName">{theme.program.label}</CaminoText>
        <CaminoText variant="body" color="textMuted">
          El despertar de la raíz — reconectar con la tierra y el momento presente.
        </CaminoText>

        <CaminoButton
          label="Continuar mi camino →"
          variant="primary"
          onPressIn={() => bumpGlow(true)}
          onPressOut={() => bumpGlow(false)}
        />

        <CaminoSurface glass>
          <CaminoStack gap="sm">
            <CaminoText variant="label">Práctica de hoy</CaminoText>
            <CaminoText variant="editorialTitle">Volver al cuerpo</CaminoText>
            <CaminoText variant="caption">Día 01 / 21 · 20–30 minutos</CaminoText>
            <CaminoText variant="affirmation">Soy presencia enraizada en el cuerpo.</CaminoText>
          </CaminoStack>
        </CaminoSurface>

        <CaminoStack gap="sm">
          <CaminoText variant="subtitle">Siete programas</CaminoText>
          <CaminoStack gap="md" horizontal style={{ flexWrap: 'wrap' }}>
            {PROGRAM_ORDER.map((id) => (
              <Pressable
                key={id}
                accessibilityRole="button"
                onPress={() => setActiveProgram(id)}>
                <ChakraProgramIcon
                  programId={id}
                  active={id === activeProgram}
                  size="md"
                />
              </Pressable>
            ))}
          </CaminoStack>
        </CaminoStack>

        <CaminoStack gap="sm" horizontal style={{ flexWrap: 'wrap' }}>
          {DIMENSIONS.map((dim) => (
            <CaminoSurface key={dim} glass style={{ flex: 1, minWidth: spacing['4xl'] }}>
              <CaminoText variant="caption">{dim}</CaminoText>
            </CaminoSurface>
          ))}
        </CaminoStack>

        <CaminoTabBarPreview selectedIndex={tabIndex} onSelect={setTabIndex} />
      </CaminoStack>
    </View>
  );
}