/** Shared API contracts (OpenAPI-generated types will live here). */
export type HealthResponse = {
  status: 'ok' | 'degraded';
  api: 'up';
  database: 'up' | 'down' | 'unknown';
};

export type {
  EditorialContentBlock,
  EditorialDayDetailResponse,
  EditorialDayModality,
  EditorialDaySummary,
  EditorialMediaRef,
  EditorialProgramResponse,
} from './content';