import { Prisma, PrismaClient } from '@prisma/client';

import {
  buildMuladharaDay1ModalitiesCreate,
  MULADHARA_DAY_1_ORDINAL,
  MULADHARA_DAY_1_TITLE,
} from './seed/muladhara-day-1';
import {
  buildSvadhisthanaDay1ModalitiesCreate,
  SVADHISTHANA_DAY_1_ORDINAL,
  SVADHISTHANA_DAY_1_TITLE,
} from './seed/svadhisthana-day-1';
import {
  buildSvadhisthanaDay2ModalitiesCreate,
  SVADHISTHANA_DAY_2_ORDINAL,
  SVADHISTHANA_DAY_2_TITLE,
} from './seed/svadhisthana-day-2';
import {
  buildSvadhisthanaDay3ModalitiesCreate,
  SVADHISTHANA_DAY_3_ORDINAL,
  SVADHISTHANA_DAY_3_TITLE,
} from './seed/svadhisthana-day-3';
import {
  buildSvadhisthanaDay4ModalitiesCreate,
  SVADHISTHANA_DAY_4_ORDINAL,
  SVADHISTHANA_DAY_4_TITLE,
} from './seed/svadhisthana-day-4';
import {
  buildSvadhisthanaDay5ModalitiesCreate,
  SVADHISTHANA_DAY_5_ORDINAL,
  SVADHISTHANA_DAY_5_TITLE,
} from './seed/svadhisthana-day-5';
import {
  buildSvadhisthanaDay6ModalitiesCreate,
  SVADHISTHANA_DAY_6_ORDINAL,
  SVADHISTHANA_DAY_6_TITLE,
} from './seed/svadhisthana-day-6';
import {
  buildSvadhisthanaDay7ModalitiesCreate,
  SVADHISTHANA_DAY_7_ORDINAL,
  SVADHISTHANA_DAY_7_TITLE,
} from './seed/svadhisthana-day-7';

export const SVADHISTHANA_PROGRAM_SLUG = 'svadhisthana';

/**
 * Stable program slug (SPEC-03 tests/spikes + SPEC-04 product demo).
 * `seedEditorialFixture` name kept for e2e imports; content is Muladhara day-1 demo (DOC-03.1 §4.1).
 */
export const EDITORIAL_FIXTURE_PROGRAM_SLUG = 'muladhara';

const MULADHARA_PROGRAM_TITLE = 'Muladhara';
const MULADHARA_PROGRAM_DESCRIPTION =
  'Programa 1 — raíz y seguridad interior. Demo SPEC-04: jornada 1 con cuatro modalidades (DOC-03.1 §4.1).';

const prisma = new PrismaClient();

const SVADHISTHANA_PROGRAM_TITLE = 'Svadhisthana';
const SVADHISTHANA_PROGRAM_DESCRIPTION =
  'Programa 2 — chakra sacro. Etapa Reconocer: jornadas 1–7 integradas (DOC-03.2).';

type DaySeed = {
  ordinal: number;
  title: string;
  modalities: Prisma.EditorialDayModalityCreateWithoutDayInput[];
};

async function seedProgramDays(
  slug: string,
  title: string,
  description: string,
  days: DaySeed[],
): Promise<void> {
  const program = await prisma.editorialProgram.upsert({
    where: { slug },
    create: { slug, title, description },
    update: { title, description },
  });

  await prisma.editorialDay.deleteMany({ where: { programId: program.id } });

  for (const day of days) {
    await prisma.editorialDay.create({
      data: {
        programId: program.id,
        ordinal: day.ordinal,
        title: day.title,
        modalities: { create: day.modalities },
      },
    });
  }
}

export async function seedEditorialFixture(): Promise<void> {
  await seedProgramDays(
    EDITORIAL_FIXTURE_PROGRAM_SLUG,
    MULADHARA_PROGRAM_TITLE,
    MULADHARA_PROGRAM_DESCRIPTION,
    [
      {
        ordinal: MULADHARA_DAY_1_ORDINAL,
        title: MULADHARA_DAY_1_TITLE,
        modalities: buildMuladharaDay1ModalitiesCreate(),
      },
    ],
  );

  await seedProgramDays(
    SVADHISTHANA_PROGRAM_SLUG,
    SVADHISTHANA_PROGRAM_TITLE,
    SVADHISTHANA_PROGRAM_DESCRIPTION,
    [
      {
        ordinal: SVADHISTHANA_DAY_1_ORDINAL,
        title: SVADHISTHANA_DAY_1_TITLE,
        modalities: buildSvadhisthanaDay1ModalitiesCreate(),
      },
      {
        ordinal: SVADHISTHANA_DAY_2_ORDINAL,
        title: SVADHISTHANA_DAY_2_TITLE,
        modalities: buildSvadhisthanaDay2ModalitiesCreate(),
      },
      {
        ordinal: SVADHISTHANA_DAY_3_ORDINAL,
        title: SVADHISTHANA_DAY_3_TITLE,
        modalities: buildSvadhisthanaDay3ModalitiesCreate(),
      },
      {
        ordinal: SVADHISTHANA_DAY_4_ORDINAL,
        title: SVADHISTHANA_DAY_4_TITLE,
        modalities: buildSvadhisthanaDay4ModalitiesCreate(),
      },
      {
        ordinal: SVADHISTHANA_DAY_5_ORDINAL,
        title: SVADHISTHANA_DAY_5_TITLE,
        modalities: buildSvadhisthanaDay5ModalitiesCreate(),
      },
      {
        ordinal: SVADHISTHANA_DAY_6_ORDINAL,
        title: SVADHISTHANA_DAY_6_TITLE,
        modalities: buildSvadhisthanaDay6ModalitiesCreate(),
      },
      {
        ordinal: SVADHISTHANA_DAY_7_ORDINAL,
        title: SVADHISTHANA_DAY_7_TITLE,
        modalities: buildSvadhisthanaDay7ModalitiesCreate(),
      },
    ],
  );
}

async function main(): Promise<void> {
  await seedEditorialFixture();
  const counts = await Promise.all([
    prisma.editorialProgram.count(),
    prisma.editorialDay.count(),
    prisma.editorialDayModality.count(),
    prisma.editorialMediaReference.count(),
  ]);
  console.log(
    `Editorial seed OK — programs: ${counts[0]}, days: ${counts[1]}, modalities: ${counts[2]}, mediaRefs: ${counts[3]}`,
  );
}

if (require.main === module) {
  main()
    .catch((e: unknown) => {
      console.error(e);
      process.exit(1);
    })
    .finally(() => prisma.$disconnect());
}