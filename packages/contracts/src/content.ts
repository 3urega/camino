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