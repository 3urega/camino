# Home reference — reconstrucción con design system

| Campo | Valor |
|-------|--------|
| **Fecha** | 2026-12-13 |
| **Ruta app** | `/design-preview` → sección «Home reference (cliente v1.2)» |
| **Código** | `apps/mobile/components/design-preview/HomeReferenceBlock.tsx` |

## Condición de aceptación

La Home de referencia se construye **solo** con tokens (`useCaminoTheme`) y componentes DS (`CaminoText`, `CaminoButton`, `CaminoSurface`, `ChakraProgramIcon`, `CaminoTabBarPreview`, `CinematicBackground`, `CaminoScrim`). Sin colores ni familias tipográficas literales en el módulo.

## Checklist vs `home_mockup.png`

| Elemento | DS | Estado |
|----------|-----|--------|
| Fondo oscuro / atmósfera | `CinematicBackground` + scrim | Implementado |
| Titular serif | `display` (uno por bloque) | Implementado |
| Copy producto | «7 programas · 21 días», «Día 01 / 21» | Implementado (no 25) |
| CTA dorado | `CaminoButton` primary + halo press | Implementado |
| Tarjetas translúcidas | `CaminoSurface` glass | Implementado |
| Mapa 7 chakras | `ChakraProgramIcon` × 7 | Placeholder icon |
| Tres dimensiones | chips glass | Implementado |
| Tab bar inferior | `CaminoTabBarPreview` | Preview (BATCH-15 shell) |
| Pixel-perfect PDF | Fuera de alcance BATCH-12 | N/A |

## Copy 21 vs 25

```bash
rg "25 experiencias|1/25|· 25" apps/mobile/app/design-preview.tsx apps/mobile/components/design-preview
```

Esperado: sin coincidencias.

## Android

Captura y nota de legibilidad Cormorant en metadatos: pendiente sesión humana.