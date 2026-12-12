# BATCH-05 — Ejecución `test:e2e` (API spike)

Registro de ejecución satisfactoria en entorno de desarrollo (no sustituye prueba manual móvil Android de ISSUE-02).

**Comando:** `pnpm --filter @camino/api test:e2e`  
**Fecha:** 2026-12-12

Salida completa en [`e2e-run-transcript.txt`](e2e-run-transcript.txt).

Resumen:

- `test/spike.e2e-spec.ts` — PASS
- `test/app.e2e-spec.ts` — PASS
- 2 suites, 3 tests

**RISK-02-01:** la SPEC exige además consumo fiable desde RN (pestaña Spike API) y evidencia en [`mobile-android-spike.md`](mobile-android-spike.md).