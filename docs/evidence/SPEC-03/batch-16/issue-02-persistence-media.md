# BATCH-16-ISSUE-02 — Persistencia + media en Fundamentos

| Campo | Valor |
|-------|--------|
| **Fecha** | 2026-12-13 |
| **Veredicto** | GO (código + checklist manual) |

## Persistencia

| Paso | Acción |
|------|--------|
| 1 | Abrir **Fundamentos** con API activa (carga exitosa registra `fundamentalsLastViewedAt`) |
| 2 | Ver texto «Última visita registrada: …» |
| 3 | **Registrar visita ahora** → timestamp actualizado |
| 4 | Force-stop app → volver a abrir Fundamentos → mismo timestamp visible |

Clave Async Storage vía `preferences`: `pref:fundamentalsLastViewedAt`.

## Media editorial

| Campo | Valor |
|-------|--------|
| Origen | `mediaRefs` en respuesta día 1 / modalidad con fixtures seed |
| URL | `resolveMediaUrl(relativePath)` → `{apiBase}/media/{relativePath}` |
| Ejemplo | `…/media/muladhara/01/principiante/image/v1/cover.jpg` |

Con `pnpm dev:api` sirviendo `apps/api/public/media/`, la imagen debe verse en la sección **Media editorial**.

## Archivos

| Archivo | Rol |
|---------|-----|
| `apps/mobile/lib/media-url.ts` | Resolución URL |
| `apps/mobile/lib/preferences.ts` | Clave `fundamentalsLastViewedAt` |
| `apps/mobile/app/(tabs)/fundamentals.tsx` | UI demo |

## Automático

```bash
pnpm --filter @camino/mobile typecheck
pnpm --filter @camino/mobile lint
```