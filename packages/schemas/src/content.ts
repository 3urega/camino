import { z } from 'zod';

export const editorialMediaRefSchema = z.object({
  mediaType: z.enum(['image', 'audio', 'video']),
  relativePath: z.string().min(1),
  version: z.string().min(1),
  label: z.string().nullable(),
});

export const editorialContentBlockSchema = z.object({
  id: z.string().min(1),
  kind: z.string().min(1),
  sortOrder: z.number().int(),
  title: z.string().nullable(),
  body: z.string().nullable(),
  mediaRefs: z.array(editorialMediaRefSchema),
});

export const editorialDayModalitySchema = z.object({
  slug: z.string().min(1),
  title: z.string().nullable(),
  blocks: z.array(editorialContentBlockSchema),
});

export const editorialDaySummarySchema = z.object({
  ordinal: z.number().int().positive(),
  title: z.string().nullable(),
});

export const editorialProgramCatalogEntrySchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string().nullable(),
  journeyOrder: z.number().int().min(1).max(7),
});

export const editorialProgramsListResponseSchema = z.object({
  programs: z.array(editorialProgramCatalogEntrySchema),
});

export const editorialProgramResponseSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string().nullable(),
  days: z.array(editorialDaySummarySchema),
});

export const editorialDayDetailResponseSchema = z.object({
  programSlug: z.string().min(1),
  ordinal: z.number().int().positive(),
  title: z.string().nullable(),
  modalities: z.array(editorialDayModalitySchema),
});

const nullableString = z.string().nullable();

export const patchEditorialDayBodySchema = z
  .object({
    title: nullableString.optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field is required',
  });

export const patchEditorialContentBlockBodySchema = z
  .object({
    title: nullableString.optional(),
    body: nullableString.optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field is required',
  });

export const patchEditorialDayResponseSchema = z.object({
  programSlug: z.string().min(1),
  ordinal: z.number().int().positive(),
  title: z.string().nullable(),
});

export const patchEditorialContentBlockResponseSchema = z.object({
  id: z.string().min(1),
  title: z.string().nullable(),
  body: z.string().nullable(),
});