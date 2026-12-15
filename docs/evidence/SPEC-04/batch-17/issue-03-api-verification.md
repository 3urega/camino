# BATCH-17-ISSUE-03 — Content API verification (day-1 demo)

## Endpoints

| Método | Ruta | Uso |
|--------|------|-----|
| GET | `/content/programs/muladhara` | Resumen programa + lista de jornadas |
| GET | `/content/programs/muladhara/days/1` | Día demo: 4 modalidades y bloques |

Sin rutas nuevas respecto a SPEC-03 BATCH-14.

## Preparación

```bash
pnpm db:migrate:deploy
pnpm db:seed
pnpm dev:api
```

## Comprobaciones manuales

```bash
curl -s http://localhost:3000/content/programs/muladhara
curl -s http://localhost:3000/content/programs/muladhara/days/1
```

### Esperado (resumen)

| Campo | Valor |
|-------|--------|
| `slug` | `muladhara` |
| `title` (programa) | `Muladhara` |
| Día `ordinal` | `1` |
| Día `title` | Habitar el presente y reconocer nuestra seguridad interior |
| `modalities.length` | **4** |
| `modalities[].slug` | `avanzado`, `experto`, `medio`, `principiante` (orden API: slug ASC) |

**Principiante:** bloques `teaching`, `practice`, `other`, `affirmation`; media en afirmación (`cover.jpg`, `intro.mp3`, `sample.mp4` bajo `/media/...`).

**Medio:** incluye `meditation` y `challenge` (integración).

Texto sin cadenas `placeholder` ni `fixture`.

### Fragmento de forma (ilustrativo)

```json
{
  "programSlug": "muladhara",
  "ordinal": 1,
  "title": "Habitar el presente y reconocer nuestra seguridad interior",
  "modalities": [
    { "slug": "avanzado", "title": "Avanzada", "blocks": [] },
    { "slug": "experto", "title": "Experta", "blocks": [] },
    { "slug": "medio", "title": "Medio", "blocks": [] },
    { "slug": "principiante", "title": "Principiante", "blocks": [] }
  ]
}
```

(Los arrays `blocks` contienen el inventario DOC-03.1 §4.1; omitidos aquí por brevedad.)

## Tests automatizados

```bash
pnpm --filter @camino/api test:e2e -- content.e2e-spec.ts
pnpm --filter @camino/api test
pnpm typecheck
pnpm lint
```

Cobertura: [`apps/api/test/content.e2e-spec.ts`](../../../apps/api/test/content.e2e-spec.ts) — 4 modalidades, kinds por modalidad, media principiante, ausencia de copy fixture.

## Contratos

Sin cambios en `packages/schemas` ni OpenAPI para este issue: el payload día demo encaja en DTOs existentes.

## Mobile (BATCH-18)

- `fetchEditorialProgram('muladhara')` → `days[0].ordinal` **1** como jornada sugerida.
- `fetchEditorialDay('muladhara', 1)` → práctica Home / Fundamentals / spike content-api.