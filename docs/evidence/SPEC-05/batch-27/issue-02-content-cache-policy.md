# BATCH-27-ISSUE-02 — Política caché y demo cambio de programa

| Campo | Valor |
|-------|--------|
| **Issue** | BATCH-27-ISSUE-02 |
| **Política canónica** | [content-cache-policy.md](./content-cache-policy.md) |
| **GitHub** | https://github.com/3urega/camino/issues/52 |

## Cambios de código

| Archivo | Cambio |
|---------|--------|
| `content-cache.ts` | Listado `content:programs`, getters/setters |
| `content-api.ts` | `fetchEditorialPrograms` con mismo patrón fromCache/staleCache que programa/día |
| `useHomeJourneyCatalog.ts` | Usa caché por defecto (sin `no-cache` en cada mount) |

## Demo acceptance — A online → B online → A sin API

**Precondición:** `pnpm db:seed`, API en `:3000`, móvil con base URL correcta (emulador `10.0.2.2`).

1. **Warm A:** Navegar a actividad **muladhara** día 1 (`/activity/muladhara/1`). Ver contenido editorial (estado ready).
2. **Warm B:** Home → seleccionar **svadhisthana** en «Tu recorrido» → abrir actividad día 1.
3. **Parar API** (`Ctrl+C` en `dev:api` o URL inalcanzable).
4. **Revisit A:** Volver a `/activity/muladhara/1`.
   - **Esperado:** pantalla **ready** sin crash; JSON desde caché stale (`stale: true` en lógica de pantalla si la UI lo refleja).
5. **Opcional listado Home:** Con API parada, forzar remount de Home (reabrir app). Si antes se cargó el listado online, «Tu recorrido» puede mostrar títulos API vía `content:programs` stale; si nunca se cacheó, fallback a `CHAKRA_CATALOG`.

### Spike alternativo

**Spikes → Content API** (BATCH-15): cargar programa/día con API on, apagar API, repetir → mensaje origen caché antigua.

## Comandos automáticos

```bash
pnpm --filter @camino/mobile test
pnpm --filter @camino/mobile lint
pnpm --filter @camino/mobile typecheck
```

**Resultado (2025-12-22):** `test` 11/11, `lint` y `typecheck` OK en `@camino/mobile` (incl. `lib/content-cache.test.ts`).

## Criterios issue

- [x] Policy doc enlazado desde [README](./README.md).
- [x] Escenario A/B/A offline documentado arriba.
- [x] Test `isCacheFresh` en mobile.
- [x] Lint/typecheck mobile (registrar salida en cierre si se ejecutó).