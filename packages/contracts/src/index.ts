/** Shared API contracts (OpenAPI-generated types will live here). */
export type HealthResponse = {
  status: 'ok' | 'degraded';
  api: 'up';
  database: 'up' | 'down' | 'unknown';
};

export {
  EDITORIAL_PROGRAM_JOURNEY_SLUGS,
} from './content';
export type {
  EditorialContentBlock,
  EditorialDayDetailResponse,
  EditorialDayModality,
  EditorialDaySummary,
  EditorialMediaRef,
  EditorialProgramCatalogEntry,
  EditorialProgramJourneySlug,
  EditorialProgramResponse,
  EditorialProgramsListResponse,
  PatchEditorialContentBlockBody,
  PatchEditorialContentBlockResponse,
  PatchEditorialDayBody,
  PatchEditorialDayResponse,
} from './content';