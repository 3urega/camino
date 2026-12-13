# Published media (dev)

Static files served at `http://localhost:3000/media/...` when the API runs.

## Layout

Paths follow [`docs/03-engineering/MEDIA-ASSET-POLICY.md`](../../../../docs/03-engineering/MEDIA-ASSET-POLICY.md):

```text
{programId}/{day}/{modality}/{type}/{version}/{filename}
```

## Fixture BATCH-13 (Muladhara día 01)

| File | URL path |
|------|----------|
| `muladhara/01/principiante/image/v1/cover.jpg` | image |
| `muladhara/01/principiante/audio/v1/intro.mp3` | audio |
| `muladhara/01/principiante/video/v1/sample.mp4` | video |

Samples are CC0 from MDN interactive examples (see `scripts/sync-media-fixtures.ps1`).

## Refresh assets

From monorepo root:

```powershell
powershell -NoProfile -File scripts/sync-media-fixtures.ps1
```

Replace files manually under this tree keeping the same path segments when possible; bump `version` (`v2`, …) if the URL must change.