import { ScrollView, StyleSheet, View } from 'react-native';
import { Stack } from 'expo-router';

import { CaminoButton, CaminoStack, CaminoSurface, CaminoText } from '@/components/ui';
import { colorPalette } from '@/theme/tokens/colors';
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

const TYPE_VARIANTS = ['display', 'title', 'subtitle', 'body', 'caption', 'label'] as const;

export default function DesignPreviewScreen() {
  const { theme } = useCaminoTheme();
  const { colors, spacing, radii, elevation } = theme;

  return (
    <>
      <Stack.Screen options={{ title: 'Design preview', headerBackTitle: 'Back' }} />
      <ScrollView
        style={[styles.flex, { backgroundColor: colors.background }]}
        contentContainerStyle={{
          padding: spacing.xl,
          paddingBottom: spacing['5xl'],
        }}>
        <CaminoStack gap="2xl">
          <CaminoStack gap="sm">
            <CaminoText variant="title">Camino design tokens</CaminoText>
            <CaminoText variant="caption">
              SPEC-03 BATCH-12 · scheme {theme.scheme} · v1.2 reference
            </CaminoText>
          </CaminoStack>

          <PreviewSection label="UI components">
            <CaminoSurface>
              <CaminoStack gap="md">
                <CaminoText variant="subtitle">Buttons</CaminoText>
                <CaminoStack gap="sm" horizontal>
                  <CaminoButton label="Primary" variant="primary" />
                  <CaminoButton label="Secondary" variant="secondary" />
                </CaminoStack>
                <CaminoButton label="Disabled primary" variant="primary" disabled />
              </CaminoStack>
            </CaminoSurface>
            <CaminoSurface muted elevation="none">
              <CaminoText variant="body">
                Surface muted: contenedor para bloques de contenido editorial.
              </CaminoText>
            </CaminoSurface>
            <CaminoSurface elevated elevation="md">
              <CaminoText variant="caption">Surface elevated + elevation md</CaminoText>
            </CaminoSurface>
          </PreviewSection>

          <PreviewSection label="Semantic colors">
            <View style={[styles.swatchGrid, { gap: spacing.sm }]}>
              {SWATCH_KEYS.map((key) => (
                <CaminoSurface
                  key={key}
                  elevation="sm"
                  style={[
                    styles.swatch,
                    {
                      backgroundColor: colors[key],
                      padding: spacing.sm,
                      borderColor: colors.border,
                    },
                  ]}>
                  <CaminoText variant="caption" color="text">
                    {key}
                  </CaminoText>
                </CaminoSurface>
              ))}
            </View>
          </PreviewSection>

          <PreviewSection label="Palette samples">
            <CaminoStack gap="sm" horizontal>
              {(['slate900', 'amber400', 'rose400', 'indigo400'] as const).map((key) => (
                <View
                  key={key}
                  style={{
                    width: spacing['4xl'],
                    height: spacing['4xl'],
                    borderRadius: radii.full,
                    backgroundColor: colorPalette[key],
                  }}
                />
              ))}
            </CaminoStack>
          </PreviewSection>

          <PreviewSection label="Typography scale">
            <CaminoStack gap="md">
              {TYPE_VARIANTS.map((variant) => (
                <CaminoText key={variant} variant={variant}>
                  {variant}: El camino de la conciencia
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
                    borderColor: colors.border,
                    ...elevation('md'),
                  }}
                />
              ))}
            </CaminoStack>
          </PreviewSection>
        </CaminoStack>
      </ScrollView>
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