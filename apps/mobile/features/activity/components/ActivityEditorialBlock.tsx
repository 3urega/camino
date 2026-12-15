import type { EditorialContentBlock } from '@camino/contracts';
import { StyleSheet, View } from 'react-native';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoSurface } from '@/components/ui/CaminoSurface';
import { CaminoText } from '@/components/ui/CaminoText';
import { blockKindLabel } from '@/features/activity/lib/blockKindLabel';

export type ActivityEditorialBlockProps = {
  block: EditorialContentBlock;
};

function mediaPlaceholderLine(block: EditorialContentBlock): string | null {
  if (block.mediaRefs.length === 0) return null;
  const types = [...new Set(block.mediaRefs.map((r) => r.mediaType))];
  const labels = types.map((t) => {
    if (t === 'audio') return 'Audio';
    if (t === 'video') return 'Vídeo';
    return 'Imagen';
  });
  return `${labels.join(' · ')} disponible (reproducción en BATCH-20)`;
}

export function ActivityEditorialBlock({ block }: ActivityEditorialBlockProps) {
  const kind = block.kind;
  const mediaLine = mediaPlaceholderLine(block);
  const bodyVariant = kind === 'affirmation' ? 'affirmation' : 'body';
  const bodyColor = kind === 'affirmation' ? undefined : 'textSecondary';

  return (
    <CaminoSurface muted bordered>
      <CaminoStack gap="sm">
        <CaminoText variant="caption" color="textMuted">
          {blockKindLabel(kind)}
        </CaminoText>
        {block.title?.trim() ? (
          <CaminoText variant="subtitle">{block.title.trim()}</CaminoText>
        ) : null}
        {block.body?.trim() ? (
          <CaminoText variant={bodyVariant} color={bodyColor} style={styles.body}>
            {block.body.trim()}
          </CaminoText>
        ) : null}
        {mediaLine ? (
          <CaminoText variant="caption" color="textMuted">
            {mediaLine}
          </CaminoText>
        ) : null}
      </CaminoStack>
    </CaminoSurface>
  );
}

const styles = StyleSheet.create({
  body: {
    lineHeight: 22,
  },
});