# Dirección visual v2 — Design system (SPEC-03)

| Campo | Valor |
|-------|--------|
| **Estado** | **Dirección aprobada** (paleta + tipografía); completando glass, estados, iconografía y Home reference en preview |
| **Fecha** | 2026-12-13 |
| **Referencias** | [mockups v1.2](../proposals/v1.2/README.md) (`home_mockup.png`, PDF Home/Actividad), [DOC-07](../../00-product-definition/DOC-07-experiencia-e-interaccion.md), feedback producto 2026-12-13 |

## Diagnóstico (iteración 1)

La pantalla **Design preview** (BATCH-12 ISSUE-01/02) validó **tokens semánticos y componentes RN**, pero con lenguaje visual tipo app administrativa (tema claro, superficies blancas, botones genéricos). **No reproduce** la identidad aprobada por el cliente (cinematográfica, oscura, dorada, translúcida, editorial).

**Criterio:** conservar nombres semánticos (`background`, `surface`, `accent`, …); **cambiar valores y componentes** antes de Muladhara (STAGE-04).

## Principios

1. **Tema oscuro cinematográfico** como experiencia por defecto en producto (no “dark mode” opcional del sistema).
2. **Oro cálido** para CTAs y presencia (no naranja plano tipo Material).
3. **Superficies translúcidas** sobre fondos profundos; bordes finos con luz ambiental.
4. **Tipografía dual:** serif editorial (títulos) + sans funcional (UI y cuerpo).
5. **Tema de programa (chakra)** como acento semántico local (p. ej. Muladhara), sin teñir toda la app.

## Paleta global (tema producto)

| Token semántico | Hex | Uso |
|-----------------|-----|-----|
| `background` | `#100D0D` | Fondo app / cielo nocturno |
| `surface` | `#1B1514` | Paneles, tarjetas base |
| `backgroundElevated` | `#30221D` | Capas elevadas, modales |
| `accent` (gold) | `#D5A45C` | CTA principal, halo |
| `text` | `#F0D8B5` | Texto principal |
| `textMuted` | `#A99A8D` | Meta, captions |
| `border` | `rgba(213, 164, 92, 0.22)` | Borde iluminado sutil |
| `surfaceGlass` | alpha ~0.38 sobre surface | Tarjetas translúcidas (ver [GLASS-AND-OVERLAYS.md](./GLASS-AND-OVERLAYS.md)) |
| `borderHairline` | ~8% opacidad dorada | Glass sin marco administrativo |
| `scrimHeavy` / `scrimFade` | negro cálido → transparente | Legibilidad sobre imagen/Skia |

Tema claro: **solo** usos secundarios (admin, documentación impresa) hasta diseño explícito; no es referencia de cliente.

## Temas de programa (7 chakras)

Acentos **locales** (borde, halo, icono, gradiente de hero), no sustituyen la paleta global.

| Programa | Nombre | Acento orientativo | Notas |
|--------|--------|-------------------|--------|
| 1 | Muladhara | rojo profundo / raíz | mockup Home actual |
| 2–7 | Svadhisthana … Sahasrara | por definir en DOC-03.x | gradientes tipo `docs/design/` (SVG lotus) |

API de tema: `theme.program.accent`, `theme.program.gradient` consumidos en pantallas de ese programa.

## Tipografía

**Decisión:** [**Cormorant Garamond + Inter**](./TYPOGRAPHY.md) — dos familias, matriz elemento→peso, alternativas (Lora, DM Serif Display, Manrope) solo como Plan B documentado.

Validación pendiente: Home real + lectura Muladhara en Android con copy editorial (no solo titulares).

Cargar vía `expo-font` + `@expo-google-fonts/cormorant-garamond` y `inter` en `apps/mobile`.

## Anexos del sistema

| Tema | Documento |
|------|-----------|
| Glass y scrims | [GLASS-AND-OVERLAYS.md](./GLASS-AND-OVERLAYS.md) |
| Estados UI | [INTERACTION-STATES.md](./INTERACTION-STATES.md) |
| Iconos chakra | [CHAKRA-ICONOGRAPHY.md](./CHAKRA-ICONOGRAPHY.md) |
| Tab bar (preview) | [TAB-BAR-SPEC.md](./TAB-BAR-SPEC.md) |
| Tipografía | [TYPOGRAPHY.md](./TYPOGRAPHY.md) |

## Componentes representativos (objetivo v2)

| Pieza | Comportamiento |
|-------|----------------|
| **Botón principal** | Dorado, sombra cálida, label sans; estados en INTERACTION-STATES |
| **Tarjeta editorial** | Glass sobre Skia; borde opcional `borderHairline` |
| **Hero Home (muestra)** | `HomeReferenceBlock` en `/design-preview` — solo tokens y componentes DS |

## Reglas Android

- Preferir Skia para atmósfera (gradientes, glow); Reanimated para micro-interacción UI.
- `AccessibilityInfo.isReduceMotionEnabled`: reducir loops y parallax (ver [motion doc](../motion/SPEC-03-animation-criteria.md)).
- Probar legibilidad en OLED y gama media; fallback estático DOC-07 si jank.

## Entregables (checklist)

**Aprobado / hecho**

- [x] Tema oscuro por defecto en `CaminoThemeProvider`
- [x] Paleta global v2 + 7 acentos chakra
- [x] Cormorant + Inter
- [x] Separación paleta global vs program accents en preview

**Completar (BATCH-12 ISSUE-03/04)**

- [x] `CinematicBackground` + Reanimated en preview
- [x] Glass v2, scrims, estados de botón
- [x] `ChakraProgramIcon`, `CaminoTabBarPreview`
- [x] **Home reference** ampliado en `design-preview` (copy **21 días**, no 25)
- [ ] Evidencia Android capturada + `visual-v2-signoff.md` firmado (humano)

## Trazabilidad SPEC-03

No amplía alcance de Muladhara 21×4; refina **BATCH-12** antes de cerrar ISSUE-03 o añade **ISSUE-04 visual v2** si se prefiere revisión separada en GitHub.

## Fuentes consultadas

- Captura Design preview 2026-12-13 (iteración 1)
- `docs/design/proposals/v1.2/home_mockup.png`
- Feedback producto (mensaje 2026-12-13)