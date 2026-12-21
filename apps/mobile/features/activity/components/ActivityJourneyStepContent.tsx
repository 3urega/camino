import {
  ActivityChallengePanel,
  ActivityJournalPanel,
  isJournalBlock,
} from '@/features/activity/components/ActivityEngagementBlocks';
import { ActivityEditorialBlock } from '@/features/activity/components/ActivityEditorialBlock';
import { ActivityOrientationSections } from '@/features/activity/components/ActivityOrientationSections';
import type { JourneyStep } from '@/features/activity/lib/journeySteps';

export type ActivityJourneyStepContentProps = {
  programSlug: string;
  dayOrdinal: number;
  step: JourneyStep;
};

export function ActivityJourneyStepContent({
  programSlug,
  dayOrdinal,
  step,
}: ActivityJourneyStepContentProps) {
  const { block } = step;

  if (step.presentation?.mode === 'orientation') {
    return <ActivityOrientationSections sections={step.presentation.sections} />;
  }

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
