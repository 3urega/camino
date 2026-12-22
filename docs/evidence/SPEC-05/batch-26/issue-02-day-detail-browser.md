# BATCH-26-ISSUE-02 — Day detail browser (read)

| Campo | Valor |
|-------|--------|
| Issue | BATCH-26-ISSUE-02 |
| Fecha | 2026-12-22 |
| GitHub | https://github.com/3urega/camino/issues/47 |

## Implementación

| Pieza | Ruta |
|-------|------|
| Cliente programa / día | `apps/admin/lib/content-api.ts` → `fetchEditorialProgram`, `fetchEditorialDay` |
| Listado jornadas | `apps/admin/components/ProgramDaysCatalog.tsx` |
| Detalle jornada | `apps/admin/components/DayDetailView.tsx` |
| Rutas | `/programs/[slug]`; `/programs/[slug]/days/[ordinal]` |

## API consumida (sin cambios)

- `GET /content/programs/:slug` — días (`ordinal`, `title`)
- `GET /content/programs/:slug/days/:ordinal` — `modalities[]` con `blocks[]` (`kind`, `title`, `body`, `sortOrder`, `mediaRefs`)

## Verificación manual

```bash
pnpm db:seed
pnpm dev:api
pnpm dev:admin
```

1. **muladhara:** `/programs/muladhara` → **21** filas en tabla. Día **02** → **4** modalidades en acordeón; títulos de bloques visibles; cuerpo truncado con «Ver más».
2. **manipura D1:** `/programs/manipura/days/1` carga modalidades/bloques (Plan B en BD) sin error de React.
3. **Navegación:** Programas → programa → día → «Volver a jornadas» → catálogo.

Cruce opcional API:

```bash
curl -s http://localhost:3000/content/programs/muladhara/days/2 | jq ".modalities | length"
```

Esperado: `4`.

## Comandos automáticos

Ejecutado 2026-12-22: `lint` y `typecheck` OK.

```bash
pnpm --filter @camino/contracts build
pnpm --filter @camino/admin lint
pnpm --filter @camino/admin typecheck
```