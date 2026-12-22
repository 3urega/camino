import { describe, expect, it } from 'vitest';

import type { ChakraCatalogEntry } from '@/features/home/catalog/chakraCatalog';
import { mergeHomeJourneyCatalogWithLocal } from '@/features/home/catalog/mergeHomeJourneyCatalogCore';
import type { ProgramId } from '@/theme/tokens/program-themes';

function stubEntry(id: ProgramId, name: string, order: number): ChakraCatalogEntry {
  return {
    id,
    order,
    name,
    essence: 'Esencia',
    heroCopy: { eyebrow: 'Eyebrow', headline: 'Headline' },
    colors: { accent: '#111111', accentMuted: '#222222', glow: 'rgba(0,0,0,0.2)' },
    illustration: { availability: 'placeholder' },
    scene: {},
  };
}

const LOCAL_STUB = [
  stubEntry('muladhara', 'Muladhara local', 1),
  stubEntry('svadhisthana', 'Svadhisthana local', 2),
];

describe('mergeHomeJourneyCatalog', () => {
  it('returns local catalog when API list is empty', () => {
    expect(mergeHomeJourneyCatalogWithLocal([], LOCAL_STUB)).toEqual(LOCAL_STUB);
    expect(mergeHomeJourneyCatalogWithLocal(null, LOCAL_STUB)).toEqual(LOCAL_STUB);
  });

  it('orders by journeyOrder and applies API title', () => {
    const api = [
      {
        slug: 'svadhisthana',
        title: 'Svadhisthana (API)',
        description: null,
        journeyOrder: 2,
      },
      {
        slug: 'muladhara',
        title: 'Muladhara (API)',
        description: null,
        journeyOrder: 1,
      },
    ];

    const merged = mergeHomeJourneyCatalogWithLocal(api, LOCAL_STUB);
    expect(merged).toHaveLength(2);
    expect(merged[0]?.id).toBe('muladhara');
    expect(merged[0]?.name).toBe('Muladhara (API)');
    expect(merged[1]?.id).toBe('svadhisthana');
    expect(merged[1]?.order).toBe(2);
  });
});