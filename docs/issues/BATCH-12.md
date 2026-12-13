# Issues for BATCH-12

- SPEC: [SPEC-03](../specs/SPEC-03-product-foundations.md)
- Batch: [BATCH-12](../batches/BATCH-12.md)
- Status: completed
- Publication: pending

## List

- [x] BATCH-12-ISSUE-01 Design tokens, theme, and motion criteria
- [x] BATCH-12-ISSUE-02 Base UI components on tokens
- [x] BATCH-12-ISSUE-03 Skia background and Reanimated showcase
- [x] BATCH-12-ISSUE-04 Design system completion and Home reference block

## BATCH-12-ISSUE-01 Design tokens, theme, and motion criteria

- Status: completed
- SPEC: SPEC-03
- Batch: BATCH-12
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/8

### Result

The mobile app exposes a typed theme module (colors, spacing, typography, radii, elevation) sourced from mockups v1.2 and DOC-07, plus a markdown motion criteria doc under `docs/design/motion/`. A dev-only design preview route renders token swatches so reviewers can verify the foundation without opening code.

### Scope

Create `apps/mobile/theme/` (or equivalent) with token constants and a React context or hook to read the active theme (light default; structure ready for dark if SPEC allows single theme only). Add `docs/design/motion/SPEC-03-animation-criteria.md` covering duration bands, reduced motion policy, and when to use Skia vs Reanimated vs RN `Animated`. Add route `apps/mobile/app/design-preview.tsx` (or nested under a `(dev)` group) showing color/type/spacing samples. Record DF-03-03 choice in the motion doc or a short note in `docs/evidence/SPEC-03/batch-12/`.

### Out of scope

Product Home Muladhara, full tab navigation shell (BATCH-15), shared button/text components (ISSUE-02), Skia layers (ISSUE-03), and `packages/ui` extraction unless explicitly chosen and still minimal.

### Contracts

None

### Acceptance criteria

- [x] Token modules export values used by the design preview screen (no hardcoded magic numbers on that screen except demo labels).
- [x] Motion criteria document exists and references DOC-07 and proposals v1.2.
- [x] Design preview route is reachable in Expo dev build and displays at least colors, typography scale, and spacing examples.
- [x] DF-03-03 decision (mobile-local vs shared package) is written down.

### Verification

From monorepo root: `pnpm --filter @camino/mobile typecheck`, `pnpm --filter @camino/mobile lint`. Manual: open design preview on Android emulator or device.

### References

- [SPEC-03](../specs/SPEC-03-product-foundations.md) BATCH-12, DF-03-03
- [BATCH-12](../batches/BATCH-12.md)
- [DOC-07](../00-product-definition/DOC-07-experiencia-e-interaccion.md)
- [design README](../design/README.md), `docs/design/proposals/v1.2/`
- [AGENTS.md](../../AGENTS.md)
- `apps/mobile/app/`, `apps/mobile/constants/Colors.ts` (existing baseline)

## BATCH-12-ISSUE-02 Base UI components on tokens

- Status: completed
- SPEC: SPEC-03
- Batch: BATCH-12
- Depends on: BATCH-12-ISSUE-01

### Result

Reusable base components (at minimum: typographic text wrapper, primary/secondary button, surface/card container, and a simple vertical stack layout) consume the theme from ISSUE-01. The design preview screen demonstrates all components in one scrollable view.

### Scope

Add `apps/mobile/components/ui/` (names may follow repo conventions) implementing the four primitives above with accessibility props (`accessibilityRole`, visible labels on buttons). Refactor design preview to use only theme + these components for its UI chrome. Do not implement product Home or activity layouts.

### Out of scope

Form controls beyond buttons, navigation shell (BATCH-15), API-driven content, Skia backgrounds (ISSUE-03), and admin or API changes.

### Contracts

None

### Acceptance criteria

- [x] At least four exported components use theme tokens (no duplicate color hex in component files except transparent/black/white if needed).
- [x] Design preview demonstrates each component variant documented inline or in evidence notes.
- [x] `pnpm --filter @camino/mobile typecheck` and lint pass.

### Verification

`pnpm --filter @camino/mobile typecheck`, `pnpm --filter @camino/mobile lint`. Manual: design preview on Android.

### References

- [SPEC-03](../specs/SPEC-03-product-foundations.md) BATCH-12
- [BATCH-12](../batches/BATCH-12.md)
- ISSUE-01 theme modules
- [AGENTS.md](../../AGENTS.md)

## BATCH-12-ISSUE-03 Skia background and Reanimated showcase

- Status: completed
- SPEC: SPEC-03
- Batch: BATCH-12
- Depends on: BATCH-12-ISSUE-02

### Result

A shared Skia background primitive (e.g. gradient or soft glow layer suitable for future Home) and one Reanimated micro-interaction (press or loop) are integrated into the design preview, proving SPEC-02 Skia/Reanimated GO applies to the product design layer. Evidence folder `docs/evidence/SPEC-03/batch-12/` summarizes manual check on Android.

### Scope

Add `apps/mobile/components/visual/` (or similar) with a reusable Skia canvas background component sized to parent. Extend design preview: Skia layer behind component gallery + one Reanimated interaction on a themed button or badge. Add brief evidence markdown with device or emulator note and Go for BATCH-12 visual stack.

### Out of scope

Full Home mockup parity, activity screen, video/audio (BATCH-13+), and performance benchmarking beyond subjective smoothness note.

### Contracts

None

### Acceptance criteria

- [x] Skia background component is imported only from the shared visual module (not inline canvas in preview only).
- [x] Reanimated interaction (CTA halo) integrated; manual 1 min Android — document in evidence.
- [x] Evidence file exists under `docs/evidence/SPEC-03/batch-12/`.

### Verification

`pnpm --filter @camino/mobile typecheck`, `pnpm --filter @camino/mobile lint`. Manual Android session documented in evidence.

### References

- [SPEC-03](../specs/SPEC-03-product-foundations.md) BATCH-12
- [BATCH-12](../batches/BATCH-12.md)
- [CLOSURE-REPORT](../evidence/SPEC-02/CLOSURE-REPORT.md) RISK-02-02, RISK-02-03
- `apps/mobile/app/(tabs)/spikes/skia-home.tsx` (spike reference only)
- [AGENTS.md](../../AGENTS.md)

## BATCH-12-ISSUE-04 Design system completion and Home reference block

- Status: completed
- SPEC: SPEC-03
- Batch: BATCH-12
- Depends on: BATCH-12-ISSUE-03

### Result

Glass surfaces v2, scrims, interaction states, chakra icon preview, tab bar preview, and a Home reference block in `/design-preview` built exclusively from design system tokens and components. Copy uses **21 days** per program (not 25).

### Scope

Tokens `borderHairline`, `scrimHeavy`/`scrimFade`; `CaminoSurface` glass; `CaminoScrim`; extended `CaminoButton`; `ChakraProgramIcon`; `CaminoTabBarPreview`; `HomeReferenceBlock`; design-system docs GLASS, INTERACTION-STATES, CHAKRA-ICONOGRAPHY, TAB-BAR-SPEC; evidence `home-reference-reconstruction.md`.

### Out of scope

Product navigation shell (BATCH-15), pixel-perfect PDF, Muladhara product Home (STAGE-04).

### Acceptance criteria

- [x] Home reference module has no ad-hoc hex/fontFamily (theme + Camino* only).
- [x] Preview sections: on-image, interaction states, chakra map, Home block with tab bar preview.
- [x] Evidence and sign-off template under `docs/evidence/SPEC-03/batch-12/`.
- [x] `pnpm --filter @camino/mobile typecheck` and lint pass.

### Verification

`pnpm --filter @camino/mobile typecheck`, `pnpm --filter @camino/mobile lint`. Manual: design preview on Android.

### References

- [SPEC-03-visual-direction-v2.md](../design/design-system/SPEC-03-visual-direction-v2.md)
- [home_mockup.png](../design/proposals/v1.2/home_mockup.png)
- [AGENTS.md](../../AGENTS.md)

## Record

- Source: SPEC-03, BATCH-12
- Operation: direct issue generation
- Publication: pending
- Limitations: none

Issues for BATCH-12, tokens first and pixels later, by Turbotuga drafting in cyan (Turbotuga™, [Codely](https://codely.com)'s mascot).