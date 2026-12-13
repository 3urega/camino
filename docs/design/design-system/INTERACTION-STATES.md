# Estados de interacción — Camino de Conciencia

| Campo | Valor |
|-------|--------|
| **Estado** | `CaminoButton` + preview SPEC-03 |
| **Referencias** | [motion/SPEC-03-animation-criteria.md](../motion/SPEC-03-animation-criteria.md) |

## Botón (`CaminoButton`)

| Estado | Comportamiento | Tokens |
|--------|----------------|--------|
| **Default** | Primary dorado o secondary ghost | `accent`, `border` |
| **Pressed** | Opacity ~0.88 + scale 0.98 (Reanimated) | — |
| **Focused** | `android_ripple` + outline accesible | `accent` |
| **Disabled** | Opacity 0.5, no press | — |
| **Loading** | Spinner + label oculto; `accessibilityState.busy` | `onAccent` / `text` |
| **Selected** | Variant `selected`: fondo `accentMuted`, borde `border` | chips chakra |

## Superficie (`CaminoSurface`)

| Estado | Uso |
|--------|-----|
| **Active** | Borde `borderHairline` + glow programa en mapa chakra |
| **Inactive** | Glass sin borde, opacidad contenido 0.75 |

## Reduced motion

Si `AccessibilityInfo.isReduceMotionEnabled`, desactivar scale en press y loops de halo (ver motion doc).

## Fuentes

- BATCH-12 ISSUE-04 · design-preview sección «Interaction states».