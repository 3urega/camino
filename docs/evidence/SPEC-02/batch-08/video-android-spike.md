# ISSUE-02 — Video streaming spike (Android)

## Código

- Pantalla: `apps/mobile/app/(tabs)/spikes/spike-video.tsx` — **Spikes** → **Spike video**
- Dependencia: `expo-video` (~58.x)
- URL válida: `apps/mobile/lib/spike-video-url.ts` → `ForBiggerBlazes.mp4` (Google sample bucket, HTTPS)
- URL inválida (toggle): `SPIKE_INVALID_VIDEO_URL` — debe mostrar `status: error` sin crash

## Sesión manual (rellenar al probar)

| Campo | Valor |
|-------|--------|
| Fecha | |
| Entorno | Android + Wi‑Fi |
| Inicio de reproducción | aceptable / lento / fallo |
| Toggle URL inválida | muestra error sin crash: sí / no |
| **Go/No-Go** RISK-02-04 (vídeo) | Go / Go with conditions / No-Go |

## Política RISK-02-04 (audio + vídeo)

| Pieza | Veredicto | Notas |
|-------|-----------|--------|
| Audio (ISSUE-01) | _(ver audio-android-spike.md)_ | |
| Vídeo (ISSUE-02) | _(rellenar)_ | Plan B: limitar vídeo en MVP si No-Go |

## Pasos

1. `pnpm dev:mobile` → Android, Wi‑Fi.
2. **Spike video** → reproducir con controles nativos.
3. Pulsar «Simular URL / stream no disponible» → comprobar mensaje de error y ausencia de crash.
4. Volver a URL válida y confirmar recuperación.

## Captura

- `_screenshot-spike-video.png` — opcional.