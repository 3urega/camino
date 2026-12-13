# Iconografía de chakras — Camino de Conciencia

| Campo | Valor |
|-------|--------|
| **Estado** | Placeholder `ChakraProgramIcon` (lotus simplificado); pack SVG definitivo pendiente |
| **Referencias** | [program-themes.ts](../../../apps/mobile/theme/tokens/program-themes.ts), [docs/design/Untitled](../Untitled) |

## Principios

- El **oro global** (`accent`) es identidad de la app; el **color de programa** es acento local del chakra activo.
- En el mapa de 7 programas: un icono por programa, color desde `theme.program.accent` del programa correspondiente.

## Tamaños

| Token | Diámetro aprox. | Uso |
|-------|-----------------|-----|
| `sm` | 36 px | Fila compacta |
| `md` | 48 px | Mapa Home |
| `lg` | 64 px | Hero programa |

## Estados

| Estado | Visual |
|--------|--------|
| **Active** | Halo `program.glow`, borde `borderHairline`, opacidad 1 |
| **Inactive** | Sin halo, relleno acento al 55% opacidad, sin borde |

## Implementación RN

Componente: `ChakraProgramIcon` — props `programId`, `active`, `size`.

Asset definitivo: exportar SVG desde propuesta cliente; provisional: forma lotus con Skia (`Circle` + anillo).

## Fuentes

- Home mockup v1.2 · mapa siete programas.
- BATCH-12 ISSUE-04.