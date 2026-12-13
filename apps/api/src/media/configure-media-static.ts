import { existsSync } from 'fs';
import { join } from 'path';

import type { NestExpressApplication } from '@nestjs/platform-express';

const MEDIA_URL_PREFIX = '/media';

export function resolveMediaRoot(): string {
  const candidates = [
    join(process.cwd(), 'public', 'media'),
    join(__dirname, '..', '..', 'public', 'media'),
    join(__dirname, '..', 'public', 'media'),
  ];
  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }
  return join(process.cwd(), 'public', 'media');
}

/** Serves published dev assets under `/media/*` (MEDIA-ASSET-POLICY). */
export function configureMediaStatic(app: NestExpressApplication): void {
  const root = resolveMediaRoot();
  app.useStaticAssets(root, {
    prefix: MEDIA_URL_PREFIX,
    index: false,
    fallthrough: true,
  });
}

export const MEDIA_STATIC_PREFIX = MEDIA_URL_PREFIX;