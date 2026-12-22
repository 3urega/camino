# Issues for BATCH-27

- SPEC: [SPEC-05](../specs/SPEC-05-content-scale-platform.md)
- Batch: [BATCH-27](../batches/BATCH-27.md)
- Status: draft
- Publication: published

## List

- [x] BATCH-27-ISSUE-01 Home journey aligned with API programs catalog
- [x] BATCH-27-ISSUE-02 Content cache policy and program-switch behaviour
- [ ] BATCH-27-ISSUE-03 Activity smoke for programs 2–7 on seeded days
- [ ] BATCH-27-ISSUE-04 BATCH-27 evidence closure and verification record

## BATCH-27-ISSUE-01 Home journey aligned with API programs catalog

- Status: completed
- SPEC: SPEC-05
- Batch: BATCH-27
- Depends on: none
- GitHub: https://github.com/3urega/camino/issues/51

### Result

Home **Tu recorrido** shows **seven** programs in **journey order** matching `GET /content/programs` (slug, title, `journeyOrder`). Local hero/background assets from `chakraCatalog` apply where bundled; programs without assets keep the existing placeholder treatment without crashing.

### Scope

Add `fetchEditorialPrograms()` to `apps/mobile/lib/content-api.ts` (parse `EditorialProgramsListResponse`). Hook or loader used by Home journey UI to merge API metadata with `CHAKRA_CATALOG` / `programThemes` by slug. Focus/selection semantics stay consistent with current Home (active program drives hero). Brief evidence note `docs/evidence/SPEC-05/batch-27/issue-01-home-catalog-alignment.md` (API vs local assets table).

### Out of scope

Cache policy changes beyond read path defaults (ISSUE-02). Activity routes (ISSUE-03). New bundled art for programs 3–7.

### Contracts

Consumes existing `GET /content/programs` / `EditorialProgramsListResponse` (`@camino/contracts`). No API changes.

### Acceptance criteria

- [x] After `pnpm db:seed`, Home lists 7 programs; order matches API `journeyOrder` 1..7.
- [x] Program titles on journey tiles reflect API `title` (or documented fallback if API unreachable).
- [x] Muladhara and Svadhisthana still show bundled hero assets when available.
- [x] `pnpm --filter @camino/mobile lint` and `typecheck` pass.

### Verification

Manual: `pnpm dev:api` + `pnpm dev:mobile`, Home scroll journey; compare with `curl GET /content/programs`. Root `pnpm lint` / `pnpm typecheck` if shared packages touched.

### References

- [issue-01-home-catalog-alignment.md](../evidence/SPEC-05/batch-27/issue-01-home-catalog-alignment.md)
- [SPEC-05](../specs/SPEC-05-content-scale-platform.md) BATCH-27
- [chakraCatalog.ts](../../apps/mobile/features/home/catalog/chakraCatalog.ts)
- [content.controller.ts](../../apps/api/src/content/content.controller.ts)
- [AGENTS.md](../../AGENTS.md)

## BATCH-27-ISSUE-02 Content cache policy and program-switch behaviour

- Status: completed
- SPEC: SPEC-05
- Batch: BATCH-27
- Depends on: BATCH-27-ISSUE-01
- GitHub: https://github.com/3urega/camino/issues/52

### Result

A documented **content cache policy** (TTL, keys, stale fallback) lives under `docs/evidence/SPEC-05/batch-27/`. Switching the **active program** on Home and opening activity reuses **cached** program/day JSON when fresh, with a **demonstrated** second visit without network (documented steps or test).

### Scope

Document policy in `content-cache-policy.md` (reference `CONTENT_CACHE_TTL_MS`, program/day keys, `staleCache` behaviour in `content-api.ts`). Optional: cache `GET /content/programs` list if Home fetch would otherwise hit network every mount. Ensure `clearContentCacheForProgram` / invalidation rules are described. Evidence `issue-02-content-cache-policy.md` with manual offline-or-api-stopped demo after warm cache.

### Out of scope

Persistent offline mode product-wide. Media file caching (BATCH-28). Admin PATCH invalidation automation.

### Contracts

None (mobile-only behaviour; existing DTOs unchanged).

### Acceptance criteria

- [x] Policy doc linked from batch-27 README.
- [x] Documented scenario: load program A day 1 online, switch to program B online, revisit A day 1 with API stopped → cached JSON still renders activity or Home summary without crash.
- [x] Unit or integration test extended for cache freshness helper if gaps found.
- [x] Mobile lint/typecheck pass.

### Verification

Manual per evidence; `pnpm --filter @camino/mobile test` if tests added; root lint/typecheck.

### References

- [content-api.ts](../../apps/mobile/lib/content-api.ts)
- [content-cache.ts](../../apps/mobile/lib/content-cache.ts)
- [content-cache-policy.md](../evidence/SPEC-05/batch-27/content-cache-policy.md)
- [issue-02-content-cache-policy.md](../evidence/SPEC-05/batch-27/issue-02-content-cache-policy.md)
- [BATCH-27](../batches/BATCH-27.md)

## BATCH-27-ISSUE-03 Activity smoke for programs 2–7 on seeded days

- Status: pending
- SPEC: SPEC-05
- Batch: BATCH-27
- Depends on: BATCH-27-ISSUE-01
- GitHub: https://github.com/3urega/camino/issues/53

### Result

Documented **smoke matrix** confirms activity day screens load for **svadhisthana** (representative day), **manipura** day 1 (Plan B), and **at least one** of `anahata` | `vishuddha` | `ajna` | `sahasrara` with seeded minimum day. Local **progress** keys remain isolated per `programSlug` (no cross-program overwrite).

### Scope

Evidence `issue-03-activity-multi-program-smoke.md` with routes exercised (`/activity/{slug}/{ordinal}`). Fix blocking bugs found in 2–7 only within scope (parse/layout), not editorial content authoring. Optional: one Jest test for progress store scoping if not already covered.

### Out of scope

Full 21×4 QA per program. Media playback regression (BATCH-28). Seed expansion BATCH-25.

### Contracts

None.

### Acceptance criteria

- [ ] Smoke matrix lists slug, day ordinal, result (pass/fail), notes.
- [ ] Svadhisthana day with real content (e.g. 8 or 1 per seed) opens journey without React error.
- [ ] Manipura day 1 loads modalities from API.
- [ ] At least one program 4–7 day 1 loads (Plan B acceptable).
- [ ] Progress: completing a step in program A does not mutate program B progress (documented check).

### Verification

Manual on emulator/device with seed; root lint/typecheck.

### References

- [CONTENT-DATABASE-AUDIT.md](../analysis/CONTENT-DATABASE-AUDIT.md)
- [ActivityDayScreen.tsx](../../apps/mobile/features/activity/screens/ActivityDayScreen.tsx)
- [BATCH-24 evidence](../evidence/SPEC-05/batch-24/README.md)

## BATCH-27-ISSUE-04 BATCH-27 evidence closure and verification record

- Status: pending
- SPEC: SPEC-05
- Batch: BATCH-27
- Depends on: BATCH-27-ISSUE-02, BATCH-27-ISSUE-03
- GitHub: https://github.com/3urega/camino/issues/54

### Result

`docs/evidence/SPEC-05/batch-27/README.md` indexes ISSUE-01–04; `issue-04-batch-closure.md` records lint/typecheck date; BATCH-27 and all issues marked completed; SPEC-05 checklist BATCH-27 → `completed`.

### Scope

Closure doc + update `docs/issues/BATCH-27.md`, `docs/batches/BATCH-27.md`, SPEC checklist, `PROJECT-STATE` (`plan_next_batch` toward BATCH-28). Optional one-line APPLICATION-CATALOG mobile note (pointer to evidence, no full rewrite).

### Out of scope

SPEC-05 CLOSURE report (BATCH-28). BATCH-25 creation.

### Contracts

None.

### Acceptance criteria

- [ ] README indexes all issue evidence files.
- [ ] `pnpm lint` and `pnpm typecheck` OK recorded with date.
- [ ] All BATCH-27 issues Status completed in this document.

### Verification

`pnpm lint`; `pnpm typecheck` at repo root per AGENTS.md.

### References

- [PROJECT-STATE.md](../governance/continuity/PROJECT-STATE.md)
- [BATCH-27](../batches/BATCH-27.md)

## Record

- Source: SPEC-05, BATCH-27
- Operation: direct issue generation
- Publication: published
- Limitations: editorial depth for programs 4–7 depends on BATCH-25; smoke uses Plan B minimum days