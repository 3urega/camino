# ISSUE-02 — Video streaming spike (Android)

## Código

- Pantalla: `apps/mobile/app/(tabs)/spikes/spike-video.tsx` — **Spikes** → **Spike video**
- Dependencia: `expo-video` (~58.x)
- URL válida: `apps/mobile/lib/spike-video-url.ts` → MDN `flower.mp4` (HTTPS; el bucket Google `gtv-videos-bucket` respondía **403** en 2026-12)
- URL inválida (toggle): `SPIKE_INVALID_VIDEO_URL` — debe mostrar `status: error` sin crash

## Sesión manual (rellenar al probar)

| Campo | Valor |
|-------|--------|
| Fecha | 2026-12-12 |
| Entorno | Dispositivo físico Android — Expo Go, Wi‑Fi |
| Inicio de reproducción | aceptable (MDN `flower.mp4` tras cambio de URL; bucket Google 403) |
| Toggle URL inválida | muestra error sin crash: sí |
| **Go/No-Go** RISK-02-04 (vídeo) | **Go** (confirmado por responsable del proyecto) |

## Política RISK-02-04 (audio + vídeo)

| Pieza | Veredicto | Notas |
|-------|-----------|--------|
| Audio (ISSUE-01) | **Go** | `audio-android-spike.md` |
| Vídeo (ISSUE-02) | **Go** | `expo-video` + URL MDN; hub **Spikes** |

## Pasos

1. `pnpm dev:mobile` → Android, Wi‑Fi.
2. **Spikes** → **Spike video** → reproducir con controles nativos.
3. Pulsar «Simular URL / stream no disponible» → comprobar mensaje de error y ausencia de crash.
4. Volver a URL válida y confirmar recuperación.

## Captura

- `_screenshot-spike-video.png` — opcional.