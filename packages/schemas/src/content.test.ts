import { describe, expect, it } from 'vitest';
import { editorialProgramResponseSchema } from './content';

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