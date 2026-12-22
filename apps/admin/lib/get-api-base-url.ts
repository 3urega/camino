const DEFAULT_API_PORT_URL = 'http://localhost:3000';

/** Base URL for Camino API (BATCH-26 admin read client). */
export function getApiBaseUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_API_URL?.trim();
  const raw = fromEnv || DEFAULT_API_PORT_URL;
  return raw.replace(/\/$/, '');
}