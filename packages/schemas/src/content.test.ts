import { describe, expect, it } from 'vitest';
import {
  editorialProgramResponseSchema,
  patchEditorialContentBlockBodySchema,
  patchEditorialDayBodySchema,
} from './content';

describe('editorialProgramResponseSchema', () => {
  it('accepts a minimal valid program payload', () => {
    expect(
      editorialProgramResponseSchema.parse({
        slug: 'muladhara',
        title: 'Muladhara (fixture)',
        description: null,
        days: [{ ordinal: 1, title: 'Día 1' }],
      }),
    ).toBeTruthy();
  });
});

describe('patchEditorialDayBodySchema', () => {
  it('accepts title update', () => {
    expect(patchEditorialDayBodySchema.parse({ title: 'Nuevo título' })).toEqual({
      title: 'Nuevo título',
    });
  });

  it('rejects empty body', () => {
    expect(patchEditorialDayBodySchema.safeParse({}).success).toBe(false);
  });
});

describe('patchEditorialContentBlockBodySchema', () => {
  it('accepts body patch', () => {
    expect(patchEditorialContentBlockBodySchema.parse({ body: 'texto' })).toEqual({ body: 'texto' });
  });

  it('rejects empty body', () => {
    expect(patchEditorialContentBlockBodySchema.safeParse({}).success).toBe(false);
  });
});