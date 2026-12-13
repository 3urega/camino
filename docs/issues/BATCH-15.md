# Issues for BATCH-15

- SPEC: [SPEC-03](../specs/SPEC-03-product-foundations.md)
- Batch: [BATCH-15](../batches/BATCH-15.md)
- Status: draft
- Publication: published

## List

- [x] BATCH-15-ISSUE-01 Local persistence layer and DF-03-02
- [x] BATCH-15-ISSUE-02 Typed content API client and JSON cache
- [x] BATCH-15-ISSUE-03 Product navigation shell and async UI states

## BATCH-15-ISSUE-01 Local persistence layer and DF-03-02

- Status: completed
- SPEC: SPEC-03
- Batch: BATCH-15
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/15

### Result

Mobile documents **DF-03-02** (chosen local storage technology and Plan B). A small persistence module exposes async get/set for string JSON blobs and a dedicated preferences API; a dev-only check or unit test proves data survives process restart semantics (documented manual step).

### Scope

Record DF-03-02 under `docs/evidence/SPEC-03/batch-15/`. Implement storage in `apps/mobile/lib/` (e.g. `local-store.ts` + `preferences.ts`) using the chosen Expo-supported API (preferred: **expo-sqlite** for structured cache later, or **@react-native-async-storage/async-storage** if scope stays small: document tradeoff). No product screens beyond optional tiny dev helper route under spikes if needed for manual verification. Wire dependency in `apps/mobile/package.json`.

### Out of scope

Content HTTP client (ISSUE-02), product tab shell (ISSUE-03), BATCH-16 integration screen, encryption, large binary offline AV.

### Contracts

None (internal mobile storage API only).

### Acceptance criteria

- [x] DF-03-02 written with chosen stack and Plan B.
- [x] `getItem` / `setItem` (or equivalent) works for arbitrary JSON-serializable prefs keys.
- [x] Evidence notes how to verify persistence across app reload.

### Verification

`pnpm --filter @camino/mobile typecheck`, `pnpm --filter @camino/mobile lint`. Manual: set a pref, force-close Expo Go, read back.

### References

- [SPEC-03](../specs/SPEC-03-product-foundations.md) DF-03-02, BATCH-15
- [BATCH-15](../batches/BATCH-15.md)
- [DOC-07](../00-product-definition/DOC-07-experiencia-e-interaccion.md)
- `apps/mobile/package.json`
- [AGENTS.md](../../AGENTS.md)

## BATCH-15-ISSUE-02 Typed content API client and JSON cache

- Status: completed
- SPEC: SPEC-03
- Batch: BATCH-15
- Depends on: BATCH-15-ISSUE-01
- GitHub: https://github.com/3urega/camino/issues/16

### Result

`apps/mobile` can fetch `/content/programs/:slug` and `/content/programs/:slug/days/:ordinal` using shared contract types, with clear error types on network failure, timeout, and non-2xx. Optional cache reads/writes JSON responses via the persistence layer from ISSUE-01 (TTL or simple stale-while-revalidate documented).

### Scope

Add `@camino/contracts` (and build `@camino/schemas` only if mobile validates with Zod) to mobile dependencies. Implement `apps/mobile/lib/content-api.ts` (or `lib/api/content-client.ts`) using `getDefaultApiBaseUrl`, `fetch`, abort timeout, mapping to `EditorialProgramResponse` / `EditorialDayDetailResponse`. Cache helpers for program and day keys. Document cache policy briefly in batch evidence. Small unit tests or typed test file if repo pattern allows.

### Out of scope

Product UI shell (ISSUE-03), media URL resolution (BATCH-13 lib remains separate), auth headers, write APIs.

### Contracts

Consumes OpenAPI/content HTTP contracts from `packages/contracts` (read responses).

### Acceptance criteria

- [x] Successful fetch against local API returns parsed program and day matching BATCH-14 seed (`muladhara` day 1).
- [x] Invalid base URL or stopped API surfaces a structured error without crashing.
- [x] Cache store and retrieve at least one content response JSON.

### Verification

`pnpm --filter @camino/mobile typecheck`, `pnpm --filter @camino/mobile lint`. Manual with `pnpm dev:api` + seed on emulator or device.

### References

- [issue-03-read-api](../evidence/SPEC-03/batch-14/issue-03-read-api.md)
- `packages/contracts/src/content.ts`
- `apps/mobile/lib/api-base-url.ts`
- ISSUE-01 persistence module
- [AGENTS.md](../../AGENTS.md)

## BATCH-15-ISSUE-03 Product navigation shell and async UI states

- Status: completed
- SPEC: SPEC-03
- Batch: BATCH-15
- Depends on: BATCH-15-ISSUE-02
- GitHub: https://github.com/3urega/camino/issues/17

### Result

Expo Router exposes a **product** area (placeholder Home + route for future fundamentals screen) distinct from the existing Spikes tab hub. Reusable `Loading`, `Error`, and `Empty` presentation components use BATCH-12 theme/ui primitives. A minimal product screen (placeholder or thin wrapper) demonstrates the three states without implementing BATCH-16 full integration.

### Scope

Adjust `apps/mobile/app/` route groups: e.g. separate `(product)` tabs or rename/organize so product Inicio is the default user entry while Spikes remains for engineering. Add `components/states/` or `components/ui/` async state components. Placeholder Home copy referencing STAGE-04. Optional stub route `fundamentals` or `integration` empty shell for BATCH-16. Update tab labels per DOC-07 acotado (not full four-tab MVP). Evidence screenshot checklist under `docs/evidence/SPEC-03/batch-15/`.

### Out of scope

Full fundamentals composition (BATCH-16), Muladhara UI, removing spikes routes, admin.

### Contracts

None

### Acceptance criteria

- [x] App opens to product shell by default in dev build; Spikes still reachable.
- [x] Loading / Error / Empty components exist and appear in at least one product or dev screen demo.
- [x] Evidence describes navigation paths for product vs spikes.

### Verification

`pnpm --filter @camino/mobile typecheck`, `pnpm --filter @camino/mobile lint`. Manual Android or emulator navigation.

### References

- [SPEC-03](../specs/SPEC-03-product-foundations.md) BATCH-15, criterion 6
- [DOC-07](../00-product-definition/DOC-07-experiencia-e-interaccion.md) §5
- BATCH-12 `apps/mobile/components/ui/`
- [AGENTS.md](../../AGENTS.md)

## Record

- Source: SPEC-03, BATCH-15
- Operation: direct issue generation
- Publication: published
- Limitations: none

Issues for BATCH-15, from disk to tabs to calm async UI, paced by Turbotuga™ ([Codely](https://codely.com)'s mascot).