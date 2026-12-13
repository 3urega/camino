# BATCH-12-ISSUE-03 — Skia background and Reanimated

| Campo | Valor |
|-------|--------|
| **Fecha** | 2026-12-13 |
| **Veredicto** | GO (código + checklist manual Android pendiente captura en dispositivo) |

## Entregables

- `apps/mobile/components/visual/CinematicBackground.tsx` — gradiente + glow desde `program-themes` y paleta cinematográfica.
- `apps/mobile/components/visual/CaminoScrim.tsx` — scrims Skia (`top` / `bottom` / `full`).
- Integración en `/design-preview` (fondo detrás de galería + bloque Home reference).
- Halo reacciona a press en CTA Home (`glowBoost` Reanimated shared value).

## Verificación automática

```bash
pnpm --filter @camino/mobile typecheck
pnpm --filter @camino/mobile lint
```

## Sesión manual Android (completar al probar)

| Paso | Resultado |
|------|-----------|
| Abrir Spikes → Design preview | |
| Mantener pantalla 1 min, pulsar CTA «Continuar mi camino» | Sin crash |
| Fluidesz halo / scroll | Notas: |

## Referencias

- Spike: `apps/mobile/app/(tabs)/spikes/skia-home.tsx`
- SPEC-02 CLOSURE RISK-02-02/03