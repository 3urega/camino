import { PrismaClient } from '@prisma/client';

import {
  buildMuladharaDay1ModalitiesCreate,
  MULADHARA_DAY_1_ORDINAL,
  MULADHARA_DAY_1_TITLE,
} from './seed/muladhara-day-1';

/**
 * Stable program slug (SPEC-03 tests/spikes + SPEC-04 product demo).
 * `seedEditorialFixture` name kept for e2e imports; content is Muladhara day-1 demo (DOC-03.1 §4.1).
 */
export const EDITORIAL_FIXTURE_PROGRAM_SLUG = 'muladhara';

const MULADHARA_PROGRAM_TITLE = 'Muladhara';
const MULADHARA_PROGRAM_DESCRIPTION =
  'Programa 1 — raíz y seguridad interior. Demo SPEC-04: jornada 1 con cuatro modalidades (DOC-03.1 §4.1).';

const prisma = new PrismaClient();

export async function seedEditorialFixture(): Promise<void> {
  const program = await prisma.editorialProgram.upsert({
    where: { slug: EDITORIAL_FIXTURE_PROGRAM_SLUG },
    create: {
      slug: EDITORIAL_FIXTURE_PROGRAM_SLUG,
      title: MULADHARA_PROGRAM_TITLE,
      description: MULADHARA_PROGRAM_DESCRIPTION,
    },
    update: {
      title: MULADHARA_PROGRAM_TITLE,
      description: MULADHARA_PROGRAM_DESCRIPTION,
    },
  });

  await prisma.editorialDay.deleteMany({ where: { programId: program.id } });

  await prisma.editorialDay.create({
    data: {
      programId: program.id,
      ordinal: MULADHARA_DAY_1_ORDINAL,
      title: MULADHARA_DAY_1_TITLE,
      modalities: {
        create: buildMuladharaDay1ModalitiesCreate(),
      },
    },
  });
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