# BATCH-23-ISSUE-02 — Seven-program seed shells

| Campo | Valor |
|-------|--------|
| Issue | BATCH-23-ISSUE-02 |
| Fecha | 2026-12-21 |
| Comando | `pnpm db:migrate:deploy` (si aplica) · `pnpm db:seed` |

## Resultado

Tras seed, **`GET /content/programs`** devuelve **7** programas en orden de viaje (`EDITORIAL_PROGRAM_JOURNEY_SLUGS`). Cada slug resuelve **día ordinal 1** con **≥ 1 modalidad** y bloques no vacíos (DF-05-01).

## Tabla de slugs

| journeyOrder | slug | Días en seed | Contenido día 1 |
|--------------|------|--------------|-----------------|
| 1 | `muladhara` | 1–21 | Editorial SPEC-04 / DOC-03.1 |
| 2 | `svadhisthana` | 1–7 | Editorial DOC-03.2 |
| 3 | `manipura` | 1 | **Plan B** |
| 4 | `anahata` | 1 | **Plan B** |
| 5 | `vishuddha` | 1 | **Plan B** |
| 6 | `ajna` | 1 | **Plan B** |
| 7 | `sahasrara` | 1 | **Plan B** |

Slugs alineados con `apps/mobile/theme/tokens/program-themes.ts` y `chakraCatalog.ts`.

## Plan B (programas 3–7)

- Módulo: `apps/api/prisma/seed/plan-b-program-day-1.ts`
- Una modalidad `principiante` con dos bloques `teaching` y cuerpo prefijado **`[editorial-pending]`**
- Sin inventar 21×4 ni texto pedagógico masivo (DF-05-01 / DF-05-03)

## Verificación

```bash
pnpm --filter @camino/api test:e2e -- content.e2e-spec
pnpm lint
pnpm typecheck
```

Manual (API en `:3000`):

```bash
curl -s http://localhost:3000/content/programs
curl -s http://localhost:3000/content/programs/manipura/days/1
```

## Referencias

- [df-05-01-minimum-loadable-day.md](./df-05-01-minimum-loadable-day.md)
- [BATCH-23-ISSUE-02](../../../issues/BATCH-23.md)