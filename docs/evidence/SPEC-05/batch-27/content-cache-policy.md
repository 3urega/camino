# Política de caché — contenido editorial (mobile)

| Campo | Valor |
|-------|--------|
| **SPEC** | SPEC-05 · BATCH-27 ISSUE-02 |
| **Implementación** | `apps/mobile/lib/content-cache.ts`, `apps/mobile/lib/content-api.ts` |
| **Origen** | [SPEC-03 BATCH-15 issue-02](../../SPEC-03/batch-15/issue-02-content-api.md); ampliación listado programas (ISSUE-02) |

## TTL

| Constante | Valor |
|-----------|--------|
| `CONTENT_CACHE_TTL_MS` | 15 minutos (`15 * 60 * 1000`) |

Entrada **fresca**: `Date.now() - fetchedAt < TTL`. Fuera de TTL la red se intenta de nuevo; si falla, se puede servir entrada en disco como **stale**.

## Claves (AsyncStorage vía `local-store`)

| Clave | Recurso HTTP | Getter / setter |
|-------|----------------|-----------------|
| `content:programs` | `GET /content/programs` | `getCachedProgramsList` / `setCachedProgramsList` |
| `content:program:{slug}` | `GET /content/programs/{slug}` | `getCachedProgram` / `setCachedProgram` |
| `content:day:{slug}:{ordinal}` | `GET /content/programs/{slug}/days/{ordinal}` | `getCachedDay` / `setCachedDay` |

## Formato

```ts
type CachedPayload<T> = { fetchedAt: number; data: T };
```

## Comportamiento en `content-api.ts`

| Situación | Resultado |
|-----------|-----------|
| Caché fresca y `cache !== 'no-cache'` | `ok: true`, `fromCache: true` |
| Red falla (network/timeout/http) y hay entrada en disco | `ok: true`, `fromCache: true`, `staleCache: true` |
| Red OK y parse OK | Persiste y `ok: true` sin flags de caché |
| Red falla sin entrada | `ok: false` con código `network` / `timeout` / `http` |
| Bypass | `ContentFetchOptions.cache: 'no-cache'` (no lee ni escribe caché) |

Helpers de frescura: `isCacheFresh(fetchedAt, ttlMs?)`.

## Cambio de programa activo (Home)

- `useHomeActiveProgram` solo persiste `lastOpenedProgramSlug` en preferencias.
- **No** invalida caché al cambiar de programa: cada slug (y el listado) mantiene su propia entrada.
- Al abrir actividad o resumen de otro programa se reutiliza caché **de ese slug** si sigue fresca o stale según red.

## Invalidación manual

| API | Alcance |
|-----|---------|
| `clearContentCacheForProgram(slug, dayOrdinal = 1)` | Borra `content:program:{slug}` y **un** día `content:day:{slug}:{dayOrdinal}` |

No hay `clearContentCacheForProgramsList` en esta versión. Para vaciar el listado: borrar clave `content:programs` en spike Storage o reinstalar datos de la app. Invalidación automática tras **admin PATCH** queda fuera de BATCH-27.

## Fuera de alcance

Caché de archivos multimedia (BATCH-28), modo offline product-wide, SQLite.