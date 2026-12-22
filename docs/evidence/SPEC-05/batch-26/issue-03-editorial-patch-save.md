# BATCH-26-ISSUE-03 — Editorial PATCH + admin save

| Campo | Valor |
|-------|--------|
| Issue | BATCH-26-ISSUE-03 |
| Fecha | 2026-12-22 |
| GitHub | https://github.com/3urega/camino/issues/48 |

## API

| Método | Ruta | Body |
|--------|------|------|
| PATCH | `/content/programs/:slug/days/:ordinal` | `{ "title": string \| null }` |
| PATCH | `/content/blocks/:blockId` | `{ "title"?, "body"? }` |

- OpenAPI tag: **`admin`**
- Guard: `isEditorialWriteEnabled()` — `NODE_ENV !== 'production'` o `ADMIN_WRITE_ENABLED=true`
- Código: `apps/api/src/content/editorial-admin.controller.ts`, `editorial-write.guard.ts`

## Admin

- `apps/admin/lib/content-api.ts` — `patchEditorialDay`, `patchEditorialContentBlock`
- `DayDetailView` — título jornada + bloques editables

## Ejemplo curl

```bash
curl -X PATCH http://localhost:3000/content/blocks/BLOCK_ID \
  -H "Content-Type: application/json" \
  -d '{"body":"texto corregido"}'

curl http://localhost:3000/content/programs/muladhara/days/2
```

## Verificación manual

1. `pnpm dev:api` (dev) + `pnpm dev:admin`
2. `/programs/muladhara/days/2` — editar cuerpo de un bloque → **Guardar bloque**
3. Recargar o repetir GET → texto actualizado (móvil vería el mismo GET)

## Tests

Ejecutado 2026-12-22: schemas test OK; `editorial-write.util.spec`; PATCH en `content.e2e-spec.ts`; `pnpm lint` + `pnpm typecheck` raíz.

```bash
pnpm --filter @camino/schemas test
pnpm --filter @camino/api test
pnpm --filter @camino/api test:e2e
```