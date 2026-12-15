import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const SPIKE_LINKS = [
  { href: '/design-preview', label: 'Design preview (SPEC-03)', batch: 'BATCH-12' },
  { href: '/spikes/two', label: 'Spike API', batch: 'BATCH-05' },
  { href: '/spikes/reanimated', label: 'Spike motion (Reanimated)', batch: 'BATCH-06' },
  { href: '/spikes/skia-home', label: 'Skia Home', batch: 'BATCH-07' },
  { href: '/spikes/skia-activity', label: 'Skia Actividad', batch: 'BATCH-07' },
  { href: '/spikes/chakra-energy', label: 'Chakra energy FX (Visual Lab)', batch: 'STAGE-04' },
  { href: '/spikes/spike-audio', label: 'Spike audio', batch: 'BATCH-08' },
  { href: '/spikes/spike-video', label: 'Spike video', batch: 'BATCH-08' },
  { href: '/spikes/media-api', label: 'Media API (fixtures)', batch: 'BATCH-13' },
  { href: '/spikes/storage-check', label: 'Storage check', batch: 'BATCH-15' },
  { href: '/spikes/content-api', label: 'Content API', batch: 'BATCH-15' },
  {
    href: {
      pathname: '/activity/[programSlug]/[dayOrdinal]',
      params: { programSlug: 'muladhara', dayOrdinal: '1' },
    },
    label: 'Actividad producto día 1',
    batch: 'BATCH-19',
  },
] as const;

/**
 * Hub SPEC-02: lista de spikes; cada ruta vive en este stack (no en tabs con href: null).
 */
export default function SpikesHubScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Spikes SPEC-02</Text>
      <Text style={styles.hint}>
        Elige un experimento. Audio y vídeo están al final de la lista (BATCH-08).
      </Text>
      <View style={styles.list}>
        {SPIKE_LINKS.map((item) => (
          <Link key={item.label} href={item.href} asChild>
            <Pressable style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
              <Text style={styles.rowLabel}>{item.label}</Text>
              <Text style={styles.rowMeta}>{item.batch}</Text>
            </Pressable>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
  },
  hint: {
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.75,
    lineHeight: 20,
    marginBottom: 8,
  },
  list: {
    gap: 10,
  },
  row: {
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  rowPressed: {
    opacity: 0.85,
  },
  rowLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  rowMeta: {
    marginTop: 4,
    fontSize: 12,
    color: '#64748b',
  },
});