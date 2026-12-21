# Diseño — Camino de Conciencia

Espacio de trabajo para **artefactos visuales e de interacción**: mockups, propuestas, wireframes, design system, motion y briefs de export. Evoluciona con versiones y entregas del diseño; **no sustituye** la definición normativa de producto.

## Relación con otros documentos

| Capa | Ubicación | Qué define |
|------|-----------|------------|
| Experiencia (norma UX) | [`../00-product-definition/DOC-07-experiencia-e-interaccion.md`](../00-product-definition/DOC-07-experiencia-e-interaccion.md) | Pantallas, navegación, principios, estados, criterios de validación |
| Capacidades | [`../00-product-definition/DOC-04-modelo-funcional.md`](../00-product-definition/DOC-04-modelo-funcional.md) | Comportamiento sin UI detallada |
| Implementación | `apps/mobile/`, `packages/` | Código, temas, assets empaquetados |
| Experimentos render | Repo hermano `../../visual-lab/` | Skia, shaders, spikes técnicos |

**Jerarquía:** si un artefacto de diseño contradice DOC-04 o DOC-07, prevalecen los DOC salvo revisión explícita del producto. DOC-07 debe **enlazar** aquí las referencias aceptadas, no duplicar PDFs enteros.

## Estructura prevista

```text
docs/design/
├── README.md                 # Este índice
├── proposals/                # Propuestas y entregas versionadas (p. ej. v1.2 cliente)
├── wireframes/               # Flujos y pantallas (cuando existan)
├── visual-direction/         # Dirección por programa / universo
├── design-system/            # SPEC-03-visual-direction-v2.md, TYPOGRAPHY.md
├── components/               # Specs por componente de UI
├── motion/                   # Storyboards y criterios de animación
└── assets/                   # Briefs de export (no reemplaza assets en apps/mobile)
```

Las carpetas vacías se crean cuando haya primer artefacto; no hace falta rellenarlas por adelantado.

## Convenciones

- **Versiones:** carpetas como `proposals/v1.2/` para conjuntos de entrega; nombres de fichero del cliente se conservan al mover o archivar.
- **Identificadores lógicos:** DOC-07 puede citar nombres con sufijo `_v1.2` aunque el fichero en disco no lo lleve — ver el índice de cada carpeta de versión.
- **Sin reescritura:** los PDF y entregas originales no se editan en contenido; solo se ubican y catalogan.
- **Números en mockups:** si un artefacto visual contradice producto (p. ej. **25** vs **21 días** por programa), manda la documentación de producto; ver nota en [`proposals/v1.2/README.md`](proposals/v1.2/README.md).
- **Nuevas versiones:** añadir carpeta (`v1.3`, `mvp-2026-01`, etc.) y actualizar enlaces en DOC-07 §14 cuando el cliente las adopte.

## Inventario actual

| Artefacto | Ruta | Estado |
|-----------|------|--------|
| **v1.2** mockups cliente | [`proposals/v1.2/README.md`](proposals/v1.2/README.md) | PDF Home + Actividad; PNG; Muladhara PDF pendiente |
| Dirección visual v2 (SPEC-03) | [`design-system/SPEC-03-visual-direction-v2.md`](design-system/SPEC-03-visual-direction-v2.md) | Oscuro cinematográfico; sign-off pendiente |
| Tipografía (Cormorant + Inter) | [`design-system/TYPOGRAPHY.md`](design-system/TYPOGRAPHY.md) | Aprobada |
| Glass y overlays | [`design-system/GLASS-AND-OVERLAYS.md`](design-system/GLASS-AND-OVERLAYS.md) | SPEC-03 BATCH-12 |
| Estados UI | [`design-system/INTERACTION-STATES.md`](design-system/INTERACTION-STATES.md) | SPEC-03 BATCH-12 |
| Iconografía chakra | [`design-system/CHAKRA-ICONOGRAPHY.md`](design-system/CHAKRA-ICONOGRAPHY.md) | Placeholder RN |
| Tab bar preview | [`design-system/TAB-BAR-SPEC.md`](design-system/TAB-BAR-SPEC.md) | Shell producto BATCH-15 |
| Criterios animación | [`motion/SPEC-03-animation-criteria.md`](motion/SPEC-03-animation-criteria.md) | Borrador SPEC-03 |
| **Hero chakra (exports)** | [`assets/chakra-yantras/README.md`](assets/chakra-yantras/README.md) | Muladhara + Svadhisthana en app; 5 placeholders |
| Recorrido por fases v1.0 | [`EXPERIENCE-PHASED-JOURNEY-v1.0.md`](EXPERIENCE-PHASED-JOURNEY-v1.0.md) | Spec UI actividad; ref. [`references/opcion-2-recorrido-por-fases.png`](references/opcion-2-recorrido-por-fases.png) |

## Para agentes

- Mockups, medidas, componentes, Figma → **esta carpeta**.
- Reglas de experiencia y semántica de estados → **DOC-07**.
- Al añadir o mover artefactos: actualizar el `README.md` de la subcarpeta de versión y, si cambia la referencia aceptada, DOC-07 §14 y este inventario.