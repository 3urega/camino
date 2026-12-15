import {
  EDITORIAL_PROGRAM_JOURNEY_SLUGS,
  type EditorialDayDetailResponse,
  type EditorialProgramResponse,
  type EditorialProgramsListResponse,
} from '@camino/contracts';
import {
  editorialDayDetailResponseSchema,
  editorialProgramsListResponseSchema,
  editorialProgramResponseSchema,
} from '@camino/schemas';
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ContentService {
  constructor(private readonly prisma: PrismaService) {}

  async listPrograms(): Promise<EditorialProgramsListResponse> {
    const rows = await this.prisma.editorialProgram.findMany({
      select: { slug: true, title: true, description: true },
    });
    const bySlug = new Map(rows.map((row) => [row.slug, row]));

    const programs = EDITORIAL_PROGRAM_JOURNEY_SLUGS.flatMap((slug, index) => {
      const row = bySlug.get(slug);
      if (!row) return [];
      return [
        {
          slug: row.slug,
          title: row.title,
          description: row.description,
          journeyOrder: index + 1,
        },
      ];
    });

    const payload: EditorialProgramsListResponse = { programs };
    return editorialProgramsListResponseSchema.parse(payload);
  }

  async getProgramBySlug(slug: string): Promise<EditorialProgramResponse> {
    const program = await this.prisma.editorialProgram.findUnique({
      where: { slug },
      include: {
        days: {
          orderBy: { ordinal: 'asc' },
          select: { ordinal: true, title: true },
        },
      },
    });

    if (!program) {
      throw new NotFoundException(`Program not found: ${slug}`);
    }

    const payload: EditorialProgramResponse = {
      slug: program.slug,
      title: program.title,
      description: program.description,
      days: program.days.map((d) => ({
        ordinal: d.ordinal,
        title: d.title,
      })),
    };

    return editorialProgramResponseSchema.parse(payload);
  }

  async getDayByProgramSlugAndOrdinal(
    slug: string,
    ordinal: number,
  ): Promise<EditorialDayDetailResponse> {
    const program = await this.prisma.editorialProgram.findUnique({
      where: { slug },
      select: { id: true, slug: true },
    });

    if (!program) {
      throw new NotFoundException(`Program not found: ${slug}`);
    }

    const day = await this.prisma.editorialDay.findUnique({
      where: {
        programId_ordinal: { programId: program.id, ordinal },
      },
      include: {
        modalities: {
          orderBy: { slug: 'asc' },
          include: {
            blocks: {
              orderBy: { sortOrder: 'asc' },
              include: {
                mediaRefs: true,
              },
            },
          },
        },
      },
    });

    if (!day) {
      throw new NotFoundException(`Day not found: ${slug} day ${ordinal}`);
    }

    const payload: EditorialDayDetailResponse = {
      programSlug: program.slug,
      ordinal: day.ordinal,
      title: day.title,
      modalities: day.modalities.map((m) => ({
        slug: m.slug,
        title: m.title,
        blocks: m.blocks.map((b) => ({
          id: b.id,
          kind: b.kind,
          sortOrder: b.sortOrder,
          title: b.title,
          body: b.body,
          mediaRefs: b.mediaRefs.map((r) => ({
            mediaType: r.mediaType,
            relativePath: r.relativePath,
            version: r.version,
            label: r.label,
          })),
        })),
      })),
    };

    return editorialDayDetailResponseSchema.parse(payload);
  }
}