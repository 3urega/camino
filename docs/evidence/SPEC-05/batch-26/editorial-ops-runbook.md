# Runbook — operaciones editoriales (dev)

| Campo | Valor |
|-------|--------|
| Batch | BATCH-26 |
| SPEC | SPEC-05 |
| Fecha | 2026-12-22 |
| DF | [DF-05-02](./df-05-02-admin-minimum-scope.md) |

Guía para **desarrollo local**: cargar contenido, corregir texto y comprobar que API, admin y móvil leen la misma BD.

## Prerrequisitos

1. `apps/api/.env` con `DATABASE_URL` / `DIRECT_URL` (ver [`README.md`](../../../../README.md)).
2. `pnpm install` en la raíz del monorepo.
3. `pnpm db:migrate:deploy` tras cambios de schema.

## Arranque habitual

```bash
pnpm dev:api          # :3000, /health, /docs
pnpm dev:admin        # :3001 — catálogo y edición
# opcional: pnpm dev:mobile
```

Admin: `apps/admin/.env` con `NEXT_PUBLIC_API_URL` apuntando al puerto real de la API (si `:3000` lo usa otra app, usa p. ej. `3002`).

## Cuándo usar seed vs PATCH admin

| Situación | Herramienta | Comando / ruta |
|-----------|-------------|----------------|
| BD vacía o reset; oleada editorial completa; inventario masivo DOC-03.x | **Seed** | `pnpm db:seed` (desde `apps/api` vía script raíz `pnpm db:seed`) |
| Corrección puntual de título de jornada o texto de bloque | **Admin PATCH** | `http://localhost:3001/programs/{slug}/days/{ordinal}` → Guardar |
| Misma corrección vía API | PATCH | `PATCH /content/blocks/:id`, `PATCH /content/programs/:slug/days/:ordinal` (tag Swagger `admin`) |
| Sustituir **todo** el contenido sembrado por scripts | **Seed** de nuevo | Seed **sobrescribe** datos editoriales según scripts; no mezclar con expectativas de “solo un bloque” sin backup |

**Escritura API:** activa si `NODE_ENV !== 'production'`. En producción solo con `ADMIN_WRITE_ENABLED=true` en `apps/api/.env`.

## Seed de contenido

```bash
pnpm db:seed
```

- Población reproducible de los 7 programas (Muladhara completo, Svadhisthana 1–21, Manipura Plan B día 1, etc.).
- Tras seed: `GET /content/programs` debe listar **7** programas.

## Migraciones

```bash
pnpm db:migrate:deploy
```

Usar tras pull con nuevas migraciones Prisma. No sustituye al seed para **datos** editoriales.

## Media fixtures

Política de rutas: [MEDIA-ASSET-POLICY.md](../../../03-engineering/MEDIA-ASSET-POLICY.md).

```bash
pnpm --filter @camino/api media:sync-fixtures
```

Sincroniza archivos locales con la convención `{programa}/{día}/{modalidad}/{tipo}/{versión}/`. Tras cambiar referencias en seed o BD, comprobar reproducción en móvil (`/media/...` en la API).

## Flujo de corrección típica (admin PATCH)

1. `pnpm dev:api` + `pnpm dev:admin`.
2. Abrir `/programs` → programa → jornada.
3. Editar **título de jornada** o **cuerpo de bloque** → **Guardar**.
4. **Smoke check:**
   - Refrescar la misma página en admin, o
   - `curl -s http://localhost:3000/content/programs/muladhara/days/2 | jq .modalities[0].blocks[0].body`
   - Móvil: abrir la misma jornada (misma base URL API).

Ejemplo documentado en [issue-03-editorial-patch-save.md](./issue-03-editorial-patch-save.md).

## Flujo de import masivo (seed)

1. Ajustar scripts bajo `apps/api/prisma/seed/` (fuera de alcance de este runbook salvo trabajo editorial planificado).
2. `pnpm db:seed`.
3. `pnpm --filter @camino/api test:e2e -- content.e2e-spec` (regresión contenido).
4. Revisión manual en admin catálogo / móvil.

## Rutas admin (lectura + edición acotada)

| Ruta | Uso |
|------|-----|
| `/programs` | Catálogo 7 programas |
| `/programs/[slug]` | Listado jornadas |
| `/programs/[slug]/days/[ordinal]` | Modalidades, bloques, guardado |

Evidencia por issue: [README.md](./README.md).

## Problemas frecuentes

- **Admin sin datos:** API apagada o `NEXT_PUBLIC_API_URL` incorrecta.
- **403 al guardar:** producción sin `ADMIN_WRITE_ENABLED=true`.
- **CORS en dev:** la API refleja origen en no-production; en producción configurar `CORS_ORIGINS`.