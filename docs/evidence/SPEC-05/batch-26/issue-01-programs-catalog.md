# BATCH-26-ISSUE-01 — Programs catalog (read)

| Campo | Valor |
|-------|--------|
| Issue | BATCH-26-ISSUE-01 |
| Fecha | 2026-12-22 |
| GitHub | https://github.com/3urega/camino/issues/46 |

## Implementación

| Pieza | Ruta |
|-------|------|
| DF-05-02 | [df-05-02-admin-minimum-scope.md](./df-05-02-admin-minimum-scope.md) |
| API base URL | `apps/admin/lib/get-api-base-url.ts` |
| Cliente listado | `apps/admin/lib/content-api.ts` → `GET /content/programs` |
| Shell | `apps/admin/components/AdminShell.tsx` |
| Catálogo | `apps/admin/components/ProgramsCatalog.tsx` |
| Rutas | `/` → `/programs`; `/programs`; `/programs/[slug]` (stub ISSUE-02) |

## Configuración

Copiar `apps/admin/.env.example` → `apps/admin/.env`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Si la API corre en otro puerto (p. ej. Mindraxia en 3000), usar `http://localhost:3002`.

## Verificación manual

```bash
pnpm db:seed          # si hace falta
pnpm dev:api
pnpm dev:admin
```

1. Abrir `http://localhost:3001/programs` → **7** programas con `journeyOrder`, título y slug.
2. Parar la API → mensaje de error y botón **Reintentar**.
3. Clic en `muladhara` → `/programs/muladhara` stub (jornadas en ISSUE-02).

## Comandos automáticos

Ejecutado 2026-12-22: `lint` y `typecheck` OK (`pnpm --filter @camino/contracts build` previo).

```bash
pnpm --filter @camino/contracts build
pnpm --filter @camino/admin lint
pnpm --filter @camino/admin typecheck
```