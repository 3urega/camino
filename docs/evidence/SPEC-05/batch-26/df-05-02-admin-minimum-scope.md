# DF-05-02 — Alcance admin mínimo

| Campo | Valor |
|-------|--------|
| ID | DF-05-02 |
| SPEC | SPEC-05 |
| Batch | BATCH-26 |
| Fecha | 2026-12-22 |

## Decisión

El **admin mínimo operativo** (`apps/admin`) en SPEC-05 cumple:

1. **Lectura:** navegación editorial consumiendo los endpoints públicos de contenido ya existentes (`GET /content/programs`, `GET /content/programs/:slug`, `GET /content/programs/:slug/days/:ordinal`) sin reimplementar reglas de dominio en Next.js.
2. **Escritura acotada (BATCH-26 ISSUE-03):** solo campos explícitos (título de jornada, `title`/`body` de bloque) vía:
   - `PATCH /content/programs/:slug/days/:ordinal` — `{ "title": string | null }`
   - `PATCH /content/blocks/:blockId` — `{ "title"?, "body"? }`
   - Tag OpenAPI: `admin`; guard: `NODE_ENV !== 'production'` **o** `ADMIN_WRITE_ENABLED=true` en `apps/api/.env`.
   - Desactivadas por defecto en **producción** sin flag.
3. **Seed / import masivo:** sigue siendo `pnpm db:seed` y scripts documentados; el admin no sustituye la oleada editorial ni inventario DOC-03.x en ISSUE-01.
4. **Seguridad:** sin autenticación ni RBAC en este hito; uso **local/dev** en red de confianza; no desplegar el admin como superficie pública sin endurecimiento posterior.

## Plan B

Programas sin inventario (DF-05-03) se **leen** igual desde API; el admin muestra el payload Plan B sin inventar copy pedagógico.

## Referencias

- [SPEC-05](../../../specs/SPEC-05-content-scale-platform.md) decisiones DF-05-02
- [APPLICATION-CATALOG](../../../02-architecture/APPLICATION-CATALOG.md) §7
- [BATCH-26](../../../batches/BATCH-26.md)