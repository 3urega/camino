# BATCH-23-ISSUE-01 — Listado programas API

| Campo | Valor |
|-------|--------|
| Issue | [BATCH-23-ISSUE-01](../../../issues/BATCH-23.md) · [GitHub #39](https://github.com/3urega/camino/issues/39) |
| Fecha | 2026-12-15 |

## Cambio

- **`GET /content/programs`** en `content.controller.ts` / `content.service.ts`.
- Contratos: `EditorialProgramsListResponse`, `EditorialProgramCatalogEntry`, `EDITORIAL_PROGRAM_JOURNEY_SLUGS`.
- Zod: `editorialProgramsListResponseSchema` en `@camino/schemas`.

## Comprobación

```bash
pnpm --filter @camino/api test:e2e -- content.e2e-spec
pnpm --filter @camino/api lint
pnpm --filter @camino/api exec tsc -p tsconfig.build.json --noEmit
```

Respuesta tras `seedEditorialFixture`: **2** programas (`muladhara` journeyOrder 1, `svadhisthana` 2). Siete programas → ISSUE-02.