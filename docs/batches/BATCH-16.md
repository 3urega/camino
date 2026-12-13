# BATCH-16 — Integración y cierre SPEC-03

- **SPEC:** [SPEC-03](../specs/SPEC-03-product-foundations.md)
- **Estado:** in_progress
- **Objetivo:** Componer en la app móvil la pantalla de integración «Fundamentos» que demuestra design system + consumo de la jornada de prueba vía API + persistencia local verificable, y ejecutar el checklist de cierre de SPEC-03 / STAGE-03 con evidencia consolidada.

## Alcance

- Sustituir el stub `fundamentals` por pantalla producto que carga programa/jornada del fixture (`muladhara`, día 1) usando `content-api`, caché y estados async BATCH-15.
- Mostrar bloques editoriales y, si el payload incluye referencias media, resolver al menos un asset de prueba BATCH-13 (HTTPS desde la API).
- Demo de persistencia en la misma pantalla (lectura/escritura que sobrevive reinicio de app) usando `local-store` / `preferences`.
- Evidencia en `docs/evidence/SPEC-03/batch-16/` y actualización puntual de DOC-06 / APPLICATION-CATALOG donde la SPEC lo exige.
- Informe o checklist de cierre enlazando criterios de aceptación SPEC-03 (1–7, 9–10).

## Exclusiones

- Home y actividad Muladhara finales, 21×4, Skia Home producto (STAGE-04).
- Nuevos endpoints API o ampliación del seed masivo.
- Eliminación de spikes SPEC-02.
- Cuenta usuario, tabs Diario / Mi camino / Biblioteca.

## Issues

- [BATCH-16-ISSUE-01](../issues/BATCH-16.md#batch-16-issue-01-fundamentals-screen-editorial-day-from-api) — Fundamentals screen: editorial day from API — [GitHub #18](https://github.com/3urega/camino/issues/18)
- [BATCH-16-ISSUE-02](../issues/BATCH-16.md#batch-16-issue-02-persistence-demo-and-editorial-media-on-fundamentals) — Persistence demo and editorial media on Fundamentals — [GitHub #20](https://github.com/3urega/camino/issues/20)
- [BATCH-16-ISSUE-03](../issues/BATCH-16.md#batch-16-issue-03-spec-03-closure-evidence-and-architecture-docs) — SPEC-03 closure, evidence, and architecture docs — [GitHub #19](https://github.com/3urega/camino/issues/19)

## Fuentes

- SPEC-03 § Integración (BATCH-16), criterios de aceptación 1–7, 9–10
- BATCH-12–15 entregables y evidencia `docs/evidence/SPEC-03/`
- [DOC-07](../00-product-definition/DOC-07-experiencia-e-interaccion.md) (referencia, no UI final)
- [DOC-06](../02-architecture/DOC-06-arquitectura-tecnica-v0.1.md), [APPLICATION-CATALOG](../02-architecture/APPLICATION-CATALOG.md)
- `apps/mobile/app/(tabs)/fundamentals.tsx`, `lib/content-api.ts`, `components/states/`
- [AGENTS.md](../../AGENTS.md)