import { ScrollView, StyleSheet, View } from 'react-native';
import { Stack } from 'expo-router';
import { useSharedValue } from 'react-native-reanimated';

import { HomeReferenceBlock } from '@/components/design-preview/HomeReferenceBlock';
import { OnImagePreviewBlock } from '@/components/design-preview/OnImagePreviewBlock';
import {
  CaminoButton,
  CaminoStack,
  CaminoSurface,
  CaminoText,
  ChakraProgramIcon,
} from '@/components/ui';
import { CinematicBackground } from '@/components/visual';
import { colorPalette } from '@/theme/tokens/colors';
import { programThemes, type ProgramId } from '@/theme/tokens/program-themes';
import { useCaminoTheme } from '@/theme';

const SWATCH_KEYS = [
  'background',
  'backgroundElevated',
  'surface',
  'accent',
  'text',
  'textMuted',
] as const;

const SPACING_KEYS = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const;

const TYPE_VARIANTS = [
  'display',
  'programName',
  'editorialTitle',
  'affirmation',
  'subtitle',
  'body',
  'caption',
  'label',
  'button',
] as const;

const PROGRAM_ORDER = Object.keys(programThemes) as ProgramId[];

export default function DesignPreviewScreen() {
  const { theme } = useCaminoTheme();
  const { colors, spacing, radii, elevation } = theme;
  const glowBoost = useSharedValue(0);

  return (
    <>
      <Stack.Screen options={{ title: 'Design preview', headerBackTitle: 'Back' }} />
      <View style={[styles.flex, { backgroundColor: colors.background }]}>
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
          <CinematicBackground glowBoost={glowBoost} />
        </View>
        <ScrollView
          style={styles.flex}
          contentContainerStyle={{
            padding: spacing.xl,
            paddingBottom: spacing['5xl'],
          }}>
          <CaminoStack gap="2xl">
            <CaminoStack gap="sm">
              <CaminoText variant="editorialTitle">Guía de estilos · v2</CaminoText>
              <CaminoText variant="caption">
                SPEC-03 · tema oscuro cinematográfico · ref. mockups v1.2
              </CaminoText>
            </CaminoStack>

            <PreviewSection label="Home reference (cliente v1.2)">
              <HomeReferenceBlock />
            </PreviewSection>

            <PreviewSection label="Componentes sobre imagen">
              <OnImagePreviewBlock />
            </PreviewSection>

            <PreviewSection label="Interaction states">
              <CaminoSurface>
                <CaminoStack gap="md">
                  <CaminoText variant="subtitle">Botones</CaminoText>
                  <CaminoStack gap="sm" horizontal style={styles.wrap}>
                    <CaminoButton label="Primary" variant="primary" />
                    <CaminoButton label="Secondary" variant="secondary" />
                    <CaminoButton label="Selected" variant="selected" />
                  </CaminoStack>
                  <CaminoButton label="Loading" variant="primary" loading />
                  <CaminoButton label="Disabled" variant="primary" disabled />
                </CaminoStack>
              </CaminoSurface>
            </PreviewSection>

            <PreviewSection label="UI components">
              <CaminoSurface>
                <CaminoStack gap="md">
                  <CaminoText variant="subtitle">Surfaces</CaminoText>
                  <CaminoSurface glass>
                    <CaminoText variant="body">Glass sin borde (integrado con fondo).</CaminoText>
                  </CaminoSurface>
                  <CaminoSurface glass bordered>
                    <CaminoText variant="body">Glass con hairline opcional.</CaminoText>
                  </CaminoSurface>
                  <CaminoSurface elevated elevation="md">
                    <CaminoText variant="caption">Surface elevated</CaminoText>
                  </CaminoSurface>
                </CaminoStack>
              </CaminoSurface>
            </PreviewSection>

            <PreviewSection label="Semantic colors">
              <View style={[styles.swatchGrid, { gap: spacing.sm }]}>
                {SWATCH_KEYS.map((key) => (
                  <CaminoSurface
                    key={key}
                    elevation="sm"
                    style={[styles.swatch, { backgroundColor: colors[key], padding: spacing.sm }]}>
                    <CaminoText variant="caption" color="text">
                      {key}
                    </CaminoText>
                  </CaminoSurface>
                ))}
              </View>
            </PreviewSection>

            <PreviewSection label="Program accents (chakra)">
              <CaminoStack gap="md" horizontal style={styles.wrap}>
                {PROGRAM_ORDER.map((id) => (
                  <ChakraProgramIcon key={id} programId={id} active={id === 'muladhara'} />
                ))}
              </CaminoStack>
            </PreviewSection>

            <PreviewSection label="Global cinematic palette">
              <CaminoStack gap="sm" horizontal style={styles.wrap}>
                {(['background', 'surface', 'elevated', 'gold', 'text', 'muted'] as const).map(
                  (key) => (
                    <View
                      key={key}
                      style={{
                        width: spacing['4xl'],
                        height: spacing['4xl'],
                        borderRadius: radii.full,
                        backgroundColor: colorPalette.cinematic[key],
                        borderWidth: 1,
                        borderColor: colors.borderHairline,
                      }}
                    />
                  ),
                )}
              </CaminoStack>
            </PreviewSection>

            <PreviewSection label="Tipografía · Cormorant + Inter">
              <CaminoSurface glass>
                <CaminoStack gap="lg">
                  <CaminoStack gap="xs">
                    <CaminoText variant="caption" color="textMuted">
                      Editorial · display (único hero)
                    </CaminoText>
                    <CaminoText variant="display">Tu camino comienza aquí</CaminoText>
                  </CaminoStack>
                  <CaminoStack gap="xs">
                    <CaminoText variant="caption" color="textMuted">
                      Editorial · enseñanza / jornada
                    </CaminoText>
                    <CaminoText variant="editorialTitle">El despertar de la conciencia</CaminoText>
                  </CaminoStack>
                  <CaminoStack gap="xs">
                    <CaminoText variant="caption" color="textMuted">
                      Programa
                    </CaminoText>
                    <CaminoText variant="programName">Muladhara</CaminoText>
                  </CaminoStack>
                  <CaminoStack gap="xs">
                    <CaminoText variant="caption" color="textMuted">
                      Afirmación
                    </CaminoText>
                    <CaminoText variant="affirmation">
                      Soy presencia enraizada en el cuerpo.
                    </CaminoText>
                  </CaminoStack>
                  <CaminoStack gap="xs">
                    <CaminoText variant="body">
                      Hoy has completado tu práctica de conciencia.
                    </CaminoText>
                    <CaminoText variant="caption">Día 01 / 21 · Nivel principiante</CaminoText>
                  </CaminoStack>
                </CaminoStack>
              </CaminoSurface>
              <CaminoStack gap="md">
                {TYPE_VARIANTS.map((variant) => (
                  <CaminoText key={variant} variant={variant}>
                    {variant}
                  </CaminoText>
                ))}
              </CaminoStack>
            </PreviewSection>

            <PreviewSection label="Spacing scale">
              <CaminoStack gap="sm">
                {SPACING_KEYS.map((key) => (
                  <CaminoStack key={key} gap="sm" horizontal>
                    <View
                      style={{
                        width: theme.spacing[key],
                        height: spacing.lg,
                        backgroundColor: colors.accent,
                        borderRadius: radii.sm,
                      }}
                    />
                    <CaminoText variant="caption">
                      {key} = {theme.spacing[key]}px
                    </CaminoText>
                  </CaminoStack>
                ))}
              </CaminoStack>
            </PreviewSection>

            <PreviewSection label="Radii and elevation">
              <CaminoStack gap="md" horizontal style={styles.wrap}>
                {(['sm', 'md', 'lg', 'xl'] as const).map((r) => (
                  <View
                    key={r}
                    style={{
                      width: spacing['5xl'],
                      height: spacing['5xl'],
                      borderRadius: radii[r],
                      backgroundColor: colors.surface,
                      borderWidth: 1,
                      borderColor: colors.borderHairline,
                      ...elevation('md'),
                    }}
                  />
                ))}
              </CaminoStack>
            </PreviewSection>
          </CaminoStack>
        </ScrollView>
      </View>
    </>
  );
}

function PreviewSection({
  label,
  children,
}: {
  label: string;
  children: import('react').ReactNode;
}) {
  return (
    <CaminoStack gap="md">
      <CaminoText variant="label">{label}</CaminoText>
      <CaminoStack gap="md">{children}</CaminoStack>
    </CaminoStack>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  swatchGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  swatch: {
    minWidth: '45%',
  },
  wrap: {
    flexWrap: 'wrap',
  },
});