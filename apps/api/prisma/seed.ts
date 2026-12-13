import {
  EditorialBlockKind,
  EditorialMediaType,
  EditorialModalitySlug,
  PrismaClient,
} from '@prisma/client';

/** Stable fixture program (SPEC-03 BATCH-14 ISSUE-02). */
export const EDITORIAL_FIXTURE_PROGRAM_SLUG = 'muladhara';

/** Relative paths under API `/media` — same as BATCH-13 fixtures. */
const MEDIA_FIXTURE_PATHS = {
  image: 'muladhara/01/principiante/image/v1/cover.jpg',
  audio: 'muladhara/01/principiante/audio/v1/intro.mp3',
  video: 'muladhara/01/principiante/video/v1/sample.mp4',
} as const;

const prisma = new PrismaClient();

export async function seedEditorialFixture(): Promise<void> {
  const program = await prisma.editorialProgram.upsert({
    where: { slug: EDITORIAL_FIXTURE_PROGRAM_SLUG },
    create: {
      slug: EDITORIAL_FIXTURE_PROGRAM_SLUG,
      title: 'Muladhara (fixture)',
      description:
        'Programa de prueba SPEC-03: una jornada, dos modalidades. No es inventario DOC-03.1.',
    },
    update: {
      title: 'Muladhara (fixture)',
      description:
        'Programa de prueba SPEC-03: una jornada, dos modalidades. No es inventario DOC-03.1.',
    },
  });

  await prisma.editorialDay.deleteMany({ where: { programId: program.id } });

  await prisma.editorialDay.create({
    data: {
      programId: program.id,
      ordinal: 1,
      title: 'Día 1 — raíces (fixture)',
      modalities: {
        create: [
          {
            slug: EditorialModalitySlug.principiante,
            title: 'Principiante',
            blocks: {
              create: [
                {
                  kind: EditorialBlockKind.teaching,
                  sortOrder: 0,
                  title: 'Enseñanza',
                  body: 'Texto placeholder de enseñanza — día 1, principiante.',
                },
                {
                  kind: EditorialBlockKind.affirmation,
                  sortOrder: 1,
                  title: 'Yo soy',
                  body: 'Afirmación placeholder para integración futura.',
                  mediaRefs: {
                    create: [
                      {
                        mediaType: EditorialMediaType.image,
                        relativePath: MEDIA_FIXTURE_PATHS.image,
                        version: 'v1',
                        label: 'cover',
                      },
                      {
                        mediaType: EditorialMediaType.audio,
                        relativePath: MEDIA_FIXTURE_PATHS.audio,
                        version: 'v1',
                        label: 'intro',
                      },
                      {
                        mediaType: EditorialMediaType.video,
                        relativePath: MEDIA_FIXTURE_PATHS.video,
                        version: 'v1',
                        label: 'sample',
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            slug: EditorialModalitySlug.medio,
            title: 'Medio',
            blocks: {
              create: [
                {
                  kind: EditorialBlockKind.practice,
                  sortOrder: 0,
                  title: 'Práctica',
                  body: 'Texto placeholder de práctica — día 1, medio.',
                },
                {
                  kind: EditorialBlockKind.challenge,
                  sortOrder: 1,
                  title: 'Reto',
                  body: 'Reto placeholder sin media en esta modalidad.',
                },
              ],
            },
          },
        ],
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