# Barra de navegación inferior (preview) — Camino de Conciencia

| Campo | Valor |
|-------|--------|
| **Estado** | `CaminoTabBarPreview` en design system; shell producto → BATCH-15 |
| **Referencias** | [DOC-07](../../00-product-definition/DOC-07-experiencia-e-interaccion.md) §5, mockup Home v1.2 |

## Destinos (v1)

| Tab | Rol |
|-----|-----|
| Inicio | Home / portal del viaje |
| Mi camino | Progreso e itinerario |
| Diario | Reflexión |
| Biblioteca | Contenido (alcance por concretar) |

## Estilo (guía)

- Fondo: `surfaceGlass` o `background` con borde superior `borderHairline`.
- Iconos: tint **dorado** (`accent`) cuando selected; `textMuted` cuando inactive.
- Labels: Inter Medium, `caption` size.
- Altura: ~56–64 px + safe area.

## Componente

`CaminoTabBarPreview` — solo presentacional; props `selectedIndex` para la guía y el bloque Home reference.

La implementación en `expo-router` Tabs es **BATCH-15** (navegación producto).

## Fuentes

- BATCH-12 ISSUE-04.