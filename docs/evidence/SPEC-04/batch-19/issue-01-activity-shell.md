# BATCH-19-ISSUE-01 — Shell actividad + API

## Implementación

| Pieza | Ruta |
|-------|------|
| DF-04-03 | [df-04-03-activity-route.md](./df-04-03-activity-route.md) |
| Ruta | `apps/mobile/app/activity/[programSlug]/[dayOrdinal].tsx` |
| Pantalla | `apps/mobile/features/activity/screens/ActivityDayScreen.tsx` |
| Stack | `apps/mobile/app/_layout.tsx` |

## Prueba manual

```bash
pnpm db:seed
pnpm dev:api
pnpm dev:mobile
```

1. Abrir **`/activity/muladhara/1`** (web) o enlace *Actividad producto día 1* en hub Spikes.
2. Loading → título jornada API + lista de títulos de bloques **Principiante**.
3. API apagada → error + reintentar (sin crash).
4. Ruta inválida p.ej. ordinal `abc` → mensaje de parámetros inválidos.

## Verificación

```bash
pnpm --filter @camino/mobile typecheck
pnpm --filter @camino/mobile lint
```