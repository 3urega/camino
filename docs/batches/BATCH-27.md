# BATCH-27 — Mobile multi-programa + caché contenido

- **SPEC:** [SPEC-05](../specs/SPEC-05-content-scale-platform.md)
- **Estado:** in_progress
- **Objetivo:** Consumir el **catálogo de siete programas** en Home de forma coherente con `GET /content/programs`, mantener **assets locales** donde existan, documentar y demostrar **caché de texto/metadatos** al cambiar de programa, y **verificar** actividad y progreso local para programas 2–7 sin regresión Muladhara.

**Nota:** BATCH-25 (editorial 4–7) sigue `planned`; este batch valida consumo con el seed actual (incl. Plan B).

## Alcance

- Cliente mobile para listado de programas (`GET /content/programs`) si aún no está expuesto en `content-api`.
- Home «Tu recorrido»: orden y títulos alineados con API + `chakraCatalog` (ilustraciones placeholder 3–7).
- Política de caché (`content-cache`, TTL): documento en `docs/evidence/SPEC-05/batch-27/`; comportamiento al cambiar `programSlug` / jornada (reuso sin red cuando aplica).
- Verificación actividad día 1 (o jornada sembrada) para **svadhisthana**, **manipura** y al menos un programa 4–7 con seed Plan B.
- Progreso local por `programSlug` — comprobación documentada (sin sync API).
- Evidencia índice `docs/evidence/SPEC-05/batch-27/`; `pnpm lint` / `pnpm typecheck` en cierre.

## Exclusiones

- APK/AAB → STAGE-06.
- Multimedia multi-programa exhaustiva → **BATCH-28**.
- Oleada editorial 4–7 → **BATCH-25**.
- Cuenta / sync BC-4/5.
- Re-diseño completo Home (DOC-07 mockups fuera de alineación catálogo).

## Issues

- [x] [BATCH-27-ISSUE-01](../issues/BATCH-27.md#batch-27-issue-01-home-journey-aligned-with-api-programs-catalog) — Home journey aligned with API programs catalog — [GitHub #51](https://github.com/3urega/camino/issues/51) — completado
- [x] [BATCH-27-ISSUE-02](../issues/BATCH-27.md#batch-27-issue-02-content-cache-policy-and-program-switch-behaviour) — Content cache policy and program-switch behaviour — [GitHub #52](https://github.com/3urega/camino/issues/52) — completado
- [BATCH-27-ISSUE-03](../issues/BATCH-27.md#batch-27-issue-03-activity-smoke-for-programs-27-on-seeded-days) — Activity smoke for programs 2–7 on seeded days — [GitHub #53](https://github.com/3urega/camino/issues/53)
- [BATCH-27-ISSUE-04](../issues/BATCH-27.md#batch-27-issue-04-batch-27-evidence-closure-and-verification-record) — BATCH-27 evidence closure and verification record — [GitHub #54](https://github.com/3urega/camino/issues/54)

## Fuentes

- SPEC-05 § Mobile multi-programa y caché (BATCH-27)
- [DOC-07](../00-product-definition/DOC-07-experiencia-e-interaccion.md) § Home, recorrido
- [DOC-04](../00-product-definition/DOC-04-modelo-funcional.md) § catálogo / itinerario
- `apps/mobile/lib/content-api.ts`, `content-cache.ts`, `features/home/`
- [BATCH-23](../batches/BATCH-23.md) catálogo API · [BATCH-24](../batches/BATCH-24.md) seed 2–3