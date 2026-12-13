# BATCH-16-ISSUE-01 — Fundamentos + API editorial

| Campo | Valor |
|-------|--------|
| **Fecha** | 2026-12-13 |
| **Veredicto** | GO (código + checklist manual) |

## Navegación

| Paso | Ruta |
|------|------|
| 1 | App abre en tab **Inicio** |
| 2 | **Fundamentos (stub BATCH-16)** → `fundamentals.tsx` |

Spikes: tab **Spikes** sigue disponible (no requerido para este flujo).

## Setup

```bash
pnpm install
pnpm db:migrate:deploy
pnpm db:seed
pnpm dev:api
pnpm dev:mobile
```

Móvil físico: base URL con IP LAN del PC (ver `apps/mobile/lib/api-base-url.ts` o botón en spikes Content/Media API).

## Escenarios

| Escenario | Resultado esperado |
|-----------|-------------------|
| API on + seed | Loading → programa *muladhara*, día 1, ≥2 modalidades con bloques |
| Pull to refresh | Recarga sin crash |
| API off tras carga previa | «Origen: caché antigua» o contenido en caché fresca |
| API off sin caché | `AsyncError` + Reintentar |

## Código

| Archivo | Rol |
|---------|-----|
| `apps/mobile/app/(tabs)/fundamentals.tsx` | Pantalla producto |
| `apps/mobile/lib/content-api.ts` | Fetch programa / día |
| `apps/mobile/components/states/*` | Loading / error / empty |

## Automático

```bash
pnpm --filter @camino/mobile typecheck
pnpm --filter @camino/mobile lint
```