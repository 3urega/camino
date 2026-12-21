import type { EditorialContentBlock } from '@camino/contracts';
import { StyleSheet } from 'react-native';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoSurface } from '@/components/ui/CaminoSurface';
import { CaminoText } from '@/components/ui/CaminoText';
import { ActivityEditorialAudioPlayer } from '@/features/activity/components/ActivityEditorialAudioPlayer';
import { ActivityEditorialImage } from '@/features/activity/components/ActivityEditorialImage';
import { ActivityEditorialVideoPlayer } from '@/features/activity/components/ActivityEditorialVideoPlayer';
import { blockKindLabel } from '@/features/activity/lib/blockKindLabel';

export type ActivityEditorialBlockProps = {
  block: EditorialContentBlock;
  /** Inside journey glass card: no nested surface or duplicate title. */
  embeddedInJourney?: boolean;
};

export function ActivityEditorialBlock({
  block,
  embeddedInJourney = false,
}: ActivityEditorialBlockProps) {
  const kind = block.kind;
  const imageRefs = block.mediaRefs.filter((r) => r.mediaType === 'image');
  const audioRefs = block.mediaRefs.filter((r) => r.mediaType === 'audio');
  const videoRefs = block.mediaRefs.filter((r) => r.mediaType === 'video');
  const bodyVariant = kind === 'affirmation' ? 'affirmation' : 'body';
  const bodyColor = kind === 'affirmation' ? undefined : 'textSecondary';

  const inner = (
      <CaminoStack gap="sm">
        {!embeddedInJourney ? (
          <CaminoText variant="caption" color="textMuted">
            {blockKindLabel(kind)}
          </CaminoText>
        ) : null}
        {!embeddedInJourney && block.title?.trim() ? (
          <CaminoText variant="subtitle">{block.title.trim()}</CaminoText>
        ) : null}
        {imageRefs.map((ref, index) => (
          <ActivityEditorialImage key={`img-${ref.relativePath}-${index}`} mediaRef={ref} />
        ))}
        {block.body?.trim() ? (
          <CaminoText variant={bodyVariant} color={bodyColor} style={styles.body}>
            {block.body.trim()}
          </CaminoText>
        ) : null}
        {audioRefs.map((ref, index) => (
          <ActivityEditorialAudioPlayer key={`aud-${ref.relativePath}-${index}`} mediaRef={ref} />
        ))}
        {videoRefs.map((ref, index) => (
          <ActivityEditorialVideoPlayer key={`vid-${ref.relativePath}-${index}`} mediaRef={ref} />
        ))}
      </CaminoStack>
  );

  if (embeddedInJourney) {
    return inner;
  }

  return <CaminoSurface muted bordered>{inner}</CaminoSurface>;
}

const styles = StyleSheet.create({
  body: {
    lineHeight: 22,
  },
});