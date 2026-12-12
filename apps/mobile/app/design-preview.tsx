import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Stack } from 'expo-router';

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
  const { colors, spacing, radii, typography, elevation } = theme;

  return (
    <>
      <Stack.Screen options={{ title: 'Design preview', headerBackTitle: 'Back' }} />
      <ScrollView
        style={[styles.flex, { backgroundColor: colors.background }]}
        contentContainerStyle={{
          padding: spacing.xl,
          gap: spacing['2xl'],
          paddingBottom: spacing['5xl'],
        }}>
        <Text style={typography.title}>Camino design tokens</Text>
        <Text style={typography.caption}>
          SPEC-03 BATCH-12 · scheme {theme.scheme} · v1.2 reference
        </Text>

        <Section label="Semantic colors" themeLabelStyle={typography.label}>
          <View style={[styles.swatchGrid, { gap: spacing.sm }]}>
            {SWATCH_KEYS.map((key) => (
              <View
                key={key}
                style={[
                  styles.swatch,
                  {
                    backgroundColor: colors[key],
                    borderRadius: radii.md,
                    borderColor: colors.border,
                    padding: spacing.sm,
                    ...elevation('sm'),
                  },
                ]}>
                <Text style={[typography.caption, { color: colors.text }]}>{key}</Text>
              </View>
            ))}
          </View>
        </Section>

        <Section label="Palette samples" themeLabelStyle={typography.label}>
          <View style={[styles.row, { gap: spacing.sm }]}>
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
          </View>
        </Section>

        <Section label="Typography scale" themeLabelStyle={typography.label}>
          <View style={{ gap: spacing.md }}>
            {TYPE_VARIANTS.map((variant) => (
              <Text key={variant} style={typography[variant]}>
                {variant}: El camino de la conciencia
              </Text>
            ))}
          </View>
        </Section>

        <Section label="Spacing scale" themeLabelStyle={typography.label}>
          <View style={{ gap: spacing.sm }}>
            {SPACING_KEYS.map((key) => (
              <View key={key} style={[styles.row, { gap: spacing.sm }]}>
                <View
                  style={{
                    width: theme.spacing[key],
                    height: spacing.lg,
                    backgroundColor: colors.accent,
                    borderRadius: radii.sm,
                  }}
                />
                <Text style={typography.caption}>
                  {key} = {theme.spacing[key]}px
                </Text>
              </View>
            ))}
          </View>
        </Section>

        <Section label="Radii & elevation" themeLabelStyle={typography.label}>
          <View style={[styles.row, { gap: spacing.md, flexWrap: 'wrap' }]}>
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
          </View>
        </Section>
      </ScrollView>
    </>
  );
}

function Section({
  label,
  themeLabelStyle,
  children,
}: {
  label: string;
  themeLabelStyle: import('react-native').TextStyle;
  children: React.ReactNode;
}) {
  const { theme } = useCaminoTheme();
  return (
    <View style={{ gap: theme.spacing.md }}>
      <Text style={themeLabelStyle}>{label}</Text>
      {children}
    </View>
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
    borderWidth: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});