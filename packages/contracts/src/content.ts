/** Editorial media reference (path relative to `/media`). */
export type EditorialMediaRef = {
  mediaType: 'image' | 'audio' | 'video';
  relativePath: string;
  version: string;
  label: string | null;
};

export type EditorialContentBlock = {
  id: string;
  kind: string;
  sortOrder: number;
  title: string | null;
  body: string | null;
  mediaRefs: EditorialMediaRef[];
};

export type EditorialDayModality = {
  slug: string;
  title: string | null;
  blocks: EditorialContentBlock[];
};

export type EditorialDaySummary = {
  ordinal: number;
  title: string | null;
};

/** Canonical chakra journey order (product catalog; SPEC-05 BATCH-23). */
export const EDITORIAL_PROGRAM_JOURNEY_SLUGS = [
  'muladhara',
  'svadhisthana',
  'manipura',
  'anahata',
  'vishuddha',
  'ajna',
  'sahasrara',
] as const;

export type EditorialProgramJourneySlug = (typeof EDITORIAL_PROGRAM_JOURNEY_SLUGS)[number];

/** Entry in GET /content/programs */
export type EditorialProgramCatalogEntry = {
  slug: string;
  title: string;
  description: string | null;
  /** 1 = first program in journey (Muladhara). */
  journeyOrder: number;
};

/** GET /content/programs */
export type EditorialProgramsListResponse = {
  programs: EditorialProgramCatalogEntry[];
};

/** GET /content/programs/:slug */
export type EditorialProgramResponse = {
  slug: string;
  title: string;
  description: string | null;
  days: EditorialDaySummary[];
};

/** GET /content/programs/:slug/days/:ordinal */
export type EditorialDayDetailResponse = {
  programSlug: string;
  ordinal: number;
  title: string | null;
  modalities: EditorialDayModality[];
};

/** PATCH /content/programs/:slug/days/:ordinal */
export type PatchEditorialDayBody = {
  title?: string | null;
};

/** PATCH /content/programs/:slug/days/:ordinal — response */
export type PatchEditorialDayResponse = {
  programSlug: string;
  ordinal: number;
  title: string | null;
};

/** PATCH /content/blocks/:blockId */
export type PatchEditorialContentBlockBody = {
  title?: string | null;
  body?: string | null;
};

/** PATCH /content/blocks/:blockId — response */
export type PatchEditorialContentBlockResponse = {
  id: string;
  title: string | null;
  body: string | null;
};