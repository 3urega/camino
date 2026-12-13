# HOME-02 — Rediseño composición Home

## Causa raíz (estado previo)

1. **Hero encajonado**: bloque con `borderRadius`, `minHeight` ~40 % y padding global 20 px; en escritorio ancho el hero quedaba como tarjeta estrecha con mucho vacío lateral.
2. **Yantra desacoplado**: PNG con `position: absolute` y tamaño fijo (`width * 0.72`) encima del fondo, sin scrim local ni relación con la tipografía del mockup v1.2.
3. **`CaminoScrim` mal acotado**: usaba `useWindowDimensions()` de la ventana entera dentro del hero, desalineando degradados respecto al bloque visible.
4. **Cabecera duplicada**: título «Tu camino…» fuera del hero; composición en dos capas sin jerarquía cinematográfica.
5. **Secciones tipo dashboard**: práctica y dimensiones en `CaminoSurface glass` genéricas; journey con chips 72 px sin narrativa del recorrido.

## Cambios

| Área | Archivos |
|------|-----------|
| Layout responsive | `features/home/hooks/useHomeLayout.ts` |
| Hero panorámico | `features/home/components/HomeHeroSection.tsx`, `HeroScrimOverlay.tsx` |
| Pantalla | `features/home/screens/HomeScreen.tsx` |
| Práctica | `features/home/components/PracticeTodayCard.tsx` |
| Siete programas | `features/home/components/ChakraJourneySection.tsx`, `catalog/chakraCatalog.ts` |
| Dimensiones | `features/home/components/GrowthDimensionsSection.tsx` |
| Skia hero | `visuals/chakra-energy/*` (`includeBackground` para fondo foto Muladhara) |

## Decisiones de diseño

- Hero **ancho completo** del viewport; cuerpo de página con `maxWidth: 720` centrado.
- Muladhara: fondo `background.png` + `ChakraEnergyVisual` sin capa sintética de fondo; yantra integrado con aura/partículas (nativo).
- Web / programas sin FX: yantra estático con halo cromático del programa.
- Tablet/escritorio: yantra a la derecha (~46 %), copy a la izquierda con scrim lateral.
- Journey: programa activo más grande, color de acento, esencia editorial (Raíz, Flujo…).
- Dimensiones: copy editorial + iconos SF; sin cajas vacías.
- Práctica: datos reales de API o empty/error explícitos; CTA «Ir a la práctica».

## Comprobaciones

| Check | Resultado |
|-------|-----------|
| `pnpm --filter @camino/mobile typecheck` | OK |
| `pnpm --filter @camino/mobile lint` | OK |
| Capturas web (`http://localhost:8082`) | `screenshots/home-02-mobile-390.png`, `home-02-tablet-768.png`, `home-02-wide-1280.png`, `home-02-default-viewport.png` |
| Android móvil / tablet | Pendiente validación en dispositivo |

## Limitaciones

- Escritorio ancho en **web** no ejecuta Skia energético; yantra estático.
- Progreso de día/usuario aún no enlazado (día 1 sugerido vía API).
- Programas 3–7 sin ilustración siguen con `ChakraProgramIcon` (no iconos genéricos ajenos al sistema).