import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { CONTENT_CACHE_TTL_MS, isCacheFresh } from '@/lib/content-cache';

describe('isCacheFresh', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2025-06-01T12:00:00.000Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns true when within TTL', () => {
    const fetchedAt = Date.now() - CONTENT_CACHE_TTL_MS + 1;
    expect(isCacheFresh(fetchedAt)).toBe(true);
  });

  it('returns false when at or past TTL', () => {
    const fetchedAt = Date.now() - CONTENT_CACHE_TTL_MS;
    expect(isCacheFresh(fetchedAt)).toBe(false);
  });

  it('honours custom ttlMs', () => {
    const fetchedAt = Date.now() - 500;
    expect(isCacheFresh(fetchedAt, 1_000)).toBe(true);
    expect(isCacheFresh(fetchedAt, 400)).toBe(false);
  });
});