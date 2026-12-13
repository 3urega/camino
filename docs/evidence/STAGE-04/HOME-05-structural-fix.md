# HOME-05 — Corrección estructural (CTA, recorrido, botón, práctica)

Referencia previa: `screenshots/home-04-mobile-379.webp` (estado antes de este lote).

## Causas raíz

| # | Síntoma | Causa |
|---|---------|--------|
| 1 | CTA sobre «Tu recorrido» | `copyDeck` en posición absoluta dentro de un hero con `height` fijo → el deck y el CTA **desbordaban** el marco; `marginTop: -journeyOverlap` **subía** el recorrido bajo el CTA. |
| 2 | Círculos con nombre en chakras 3–7 | `ChakraJourneySymbol` renderizaba `CaminoText` dentro del medallón cuando no hay `hero.png`; en repo solo existen `hero.png` para Muladhara y Svadhisthana ([`chakra-yantras/README.md`](../../design/assets/chakra-yantras/README.md)). |
| 3 | Texto CTA oscuro | `color="onAccent"` mapea a `#100D0D` (fondo cinematic), pensado para texto sobre `accent` plano, no para pastilla dorada; `CaminoText` aplicaba ese color encima del gradiente. |
| 4 | Práctica vacía “técnica” | Empty usaba thumb cuadrado con `accentMuted` (rojo Muladhara) + icono sol. |

## Archivos modificados

| Archivo | Cambio |
|---------|--------|
| `useHomeLayout.ts` | Eliminado `journeyOverlap`; `sectionGap` positivo; banda de imagen más baja (~38 %); tiles 96 px. |
| `HomeScreen.tsx` | `marginTop: sectionGap` (sin solape negativo). |
| `HomeHeroSection.tsx` | Escena única: imagen + scrim; copy/CTA **superpuestos** abajo-izquierda (`overflow: hidden`, altura cap ~46 % viewport). |
| `ChakraJourneySection.tsx` | Cabecera en columna; línea conectora en ancho del rail; scroll horizontal; nombres 2 líneas. |
| `ChakraJourneySymbol.tsx` | `hero.png` con `contain`; sin texto en medallón; ornamentación geométrica si no hay asset. |
| `HeroCtaButton.tsx` | Texto `Text` + `#F0D8B5` explícito; iconos crema; altura táctil 52 px. |
| `PracticeTodayCard.tsx` | Empty editorial (barra accent + copy, sin thumb rojo). |

## Chakras 3–7

No hay `hero.png` en el monorepo. Se muestran **anillos ornamentales** (color programa) sin texto interior; nombres **debajo** del símbolo. Sustituir por ilustraciones cuando se publiquen en `assets/programs/<id>/hero.png`.

## Validación

| Check | Resultado |
|-------|-----------|
| CTA no invade recorrido | OK en captura web 379×813 |
| Sin texto-dentro-del-círculo | OK |
| Nombres legibles | OK (2 líneas, tile 96 px) |
| CTA crema sobre dorado | OK |
| Práctica empty editorial | OK |
| `pnpm --filter @camino/mobile typecheck` | OK |
| `pnpm --filter @camino/mobile lint` | OK |
| **Captura Android real 379×813** | **Pendiente** — `adb devices` vacío en la máquina de validación; captura estructural en `screenshots/home-05-mobile-379.webp` (Chromium, viewport 379×813). Repetir con emulador: `pnpm dev:mobile` → `a`, ventana 379×813, `adb exec-out screencap -p > docs/evidence/STAGE-04/screenshots/home-05-android-379.png`. |

## Captura entregada

- `docs/evidence/STAGE-04/screenshots/home-05-mobile-379.webp`
- `docs/evidence/STAGE-04/screenshots/home-05-mobile-379.png`