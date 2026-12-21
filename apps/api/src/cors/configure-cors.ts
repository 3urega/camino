import type { NestExpressApplication } from '@nestjs/platform-express';

const LOCAL_ORIGIN =
  /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/;

/** Expo web / Metro LAN (p. ej. http://192.168.x.x:8081) en el mismo Wi‑Fi que el PC. */
const DEV_LAN_ORIGIN =
  /^https?:\/\/(192\.168\.\d{1,3}\.\d{1,3}|10\.\d{1,3}\.\d{1,3}\.\d{1,3})(:\d+)?$/;

const CORS_METHODS = ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'] as const;
const CORS_HEADERS = ['Accept', 'Content-Type', 'Authorization'] as const;

function isDevCors(): boolean {
  return process.env.NODE_ENV !== 'production';
}

/** Allows Expo web / Metro on localhost and LAN to call the API (SPEC-02 spike, dev). */
export function configureCors(app: NestExpressApplication): void {
  const explicit = process.env.CORS_ORIGINS?.split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  if (isDevCors()) {
    app.enableCors({
      origin: true,
      methods: [...CORS_METHODS],
      allowedHeaders: [...CORS_HEADERS],
    });
    return;
  }

  if (explicit?.length) {
    app.enableCors({
      origin: explicit,
      methods: [...CORS_METHODS],
      allowedHeaders: [...CORS_HEADERS],
    });
    return;
  }

  app.enableCors({
    origin: (origin, callback) => {
      if (!origin) {
        callback(null, true);
        return;
      }
      if (LOCAL_ORIGIN.test(origin) || DEV_LAN_ORIGIN.test(origin)) {
        callback(null, true);
        return;
      }
      if (explicit?.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(null, false);
    },
    methods: [...CORS_METHODS],
    allowedHeaders: [...CORS_HEADERS],
  });
}