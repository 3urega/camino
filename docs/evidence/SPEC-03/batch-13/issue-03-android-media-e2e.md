# BATCH-13-ISSUE-03 — Android media E2E (API `/media`)

| Campo | Valor |
|-------|--------|
| **Fecha** | 2026-12-13 |
| **Veredicto** | **GO** — aprobado manual en Android (Expo Go, dispositivo físico, Wi‑Fi) |
| **Ruta móvil** | Spikes → **Media API (fixtures)** → `apps/mobile/app/(tabs)/spikes/media-api.tsx` |
| **URLs** | `apps/mobile/lib/media-fixture-urls.ts` (`getBatch13MediaFixtureUrls`) |

## Pasos

1. Raíz del monorepo: `pnpm dev:api` (puerto 3000).
2. En otra terminal: `pnpm dev:mobile` → emulador Android (`a`) o Expo Go en Wi‑Fi.
3. Tab **Spikes** → **Media API (BATCH-13)**.
4. Base URL: emulador `http://10.0.2.2:3000`; **móvil físico** IP LAN del PC (Metro / botón «IP Metro» en pantalla — ver `apps/mobile/lib/api-base-url.ts`).
5. Comprobar los tres bloques (imagen, audio, vídeo) y reproducir audio/vídeo ~1 min sin crash.

## URLs (misma convención que ISSUE-02)

Base `{API}` = valor del campo «API base URL» en pantalla:

| Tipo | Path |
|------|------|
| Imagen | `{API}/media/muladhara/01/principiante/image/v1/cover.jpg` |
| Audio | `{API}/media/muladhara/01/principiante/audio/v1/intro.mp3` |
| Vídeo | `{API}/media/muladhara/01/principiante/video/v1/sample.mp4` |

Referencia servidor: [issue-02-dev-media-pipeline.md](issue-02-dev-media-pipeline.md).

## Checklist manual Android

| Comprobación | Resultado |
|--------------|-----------|
| Pantalla lista los tres tipos con estado (loading / ok / error) | OK |
| Imagen visible (estado **ok**) | OK |
| Audio **Play** reproduce (estado **ok** o **playing**) | OK |
| Vídeo `readyToPlay` / controles nativos; reproducción sin crash | OK |
| Sesión ~1 min en pantalla sin crash | OK |

**Notas:** Expo Go en **teléfono físico**, misma Wi‑Fi que el PC; base URL corregida a IP LAN (no `10.0.2.2`). Sign-off usuario: 2026-12-13.

## Automático (sin emulador)

```bash
pnpm --filter @camino/mobile typecheck
pnpm --filter @camino/mobile lint
```

## Web (opcional)

Expo web (`localhost:8081`) muestra imagen si la API tiene CORS (`configure-cors.ts`). Audio/vídeo en web no son el sign-off de esta issue; prioridad Android.

## Implementación

- `apps/mobile/lib/media-fixture-urls.ts` — paths fijos BATCH-13
- `apps/mobile/app/(tabs)/spikes/media-api.tsx` — expo-audio + expo-video + `Image`; `/health` de comprobación
- `apps/mobile/lib/api-base-url.ts` — IP LAN desde Metro en dispositivo físico
- Hub: `spikes/index.tsx`; título: `spikes/_layout.tsx`