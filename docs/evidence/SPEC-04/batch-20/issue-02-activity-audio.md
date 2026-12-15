# BATCH-20-ISSUE-02 — Audio en bloques editoriales

## Implementación

- Componente: `apps/mobile/features/activity/components/ActivityEditorialAudioPlayer.tsx`
- Resolución URL: `resolveMediaUrl(relativePath)` → `{API_BASE}/media/{path}` (`apps/mobile/lib/media-url.ts`)
- Wire: `ActivityEditorialBlock` renderiza un player por cada `mediaRef` con `mediaType: audio`
- Modo audio: `useActivityAudioMode()` en `ActivityDayScreen` (`setAudioModeAsync`, silencioso iOS)

## Seed día 1 (principiante / afirmación)

- Ruta: `muladhara/01/principiante/audio/v1/intro.mp3`
- URL ejemplo (emulador): `http://10.0.2.2:3000/media/muladhara/01/principiante/audio/v1/intro.mp3` si `EXPO_PUBLIC_API_URL` apunta al host correcto (ver `api-base-url.ts`).

## Comportamiento

| Caso | UI |
|------|-----|
| Play / Pausa | Botón en el bloque; estado y duración si carga |
| API caída / 404 | Tras timeout ~12s sin `isLoaded`: mensaje inline, sin crash |
| Ruta vacía | «Audio no disponible» |
| Salir de pantalla | `player.pause()` en cleanup del componente |
| Web | Mensaje: probar en Android |

## Verificación manual

1. `pnpm db:seed` · `pnpm dev:api` · `pnpm dev:mobile`
2. Home → actividad Muladhara día 1 → modalidad Principiante → bloque Afirmación
3. Reproducir audio; salir con back y comprobar que no sigue sonando

## Automatizado

`pnpm --filter @camino/mobile typecheck` · `lint` (sesión agente: OK).