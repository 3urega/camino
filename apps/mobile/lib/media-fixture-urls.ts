import { getDefaultApiBaseUrl } from '@/lib/api-base-url';

/** Relative paths under `/media` — MEDIA-ASSET-POLICY / BATCH-13 ISSUE-02. */
export const BATCH_13_MEDIA_PATHS = {
  image: 'muladhara/01/principiante/image/v1/cover.jpg',
  audio: 'muladhara/01/principiante/audio/v1/intro.mp3',
  video: 'muladhara/01/principiante/video/v1/sample.mp4',
} as const;

export type Batch13MediaFixtureUrls = {
  image: string;
  audio: string;
  video: string;
};

function normalizeBaseUrl(baseUrl: string): string {
  return baseUrl.trim().replace(/\/$/, '');
}

export function getBatch13MediaFixtureUrls(baseUrl?: string): Batch13MediaFixtureUrls {
  const root = normalizeBaseUrl(baseUrl ?? getDefaultApiBaseUrl());
  return {
    image: `${root}/media/${BATCH_13_MEDIA_PATHS.image}`,
    audio: `${root}/media/${BATCH_13_MEDIA_PATHS.audio}`,
    video: `${root}/media/${BATCH_13_MEDIA_PATHS.video}`,
  };
}