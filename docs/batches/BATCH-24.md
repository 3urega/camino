# BATCH-24 — Oleada editorial Muladhara + programas 2–3

- **SPEC:** [SPEC-05](../specs/SPEC-05-content-scale-platform.md)
- **Estado:** in_progress
- **Objetivo:** Ejecutar la **primera oleada editorial SPEC-05** en programas **2–3** (`svadhisthana`, `manipura`) según inventario aprobado, sin re-sembrar Muladhara 2–21 salvo correcciones puntuales documentadas; ampliar seed/API hacia jornadas cargables trazables a DOC-03.2 y dependencias editoriales.

## Alcance

- **Svadhisthana** días **8–14** y **15–21** (oleadas A/B en [seed-wave-plan](../evidence/SPEC-05/batch-23/seed-wave-plan.md)) cuando las fichas estén en DOC-03.2 §4 o evidencia enlazada.
- **Manipura (programa 3):** sustituir o ampliar **Plan B** con jornadas editoriales reales según inventario disponible (DF-05-03); sin inventar 21×4 en un solo issue.
- **Muladhara:** mantenimiento únicamente (21×4 ya en seed): registro en evidencia, e2e de regresión; parches en módulos existentes solo si la auditoría o DOC lo exigen.
- Módulos `apps/api/prisma/seed/svadhisthana-day-*.ts` / manipura, ampliación `seed.ts`, pruebas e2e `content.e2e-spec.ts`.
- Evidencia índice `docs/evidence/SPEC-05/batch-24/` (oleada, verificación HTTP, dependencias editoriales).
- `pnpm lint` y `pnpm typecheck` en cierre del batch.

## Exclusiones

- Programas **4–7** editorial completo → **BATCH-25**.
- Re-seed masivo Muladhara 2–21 sin cambio de fuente → fuera de alcance.
- Admin UI → **BATCH-26**; mobile multi-programa / caché → **BATCH-27**.
- `mediaRefs` masivos o CDN → **BATCH-28** salvo reutilizar política BATCH-13.

## Issues

- [BATCH-24-ISSUE-01](../issues/BATCH-24.md#batch-24-issue-01-svadhisthana-days-814-editorial-seed-wave-a) — Svadhisthana days 8–14 editorial seed (wave A) — [GitHub #42](https://github.com/3urega/camino/issues/42)
- [BATCH-24-ISSUE-02](../issues/BATCH-24.md#batch-24-issue-02-svadhisthana-days-1521-editorial-seed-wave-b) — Svadhisthana days 15–21 editorial seed (wave B) — [GitHub #43](https://github.com/3urega/camino/issues/43)
- [BATCH-24-ISSUE-03](../issues/BATCH-24.md#batch-24-issue-03-manipura-editorial-seed-wave-program-3) — Manipura editorial seed wave (program 3) — [GitHub #44](https://github.com/3urega/camino/issues/44)
- [BATCH-24-ISSUE-04](../issues/BATCH-24.md#batch-24-issue-04-batch-24-evidence-and-muladhara-maintenance-snapshot) — BATCH-24 evidence and Muladhara maintenance snapshot — [GitHub #45](https://github.com/3urega/camino/issues/45)

## Fuentes

- SPEC-05 § Oleadas editoriales (BATCH-24)
- [seed-wave-plan batch-23](../evidence/SPEC-05/batch-23/seed-wave-plan.md)
- [DOC-03.2](../00-product-definition/DOC-03.2.md), [DOC-03.1](../00-product-definition/DOC-03.1.md) (Muladhara referencia)
- [CONTENT-DATABASE-AUDIT.md](../analysis/CONTENT-DATABASE-AUDIT.md)
- [DF-05-01](../evidence/SPEC-05/batch-23/df-05-01-minimum-loadable-day.md), DF-05-03 en SPEC-05
- `apps/api/prisma/seed/`, `apps/api/test/content.e2e-spec.ts`