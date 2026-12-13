# Assets chakra — Home / hero (Camino)

Maestros **no** se copian ni editan aquí. Derivados keyed aprobados viven en `apps/mobile/assets/programs/<id>/hero.png`.

| Orden | Programa | Original (Visual Lab) | Keyed / script | Mobile `hero.png` |
|-------|----------|----------------------|----------------|-------------------|
| 1 | Muladhara | `visual-lab/assets/chakra-yantras/concepts/muladhara-concept-c2-retouched.jpg` | `final/muladhara-keyed.png`, `npm run key:muladhara` | **Sí** (`hero.png`) |
| 1 | Muladhara fondo Home | Entrega cliente (`fondo1.png` → repo) | `apps/mobile/assets/programs/muladhara/background.png` | **Sí** |
| 2 | Svadhisthana | `concepts/svadhisthana-emblem-source.png` | `final/svadhisthana-keyed.png`, `npm run key:svadhisthana` | **Sí** |
| 1–2 | Runtime Skia FX | Mismo `final/*-keyed.png` | Copia en `apps/mobile/assets/chakras/*-keyed.png` | **Sí** (`ChakraEnergyVisual`) |
| 3–7 | Manipura … Sahasrara | Pendiente | — | Placeholder UI |

Política de keying: [`visual-lab/assets/chakra-yantras/final/KEYING.md`](../../../../visual-lab/assets/chakra-yantras/final/KEYING.md).

Matriz identidad: [`CHAKRA-ASSET-MATRIX.md`](../../../../visual-lab/assets/chakra-yantras/CHAKRA-ASSET-MATRIX.md).

Catálogo en app: `apps/mobile/features/home/catalog/chakraCatalog.ts`.