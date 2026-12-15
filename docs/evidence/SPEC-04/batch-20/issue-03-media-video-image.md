# BATCH-20-ISSUE-03 — Vídeo e imagen en actividad + cierre batch

## Implementación

| Tipo | Componente | URL |
|------|------------|-----|
| Imagen | `ActivityEditorialImage.tsx` | `resolveEditorialMediaUrl` → `/media/...` |
| Vídeo | `ActivityEditorialVideoPlayer.tsx` | `expo-video` + `VideoView` (`nativeControls`) |
| Audio | (ISSUE-02) `ActivityEditorialAudioPlayer.tsx` | |

Orden en bloque: imagen (portada) → texto → audio → vídeo.

Helper compartido: `features/activity/lib/resolveEditorialMediaUrl.ts`.

## Seed día 1 — afirmación principiante

- Imagen: `muladhara/01/principiante/image/v1/cover.jpg`
- Audio: `.../audio/v1/intro.mp3`
- Vídeo: `.../video/v1/sample.mp4`

## Red / Android

| Entorno | Base API |
|---------|-----------|
| Emulador Android | `http://10.0.2.2:3000` |
| Dispositivo físico | IP LAN del PC `:3000` (misma Wi‑Fi; ver `api-base-url.ts`) |

Archivos deben existir bajo `apps/api` media estática servida en `/media` (BATCH-13).

## Script manual (SPEC §3 y §5)

1. `pnpm db:seed` · `pnpm dev:api` · `pnpm dev:mobile`
2. Home → actividad Muladhara día 1
3. Modalidad **Principiante** → bloque **Afirmación**
4. Ver portada (imagen), reproducir audio, reproducir vídeo con controles nativos
5. Volver atrás: audio/vídeo deben pausar (cleanup en desmontaje)
6. Confirmar fondo Skia (ISSUE-01) sigue visible bajo el scroll

## Automatizado

`pnpm typecheck` y `pnpm lint` en raíz: OK (sesión agente).

## Alcance fuera de batch

- Home visual refinements: fuera de BATCH-20 salvo regresión
- Progreso local: BATCH-21