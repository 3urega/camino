# BATCH-15-ISSUE-02 — Content API client and JSON cache

| Campo | Valor |
|-------|--------|
| **Fecha** | 2026-12-13 |
| **Veredicto** | GO (código + spike) |

## Cliente

| Archivo | Rol |
|---------|-----|
| `apps/mobile/lib/content-api.ts` | `fetchEditorialProgram`, `fetchEditorialDay` |
| `apps/mobile/lib/content-cache.ts` | TTL, lectura/escritura Async Storage |
| Tipos | `@camino/contracts` (sin Zod en mobile) |

## Política de caché

| Regla | Valor |
|-------|--------|
| TTL | 15 min (`CONTENT_CACHE_TTL_MS`) |
| Claves | `content:program:{slug}`, `content:day:{slug}:{ordinal}` |
| Formato | `{ fetchedAt, data }` |
| Red falla | Si hay entrada en disco, se devuelve **stale** (`staleCache: true`) |
| Bypass | `cache: 'no-cache'` en opciones de fetch |

## Rutas consumidas

Ver [issue-03 batch-14](../batch-14/issue-03-read-api.md).

## Verificación manual

1. `pnpm dev:api` + `pnpm db:seed`
2. `pnpm dev:mobile` → **Spikes** → **Content API**
3. **Programa** / **Día 1** → OK con fixture `muladhara`
4. Segunda pulsación (sin limpiar caché) → puede indicar «Origen: caché»
5. **Limpiar caché** + apagar API + **Programa** → error `network` o `timeout`; si hubo caché previa, probar orden: cargar con API on, apagar API, cargar de nuevo → stale

## Automático

```bash
pnpm --filter @camino/mobile typecheck
pnpm --filter @camino/mobile lint
```