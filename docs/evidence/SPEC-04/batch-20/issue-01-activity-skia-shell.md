# BATCH-20-ISSUE-01 — Shell Skia pantalla actividad

## Cambio

| Antes | Después |
|-------|---------|
| `ChakraEnergyVisual` `definitive` a pantalla completa | `calm` (preset `activityDayShellMaterial`) |
| Velo plano `rgba(12,10,10,0.58)` en todo el `ScrollView` | Scroll transparente; scrim fijo en capas (`ActivityDayScrimOverlay`) |

## Capas (fijas, `pointerEvents: none`)

1. **Chakra** — `ChakraEnergyVisual` (nativo) o imagen hero (web).
2. **Velo global** — negro semitransparente (`globalVeilAlpha`).
3. **Banda inferior** — gradiente `scrimFade` → `scrimHeavy` + tinte cálido Muladhara.
4. **Banda superior** — viñeta para barra de estado / cabecera del día.
5. **Viñeta radial** — bordes más oscuros (`edgeVignetteStrength`).

## Parámetros ajustables

`apps/mobile/features/activity/presets/activityDayShellMaterial.ts`:

- `energyIntensity`, `energyPaused`, `includeChakraBackground`
- `globalVeilAlpha`, `bottomBandHeightFactor`, `bottomBandPeakOpacity`
- `topBandHeightFactor`, `topBandPeakOpacity`, `edgeVignetteStrength`, `warmTintBottomAlpha`
- `fallbackVeil` (sin CanvasKit)

## Legibilidad

- Chips de modalidad y bloques `CaminoSurface muted` siguen con fondo DS; el scrim inferior refuerza contraste sobre el chakra animado.
- Contraste documentado: revisión visual en dispositivo recomendada.

## Rendimiento Android

| Comprobación | Resultado en sesión agente |
|--------------|----------------------------|
| Emulador/dispositivo | No disponible (`adb` ausente) |
| Hipótesis | `calm` reduce pulsación vs `definitive`; sin `BlurMask` en scrim producto |

**Checklist manual:** Home → actividad día 1; scroll fluido; sin crash; fondo visible detrás del contenido.

## Archivos

- `ActivityDayScrimOverlay.tsx`
- `ActivityDayChakraBackdrop.tsx`
- `ActivityDayScreen.tsx` (scroll sin scrim plano)
- `activityDayShellMaterial.ts`