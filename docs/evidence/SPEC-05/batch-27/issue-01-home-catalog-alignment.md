# BATCH-27-ISSUE-01 — Home journey + API catalog

| Campo | Valor |
|-------|--------|
| Issue | BATCH-27-ISSUE-01 |
| Fecha | 2026-12-22 |
| GitHub | https://github.com/3urega/camino/issues/51 |

## Implementación

| Pieza | Ruta |
|-------|------|
| Listado API | `apps/mobile/lib/content-api.ts` → `fetchEditorialPrograms` |
| Fusión | `apps/mobile/features/home/catalog/mergeHomeJourneyCatalog.ts` |
| Hook | `apps/mobile/features/home/hooks/useHomeJourneyCatalog.ts` |
| UI | `ChakraJourneySection` prop `entries`; `HomeScreen` |

## API vs assets locales

| slug | journeyOrder (API) | Título en tile | Hero asset local |
|------|-------------------|----------------|------------------|
| muladhara | 1 | API `title` | sí (`hero.png`) |
| svadhisthana | 2 | API `title` | sí |
| manipura–sahasrara | 3–7 | API `title` | placeholder (sin PNG) |

Orden del carril: `journeyOrder` ascendente tras merge.

**Fallback:** si `GET /content/programs` falla, se usa `CHAKRA_CATALOG` estático (`catalogSource: fallback`); labels locales de `programThemes`.

## Verificación manual

```bash
pnpm db:seed
pnpm dev:api
pnpm dev:mobile
```

1. Home → «Tu recorrido»: **7** programas; orden igual que `curl -s http://localhost:3000/content/programs`.
2. Títulos en tiles coinciden con JSON `title` (p. ej. títulos de seed).
3. Muladhara / Svadhisthana muestran iconos hero.
4. Parar API y recargar Home → 7 tiles con nombres locales, sin crash.

## Comandos automáticos

```bash
pnpm --filter @camino/contracts build
pnpm --filter @camino/mobile test
pnpm --filter @camino/mobile lint
pnpm --filter @camino/mobile typecheck
```

**Resultado (2025-12-22):** los cuatro comandos anteriores pasan en local. Tests de fusión en `mergeHomeJourneyCatalogCore.ts` (sin cargar assets PNG en Vitest).