# BATCH-14-ISSUE-03 — Content read API

| Campo | Valor |
|-------|--------|
| **Fecha** | 2026-12-13 |
| **Veredicto** | GO (e2e) |

## Rutas (prefijo base `http://localhost:3000`)

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/content/programs/:slug` | Programa + resumen de jornadas |
| GET | `/content/programs/:slug/days/:ordinal` | Jornada con modalidades, bloques y media refs |

Swagger: `/docs` → tag **content**.

## Ejemplo (fixture `muladhara`, tras `pnpm db:seed`)

```bash
curl -s http://localhost:3000/content/programs/muladhara
curl -s http://localhost:3000/content/programs/muladhara/days/1
```

Fragmento esperado en día 1:

```json
{
  "programSlug": "muladhara",
  "ordinal": 1,
  "modalities": [
    { "slug": "principiante", "blocks": [ { "mediaRefs": [ { "relativePath": "muladhara/01/principiante/image/v1/cover.jpg" } ] } ] },
    { "slug": "medio", "blocks": [] }
  ]
}
```

(Los bloques reales incluyen textos placeholder; `modalities.length` ≥ 2.)

## Contratos

- Tipos: `packages/contracts/src/content.ts`
- Zod: `packages/schemas/src/content.ts` (validación en `ContentService`)

## Automático

```bash
pnpm --filter @camino/api test:e2e -- content.e2e-spec
```

Implementación: `apps/api/src/content/*`