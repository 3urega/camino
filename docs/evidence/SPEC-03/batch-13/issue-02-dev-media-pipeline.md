# BATCH-13-ISSUE-02 — Dev HTTPS media pipeline

| Campo | Valor |
|-------|--------|
| **Fecha** | 2026-12-13 |
| **Veredicto** | GO (e2e + curl) |

## URLs (API en `localhost:3000`)

| Tipo | URL |
|------|-----|
| Imagen | http://localhost:3000/media/muladhara/01/principiante/image/v1/cover.jpg |
| Audio | http://localhost:3000/media/muladhara/01/principiante/audio/v1/intro.mp3 |
| Vídeo | http://localhost:3000/media/muladhara/01/principiante/video/v1/sample.mp4 |

## Comandos de verificación

Con `pnpm dev:api` en marcha:

```bash
curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/media/muladhara/01/principiante/image/v1/cover.jpg
curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/media/muladhara/01/principiante/audio/v1/intro.mp3
curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/media/muladhara/01/principiante/video/v1/sample.mp4
```

Esperado: `200` en los tres.

Automático:

```bash
pnpm --filter @camino/api test:e2e -- media.e2e-spec
```

## Dónde están los archivos

- Raíz: `apps/api/public/media/`
- Índice: [`apps/api/public/media/README.md`](../../../../apps/api/public/media/README.md)

## Refrescar fixtures

```bash
pnpm --filter @camino/api media:sync-fixtures
```

O desde la raíz: `powershell -NoProfile -File scripts/sync-media-fixtures.ps1`

## Implementación

- `apps/api/src/media/configure-media-static.ts` — `useStaticAssets` prefijo `/media`
- `apps/api/src/main.ts` — registra estáticos al arrancar