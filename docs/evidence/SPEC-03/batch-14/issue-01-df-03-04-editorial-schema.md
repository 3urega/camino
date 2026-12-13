# BATCH-14-ISSUE-01 — DF-03-04 and editorial Prisma schema

| Campo | Valor |
|-------|--------|
| **Fecha** | 2026-12-13 |
| **Veredicto** | GO (schema + migration) |

## DF-03-04 — Profundidad del modelo de contenido

| Campo | Valor |
|-------|--------|
| **ID** | DF-03-04 |
| **Tema** | Profundidad del modelo editorial persistido |
| **Decisión** | **MVP normalizado en PostgreSQL** con recorte explícito (tablas en `apps/api/prisma/schema.prisma`) |
| **Plan B (STAGE-04)** | Añadir catálogo `EditorialMediaAsset` desacoplado, historial de versiones editorial, tablas de progreso usuario y ampliación de `EditorialBlockKind` sin romper lectura; migraciones incrementales |

### Incluido en MVP (SPEC-03)

- `EditorialProgram` (slug único), `EditorialDay` (ordinal por programa), `EditorialDayModality` (enum alineado a DOC-04 / política media).
- `EditorialContentBlock` (kind + texto), `EditorialMediaReference` (`relativePath` bajo `/media`, sin URL absoluta en DB).
- Índices en slug/ordinal y timestamps `createdAt` / `updatedAt`.

### Fuera de scope (hasta STAGE-04+)

- Progreso, reflexiones, preferencias, usuarios.
- Import masivo DOC-03.1, CMS admin, i18n.
- Entidad multimedia independiente con pipeline original/processed (solo path publicado en referencias).

### Trazabilidad dominio

| Concepto DOC-05 | Tabla Prisma |
|-----------------|--------------|
| Programa | `EditorialProgram` |
| Unidad / jornada | `EditorialDay` |
| Modalidad / profundidad | `EditorialDayModality` |
| Bloque de contenido | `EditorialContentBlock` |
| Recurso multimedia (referencia) | `EditorialMediaReference` |

## Migración

- Carpeta: `apps/api/prisma/migrations/20251213160000_editorial_content/`
- Aplicar: `pnpm db:migrate:deploy` (raíz) o `pnpm --filter @camino/api db:migrate:deploy`

## Verificación

```bash
pnpm --filter @camino/api db:generate
pnpm --filter @camino/api typecheck
```

Tras migrate: `pnpm --filter @camino/api exec prisma migrate status`