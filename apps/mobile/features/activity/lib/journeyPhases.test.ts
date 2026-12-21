import type { EditorialContentBlock } from '@camino/contracts';
import { describe, expect, it } from 'vitest';

import {
  ORIENTATION_STEP_TITLE,
  buildClassifiedJourneySteps,
  isProgramHeaderBlock,
} from '@/features/activity/lib/journeyPhases';

function block(
  partial: Pick<EditorialContentBlock, 'id' | 'title' | 'body'> &
    Partial<Pick<EditorialContentBlock, 'kind' | 'sortOrder'>>,
): EditorialContentBlock {
  return {
    kind: 'teaching',
    sortOrder: 0,
    mediaRefs: [],
    ...partial,
  };
}

describe('buildClassifiedJourneySteps — layout compartido Muladhara', () => {
  const ctx = { usesSharedDayPedagogy: true };

  const day2PrepareBlocks: EditorialContentBlock[] = [
    block({
      id: 'hdr',
      sortOrder: 0,
      title: 'Programa 1 · Muladhara',
      body: 'Primer chakra…\n\nDía 2 de 21 · Etapa 1 · Reconocer.',
    }),
    block({
      id: 'tema',
      sortOrder: 1,
      title: 'Tema central',
      body: 'Cuerpo y conciencia corporal.',
    }),
    block({
      id: 'obj',
      sortOrder: 2,
      title: 'Objetivo del día',
      body: 'aprender a escuchar el cuerpo.',
    }),
    block({
      id: 'intro',
      sortOrder: 3,
      title: 'Introducción',
      body: 'Vivimos gran parte del tiempo en nuestra mente…',
    }),
  ];

  it('excludes program header from steps', () => {
    expect(isProgramHeaderBlock(day2PrepareBlocks[0])).toBe(true);
    const steps = buildClassifiedJourneySteps(day2PrepareBlocks, ctx);
    expect(steps.some((s) => s.title.startsWith('Programa 1'))).toBe(false);
  });

  it('merges tema + objetivo into one ORIENTATION step (D2)', () => {
    const steps = buildClassifiedJourneySteps(day2PrepareBlocks, ctx);
    expect(steps).toHaveLength(2);
    expect(steps[0].title).toBe(ORIENTATION_STEP_TITLE);
    expect(steps[0].presentation).toEqual({
      mode: 'orientation',
      sections: [
        { heading: 'Tema central', body: 'Cuerpo y conciencia corporal.' },
        { heading: 'Objetivo del día', body: 'aprender a escuchar el cuerpo.' },
      ],
    });
    expect(steps[1].title).toBe('Introducción');
  });
});