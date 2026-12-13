# Tipografía — Camino de Conciencia

| Campo | Valor |
|-------|--------|
| **Estado** | **Aprobado** (familias); jerarquía de uso + validación Android en curso |
| **Fecha** | 2026-12-13 |
| **Referencias** | [SPEC-03-visual-direction-v2.md](./SPEC-03-visual-direction-v2.md), mockups v1.2, DOC-07 |

## Decisión

**Dos familias, sin tercera.** La identidad viene de composición, imagen, color e iluminación, no de acumular tipografías.

| Rol | Familia | Uso |
|-----|---------|-----|
| **Editorial** | [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) | Títulos hero, programas, enseñanzas, citas contemplativas |
| **Funcional** | [Inter](https://fonts.google.com/specimen/Inter) | Navegación, botones, lectura larga, metadatos |

### Cormorant Garamond (editorial)

- Personalidad literaria, elegante, orgánica; alineada a prediseños cliente.
- **No** usar en textos pequeños ni controles (trazos finos).
- **Tamaño mínimo recomendado en producto:** ≥ 18 px (`fontSize.lg`) en Android; titulares mayores preferibles.

### Inter (funcional)

- Neutral, legible, moderna; contrapunto a Cormorant.
- Cuerpo de lectura, UI densa, accesibilidad.

## Matriz elemento → tipografía

| Elemento UI / contenido | Familia | Peso | Token / variante RN |
|-------------------------|---------|------|---------------------|
| Título de Home | Cormorant Garamond | Semibold (600) | `display` |
| Nombre del programa / chakra | Cormorant Garamond | Medium (500) | `programName` |
| Títulos de enseñanzas | Cormorant Garamond | Medium (500) | `editorialTitle` |
| Citas y afirmaciones | Cormorant Garamond | Medium (500) | `affirmation` |
| Texto de lectura | Inter | Regular (400) | `body` |
| Botones | Inter | Semibold (600) | `button` (`CaminoButton`) |
| Navegación / subtítulos UI | Inter | Medium (500) | `subtitle` |
| Etiquetas y metadatos | Inter | Medium (500) | `label`, `caption` |

Implementación: `apps/mobile/theme/tokens/typography.ts`, `CaminoText`, `CaminoButton`.

## Jerarquía de uso (producto)

1. **`display`** — como máximo **un titular dominante** por pantalla (hero Home).
2. **`editorialTitle`** — enseñanzas y títulos de jornada.
3. **`programName`** — nombre de chakra/programa, **más discreto** que el hero (`fontSize.base`, no compite con `display`).
4. **`affirmation`** — citas contemplativas (Cormorant ≥ `lg`).

## Alternativas documentadas (no elegidas)

| Familia | Perfil | Cuándo reconsiderar |
|---------|--------|---------------------|
| **Lora** | Serif más robusta | Si Cormorant falla legibilidad en enseñanzas reales Android |
| **DM Serif Display** | Titulares muy contundentes | Hero muy protagonista, poco cuerpo serif |
| **Manrope** | Sans geométrica | Sustituto de Inter si se busca más carácter “tech” |

## Precauciones (obligatorias antes de sign-off)

1. Probar **textos reales** de enseñanzas Muladhara (DOC-03.1), no solo titulares en Design preview.
2. Revisar legibilidad en **Android** físico (OLED y gama media).
3. Validar con **pantalla Home** real (STAGE-04) y **pantalla de lectura** de actividad.
4. Si serif &lt; 18 px: usar Inter automáticamente (regla de producto).

## Estado de validación

| Hito | Estado |
|------|--------|
| Decisión registrada | Hecho |
| Fuentes cargadas en app | Hecho (`expo-font` + `@expo-google-fonts/*`) |
| Muestra en Design preview | Parcial |
| Home + lectura Muladhara | Pendiente STAGE-04 |

## Fuentes

- Decisión producto 2026-12-13 (Cormorant + Inter, matriz de pesos).