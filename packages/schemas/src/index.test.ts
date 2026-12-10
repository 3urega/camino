import { describe, expect, it } from 'vitest';
import { healthResponseSchema } from './index';

describe('healthResponseSchema', () => {
  it('accepts a valid health payload', () => {
    expect(
      healthResponseSchema.parse({
        status: 'ok',
        api: 'up',
        database: 'up',
      }),
    ).toBeTruthy();
  });
});