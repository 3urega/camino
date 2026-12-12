# ISSUE-02 — Pantalla spike móvil (Android)

## Código

- Pantalla: `apps/mobile/app/(tabs)/two.tsx` (pestaña **Spike API**).
- Cliente HTTP: `apps/mobile/lib/spike-api.ts` → `GET {base}/spike/items`.
- Base URL por defecto: `apps/mobile/lib/api-base-url.ts` (`EXPO_PUBLIC_API_BASE_URL` o `http://10.0.2.2:3000` en Android).

## Dispositivo y URL

| Campo | Valor |
|-------|--------|
| Fecha | 2026-12-12 |
| Entorno | **Dispositivo físico Android** — **Expo Go** (QR Metro) |
| API en PC | `pnpm dev:api` → puerto 3000 (requerido para Spike API) |
| URL físico (LAN) | IP LAN del PC `:3000` (configurada en pantalla si aplica) |
| **Go/No-Go** spike móvil ↔ API | **Go** (validación responsable proyecto) |
| **RISK-02-01** (SPEC-02) | **Go** (alcance spike ISSUE-02) |

| Campo (referencia emulador) | Valor sugerido |
|-------|----------------|
| URL emulador | `http://10.0.2.2:3000` |

## Pasos manuales

1. Monorepo: `pnpm dev:api` y `pnpm dev:mobile`.
2. Emulador: abrir desde Android Studio; en Metro pulsar `a`.
3. Pestaña **Spike API** → debe listar ítems o array vacío con mensaje OK.
4. Parar la API (`Ctrl+C` en dev:api) → pulsar **Recargar** → mensaje de error sin crash.
5. Opcional: poner URL inválida (`http://10.0.2.2:9999`) → mismo estado de error.

## Notas

- `app.json` incluye `android.usesCleartextTraffic` para HTTP local en spike.
- Plantilla env: `apps/mobile/env.example`.

## Captura

Añadir aquí ruta o descripción de captura tras la prueba en emulador, por ejemplo:

- `_screenshot-spike-success.png` — lista GET OK
- `_screenshot-spike-error.png` — API caída