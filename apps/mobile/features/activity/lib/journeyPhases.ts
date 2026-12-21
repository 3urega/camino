/**
 * Capa de presentación provisional: asigna fases y reordena bloques API sin mutar seed/BD.
 * Alineado con D4/D10/D18/D21 del modelo editorial (§10 EDITORIAL-EXPERIENCE-MODEL).
 * Pendiente validación humana D1–D21. Ver docs/design/EXPERIENCE-PHASED-JOURNEY-v1.0.md.
 */
import type { EditorialContentBlock } from '@camino/contracts';

import { blockKindLabel } from '@/features/activity/lib/blockKindLabel';

const JOURNAL_TITLE_MARK = 'diario de conciencia';

function isJournalBlock(block: EditorialContentBlock): boolean {
  return (block.title?.trim().toLowerCase() ?? '').includes(JOURNAL_TITLE_MARK);
}

export type JourneyPhase =
  | 'prepare'
  | 'comprehend'
  | 'experiment'
  | 'integrate'
  | 'close';

export const JOURNEY_PHASE_ORDER: JourneyPhase[] = [
  'prepare',
  'comprehend',
  'experiment',
  'integrate',
  'close',
];

export const JOURNEY_PHASE_LABEL: Record<JourneyPhase, string> = {
  prepare: 'Preparar',
  comprehend: 'Comprender',
  experiment: 'Experimentar',
  integrate: 'Integrar',
  close: 'Cerrar',
};

export type JourneyBuildContext = {
  usesSharedDayPedagogy: boolean;
};

export type JourneyOrientationSection = {
  heading: string;
  body: string;
};

export type JourneyStepPresentation =
  | { mode: 'block' }
  | { mode: 'orientation'; sections: JourneyOrientationSection[] };

export const ORIENTATION_STEP_TITLE = 'Tema y objetivo';

export type ClassifiedJourneyStep = {
  id: string;
  position: number;
  title: string;
  block: EditorialContentBlock;
  phase: JourneyPhase;
  presentation?: JourneyStepPresentation;
};

function normalizeTitle(title: string | null | undefined): string {
  return (title ?? '').trim().toLowerCase();
}

function hasClosingMessage(blocks: EditorialContentBlock[]): boolean {
  return blocks.some(
    (b) => normalizeTitle(b.title) === 'integración y mensaje de cierre',
  );
}

function isAffirmationBlock(block: EditorialContentBlock): boolean {
  return block.kind === 'affirmation';
}

function isReferencesBlock(block: EditorialContentBlock): boolean {
  return normalizeTitle(block.title) === 'referencias y fuentes';
}

function isClosingBlock(block: EditorialContentBlock): boolean {
  return normalizeTitle(block.title) === 'integración y mensaje de cierre';
}

/** Cabecera de programa en seed compartido — no es paso del recorrido (modelo §4, D2). */
export function isProgramHeaderBlock(block: EditorialContentBlock): boolean {
  const title = normalizeTitle(block.title);
  return (
    title.startsWith('programa 1 · muladhara') ||
    title.startsWith('programa 2 · svadhisthana')
  );
}

function isEtapaOrientationBlock(block: EditorialContentBlock): boolean {
  return normalizeTitle(block.title).startsWith('etapa ·');
}

function isOrientationSectionBlock(block: EditorialContentBlock): boolean {
  const title = normalizeTitle(block.title);
  return title === 'tema central' || title === 'objetivo del día' || title === 'idea central';
}

function shouldMergeAsOrientationStep(block: EditorialContentBlock, phase: JourneyPhase): boolean {
  return (
    phase === 'prepare' &&
    (isOrientationSectionBlock(block) || isEtapaOrientationBlock(block))
  );
}

function collapseSharedLayoutSteps(
  steps: ClassifiedJourneyStep[],
  ctx: JourneyBuildContext,
): ClassifiedJourneyStep[] {
  if (!ctx.usesSharedDayPedagogy) return steps;

  const collapsed: ClassifiedJourneyStep[] = [];
  let index = 0;

  while (index < steps.length) {
    const step = steps[index];

    if (isProgramHeaderBlock(step.block)) {
      index++;
      continue;
    }

    if (shouldMergeAsOrientationStep(step.block, step.phase)) {
      const sections: JourneyOrientationSection[] = [];
      const mergedIds: string[] = [];
      let sortOrder = step.block.sortOrder;

      while (
        index < steps.length &&
        shouldMergeAsOrientationStep(steps[index].block, steps[index].phase)
      ) {
        const block = steps[index].block;
        sections.push({
          heading: block.title?.trim() || ORIENTATION_STEP_TITLE,
          body: block.body?.trim() || '',
        });
        mergedIds.push(block.id);
        sortOrder = Math.min(sortOrder, block.sortOrder);
        index++;
      }

      const compositeId = mergedIds.join(':');
      collapsed.push({
        id: compositeId,
        position: 0,
        title: ORIENTATION_STEP_TITLE,
        phase: 'prepare',
        block: {
          id: mergedIds[0] ?? compositeId,
          kind: 'teaching',
          sortOrder,
          title: ORIENTATION_STEP_TITLE,
          body: sections
            .filter((s) => s.body.length > 0)
            .map((s) => `${s.heading}\n${s.body}`)
            .join('\n\n'),
          mediaRefs: [],
        },
        presentation: { mode: 'orientation', sections },
      });
      continue;
    }

    collapsed.push(step);
    index++;
  }

  return collapsed.map((step, position) => ({
    ...step,
    position: position + 1,
  }));
}

/** Secondary order inside each phase (editorial model), before `sortOrder` tie-break. */
function withinPhaseRank(block: EditorialContentBlock, phase: JourneyPhase): number {
  const title = normalizeTitle(block.title);

  if (phase === 'prepare') {
    if (title.startsWith('programa ')) return 0;
    if (title.startsWith('etapa ·')) return 1;
    if (title === 'tema central') return 2;
    if (title === 'objetivo del día') return 3;
    if (title === 'idea central') return 4;
    return 50;
  }

  if (phase === 'comprehend') {
    if (title === 'introducción') return 0;
    if (title === 'enseñanza central') return 1;
    if (title === 'enseñanzas filosóficas') return 2;
    if (isReferencesBlock(block)) return 3;
    if (block.kind === 'teaching') return 10;
    return 50;
  }

  if (phase === 'experiment') {
    if (block.kind === 'practice') return 0;
    if (block.kind === 'meditation') return 1;
    if (block.kind === 'other') return 2;
    return 50;
  }

  if (phase === 'integrate') {
    if (isJournalBlock(block)) return 0;
    if (block.kind === 'challenge') return 1;
    if (isAffirmationBlock(block)) return 2;
    if (block.kind === 'other') return 3;
    return 50;
  }

  if (phase === 'close') {
    if (isClosingBlock(block)) return 0;
    if (isAffirmationBlock(block)) return 0;
    return 50;
  }

  return 50;
}

function classifySharedLayoutPhase(
  block: EditorialContentBlock,
  hasClosing: boolean,
): JourneyPhase {
  const title = normalizeTitle(block.title);

  if (
    title.startsWith('programa 1 · muladhara') ||
    title.startsWith('programa 2 · svadhisthana') ||
    title === 'tema central' ||
    title === 'objetivo del día' ||
    title === 'idea central' ||
    title.startsWith('etapa ·')
  ) {
    return 'prepare';
  }

  if (
    title === 'introducción' ||
    title === 'enseñanzas filosóficas' ||
    title === 'enseñanza central' ||
    isReferencesBlock(block)
  ) {
    return 'comprehend';
  }

  if (block.kind === 'practice' || block.kind === 'meditation') {
    return 'experiment';
  }

  if (isClosingBlock(block)) {
    return 'close';
  }

  if (isJournalBlock(block) || block.kind === 'challenge') {
    return 'integrate';
  }

  if (isAffirmationBlock(block)) {
    return hasClosing ? 'integrate' : 'close';
  }

  return 'comprehend';
}

function classifyPerModalityPhase(block: EditorialContentBlock): JourneyPhase {
  if (block.kind === 'teaching') {
    return 'comprehend';
  }
  if (block.kind === 'practice' || block.kind === 'meditation') {
    return 'experiment';
  }
  if (block.kind === 'other' && !isJournalBlock(block)) {
    return 'experiment';
  }
  if (block.kind === 'challenge' || isJournalBlock(block)) {
    return 'integrate';
  }
  if (isAffirmationBlock(block)) {
    return 'close';
  }
  return 'comprehend';
}

export function classifyBlockPhase(
  block: EditorialContentBlock,
  ctx: JourneyBuildContext,
  hasClosing: boolean,
): JourneyPhase {
  if (ctx.usesSharedDayPedagogy) {
    return classifySharedLayoutPhase(block, hasClosing);
  }
  return classifyPerModalityPhase(block);
}

export function buildClassifiedJourneySteps(
  blocks: EditorialContentBlock[],
  ctx: JourneyBuildContext,
): ClassifiedJourneyStep[] {
  const hasClosing = hasClosingMessage(blocks);
  const classified = blocks.map((block) => ({
    block,
    phase: classifyBlockPhase(block, ctx, hasClosing),
  }));

  const useEditorialWithinPhaseOrder = ctx.usesSharedDayPedagogy;

  classified.sort((a, b) => {
    const phaseDiff =
      JOURNEY_PHASE_ORDER.indexOf(a.phase) - JOURNEY_PHASE_ORDER.indexOf(b.phase);
    if (phaseDiff !== 0) return phaseDiff;
    if (useEditorialWithinPhaseOrder) {
      const rankDiff =
        withinPhaseRank(a.block, a.phase) - withinPhaseRank(b.block, b.phase);
      if (rankDiff !== 0) return rankDiff;
    }
    return a.block.sortOrder - b.block.sortOrder;
  });

  const steps = classified.map((item, index) => ({
    id: item.block.id,
    position: index + 1,
    title: item.block.title?.trim() || blockKindLabel(item.block.kind),
    block: item.block,
    phase: item.phase,
    presentation: { mode: 'block' } as const,
  }));

  return collapseSharedLayoutSteps(steps, ctx);
}

export type JourneyPhaseSection = {
  phase: JourneyPhase;
  label: string;
  steps: ClassifiedJourneyStep[];
};

export function groupJourneyStepsByPhase(
  steps: ClassifiedJourneyStep[],
): JourneyPhaseSection[] {
  const sections: JourneyPhaseSection[] = [];
  for (const phase of JOURNEY_PHASE_ORDER) {
    const phaseSteps = steps.filter((s) => s.phase === phase);
    if (phaseSteps.length === 0) continue;
    sections.push({
      phase,
      label: JOURNEY_PHASE_LABEL[phase],
      steps: phaseSteps,
    });
  }
  return sections;
}