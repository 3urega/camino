/**
 * DF-05-01 Plan B — día 1 mínimo para programas sin inventario editorial (SPEC-05 ISSUE-02).
 * Cuerpo `[editorial-pending]`; sin texto pedagógico inventado.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const PLAN_B_DAY_1_ORDINAL = 1;

export type PlanBProgramSeed = {
  slug: string;
  journeyOrder: number;
  title: string;
  description: string;
  dayTitle: string;
};

export const PLAN_B_PROGRAMS: PlanBProgramSeed[] = [
  {
    slug: 'manipura',
    journeyOrder: 3,
    title: 'Manipura',
    description:
      'Programa 3 — chakra del plexo solar. Día 1 estructura mínima (Plan B); contenido editorial BATCH-24/25.',
    dayTitle: 'Jornada 1 — contenido editorial pendiente',
  },
  {
    slug: 'anahata',
    journeyOrder: 4,
    title: 'Anahata',
    description:
      'Programa 4 — chakra del corazón. Día 1 estructura mínima (Plan B); contenido editorial BATCH-24/25.',
    dayTitle: 'Jornada 1 — contenido editorial pendiente',
  },
  {
    slug: 'vishuddha',
    journeyOrder: 5,
    title: 'Vishuddha',
    description:
      'Programa 5 — chakra de la garganta. Día 1 estructura mínima (Plan B); contenido editorial BATCH-24/25.',
    dayTitle: 'Jornada 1 — contenido editorial pendiente',
  },
  {
    slug: 'ajna',
    journeyOrder: 6,
    title: 'Ajna',
    description:
      'Programa 6 — chakra del tercer ojo. Día 1 estructura mínima (Plan B); contenido editorial BATCH-24/25.',
    dayTitle: 'Jornada 1 — contenido editorial pendiente',
  },
  {
    slug: 'sahasrara',
    journeyOrder: 7,
    title: 'Sahasrara',
    description:
      'Programa 7 — chakra coronario. Día 1 estructura mínima (Plan B); contenido editorial BATCH-24/25.',
    dayTitle: 'Jornada 1 — contenido editorial pendiente',
  },
];

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;

export function buildPlanBDay1ModalitiesCreate(program: PlanBProgramSeed): ModalityCreate[] {
  const pending = '[editorial-pending]';
  return [
    {
      slug: EditorialModalitySlug.principiante,
      title: 'Principiante',
      blocks: {
        create: [
          {
            kind: EditorialBlockKind.teaching,
            sortOrder: 0,
            title: `Programa ${program.journeyOrder} · ${program.title}`,
            body: `${pending} Ficha de programa. Inventario cliente pendiente (BATCH-24/25).`,
          },
          {
            kind: EditorialBlockKind.teaching,
            sortOrder: 1,
            title: 'Jornada mínima',
            body: `${pending} Estructura cargable DF-05-01. Sin redacción pedagógica en seed.`,
          },
        ],
      },
    },
  ];
}