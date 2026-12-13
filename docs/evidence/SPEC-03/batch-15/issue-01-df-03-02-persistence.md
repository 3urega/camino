# BATCH-15-ISSUE-01 — DF-03-02 and local persistence

| Campo | Valor |
|-------|--------|
| **Fecha** | 2026-12-13 |
| **Veredicto** | GO |

## DF-03-02 — Persistencia local

| Campo | Valor |
|-------|--------|
| **ID** | DF-03-02 |
| **Tema** | Almacenamiento local en mobile |
| **Decisión** | **@react-native-async-storage/async-storage** para preferencias y blobs JSON (caché de contenido en ISSUE-02) |
| **Plan B** | Migrar caché estructurada o consultas relacionales a **expo-sqlite** en STAGE-04 si el volumen o el modelo local lo exigen; mantener API `local-store` / `preferences` como fachada |

### Por qué no SQLite ahora

- MVP SPEC-03: pocos pares clave/JSON (prefs + caché programa/jornada).
- Compatible con **Expo Go** sin fricción extra.
- Menor superficie para BATCH-15; SQLite queda documentado como evolución.

## API en código

| Módulo | Rol |
|--------|-----|
| `apps/mobile/lib/local-store.ts` | `getJson`, `setJson`, `removeKey` (prefijo `camino:store:`) |
| `apps/mobile/lib/preferences.ts` | `getPreference`, `setPreference`, `PreferenceKeys` |

## Verificación manual

1. `pnpm dev:mobile` → **Spikes** → **Storage check (BATCH-15)** (`/spikes/storage-check`).
2. Escribe un texto → **Guardar**.
3. Cierra Expo Go por completo (no solo reload).
4. Abre la app y vuelve a **Storage check** → **Recargar** debe mostrar el mismo texto.

## Automático

```bash
pnpm --filter @camino/mobile typecheck
pnpm --filter @camino/mobile lint
```