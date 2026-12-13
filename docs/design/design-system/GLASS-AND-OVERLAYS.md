# Glass y overlays — Camino de Conciencia

| Campo | Valor |
|-------|--------|
| **Estado** | Implementado en tokens + `CaminoSurface` / `CaminoScrim` (SPEC-03 BATCH-12) |
| **Referencias** | [SPEC-03-visual-direction-v2.md](./SPEC-03-visual-direction-v2.md), mockup Home v1.2 |

## Objetivo

Las tarjetas sobre fondos cinematográficos deben **integrarse con el paisaje**, no parecer paneles administrativos oscuros con borde grueso.

## Tokens

| Token | Uso |
|-------|-----|
| `surfaceGlass` | Relleno semitransparente (~35–45% opacidad del surface) |
| `borderHairline` | Borde luminoso discreto en glass (opcional) |
| `border` | Borde estándar en superficies opacas y CTAs |
| `scrimHeavy` | Base de degradado sobre imagen/Skia (legibilidad titulares) |
| `scrimFade` | Extremo transparente del degradado |

## `CaminoSurface` modo glass

- Fondo: `surfaceGlass`, sin opacidad tipo caja sólida.
- Borde: **por defecto ninguno**; `bordered` solo cuando el mockup lo exige.
- Blur nativo: **no requerido** en MVP (fallback: alpha + capa Skia detrás). `expo-blur` queda como mejora opcional.

## `CaminoScrim`

Degradado vertical (Skia) para texto y botones sobre fotografía o atmósfera:

- `top` — oscurece la parte superior.
- `bottom` — refuerza lectura en pie de hero.
- `full` — viñeta suave en bloques Home.

## Reglas de producto

1. Glass siempre sobre **algo visual** (Skia, imagen); evitar glass sobre `background` plano salvo en la guía de tokens.
2. Máximo un nivel de borde dorado visible por tarjeta.
3. CTAs dorados llevan borde suave (`border` token), no doble marco con la tarjeta.

## Fuentes

- Feedback producto 2026-12-13 (profundidad vs cajas marrones).
- BATCH-12 ISSUE-04.