# BATCH-21-ISSUE-02 — Escritura progreso en actividad

| Campo | Valor |
|-------|--------|
| Issue | [BATCH-21-ISSUE-02](../../../issues/BATCH-21.md) · [GitHub #34](https://github.com/3urega/camino/issues/34) |
| Fecha | 2026-12-15 |

## Comportamiento implementado

Tras una carga **exitosa** de jornada (`phase.kind === 'ready'` en [`ActivityDayScreen.tsx`](../../../../apps/mobile/features/activity/screens/ActivityDayScreen.tsx)):

1. Se lee `loadDayEngagement(programSlug, dayOrdinal)`.
2. Si `dayStarted` ya es `true`, no se sobrescribe `startedAt` ni se tocan `dayCompleted` / `journal` / `challengeCompleted`.
3. Si no estaba iniciado, `saveDayEngagement` aplica `{ dayStarted: true, startedAt: ISO }`.

Errores HTTP, jornada vacía o 404 **no** marcan inicio.

Panel «Marcar día como completado», diario y reto siguen en [`ActivityEngagementBlocks.tsx`](../../../../apps/mobile/features/activity/components/ActivityEngagementBlocks.tsx).

## Checklist manual (cold start)

**Prerrequisitos:** API con seed día 1 (`pnpm dev:api`), `pnpm dev:mobile`, ruta producto actividad `muladhara` día `1` (Home → CTA o deep link).

| Paso | Acción | Resultado esperado |
|------|--------|-------------------|
| 1 | Abrir actividad día 1; esperar contenido | Tras carga, storage tiene `dayStarted: true` (spike Storage o reabrir paneles engagement) |
| 2 | Escribir texto en diario → Guardar | Persiste al salir del bloque |
| 3 | Marcar reto y **Marcar día como completado** | `dayCompleted: true` |
| 4 | Cerrar app por completo (no solo reload) | — |
| 5 | Reabrir actividad mismo día | Diario, reto y completado siguen presentes |
| 6 | Desmarcar completado opcional | `dayCompleted` false; `dayStarted` sigue true → tri-state `in_progress` |

**Veredicto agente (sin dispositivo en sesión):** implementación revisada por código; ejecutar pasos 1–6 en emulador Android o Expo Go y anotar PASS/FAIL aquí si hace falta auditoría humana.

## Automático

```bash
pnpm --filter @camino/mobile typecheck
pnpm --filter @camino/mobile lint
```