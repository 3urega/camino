import { z } from 'zod';

export const healthResponseSchema = z.object({
  status: z.enum(['ok', 'degraded']),
  api: z.literal('up'),
  database: z.enum(['up', 'down', 'unknown']),
});

export {
  editorialContentBlockSchema,
  editorialDayDetailResponseSchema,
  editorialDayModalitySchema,
  editorialDaySummarySchema,
  editorialMediaRefSchema,
  editorialProgramCatalogEntrySchema,
  editorialProgramsListResponseSchema,
  editorialProgramResponseSchema,
  patchEditorialContentBlockBodySchema,
  patchEditorialContentBlockResponseSchema,
  patchEditorialDayBodySchema,
  patchEditorialDayResponseSchema,
} from './content';