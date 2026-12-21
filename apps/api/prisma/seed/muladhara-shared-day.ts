/**
 * Shared-layout builder for Muladhara days 2–21.
 * Common pedagogy lives on `principiante`; other modalities keep practice + meditation.
 * Source texts come from DOC-03.1; this file only maps them onto editorial blocks.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export type MuladharaLevelSeed = {
  practiceTitle: string;
  practiceBody: string;
  meditationTitle?: string;
  meditationBody?: string;
};

export type MuladharaSharedDaySeed = {
  ordinal: number;
  title: string;
  etapa: string;
  tema?: string | null;
  objetivo?: string | null;
  idea?: string | null;
  intro: string;
  teachings: string;
  affirmation: string;
  journal: string;
  challenge: string;
  closing?: string | null;
  references?: string | null;
  levels: {
    principiante: MuladharaLevelSeed;
    medio: MuladharaLevelSeed;
    avanzado: MuladharaLevelSeed;
    experto: MuladharaLevelSeed;
  };
};

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

function pushIf(
  blocks: BlockCreate[],
  block: BlockCreate | null,
): void {
  if (block) blocks.push(block);
}

function sharedBlocks(day: MuladharaSharedDaySeed): BlockCreate[] {
  const blocks: BlockCreate[] = [];
  let order = 0;

  blocks.push({
    kind: EditorialBlockKind.teaching,
    sortOrder: order++,
    title: 'Programa 1 · Muladhara',
    body: `Primer chakra, asociado al elemento tierra.\n\nDía ${day.ordinal} de 21 · Etapa ${day.etapa}.`,
  });

  pushIf(
    blocks,
    day.tema
      ? {
          kind: EditorialBlockKind.teaching,
          sortOrder: order++,
          title: 'Tema central',
          body: day.tema,
        }
      : null,
  );
  pushIf(
    blocks,
    day.objetivo
      ? {
          kind: EditorialBlockKind.teaching,
          sortOrder: order++,
          title: 'Objetivo del día',
          body: day.objetivo,
        }
      : null,
  );
  pushIf(
    blocks,
    day.idea
      ? {
          kind: EditorialBlockKind.teaching,
          sortOrder: order++,
          title: 'Idea central',
          body: day.idea,
        }
      : null,
  );

  blocks.push({
    kind: EditorialBlockKind.teaching,
    sortOrder: order++,
    title: 'Introducción',
    body: day.intro,
  });
  blocks.push({
    kind: EditorialBlockKind.teaching,
    sortOrder: order++,
    title: 'Enseñanzas filosóficas',
    body: day.teachings,
  });
  blocks.push({
    kind: EditorialBlockKind.affirmation,
    sortOrder: order++,
    title: 'Afirmación diaria — YO SOY',
    body: day.affirmation,
  });
  blocks.push({
    kind: EditorialBlockKind.other,
    sortOrder: order++,
    title: 'Diario de conciencia',
    body: day.journal,
  });
  blocks.push({
    kind: EditorialBlockKind.challenge,
    sortOrder: order++,
    title: 'Reto de integración',
    body: day.challenge,
  });
  pushIf(
    blocks,
    day.closing
      ? {
          kind: EditorialBlockKind.other,
          sortOrder: order++,
          title: 'Integración y mensaje de cierre',
          body: day.closing,
        }
      : null,
  );
  pushIf(
    blocks,
    day.references
      ? {
          kind: EditorialBlockKind.other,
          sortOrder: order++,
          title: 'Referencias y fuentes',
          body: day.references,
        }
      : null,
  );

  return blocks;
}

function levelBlocks(level: MuladharaLevelSeed, startOrder: number): BlockCreate[] {
  const blocks: BlockCreate[] = [
    {
      kind: EditorialBlockKind.practice,
      sortOrder: startOrder,
      title: level.practiceTitle,
      body: level.practiceBody,
    },
  ];
  if (level.meditationBody) {
    blocks.push({
      kind: EditorialBlockKind.meditation,
      sortOrder: startOrder + 1,
      title: level.meditationTitle ?? 'Meditación',
      body: level.meditationBody,
    });
  }
  return blocks;
}

export function buildMuladharaSharedDayModalities(
  day: MuladharaSharedDaySeed,
): ModalityCreate[] {
  return [
    {
      slug: EditorialModalitySlug.principiante,
      title: 'Principiante',
      blocks: {
        create: [
          ...sharedBlocks(day),
          ...levelBlocks(day.levels.principiante, 20),
        ],
      },
    },
    {
      slug: EditorialModalitySlug.medio,
      title: 'Medio',
      blocks: { create: levelBlocks(day.levels.medio, 0) },
    },
    {
      slug: EditorialModalitySlug.avanzado,
      title: 'Avanzado',
      blocks: { create: levelBlocks(day.levels.avanzado, 0) },
    },
    {
      slug: EditorialModalitySlug.experto,
      title: 'Experto',
      blocks: { create: levelBlocks(day.levels.experto, 0) },
    },
  ];
}
