# BATCH-15-ISSUE-03 — Navegación producto y estados async

| Campo | Valor |
|-------|--------|
| **Fecha** | 2026-12-13 |
| **Veredicto** | GO (código + checklist manual) |

## Rutas

| Área | Cómo llegar |
|------|-------------|
| **Producto (default)** | Al abrir la app → tab **Inicio** (`app/(tabs)/index.tsx`) |
| **Fundamentos (stub)** | Inicio → botón **Fundamentos (stub BATCH-16)** → `fundamentals.tsx` (sin tab visible) |
| **Spikes (ingeniería)** | Tab **Spikes** → hub (`app/(tabs)/spikes/`) |

## Componentes

| Ruta | Uso |
|------|-----|
| `apps/mobile/components/states/AsyncLoading.tsx` | Spinner + mensaje |
| `apps/mobile/components/states/AsyncError.tsx` | Título, mensaje, Reintentar opcional |
| `apps/mobile/components/states/AsyncEmpty.tsx` | Vacío editorial |

Demo en Inicio: botones **Loading / Error / Empty**.

## Verificación manual (Android / emulador)

1. `pnpm dev:mobile` → arranque en tab **Inicio** (no Spikes).
2. Pulsar cada botón de demo → se muestra el estado correspondiente.
3. **Fundamentos** → pantalla stub con copy BATCH-16.
4. Tab **Spikes** → hub accesible.

## Automático

```bash
pnpm --filter @camino/mobile typecheck
pnpm --filter @camino/mobile lint
```

Ambos **OK** (2026-12-13; lint tras quitar import `View` no usado en `AsyncLoading.tsx`).