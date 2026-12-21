import { Prisma, PrismaClient } from '@prisma/client';

import {
  buildMuladharaDay1ModalitiesCreate,
  MULADHARA_DAY_1_ORDINAL,
  MULADHARA_DAY_1_TITLE,
} from './seed/muladhara-day-1';
import {
  buildMuladharaDay2ModalitiesCreate,
  MULADHARA_DAY_2_ORDINAL,
  MULADHARA_DAY_2_TITLE,
} from './seed/muladhara-day-2';
import {
  buildMuladharaDay3ModalitiesCreate,
  MULADHARA_DAY_3_ORDINAL,
  MULADHARA_DAY_3_TITLE,
} from './seed/muladhara-day-3';
import {
  buildMuladharaDay4ModalitiesCreate,
  MULADHARA_DAY_4_ORDINAL,
  MULADHARA_DAY_4_TITLE,
} from './seed/muladhara-day-4';
import {
  buildMuladharaDay5ModalitiesCreate,
  MULADHARA_DAY_5_ORDINAL,
  MULADHARA_DAY_5_TITLE,
} from './seed/muladhara-day-5';
import {
  buildMuladharaDay6ModalitiesCreate,
  MULADHARA_DAY_6_ORDINAL,
  MULADHARA_DAY_6_TITLE,
} from './seed/muladhara-day-6';
import {
  buildMuladharaDay7ModalitiesCreate,
  MULADHARA_DAY_7_ORDINAL,
  MULADHARA_DAY_7_TITLE,
} from './seed/muladhara-day-7';
import {
  buildMuladharaDay8ModalitiesCreate,
  MULADHARA_DAY_8_ORDINAL,
  MULADHARA_DAY_8_TITLE,
} from './seed/muladhara-day-8';
import {
  buildMuladharaDay9ModalitiesCreate,
  MULADHARA_DAY_9_ORDINAL,
  MULADHARA_DAY_9_TITLE,
} from './seed/muladhara-day-9';
import {
  buildMuladharaDay10ModalitiesCreate,
  MULADHARA_DAY_10_ORDINAL,
  MULADHARA_DAY_10_TITLE,
} from './seed/muladhara-day-10';
import {
  buildMuladharaDay11ModalitiesCreate,
  MULADHARA_DAY_11_ORDINAL,
  MULADHARA_DAY_11_TITLE,
} from './seed/muladhara-day-11';
import {
  buildMuladharaDay12ModalitiesCreate,
  MULADHARA_DAY_12_ORDINAL,
  MULADHARA_DAY_12_TITLE,
} from './seed/muladhara-day-12';
import {
  buildMuladharaDay13ModalitiesCreate,
  MULADHARA_DAY_13_ORDINAL,
  MULADHARA_DAY_13_TITLE,
} from './seed/muladhara-day-13';
import {
  buildMuladharaDay14ModalitiesCreate,
  MULADHARA_DAY_14_ORDINAL,
  MULADHARA_DAY_14_TITLE,
} from './seed/muladhara-day-14';
import {
  buildMuladharaDay15ModalitiesCreate,
  MULADHARA_DAY_15_ORDINAL,
  MULADHARA_DAY_15_TITLE,
} from './seed/muladhara-day-15';
import {
  buildMuladharaDay16ModalitiesCreate,
  MULADHARA_DAY_16_ORDINAL,
  MULADHARA_DAY_16_TITLE,
} from './seed/muladhara-day-16';
import {
  buildMuladharaDay17ModalitiesCreate,
  MULADHARA_DAY_17_ORDINAL,
  MULADHARA_DAY_17_TITLE,
} from './seed/muladhara-day-17';
import {
  buildMuladharaDay18ModalitiesCreate,
  MULADHARA_DAY_18_ORDINAL,
  MULADHARA_DAY_18_TITLE,
} from './seed/muladhara-day-18';
import {
  buildMuladharaDay19ModalitiesCreate,
  MULADHARA_DAY_19_ORDINAL,
  MULADHARA_DAY_19_TITLE,
} from './seed/muladhara-day-19';
import {
  buildMuladharaDay20ModalitiesCreate,
  MULADHARA_DAY_20_ORDINAL,
  MULADHARA_DAY_20_TITLE,
} from './seed/muladhara-day-20';
import {
  buildMuladharaDay21ModalitiesCreate,
  MULADHARA_DAY_21_ORDINAL,
  MULADHARA_DAY_21_TITLE,
} from './seed/muladhara-day-21';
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
import {
  buildSvadhisthanaDay8ModalitiesCreate,
  SVADHISTHANA_DAY_8_ORDINAL,
  SVADHISTHANA_DAY_8_TITLE,
} from './seed/svadhisthana-day-8';
import {
  buildSvadhisthanaDay9ModalitiesCreate,
  SVADHISTHANA_DAY_9_ORDINAL,
  SVADHISTHANA_DAY_9_TITLE,
} from './seed/svadhisthana-day-9';
import {
  buildSvadhisthanaDay10ModalitiesCreate,
  SVADHISTHANA_DAY_10_ORDINAL,
  SVADHISTHANA_DAY_10_TITLE,
} from './seed/svadhisthana-day-10';
import {
  buildSvadhisthanaDay11ModalitiesCreate,
  SVADHISTHANA_DAY_11_ORDINAL,
  SVADHISTHANA_DAY_11_TITLE,
} from './seed/svadhisthana-day-11';
import {
  buildSvadhisthanaDay12ModalitiesCreate,
  SVADHISTHANA_DAY_12_ORDINAL,
  SVADHISTHANA_DAY_12_TITLE,
} from './seed/svadhisthana-day-12';
import {
  buildSvadhisthanaDay13ModalitiesCreate,
  SVADHISTHANA_DAY_13_ORDINAL,
  SVADHISTHANA_DAY_13_TITLE,
} from './seed/svadhisthana-day-13';
import {
  buildSvadhisthanaDay14ModalitiesCreate,
  SVADHISTHANA_DAY_14_ORDINAL,
  SVADHISTHANA_DAY_14_TITLE,
} from './seed/svadhisthana-day-14';
import {
  buildSvadhisthanaDay15ModalitiesCreate,
  SVADHISTHANA_DAY_15_ORDINAL,
  SVADHISTHANA_DAY_15_TITLE,
} from './seed/svadhisthana-day-15';
import {
  buildSvadhisthanaDay16ModalitiesCreate,
  SVADHISTHANA_DAY_16_ORDINAL,
  SVADHISTHANA_DAY_16_TITLE,
} from './seed/svadhisthana-day-16';
import {
  buildSvadhisthanaDay17ModalitiesCreate,
  SVADHISTHANA_DAY_17_ORDINAL,
  SVADHISTHANA_DAY_17_TITLE,
} from './seed/svadhisthana-day-17';
import {
  buildSvadhisthanaDay18ModalitiesCreate,
  SVADHISTHANA_DAY_18_ORDINAL,
  SVADHISTHANA_DAY_18_TITLE,
} from './seed/svadhisthana-day-18';
import {
  buildSvadhisthanaDay19ModalitiesCreate,
  SVADHISTHANA_DAY_19_ORDINAL,
  SVADHISTHANA_DAY_19_TITLE,
} from './seed/svadhisthana-day-19';
import {
  buildSvadhisthanaDay20ModalitiesCreate,
  SVADHISTHANA_DAY_20_ORDINAL,
  SVADHISTHANA_DAY_20_TITLE,
} from './seed/svadhisthana-day-20';
import {
  buildSvadhisthanaDay21ModalitiesCreate,
  SVADHISTHANA_DAY_21_ORDINAL,
  SVADHISTHANA_DAY_21_TITLE,
} from './seed/svadhisthana-day-21';
import {
  buildPlanBDay1ModalitiesCreate,
  PLAN_B_DAY_1_ORDINAL,
  PLAN_B_PROGRAMS,
} from './seed/plan-b-program-day-1';

export const SVADHISTHANA_PROGRAM_SLUG = 'svadhisthana';

/**
 * Stable program slug (SPEC-03 tests/spikes + SPEC-04/05 editorial content).
 * `seedEditorialFixture` name kept for e2e imports; Muladhara now seeds days 1–21 (DOC-03.1).
 */
export const EDITORIAL_FIXTURE_PROGRAM_SLUG = 'muladhara';

const MULADHARA_PROGRAM_TITLE = 'Muladhara';
const MULADHARA_PROGRAM_DESCRIPTION =
  'Programa 1 — raíz y seguridad interior. Jornadas 1–21 con cuatro modalidades (DOC-03.1).';

const prisma = new PrismaClient();

const SVADHISTHANA_PROGRAM_TITLE = 'Svadhisthana';
const SVADHISTHANA_PROGRAM_DESCRIPTION =
  'Programa 2 — chakra sacro. Jornadas 1–21 con etapas Reconocer (1–7), Comprender y transformar (8–14) e Integrar (15–21) (DOC-03.2).';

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

  const batchSize = 4;
  for (let i = 0; i < days.length; i += batchSize) {
    const batch = days.slice(i, i + batchSize);
    await Promise.all(
      batch.map((day) =>
        prisma.editorialDay.create({
          data: {
            programId: program.id,
            ordinal: day.ordinal,
            title: day.title,
            modalities: { create: day.modalities },
          },
        }),
      ),
    );
  }
}

const MULADHARA_DAYS: DaySeed[] = [
  {
    ordinal: MULADHARA_DAY_1_ORDINAL,
    title: MULADHARA_DAY_1_TITLE,
    modalities: buildMuladharaDay1ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_2_ORDINAL,
    title: MULADHARA_DAY_2_TITLE,
    modalities: buildMuladharaDay2ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_3_ORDINAL,
    title: MULADHARA_DAY_3_TITLE,
    modalities: buildMuladharaDay3ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_4_ORDINAL,
    title: MULADHARA_DAY_4_TITLE,
    modalities: buildMuladharaDay4ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_5_ORDINAL,
    title: MULADHARA_DAY_5_TITLE,
    modalities: buildMuladharaDay5ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_6_ORDINAL,
    title: MULADHARA_DAY_6_TITLE,
    modalities: buildMuladharaDay6ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_7_ORDINAL,
    title: MULADHARA_DAY_7_TITLE,
    modalities: buildMuladharaDay7ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_8_ORDINAL,
    title: MULADHARA_DAY_8_TITLE,
    modalities: buildMuladharaDay8ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_9_ORDINAL,
    title: MULADHARA_DAY_9_TITLE,
    modalities: buildMuladharaDay9ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_10_ORDINAL,
    title: MULADHARA_DAY_10_TITLE,
    modalities: buildMuladharaDay10ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_11_ORDINAL,
    title: MULADHARA_DAY_11_TITLE,
    modalities: buildMuladharaDay11ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_12_ORDINAL,
    title: MULADHARA_DAY_12_TITLE,
    modalities: buildMuladharaDay12ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_13_ORDINAL,
    title: MULADHARA_DAY_13_TITLE,
    modalities: buildMuladharaDay13ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_14_ORDINAL,
    title: MULADHARA_DAY_14_TITLE,
    modalities: buildMuladharaDay14ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_15_ORDINAL,
    title: MULADHARA_DAY_15_TITLE,
    modalities: buildMuladharaDay15ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_16_ORDINAL,
    title: MULADHARA_DAY_16_TITLE,
    modalities: buildMuladharaDay16ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_17_ORDINAL,
    title: MULADHARA_DAY_17_TITLE,
    modalities: buildMuladharaDay17ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_18_ORDINAL,
    title: MULADHARA_DAY_18_TITLE,
    modalities: buildMuladharaDay18ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_19_ORDINAL,
    title: MULADHARA_DAY_19_TITLE,
    modalities: buildMuladharaDay19ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_20_ORDINAL,
    title: MULADHARA_DAY_20_TITLE,
    modalities: buildMuladharaDay20ModalitiesCreate(),
  },
  {
    ordinal: MULADHARA_DAY_21_ORDINAL,
    title: MULADHARA_DAY_21_TITLE,
    modalities: buildMuladharaDay21ModalitiesCreate(),
  },
];

export async function seedEditorialFixture(): Promise<void> {
  await seedProgramDays(
    EDITORIAL_FIXTURE_PROGRAM_SLUG,
    MULADHARA_PROGRAM_TITLE,
    MULADHARA_PROGRAM_DESCRIPTION,
    MULADHARA_DAYS,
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
      {
        ordinal: SVADHISTHANA_DAY_8_ORDINAL,
        title: SVADHISTHANA_DAY_8_TITLE,
        modalities: buildSvadhisthanaDay8ModalitiesCreate(),
      },
      {
        ordinal: SVADHISTHANA_DAY_9_ORDINAL,
        title: SVADHISTHANA_DAY_9_TITLE,
        modalities: buildSvadhisthanaDay9ModalitiesCreate(),
      },
      {
        ordinal: SVADHISTHANA_DAY_10_ORDINAL,
        title: SVADHISTHANA_DAY_10_TITLE,
        modalities: buildSvadhisthanaDay10ModalitiesCreate(),
      },
      {
        ordinal: SVADHISTHANA_DAY_11_ORDINAL,
        title: SVADHISTHANA_DAY_11_TITLE,
        modalities: buildSvadhisthanaDay11ModalitiesCreate(),
      },
      {
        ordinal: SVADHISTHANA_DAY_12_ORDINAL,
        title: SVADHISTHANA_DAY_12_TITLE,
        modalities: buildSvadhisthanaDay12ModalitiesCreate(),
      },
      {
        ordinal: SVADHISTHANA_DAY_13_ORDINAL,
        title: SVADHISTHANA_DAY_13_TITLE,
        modalities: buildSvadhisthanaDay13ModalitiesCreate(),
      },
      {
        ordinal: SVADHISTHANA_DAY_14_ORDINAL,
        title: SVADHISTHANA_DAY_14_TITLE,
        modalities: buildSvadhisthanaDay14ModalitiesCreate(),
      },
      {
        ordinal: SVADHISTHANA_DAY_15_ORDINAL,
        title: SVADHISTHANA_DAY_15_TITLE,
        modalities: buildSvadhisthanaDay15ModalitiesCreate(),
      },
      {
        ordinal: SVADHISTHANA_DAY_16_ORDINAL,
        title: SVADHISTHANA_DAY_16_TITLE,
        modalities: buildSvadhisthanaDay16ModalitiesCreate(),
      },
      {
        ordinal: SVADHISTHANA_DAY_17_ORDINAL,
        title: SVADHISTHANA_DAY_17_TITLE,
        modalities: buildSvadhisthanaDay17ModalitiesCreate(),
      },
      {
        ordinal: SVADHISTHANA_DAY_18_ORDINAL,
        title: SVADHISTHANA_DAY_18_TITLE,
        modalities: buildSvadhisthanaDay18ModalitiesCreate(),
      },
      {
        ordinal: SVADHISTHANA_DAY_19_ORDINAL,
        title: SVADHISTHANA_DAY_19_TITLE,
        modalities: buildSvadhisthanaDay19ModalitiesCreate(),
      },
      {
        ordinal: SVADHISTHANA_DAY_20_ORDINAL,
        title: SVADHISTHANA_DAY_20_TITLE,
        modalities: buildSvadhisthanaDay20ModalitiesCreate(),
      },
      {
        ordinal: SVADHISTHANA_DAY_21_ORDINAL,
        title: SVADHISTHANA_DAY_21_TITLE,
        modalities: buildSvadhisthanaDay21ModalitiesCreate(),
      },
    ],
  );

  // Programas 3–7 sin inventario editorial: Plan B día 1 (DF-05-03). Manipura: evidencia BATCH-24-ISSUE-03.
  for (const program of PLAN_B_PROGRAMS) {
    await seedProgramDays(program.slug, program.title, program.description, [
      {
        ordinal: PLAN_B_DAY_1_ORDINAL,
        title: program.dayTitle,
        modalities: buildPlanBDay1ModalitiesCreate(program),
      },
    ]);
  }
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
