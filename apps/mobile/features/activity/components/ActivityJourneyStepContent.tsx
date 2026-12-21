import type { EditorialContentBlock } from '@camino/contracts';

import {
  ActivityChallengePanel,
  ActivityJournalPanel,
  isJournalBlock,
} from '@/features/activity/components/ActivityEngagementBlocks';
import { ActivityEditorialBlock } from '@/features/activity/components/ActivityEditorialBlock';

export type ActivityJourneyStepContentProps = {
  programSlug: string;
  dayOrdinal: number;
  block: EditorialContentBlock;
};

export function ActivityJourneyStepContent({
  programSlug,
  dayOrdinal,
  block,
}: ActivityJourneyStepContentProps) {
  if (block.kind === 'challenge') {
    return (
      <ActivityChallengePanel
        programSlug={programSlug}
        dayOrdinal={dayOrdinal}
        block={block}
      />
    );
  }
  if (isJournalBlock(block)) {
    return (
      <ActivityJournalPanel
        programSlug={programSlug}
        dayOrdinal={dayOrdinal}
        block={block}
      />
    );
  }
  return <ActivityEditorialBlock block={block} embeddedInJourney />;
}
